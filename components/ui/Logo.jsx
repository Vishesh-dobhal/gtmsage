// GTM Sage mark: a bold leaf-"G" glyph + chunky wordmark (echoes Manychat's wordmark/glyph pair).
export function LogoMark({ className = "h-8 w-8" }) {
  return (
    <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
      <path
        d="M20 3C10.6 3 3 10.6 3 20s7.6 17 17 17c8.3 0 15.2-5.9 16.7-13.7a1.7 1.7 0 0 0-1.7-2H22.5a1.7 1.7 0 0 0-1.7 1.7v1.2c0 .9.8 1.7 1.7 1.7h6.2C27.3 30 24 32 20 32c-6.6 0-12-5.4-12-12S13.4 8 20 8c3.3 0 6.3 1.4 8.5 3.5.7.7 1.8.7 2.5 0l1.6-1.6c.7-.7.7-1.8 0-2.5A16.9 16.9 0 0 0 20 3Z"
        fill="currentColor"
      />
      <path
        d="M30 5c1 5-1 9-5 11 .2-4.4 2-8.4 5-11Z"
        fill="currentColor"
        opacity=".55"
      />
    </svg>
  );
}

export default function Logo({ className = "", markClass = "h-8 w-8" }) {
  return (
    <span className={`inline-flex items-center gap-0.5 ${className}`} role="img" aria-label="GTM Sage">
      <LogoMark className={markClass} />
      <span aria-hidden="true" className="font-brand text-[1.65rem] font-extrabold leading-none tracking-[-0.04em]">
        TM Sage
      </span>
    </span>
  );
}
