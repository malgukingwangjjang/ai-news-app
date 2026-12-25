import { Suspense } from "react";
import { UserButton } from "@clerk/nextjs";
import { auth } from "@clerk/nextjs/server";
import { SignInGate } from "./sign-in-gate";

export default function Home() {
  return (
    <Suspense fallback={<p className="p-6">불러오는 중…</p>}>
      <HomeContent />
    </Suspense>
  );
}

async function HomeContent() {
  const { userId } = await auth();

  if (!userId) {
    return <SignInGate />;
  }

  return (
    <>
      <header className="flex justify-end p-4">
        <UserButton />
      </header>
      <main className="p-6">
        <div>Hello world!</div>
      </main>
    </>
  );
}
