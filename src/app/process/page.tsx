import type { Metadata } from "next";
import { processStages } from "@/data/catalog";

export const metadata: Metadata = {
  title: "Printing Process",
  description: "Illustrative printing workflow at Durga Printing Press: Requirement, Pre-Press, Press, and Finishing.",
};

export default function ProcessPage() {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-8">
      <div className="border-b border-[#E4DED2] pb-6">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#B77B5B]">WORKFLOW (ILLUSTRATIVE)</p>
        <h1 className="font-heading text-3xl sm:text-4xl font-bold text-[#222522] mt-2">
          Our Printing Process
        </h1>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        {processStages.map((st) => (
          <div key={st.step} className="bg-[#FFFFFF] border border-[#E4DED2] p-6 rounded-sm">
            <span className="font-mono text-xs font-bold text-[#B77B5B]">STAGE 0{st.step}</span>
            <h2 className="font-heading text-xl font-bold text-[#222522] mt-2">{st.title}</h2>
            <p className="text-sm text-[#77766F] mt-2 leading-relaxed">{st.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
