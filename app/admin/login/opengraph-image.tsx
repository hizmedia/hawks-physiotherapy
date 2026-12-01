import { ogContentType, ogImage, ogSize } from "@/lib/og";

export const alt = "Hawkes Physiotherapy staff sign in";
export const size = ogSize;
export const contentType = ogContentType;

export default async function Image() {
  return ogImage({
    kicker: "Staff portal",
    title: "Both clinics, one screen",
    subtitle: "Diary, online physio, messages, prices and YouTube to blog.",
    path: "/admin/login",
    photo: "sports-massage.jpg",
  });
}
