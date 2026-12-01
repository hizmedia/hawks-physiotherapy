import { ogContentType, ogImage, ogSize } from "@/lib/og";

export const alt = "Hawkes Physiotherapy brand guide";
export const size = ogSize;
export const contentType = ogContentType;

export default async function Image() {
  return ogImage({
    kicker: "Brand guide",
    title: "Hawkes Physiotherapy",
    subtitle: "Colours, type, logo and components for the clinic's new website.",
    path: "/",
    photo: "physio-treatment.jpg",
  });
}
