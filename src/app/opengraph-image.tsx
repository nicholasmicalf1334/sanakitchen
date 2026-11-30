import { ogSize, shareImage } from "@/lib/og";

export const alt = "Sana Kitchen: quality cookware, healthier cooking";
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return shareImage({ title: "The art of healthier cooking", subtitle: "Free from PTFE & PFAS" });
}
