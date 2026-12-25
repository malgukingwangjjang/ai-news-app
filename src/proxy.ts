import { clerkMiddleware } from "@clerk/nextjs/server";

// 요청마다 Clerk 세션을 읽을 수 있게 합니다.
// 접근 제한은 여기가 아니라 각 페이지와 서버 코드에서 auth()로 확인합니다.
export default clerkMiddleware();

export const config = {
  matcher: [
    // Next.js 내부 파일과 정적 파일은 제외
    "/((?!_next|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico|csv|docx?|xlsx?|zip|webmanifest)).*)",
    "/(api|trpc)(.*)",
    "/__clerk/(.*)",
  ],
};
