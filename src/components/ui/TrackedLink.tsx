"use client";
import { track, type AnalyticsEvent } from "@/lib/analytics";

type Props = React.AnchorHTMLAttributes<HTMLAnchorElement> & {
  event: AnalyticsEvent;
  params?: Record<string, unknown>;
  external?: boolean;
};

/** Plain anchor that fires an analytics event (no-op until GA is configured). */
export default function TrackedLink({ event, params, external, onClick, children, ...rest }: Props) {
  return (
    <a
      {...rest}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      onClick={(e) => {
        track(event, params);
        onClick?.(e);
      }}
    >
      {children}
      {external ? <span className="sr-only"> (opens in a new tab)</span> : null}
    </a>
  );
}
