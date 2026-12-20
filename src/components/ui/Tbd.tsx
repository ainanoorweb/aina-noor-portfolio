import { IS_PROD } from "@/content/site";

/** Visible [[TBD]] marker in development; renders nothing in production. Listed in TODO-CONTENT.md. */
export default function Tbd({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  if (IS_PROD) return null;
  return (
    <span className={`mono mono-sm inline-block border border-dashed border-vermilion text-vermilion-deep px-2 py-1 ${className}`}>
      [[TBD: {children}]]
    </span>
  );
}
