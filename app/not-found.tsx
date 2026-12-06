import type { Metadata } from "next";
import Link from "next/link";

import { Swoosh } from "@/components/Doodles";

export const metadata: Metadata = { title: "Page not found · Muhammad Hamza" };

export default function NotFound() {
  return (
    <main className="mx-auto flex min-h-dvh max-w-6xl flex-col justify-center gap-6 px-5 md:px-8">
      <h1 className="relative w-fit font-hand text-[clamp(6rem,28vw,14rem)] leading-none font-bold">
        404
        <Swoosh className="absolute -bottom-2 left-0 h-6 w-full text-coral" />
      </h1>
      <p className="max-w-prose text-xl md:text-2xl">This page doesn&apos;t exist, or it moved.</p>
      <Link href="/" className="scribble-link w-fit text-lg font-semibold">
        Back to the homepage
      </Link>
    </main>
  );
}
