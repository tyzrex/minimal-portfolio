import Link from "next/link";
import Footer from "@/components/globals/footer";
import MaxWidthWrapper from "@/components/wrappers/max-width-wrapper";
import { Button } from "@/components/ui/button";
export default function NotFound() {
  return (
    <main id="main-content" tabIndex={-1}>
      <MaxWidthWrapper>
        <div className="py-20 md:py-28">
          <p className="eyebrow">404</p>
          <h1 className="hero-typography">
            That page isn&apos;t here<span className="text-accent-red">.</span>
          </h1>
          <p className="section-p-typography mt-5 mb-8">
            The link may have changed. You can browse my work or return to the
            homepage.
          </p>
          <div className="flex gap-3">
            <Button asChild>
              <Link href="/work">Browse work</Link>
            </Button>
            <Button asChild variant="outline">
              <Link href="/">Home</Link>
            </Button>
          </div>
        </div>
      </MaxWidthWrapper>
      <Footer />
    </main>
  );
}
