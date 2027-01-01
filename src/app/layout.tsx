import type { Metadata } from "next";
import { koKR } from "@clerk/localizations";
import { ClerkProvider } from "@clerk/nextjs";
import { Footer } from "./footer";
import { THEME_SCRIPT } from "./theme";
import "./globals.css";

export const metadata: Metadata = {
  title: "AI 뉴스 수집기",
  description: "해외 AI 뉴스를 한국어로 번역·요약해 보여주는 앱",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    // 아래 스크립트가 data-theme을 붙이므로 서버 HTML과 달라도 경고하지 않습니다.
    <html lang="ko" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
      </head>
      <body className="flex min-h-screen flex-col bg-zinc-50 text-zinc-900 antialiased dark:bg-navy-950 dark:text-slate-100">
        <ClerkProvider localization={koKR}>
          {children}
          <Footer />
        </ClerkProvider>
      </body>
    </html>
  );
}
