"use client";
import Link from "next/link";
import { Button } from "@/components/ui/button";
export default function ErrorPage({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <main
      id="main-content"
      tabIndex={-1}
      className="w-[90%] max-w-3xl mx-auto py-20"
    >
      <h1 className="hero-typography">
        This page couldn&apos;t load<span className="text-accent-red">.</span>
      </h1>
      <p className="section-p-typography mt-5 mb-8">
        Please try again. You can also return home or email me directly.
      </p>
      <div className="flex flex-wrap gap-3">
        <Button onClick={reset}>Try again</Button>
        <Button asChild variant="outline">
          <Link href="/">Home</Link>
        </Button>
        <Button asChild variant="outline">
          <a href="mailto:sulavbaral58@gmail.com">Email Sulav</a>
        </Button>
      </div>
    </main>
  );
}
