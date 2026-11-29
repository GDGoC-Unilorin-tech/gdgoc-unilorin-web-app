import { UnderConstruction } from "../ui/UnderConstruction";
import type { ProjectsPlaceholderProps } from "../../types";

export function ProjectsPlaceholder({
  label,
  className = "",
}: ProjectsPlaceholderProps) {
  return (
    <section id="projects" aria-label="Projects" className={className}>
      {/* Replace with the real Projects section when it is designed. */}
      <UnderConstruction label={label} rounded={0} />
    </section>
  );
}
