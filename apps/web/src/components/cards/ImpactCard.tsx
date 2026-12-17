import { ImpactVisual } from "./ImpactVisual";
import { MonoText } from "../ui/MonoText";
import type { ImpactCardProps } from "../../types";

export function ImpactCard(props: ImpactCardProps) {
  const { label, text, tone, index, total, className = "" } = props;
  const cardNumber = String(index + 1).padStart(2, "0");
  const totalNumber = String(total).padStart(2, "0");
  const visualProps = props.image
    ? {
        image: props.image,
        objectPosition: props.objectPosition,
        shape: props.shape,
        tone,
      }
    : { icon: props.icon, shape: props.shape, tone };

  return (
    <article
      className={`theme-dark-card flex w-full flex-col bg-white ${className}`}
      style={{
        height: "calc(540 * var(--cu))",
        borderRadius: "calc(30 * var(--cu))",
        padding: "calc(27 * var(--cu))",
        boxShadow: "0 20px 40px rgba(17,17,17,0.06)",
      }}
    >
      <div className="flex h-full flex-col transition-transform duration-200 group-hover:[transform:translateY(calc(-6*var(--cu)))] motion-reduce:transition-none motion-reduce:group-hover:[transform:none]">
        <ImpactVisual {...visualProps} />
        <h3
          className="mt-[calc(24*var(--cu))] font-heading font-medium leading-[1.25] tracking-[-0.01em] text-ink text-balance"
          style={{ fontSize: "calc(26 * var(--cu))" }}
        >
          {text}
        </h3>
        <footer className="mt-auto flex items-end justify-between gap-3">
          <MonoText
            as="p"
            className="m-0 uppercase leading-none tracking-[0.08em] text-[#3C4043]"
            style={{ fontSize: "calc(13 * var(--cu))" }}
          >
            {label}
          </MonoText>
          <MonoText
            as="p"
            aria-hidden="true"
            className="m-0 shrink-0 leading-none text-[#5F6368]"
            style={{ fontSize: "calc(13 * var(--cu))" }}
          >
            {cardNumber} / {totalNumber}
          </MonoText>
        </footer>
      </div>
    </article>
  );
}
