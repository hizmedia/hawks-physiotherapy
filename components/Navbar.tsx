import Image from "next/image";
import Link from "next/link";
import Button from "@/components/Button";
import ThemeToggle from "@/components/ThemeToggle";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/90 backdrop-blur-[10px] backdrop-saturate-[140%]">
      <div className="mx-auto flex max-w-[1400px] items-center gap-4 px-6 py-3 sm:px-10">
        <Link href="/" className="flex flex-shrink-0 items-center gap-[10px]">
          <span className="relative block h-11 w-[120px]">
            <Image
              src="/hawkes/logo.png"
              alt="Hawkes Physiotherapy"
              width={1294}
              height={476}
              className="logo-light absolute inset-0 h-11 w-auto object-contain object-left"
            />
            <Image
              src="/hawkes/logo.png"
              alt="Hawkes Physiotherapy"
              width={1294}
              height={476}
              className="logo-dark absolute inset-0 h-11 w-auto object-contain object-left brightness-0 invert"
            />
          </span>
          <span className="hidden font-sans text-[13px] font-medium tracking-[0.02em] text-muted sm:inline">
            · Brand Guide
          </span>
        </Link>

        <div className="ml-auto flex flex-shrink-0 items-center gap-3">
          <Link
            href="/account/login"
            className="link-draw hidden font-sans text-[13px] text-muted transition-colors hover:text-foreground sm:inline"
          >
            Patient login
          </Link>
          <ThemeToggle />
          <Button
            href="/market-research"
            variant="gold"
            size="md"
            className="pulse-cta flex-shrink-0"
          >
            Market Research
            <span aria-hidden>&rarr;</span>
          </Button>
        </div>
      </div>
    </header>
  );
}
