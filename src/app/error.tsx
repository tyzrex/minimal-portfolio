"use client";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { useLocale } from "@/provider/LocaleProvider";
export default function ErrorPage({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  const { t } = useLocale();
  return (
    <main
      id="main-content"
      tabIndex={-1}
      className="w-[90%] max-w-3xl mx-auto py-20"
    >
      <h1 className="hero-typography">
        {t.errorPage.heading}<span className="text-accent-red">.</span>
      </h1>
      <p className="section-p-typography mt-5 mb-8">
        {t.errorPage.body}
      </p>
      <div className="flex flex-wrap gap-3">
        <Button onClick={reset}>{t.errorPage.tryAgain}</Button>
        <Button asChild variant="outline">
          <Link href="/">{t.errorPage.home}</Link>
        </Button>
        <Button asChild variant="outline">
          <a href="mailto:sulavbaral58@gmail.com">{t.errorPage.email}</a>
        </Button>
      </div>
    </main>
  );
}
