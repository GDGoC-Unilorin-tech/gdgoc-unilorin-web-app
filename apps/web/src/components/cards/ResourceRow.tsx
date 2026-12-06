import { ExternalLink } from "lucide-react";
import { IconCircle } from "../ui/IconCircle";
import { MonoText } from "../ui/MonoText";
import type { ResourceRowProps } from "../../types";

export function ResourceRow({
  id,
  label,
  title,
  description,
  icon,
  color,
  href,
  index,
  className = "",
  style,
}: ResourceRowProps) {
  const isExternal = /^https?:\/\//.test(href);

  return (
    <li
      className={`border-b border-[rgba(17,17,17,0.14)] ${className}`}
      style={style}
    >
      <div className="group relative grid min-h-[96px] grid-cols-[38px_44px_minmax(0,1fr)_auto] items-center gap-0 px-2 py-[18px] pl-4 transition-colors duration-150 hover:bg-[rgba(17,17,17,0.03)] focus-within:bg-[rgba(17,17,17,0.03)] focus-within:outline focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-[#111111] motion-reduce:transition-none max-[639px]:grid-cols-[44px_minmax(0,1fr)_auto] md:min-h-[122px] md:grid-cols-[38px_56px_minmax(0,1fr)_auto] md:px-3 md:py-0 md:pl-[23px]">
        <MonoText
          as="span"
          size="xs"
          aria-hidden="true"
          className="leading-none text-neutral-700 max-[639px]:hidden"
          style={{ fontSize: 9, lineHeight: 1 }}
        >
          {String(index + 1).padStart(2, "0")}
        </MonoText>

        <IconCircle
          icon={icon}
          color={color}
          size={44}
          iconSize={20}
          className="md:!hidden"
        />
        <IconCircle
          icon={icon}
          color={color}
          size={56}
          iconSize={24}
          className="hidden md:!inline-flex"
        />

        <div className="min-w-0 py-0 pl-4 pr-3 md:pl-[22px] md:pr-6">
          <MonoText
            as="p"
            size="xs"
            className="m-0 uppercase tracking-[0.06em] text-neutral-700"
            style={{ fontSize: 11, lineHeight: "14px" }}
          >
            {label}
          </MonoText>
          <h3
            id={`resource-${id}-title`}
            className="mt-2 font-heading text-[17px] font-medium leading-[26px] tracking-normal text-ink md:text-[18px]"
          >
            <a
              href={href}
              target={isExternal ? "_blank" : undefined}
              rel={isExternal ? "noopener noreferrer" : undefined}
              className="after:absolute after:inset-0 after:content-[''] focus-visible:outline-none"
            >
              {title}
              {isExternal ? (
                <span className="sr-only"> (opens in a new tab)</span>
              ) : null}
            </a>
          </h3>
          <p className="mt-1.5 font-mono text-xs leading-[18px] text-neutral-700">
            {description}
          </p>
        </div>

        <ExternalLink
          aria-hidden="true"
          focusable="false"
          size={20}
          strokeWidth={1.5}
          className="pointer-events-none h-[18px] w-[18px] shrink-0 text-ink transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-focus-within:translate-x-0.5 group-focus-within:-translate-y-0.5 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0 motion-reduce:group-hover:translate-y-0 motion-reduce:group-focus-within:translate-x-0 motion-reduce:group-focus-within:translate-y-0 md:h-5 md:w-5"
        />
      </div>
    </li>
  );
}
