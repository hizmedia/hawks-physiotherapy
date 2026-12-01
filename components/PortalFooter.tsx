import Image from "next/image";
import Link from "next/link";
import { PHONE } from "@/lib/services";

export default function PortalFooter() {
  return (
    <footer className="bg-primary">
      <div className="mx-auto flex max-w-[1400px] flex-col gap-4 px-6 py-8 font-sans text-xs text-on-dark/70 sm:flex-row sm:items-center sm:justify-between sm:px-10">
        <Link href="/" aria-label="Hawkes Physiotherapy brand guide">
          <Image src="/hawkes/logo.png" alt="Hawkes Physiotherapy" width={1294} height={476} className="h-auto w-28 brightness-0 invert" />
        </Link>
        <p>113 Chester Road, Talke ST7 1SB · Samien Fitness, 38 Yeaman Street, Stoke ST4 4AP</p>
        <div className="flex items-center gap-5">
          <Link href="/account/login" className="link-draw hover:text-on-dark">Patient login</Link>
          <a href={`tel:${PHONE.tel}`} className="font-bold text-on-dark hover:text-energy">{PHONE.display}</a>
        </div>
      </div>
    </footer>
  );
}
