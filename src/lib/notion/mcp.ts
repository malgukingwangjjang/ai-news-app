import "server-only";

import path from "node:path";
import { Client } from "@modelcontextprotocol/sdk/client/index.js";
import {
  getDefaultEnvironment,
  StdioClientTransport,
} from "@modelcontextprotocol/sdk/client/stdio.js";

// 직접 실행하는 Notion MCP 서버 (@notionhq/notion-mcp-server).
// 통합 토큰은 서버 프로세스의 환경 변수로만 넘깁니다.
const SERVER_PATH = path.join(
  process.cwd(),
  "node_modules/@notionhq/notion-mcp-server/bin/cli.mjs",
);

export class NotionError extends Error {
  constructor(
    message: string,
    readonly code?: string,
  ) {
    super(message);
    this.name = "NotionError";
  }
}

export type CallNotion = <T>(
  name: string,
  args: Record<string, unknown>,
) => Promise<T>;

// MCP 서버를 띄워 work를 실행하고, 끝나면 종료합니다.
export async function withNotion<T>(work: (call: CallNotion) => Promise<T>) {
  const token = process.env.NOTION_API_TOKEN;
  if (!token) {
    throw new NotionError(
      "NOTION_API_TOKEN 환경 변수가 없습니다.",
      "no_config",
    );
  }

  const client = new Client({ name: "ai-news-collector", version: "0.1.0" });
  const transport = new StdioClientTransport({
    command: process.execPath,
    args: [SERVER_PATH],
    env: { ...getDefaultEnvironment(), NOTION_TOKEN: token },
  });

  try {
    await client.connect(transport);

    return await work(
      async <R>(name: string, args: Record<string, unknown>) => {
        const result = await client.callTool({
          name: `API-${name}`,
          arguments: args,
        });
        const text = (result.content as { type: string; text?: string }[])
          .map((part) => part.text ?? "")
          .join("");

        let body: {
          object?: string;
          status?: number | string;
          code?: string;
          message?: string;
        };
        try {
          body = JSON.parse(text);
        } catch {
          throw new NotionError(text || `${name} 호출에 실패했습니다.`);
        }

        // Notion API 오류는 본문으로 돌아옵니다.
        if (
          result.isError ||
          body.object === "error" ||
          body.status === "error"
        ) {
          throw new NotionError(body.message ?? text, body.code);
        }
        return body as R;
      },
    );
  } finally {
    await client.close();
  }
}
