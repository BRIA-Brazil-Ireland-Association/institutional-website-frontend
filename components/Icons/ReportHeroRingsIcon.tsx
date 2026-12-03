export default function ReportHeroRingsIcon({
  className = "size-6",
}: {
  className?: string;
}) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      preserveAspectRatio="xMidYMid slice"
      viewBox="0 0 1920 1080"
    >
      <defs>
        <linearGradient
          gradientUnits="userSpaceOnUse"
          id="report-ring-hero"
          x1="813"
          x2="2066"
          y1="734"
          y2="513"
        >
          <stop offset="0" stopColor="#fff" stopOpacity="0" />
          <stop offset=".36" stopColor="#fff" stopOpacity=".16" />
          <stop offset=".6" stopColor="#fff" stopOpacity=".16" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
      </defs>
      <g transform="translate(120 0)">
        <g
          className="animate-report-drift-1 motion-reduce:animate-none"
          fill="none"
          stroke="#fff"
          strokeWidth="160"
        >
          <circle cx="1840" cy="380" r="780" strokeOpacity=".06" />
          <circle cx="1550" cy="1250" r="900" strokeOpacity=".06" />
        </g>
        <path
          className="animate-report-drift-2 motion-reduce:animate-none"
          d="M704,942 A900,900 0 0 1 2066,513"
          fill="none"
          stroke="url(#report-ring-hero)"
          strokeWidth="160"
        />
      </g>
    </svg>
  );
}
