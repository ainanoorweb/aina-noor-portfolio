import type { Tag as TagType } from "@/content/types";

export default function Tag({ tag, className = "" }: { tag?: TagType; className?: string }) {
  if (!tag) return null;
  if (tag === "verified")
    return (
      <span className={`tag ${className}`} title="Backed by a platform screenshot">
        <span className="tag-dot" aria-hidden="true" /> Verified
      </span>
    );
  return (
    <span className={`tag opacity-80 ${className}`} title="Aina's own figure, no screenshot yet">
      As reported
    </span>
  );
}
