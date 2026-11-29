import type { AboutSectionProps } from "../../types";
import { Accordion } from "../ui/Accordion";
import { Container } from "../ui/Container";
import { MonoText } from "../ui/MonoText";
import { SectionHeading } from "../ui/SectionHeading";
import { TiltedPhotoPair } from "../ui/TiltedPhotoPair";

export function AboutSection({
  id = "about",
  title,
  description,
  items,
  defaultOpenId,
  images,
  className = "",
}: AboutSectionProps) {
  return (
    <section
      id={id}
      aria-labelledby="about-heading"
      className={`bg-white pt-10 pb-16 lg:pt-12 lg:pb-24 ${className}`}
    >
      <Container>
        <div className="grid gap-14 lg:min-h-[540px] lg:grid-cols-[60fr_40fr] lg:gap-16">
          <div>
            <SectionHeading
              id="about-heading"
              title={title}
              as="h2"
              className="whitespace-nowrap"
            />
            <MonoText as="p" size="sm" className="mt-5">
              {description}
            </MonoText>
            <Accordion
              items={items}
              defaultOpenId={defaultOpenId}
              className="mt-14 max-w-[420px]"
            />
          </div>

          <div className="mx-auto w-full max-w-[360px] overflow-hidden sm:max-w-[400px] lg:ml-auto lg:max-w-[480px] lg:pt-20">
            <TiltedPhotoPair
              images={images}
              frameColor="#E6F4EA"
              blobColor="#34A853"
            />
          </div>
        </div>
      </Container>
    </section>
  );
}
