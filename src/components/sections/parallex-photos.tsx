import { cache } from "react";
import { photographs } from "@/content/photography";
import cloudinary from "cloudinary";
import Link from "next/link";
import PhotoGallery, { type Photograph } from "@/components/molecules/photo-gallery";

cloudinary.v2.config({
  cloud_name: process.env.CLOUD_NAME,
  api_key: process.env.API_KEY,
  api_secret: process.env.API_SECRET,
  secure: true,
});

const getPhotos = cache(async (): Promise<Photograph[]> => {
  if (!process.env.CLOUD_NAME || !process.env.API_KEY || !process.env.API_SECRET) return photographs;
  try {
    const result = await cloudinary.v2.api.resources({
      resource_type: "image", type: "upload", prefix: "uploaded/Portfolio/",
      max_results: 36, context: true, timeout: 10000,
    });
    return result.resources.filter((photo: { secure_url?: string }) => photo.secure_url?.startsWith("https://res.cloudinary.com/")).map((photo: { asset_id: string; secure_url: string; context?: { custom?: { alt?: string; caption?: string } } }, i: number) => ({
      id: photo.asset_id,
      url: photo.secure_url,
      alt: photo.context?.custom?.alt || `Photograph ${i + 1} by Sulav Baral`,
      caption: photo.context?.custom?.caption || "",
    }));
  } catch {
    console.warn("Cloudinary gallery unavailable; showing the local photo collection.");
    return photographs;
  }
});

export async function Photos() {
  const remotePhotos = await getPhotos();
  const photos = remotePhotos.length ? remotePhotos : photographs;
  if (photos.length) return <PhotoGallery photos={photos} />;
  return (
    <div className="border rounded-xl py-14 px-6 md:py-20 text-center bg-secondary/20">
      <p className="sub-section-title-typography">Find my photographs on Instagram</p>
      <p className="section-p-typography max-w-lg mx-auto mt-3">The gallery isn&apos;t available here right now. You can still browse my photographs and recent trips on Instagram.</p>
      <Link href="https://www.instagram.com/sulav_baral_58/" target="_blank" rel="noopener noreferrer" className="mt-6 inline-block underline underline-offset-4 hover:text-accent-red">View photographs ↗<span className="sr-only"> (opens in a new tab)</span></Link>
    </div>
  );
}
