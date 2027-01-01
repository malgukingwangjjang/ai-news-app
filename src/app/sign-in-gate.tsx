"use client";

import { useEffect } from "react";
import { SignInButton, useClerk } from "@clerk/nextjs";

// 로그인하지 않은 사용자에게 로그인 모달을 바로 띄웁니다.
export function SignInGate({
  redirectUrl = "/",
  className = "min-h-screen",
}: {
  redirectUrl?: string;
  className?: string;
}) {
  const clerk = useClerk();

  useEffect(() => {
    if (clerk.loaded) {
      clerk.openSignIn({ forceRedirectUrl: redirectUrl });
    }
  }, [clerk, clerk.loaded, redirectUrl]);

  return (
    <main
      className={`flex flex-col items-center justify-center gap-4 ${className}`}
    >
      <p>로그인이 필요합니다.</p>
      {/* 모달을 닫은 경우 다시 열 수 있는 버튼 */}
      <SignInButton mode="modal" forceRedirectUrl={redirectUrl}>
        <button
          type="button"
          className="cursor-pointer rounded border px-4 py-2 dark:border-navy-700 dark:hover:bg-navy-800"
        >
          로그인
        </button>
      </SignInButton>
    </main>
  );
}
