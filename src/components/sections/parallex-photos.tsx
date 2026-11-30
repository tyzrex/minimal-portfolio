import { cache } from "react";
import { getPhotographs } from "@/content/photography";
import cloudinary from "cloudinary";
import Link from "next/link";
import PhotoGallery, { type Photograph } from "@/components/molecules/photo-gallery";
import { getServerLocale } from "@/lib/i18n-server";
import { getDictionary } from "@/content/locales";
import type { Locale } from "@/lib/i18n";

cloudinary.v2.config({
  cloud_name: process.env.CLOUD_NAME,
  api_key: process.env.API_KEY,
  api_secret: process.env.API_SECRET,
  secure: true,
});

const getRemotePhotos = cache(async (): Promise<Photograph[] | null> => {
  if (!process.env.CLOUD_NAME || !process.env.API_KEY || !process.env.API_SECRET) return null;
  try {
    const result = await cloudinary.v2.api.resources({
      resource_type: "image", type: "upload", prefix: "uploaded/Portfolio/",
      max_results: 36, context: true, timeout: 10000,
    });
    return result.resources
      .filter((photo: { secure_url?: string }) => photo.secure_url?.startsWith("https://res.cloudinary.com/"))
      .map((photo: { asset_id: string; secure_url: string; context?: { custom?: { alt?: string; caption?: string } } }, i: number) => ({
        id: photo.asset_id,
        url: photo.secure_url,
        alt: photo.context?.custom?.alt || String(i + 1),
        caption: photo.context?.custom?.caption || "",
      }));
  } catch {
    console.warn("Cloudinary gallery unavailable; showing the local photo collection.");
    return null;
  }
});

function formatRemoteAlt(rawAlt: string, locale: Locale): string {
  const t = getDictionary(locale);
  if (/^\d+$/.test(rawAlt)) {
    return `${t.photographyPage.remoteAltPrefix} ${rawAlt} ${t.photographyPage.remoteAltBy}`;
  }
  return rawAlt;
}

export async function Photos() {
  const locale = getServerLocale();
  const t = getDictionary(locale);
  const remotePhotos = await getRemotePhotos();
  const photos = remotePhotos?.length
    ? remotePhotos.map((photo) => ({
        ...photo,
        alt: formatRemoteAlt(photo.alt, locale),
      }))
    : getPhotographs(locale);
  if (photos.length) return <PhotoGallery photos={photos} />;
  return (
    <div className="border rounded-xl py-14 px-6 md:py-20 text-center bg-secondary/20">
      <p className="sub-section-title-typography">{t.photographyPage.fallbackTitle}</p>
      <p className="section-p-typography max-w-lg mx-auto mt-3">{t.photographyPage.fallbackBody}</p>
      <Link href="https://www.instagram.com/sulav_baral_58/" target="_blank" rel="noopener noreferrer" className="mt-6 inline-block underline underline-offset-4 hover:text-accent-red">{t.photographyPage.fallbackLink}<span className="sr-only"> {t.common.opensInNewTab}</span></Link>
    </div>
  );
}
