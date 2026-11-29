import Link from "next/link";

export default function NotFound() {
  return (
    <div className="max-w-2xl mx-auto px-4 py-24 text-center space-y-5">
      <p className="font-mono text-xs font-bold uppercase tracking-widest text-[#B77B5B]">
        404 — PAGE NOT FOUND
      </p>
      <h1 className="font-heading text-4xl font-bold text-[#222522]">
        This Sheet Didn&apos;t Make It to Press.
      </h1>
      <p className="text-sm text-[#77766F]">
        The page you are looking for may have moved or does not exist.
      </p>
      <div className="flex flex-wrap justify-center gap-3 pt-2">
        <Link href="/" className="bg-[#343B35] text-[#F4F0E7] px-5 py-2.5 text-sm font-semibold rounded-sm">
          Back to Home
        </Link>
        <Link href="/services" className="border border-[#343B35] text-[#343B35] px-5 py-2.5 text-sm font-semibold rounded-sm">
          Explore Services
        </Link>
      </div>
    </div>
  );
}
