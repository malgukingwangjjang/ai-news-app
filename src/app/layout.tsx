import type { Metadata } from "next";
import { koKR } from "@clerk/localizations";
import { ClerkProvider } from "@clerk/nextjs";
import { Footer } from "./footer";
import "./globals.css";

export const metadata: Metadata = {
  title: "AI 뉴스 수집기",
  description: "해외 AI 뉴스를 한국어로 번역·요약해 보여주는 앱",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ko">
      <body className="flex min-h-screen flex-col bg-zinc-50 text-zinc-900 antialiased">
        <ClerkProvider localization={koKR}>
          {children}
          <Footer />
        </ClerkProvider>
      </body>
    </html>
  );
}
