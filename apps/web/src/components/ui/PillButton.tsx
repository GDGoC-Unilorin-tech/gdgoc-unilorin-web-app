import type { PillButtonProps } from "../../types";

export function PillButton({
  label,
  icon,
  onClick,
  ariaLabel,
  ariaHasPopup,
  className = "",
}: PillButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={ariaLabel}
      aria-haspopup={ariaHasPopup}
      className={`inline-flex h-[30px] items-center gap-1.5 rounded-full bg-white px-3 pl-[10px] font-sans text-[13px] font-normal text-ink shadow-[0_1px_3px_rgba(0,0,0,0.12)] transition-colors duration-150 hover:bg-[#F1F3F4] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink ${className}`}
    >
      {icon && <span aria-hidden="true">{icon}</span>}
      <span>{label}</span>
    </button>
  );
}
