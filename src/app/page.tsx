import { redirect } from "next/navigation";

// 첫 화면은 대시보드입니다. 로그인 확인은 대시보드에서 합니다.
export default function Home() {
  redirect("/dashboard");
}
