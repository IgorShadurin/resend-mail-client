const MONTHS = [
  "JAN", "FEB", "MAR", "APR", "MAY", "JUN",
  "JUL", "AUG", "SEP", "OCT", "NOV", "DEC",
];

type PostmarkProps = {
  date: string;
  domain: string;
  direction: "received" | "sent";
};

/**
 * The one loud element on the page: a franking mark ringed with the domain
 * that handled the message and struck with the date it moved.
 */
export function Postmark({ date, domain, direction }: PostmarkProps) {
  const parsed = new Date(date);
  const valid = !Number.isNaN(parsed.getTime());
  const day = valid ? String(parsed.getDate()).padStart(2, "0") : "--";
  const month = valid ? MONTHS[parsed.getMonth()] : "---";
  const year = valid ? String(parsed.getFullYear()) : "----";
  const ring = domain.toUpperCase();

  return (
    <svg
      viewBox="0 0 100 100"
      className="size-20 shrink-0 -rotate-6 text-post opacity-90 sm:size-24 md:size-[112px]"
      role="img"
      aria-label={`${direction} ${day} ${month} ${year} via ${domain}`}
    >
      <defs>
        <path id="postmark-upper" d="M 50 50 m -37 0 a 37 37 0 1 1 74 0" fill="none" />
        <path id="postmark-lower" d="M 50 50 m -30 0 a 30 30 0 1 0 60 0" fill="none" />
      </defs>
      <circle cx="50" cy="50" r="45.5" fill="none" stroke="currentColor" strokeWidth="1.6" />
      <circle cx="50" cy="50" r="41" fill="none" stroke="currentColor" strokeWidth="0.7" />
      <text
        fontFamily="var(--font-mono)"
        fontSize="8.5"
        letterSpacing="1.1"
        fill="currentColor"
      >
        <textPath href="#postmark-upper" startOffset="50%" textAnchor="middle">
          {ring}
        </textPath>
      </text>
      <text
        fontFamily="var(--font-mono)"
        fontSize="7"
        letterSpacing="1.6"
        fill="currentColor"
      >
        <textPath href="#postmark-lower" startOffset="50%" textAnchor="middle">
          {direction === "sent" ? "DISPATCHED" : "RECEIVED"}
        </textPath>
      </text>
      <line x1="16" y1="41" x2="84" y2="41" stroke="currentColor" strokeWidth="0.7" />
      <line x1="16" y1="62" x2="84" y2="62" stroke="currentColor" strokeWidth="0.7" />
      <text
        x="50"
        y="55.5"
        textAnchor="middle"
        fontFamily="var(--font-mono)"
        fontSize="15"
        letterSpacing="0.5"
        fill="currentColor"
      >
        {day} {month}
      </text>
      <text
        x="50"
        y="70.5"
        textAnchor="middle"
        fontFamily="var(--font-mono)"
        fontSize="7"
        letterSpacing="1.4"
        fill="currentColor"
      >
        {year}
      </text>
    </svg>
  );
}
