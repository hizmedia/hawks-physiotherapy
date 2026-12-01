import { ogContentType, ogImage, ogSize } from "@/lib/og";
import { SERVICES, getService } from "@/lib/services";

export const alt = "Service at Hawkes Physiotherapy";
export const size = ogSize;
export const contentType = ogContentType;

export function generateStaticParams() {
  return SERVICES.map((s) => ({ slug: s.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const s = getService(slug) ?? SERVICES[0];
  return ogImage({
    kicker: `${s.category} · ${s.cardPrice} · Book online`,
    title: s.title,
    subtitle: "Talke, Stoke or online, booked in a few taps. Evenings six days a week.",
    path: `/services/${s.slug}`,
    photo: s.image.split("/").pop(),
  });
}
