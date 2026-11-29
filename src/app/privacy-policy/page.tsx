import type { Metadata } from "next";
import { company } from "@/data/company";

export const metadata: Metadata = { title: "Privacy Policy" };

export default function PrivacyPolicyPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-4">
      <h1 className="font-heading text-3xl font-bold text-[#222522]">Privacy Policy</h1>
      <p className="text-sm text-[#77766F] leading-relaxed">
        {company.legalName} respects your privacy. Any contact details shared via phone, email, or WhatsApp are used solely to respond to your printing enquiries.
      </p>
    </div>
  );
}
