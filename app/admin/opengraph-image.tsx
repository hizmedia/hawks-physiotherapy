import { ogContentType, ogImage, ogSize } from "@/lib/og";

export const alt = "Hawkes Physiotherapy staff portal demo";
export const size = ogSize;
export const contentType = ogContentType;

export default async function Image() {
  return ogImage({
    kicker: "Staff portal · demo",
    title: "Every upload, a blog post",
    subtitle: "New YouTube videos arrive as draft articles, ready to publish.",
    path: "/admin",
    photo: "exercise-video.jpg",
  });
}
