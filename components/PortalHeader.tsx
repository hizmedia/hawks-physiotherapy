import Image from "next/image";
import Link from "next/link";

export default function PortalHeader({ label, right }: { label: string; right?: React.ReactNode }) {
  return (
    <header className="sticky top-0 z-50 border-b border-on-dark/10 bg-primary">
      <div className="mx-auto flex max-w-[1400px] items-center gap-4 px-6 py-3 sm:px-10">
        <Link href="/" className="flex items-center gap-3" aria-label="Back to the Hawkes Physiotherapy brand guide">
          <Image src="/hawkes/logo.png" alt="Hawkes Physiotherapy" width={1294} height={476} className="h-auto w-28 brightness-0 invert" />
        </Link>
        <span className="hidden border-l border-on-dark/20 pl-4 font-sans text-[11px] font-bold uppercase tracking-[0.18em] text-energy sm:inline">
          {label}
        </span>
        <div className="ml-auto flex items-center gap-3">{right}</div>
      </div>
    </header>
  );
}
