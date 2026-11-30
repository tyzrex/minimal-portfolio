import Link from "next/link";
import Footer from "@/components/globals/footer";
import MaxWidthWrapper from "@/components/wrappers/max-width-wrapper";
import { Button } from "@/components/ui/button";
import { getServerLocale } from "@/lib/i18n-server";
import { getDictionary } from "@/content/locales";

export default function NotFound() {
  const t = getDictionary(getServerLocale());

  return (
    <main id="main-content" tabIndex={-1}>
      <MaxWidthWrapper>
        <div className="py-20 md:py-28">
          <p className="eyebrow">404</p>
          <h1 className="hero-typography">
            {t.notFound.heading}<span className="text-accent-red">.</span>
          </h1>
          <p className="section-p-typography mt-5 mb-8">
            {t.notFound.body}
          </p>
          <div className="flex gap-3">
            <Button asChild>
              <Link href="/work">{t.notFound.browseWork}</Link>
            </Button>
            <Button asChild variant="outline">
              <Link href="/">{t.notFound.home}</Link>
            </Button>
          </div>
        </div>
      </MaxWidthWrapper>
      <Footer />
    </main>
  );
}
