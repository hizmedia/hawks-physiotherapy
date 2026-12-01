import { ogContentType, ogImage, ogSize } from "@/lib/og";

export const alt = "Market research and audit for Hawkes Physiotherapy";
export const size = ogSize;
export const contentType = ogContentType;

export default async function Image() {
  return ogImage({
    kicker: "Market research & audit",
    title: "Back in the game online",
    subtitle: "SEO audit, local competitors, online booking and a YouTube-powered blog.",
    path: "/market-research",
    photo: "exercise-video.jpg",
  });
}
