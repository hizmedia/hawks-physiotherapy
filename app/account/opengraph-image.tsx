import { ogContentType, ogImage, ogSize } from "@/lib/og";

export const alt = "Hawkes Physiotherapy patient account demo";
export const size = ogSize;
export const contentType = ogContentType;

export default async function Image() {
  return ogImage({
    kicker: "Patient account · demo",
    title: "Your exercise programme",
    subtitle: "Every exercise linked to its video, ticked off day by day.",
    path: "/account",
    photo: "knee-assessment.jpg",
  });
}
