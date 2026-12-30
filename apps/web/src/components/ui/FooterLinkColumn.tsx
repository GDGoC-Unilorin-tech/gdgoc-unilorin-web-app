import type { FooterLinkColumnProps } from "../../types";
export function FooterLinkColumn({
  id,
  heading,
  links,
  headingMaxWidth,
  className = "",
}: FooterLinkColumnProps) {
  return (
    <nav aria-labelledby={`footer-${id}-heading`} className={className}>
      <h2
        id={`footer-${id}-heading`}
        className="font-heading text-[15px] font-bold leading-[1.35] text-[#F1F3F4]"
        style={headingMaxWidth ? { maxWidth: headingMaxWidth } : undefined}
      >
        {heading}
      </h2>
      <ul
        role="list"
        className="mt-[14px] flex list-none flex-col gap-[11px] p-0"
      >
        {links.map((link) => {
          const isExternal = link.href.startsWith("http");

          return (
            <li key={`${link.label}-${link.href}`}>
              <a
                href={link.href}
                target={isExternal ? "_blank" : undefined}
                rel={isExternal ? "noopener noreferrer" : undefined}
                className="underline-from-center rounded-sm font-mono text-[15px] font-normal leading-[1.3] text-[#BDC1C6] transition-colors duration-150 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-white"
              >
                {link.label}
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
