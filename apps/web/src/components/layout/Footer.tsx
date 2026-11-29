import type { FooterProps } from "../../types";
import { Container } from "../ui/Container";
import { FitWordmark } from "../ui/FitWordmark";
import { FooterLinkColumn } from "../ui/FooterLinkColumn";
import { SocialLinks } from "../ui/SocialLinks";

export function Footer({
  logoSrc,
  logoAlt,
  columns,
  wordmark,
  wordmarkFont = "var(--font-lilita-one), 'Lilita One', sans-serif",
  className = "",
}: FooterProps) {
  return (
    <footer
      id="site-footer"
      className={`bg-footer pt-12 pb-8 min-[1024px]:pt-16 min-[1024px]:pb-10 ${className}`}
    >
      <Container className="!max-w-[1264px]">
        <div className="grid grid-cols-1 gap-y-9 sm:grid-cols-2 sm:gap-x-8 sm:gap-y-10 min-[1024px]:grid-cols-[282fr_268fr_390fr_260fr] min-[1024px]:gap-0">
          <a
            href="#"
            aria-label="GDGOC University of Ilorin, back to top"
            className="w-fit sm:col-span-2 min-[1024px]:col-span-1"
          >
            <img
              src={logoSrc}
              alt={logoAlt}
              width={200}
              height={98}
              loading="lazy"
              decoding="async"
              className="h-auto w-[160px] min-[640px]:w-[200px]"
            />
          </a>
          {columns.map((column) => (
            <FooterLinkColumn key={column.id} {...column} />
          ))}
        </div>
        <SocialLinks
          variant="footer"
          className="mt-16 justify-center min-[640px]:mt-24"
        />
        <FitWordmark
          text={wordmark}
          widthRatio={0.92}
          fontFamily={wordmarkFont}
          className="mt-8 min-[640px]:mt-12"
        />
      </Container>
    </footer>
  );
}
