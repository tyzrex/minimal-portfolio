import Footer from "@/components/globals/footer";
import { Photos } from "@/components/sections/parallex-photos";
import MaxWidthWrapper from "@/components/wrappers/max-width-wrapper";
import { Camera, Heart, MapPin, Instagram, Eye } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { getServerLocale } from "@/lib/i18n-server";
import { getDictionary } from "@/content/locales";

export const revalidate = 3600;
export function generateMetadata() {
  const t = getDictionary(getServerLocale());
  return {
    alternates: { canonical: "/photography" },
    title: t.photographyPage.metaTitle,
    description: t.photographyPage.metaDescription,
  };
}

export default function PhotographyPage() {
  const t = getDictionary(getServerLocale());
  const highlightIcons = [MapPin, Camera, Eye];

  return (
    <main id="main-content" tabIndex={-1} className="min-h-screen">
      <MaxWidthWrapper>
        {/* Hero Section */}
        <section className="py-20 border-b">
          <div className="text-center mb-16">
            <div className="flex items-center justify-center gap-3 mb-6">
              <Badge className="bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200 border-purple-300 dark:border-purple-700">
                <Camera className="w-3 h-3 mr-1" />
                {t.photographyPage.badgePhotography}
              </Badge>
              <Badge className="bg-pink-100 text-pink-800 dark:bg-pink-900 dark:text-pink-200 border-pink-300 dark:border-pink-700">
                <Heart className="w-3 h-3 mr-1" />
                {t.photographyPage.badgePassion}
              </Badge>
            </div>

            <h1 className="hero-typography mb-8 !text-center max-w-3xl mx-auto">
              <span className="text-gradient">
                {t.photographyPage.heading}
              </span>
              <span className="text-accent-red">.</span>
            </h1>

            <p className="section-p-typography max-w-3xl mx-auto mb-8 text-center md:text-center">
              {t.photographyPage.intro}
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
              {t.photographyPage.highlights.map((item, idx) => {
                const Icon = highlightIcons[idx] ?? Camera;
                return (
                  <div key={item.title} className="text-center md:text-center">
                    <div className="w-16 h-16 bg-accent-red/10 rounded-full flex items-center justify-center mx-auto mb-4">
                      <Icon className="w-8 h-8 text-accent-red" />
                    </div>
                    <h3 className="text-lg font-semibold mb-2">{item.title}</h3>
                    <p className="section-p-typography">{item.description}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Photo Gallery */}
        <Photos />

        {/* Bottom Section */}
        <section className="py-20 border-b">
          <div className="text-center md:text-center mb-12">
            <h2 className="section-title-typography mb-8">
              <span className="text-gradient">{t.photographyPage.storyHeading}</span>
              <span className="text-accent-red">.</span>
            </h2>

            <div className="max-w-3xl mx-auto">
              {t.photographyPage.storyParagraphs.map((paragraph, index) => (
                <p
                  key={index}
                  className={`section-p-typography ${index === t.photographyPage.storyParagraphs.length - 1 ? "mb-12" : "mb-8"} text-left`}
                >
                  {paragraph}
                </p>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button
                asChild
                className="bg-gradient-to-r from-purple-500 to-pink-500 text-white hover:from-purple-600 hover:to-pink-600"
              >
                <Link
                  href="https://www.instagram.com/sulav_baral_58/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Instagram className="h-5 w-5 mr-2" />
                  {t.photographyPage.ctaTravel}
                </Link>
              </Button>

              <Button
                asChild
                variant="outline"
                className="border-accent-red text-accent-red hover:bg-accent-red hover:text-white bg-transparent"
              >
                <Link
                  href="https://www.instagram.com/mr.ialboe/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Camera className="h-5 w-5 mr-2" />
                  {t.photographyPage.ctaReels}
                </Link>
              </Button>
            </div>
          </div>
        </section>
      </MaxWidthWrapper>
      <Footer />
    </main>
  );
}
