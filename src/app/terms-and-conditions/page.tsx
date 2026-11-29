import type { Metadata } from "next";
import { company } from "@/data/company";

export const metadata: Metadata = { title: "Terms & Conditions" };

export default function TermsPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-4">
      <h1 className="font-heading text-3xl font-bold text-[#222522]">Terms &amp; Conditions</h1>
      <p className="text-sm text-[#77766F] leading-relaxed">
        All printing and job-work orders with {company.legalName} are subject to artwork proof approval and agreed delivery schedules.
      </p>
    </div>
  );
}
