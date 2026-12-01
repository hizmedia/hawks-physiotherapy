import type { Metadata } from "next";
import Image from "next/image";
import PortalHeader from "@/components/PortalHeader";
import PortalFooter from "@/components/PortalFooter";
import LoginForm from "@/components/LoginForm";
import { pageMeta } from "@/lib/meta";

export const metadata: Metadata = {
  ...pageMeta({
    title: "Patient sign in | Hawkes Physiotherapy",
    description: "Appointments, online physio, your exercise programme and secure messages with your physio, in one account. Demo.",
    path: "/account/login",
  }),
  robots: { index: false },
};

export default function PatientLoginPage() {
  return (
    <main className="flex flex-1 flex-col bg-background">
      <PortalHeader label="Patient account" />
      <div className="grid flex-1 min-[900px]:grid-cols-2">
        <div className="relative hidden min-h-[560px] overflow-hidden bg-primary min-[900px]:block">
          <Image src="/clinic-images/physio-treatment.jpg" alt="" fill priority sizes="50vw" className="object-cover opacity-55" />
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(37,43,76,0.2)_0%,rgba(37,43,76,0.9)_100%)]" />
          <div className="absolute inset-x-0 bottom-0 p-10">
            <p className="font-sans text-xs font-bold uppercase tracking-[0.2em] text-energy">Patient account</p>
            <h1 className="mt-3 max-w-md font-display text-6xl font-bold uppercase italic leading-[0.92] text-on-dark">Your rehab, in one place.</h1>
            <p className="mt-4 max-w-md font-sans text-sm leading-relaxed text-on-dark/85">Appointments, online physio, your exercise programme with videos, and secure messages with your physio, all in one account.</p>
          </div>
        </div>
        <div className="flex items-center justify-center px-6 py-16 sm:px-10">
          <div className="w-full max-w-sm">
            <p className="font-sans text-xs font-bold uppercase tracking-[0.2em] text-accent min-[900px]:hidden">Patient account</p>
            <h2 className="mt-2 font-display text-4xl font-bold uppercase text-foreground">Sign in</h2>
            <p className="mt-2 mb-8 font-sans text-sm text-muted">Appointments, online physio, your exercises and secure messages with your physio, all in one account.</p>
            <LoginForm variant="patient" />
          </div>
        </div>
      </div>
      <PortalFooter />
    </main>
  );
}
