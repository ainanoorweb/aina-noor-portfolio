"use client";
import Link from "next/link";
import { track } from "@/lib/analytics";

export default function PosterLink({ slug, children, className = "" }: { slug: string; children: React.ReactNode; className?: string; label?: string }) {
  return (
    <Link
      href={`/work/${slug}/`}
      className={className}
      data-cursor="VIEW CASE"
      onClick={() => track("case_study_open", { slug })}
    >
      {children}
    </Link>
  );
}
