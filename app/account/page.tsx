import type { Metadata } from "next";
import Link from "next/link";
import PortalHeader from "@/components/PortalHeader";
import PortalFooter from "@/components/PortalFooter";
import PatientDashboard from "@/components/PatientDashboard";
import { pageMeta } from "@/lib/meta";

export const metadata: Metadata = {
  ...pageMeta({
    title: "Your account | Hawkes Physiotherapy",
    description: "Demo patient account: appointments, online physio, an exercise programme with videos, messages, documents and payments.",
    path: "/account",
  }),
  robots: { index: false },
};

export default function AccountPage() {
  return (
    <main className="flex-1 bg-surface">
      <PortalHeader
        label="Patient account"
        right={
          <Link href="/account/login" className="rounded-full border border-on-dark/40 px-4 py-2 font-sans text-xs font-bold uppercase tracking-[0.06em] text-on-dark transition-colors hover:border-energy hover:text-energy">
            Sign out
          </Link>
        }
      />
      <div className="border-b border-border bg-energy/25">
        <p className="mx-auto max-w-[1400px] px-6 py-2 font-sans text-xs text-foreground sm:px-10">
          Demo account with sample data. The patient is fictional and no real records are shown.
        </p>
      </div>
      <PatientDashboard />
      <PortalFooter />
    </main>
  );
}
