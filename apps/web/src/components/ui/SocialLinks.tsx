const socialLinks = [
  {
    name: "X",
    href: "https://x.com/gdgoc_unilorin",
    path: "M18.9 2h3.68L14.5 11.1 24 22h-7.45l-5.84-6.8L4.1 22H.4l8.75-10L0 2h7.64l5.28 6.22L18.9 2Zm-1.3 18h2.04L6.5 3.9H4.31L17.6 20Z",
  },
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/company/gdg-on-campus-university-of-ilorin",
    path: "M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.35V9h3.414v1.561h.049c.476-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286ZM5.337 7.433a2.062 2.062 0 1 1 0-4.124 2.062 2.062 0 0 1 0 4.124Zm1.782 13.019H3.555V9h3.564v11.452ZM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003Z",
  },
  {
    name: "Instagram",
    href: "https://www.instagram.com/gdgoc_unilorin/",
    path: "M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5Zm0 2A3 3 0 0 0 4 7v10a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3V7a3 3 0 0 0-3-3H7Zm5 3a5 5 0 1 1 0 10 5 5 0 0 1 0-10Zm0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6Zm5.5-3.25a1.25 1.25 0 1 1 0 2.5 1.25 1.25 0 0 1 0-2.5Z",
  },
] as const;

export interface SocialLinksProps {
  variant?: "footer" | "rail";
  className?: string;
}

export function SocialLinks({
  variant = "footer",
  className = "",
}: SocialLinksProps) {
  const isRail = variant === "rail";

  return (
    <nav
      aria-label="Social media"
      className={`flex ${isRail ? "flex-col gap-2" : "flex-row gap-4"} ${className}`}
    >
      {socialLinks.map(({ name, href, path }) => (
        <a
          key={name}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`GDGOC Unilorin on ${name}`}
          className={`grid place-items-center bg-white text-[#202124] shadow-[0_8px_20px_rgba(0,0,0,0.12)] transition-transform duration-200 hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-google-blue ${
            isRail ? "size-11 rounded-xl" : "size-16 rounded-2xl"
          }`}
        >
          <svg
            aria-hidden="true"
            focusable="false"
            viewBox="0 0 24 24"
            className={isRail ? "size-5" : "size-7"}
            fill="currentColor"
          >
            <path d={path} />
          </svg>
        </a>
      ))}
    </nav>
  );
}
