import type { Metadata } from "next";
import Link from "next/link";
import PortalHeader from "@/components/PortalHeader";
import AdminDashboard from "@/components/AdminDashboard";
import { pageMeta } from "@/lib/meta";

export const metadata: Metadata = {
  ...pageMeta({
    title: "Staff portal | Hawkes Physiotherapy",
    description: "Demo staff portal: diary for Talke and Stoke, online physio, inbox, patients, prices, YouTube to blog and an access log.",
    path: "/admin",
  }),
  robots: { index: false },
};

export default function AdminPage() {
  return (
    <main className="flex-1 bg-surface">
      <PortalHeader
        label="Staff portal"
        right={
          <>
            <span className="hidden font-sans text-xs text-on-dark/70 sm:inline">Demo with sample data</span>
            <Link href="/admin/login" className="rounded-full border border-on-dark/40 px-4 py-2 font-sans text-xs font-bold uppercase tracking-[0.06em] text-on-dark transition-colors hover:border-energy hover:text-energy">
              Sign out
            </Link>
          </>
        }
      />
      <AdminDashboard />
    </main>
  );
}
