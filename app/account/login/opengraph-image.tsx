import { ogContentType, ogImage, ogSize } from "@/lib/og";

export const alt = "Hawkes Physiotherapy patient sign in";
export const size = ogSize;
export const contentType = ogContentType;

export default async function Image() {
  return ogImage({
    kicker: "Patient account",
    title: "Your rehab, in one place",
    subtitle: "Appointments, online physio, your exercise videos and messages.",
    path: "/account/login",
    photo: "physio-treatment.jpg",
  });
}
