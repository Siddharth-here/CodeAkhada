import { Suspense } from "react";
import { connection } from "next/server";
import { UserButton } from "@clerk/nextjs";
import { onBoardUser } from "@/modules/auth/actions";

async function Onboard() {
  await connection();
  await onBoardUser();
  return null;
}

export default function Home() {
  return (
    <h1>hello world</h1>
    <div className='flex flex-col items-center justify-center h-screen'>
      <Suspense fallback={null}>
        <Onboard />
      </Suspense>
      <UserButton />
    </div>
  );
}