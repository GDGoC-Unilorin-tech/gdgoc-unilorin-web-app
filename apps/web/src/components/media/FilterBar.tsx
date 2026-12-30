import Link from "next/link";
import {
  buildFilterHref,
  type FilterOptions,
  type FilterSelection,
} from "../../lib/media/filters";

type FilterBarProps = {
  basePath: string;
  options: FilterOptions;
  selection: FilterSelection;
};

type Chip = { label: string; selection: FilterSelection; active: boolean };

function ChipGroup({
  label,
  chips,
  basePath,
}: {
  label: string;
  chips: Chip[];
  basePath: string;
}) {
  return (
    <div>
      <p className="font-mono text-xs uppercase text-neutral-600">{label}</p>
      <ul className="mt-2 flex flex-wrap gap-2">
        {chips.map((chip) => (
          <li key={chip.label}>
            <Link
              href={buildFilterHref(basePath, chip.selection)}
              replace
              scroll={false}
              aria-current={chip.active ? "true" : undefined}
              className={`block rounded-full border px-4 py-1.5 text-sm text-ink transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-google-blue ${
                chip.active
                  ? "theme-light-card border-google-yellow bg-google-yellow"
                  : "media-outline border-ink hover:bg-black/5"
              }`}
            >
              {chip.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function FilterBar({ basePath, options, selection }: FilterBarProps) {
  const yearChips: Chip[] = [
    {
      label: "All years",
      selection: { ...selection, year: undefined },
      active: selection.year === undefined,
    },
    ...options.years.map((year) => ({
      label: String(year),
      selection: { ...selection, year },
      active: selection.year === year,
    })),
  ];

  const programmeChips: Chip[] = [
    {
      label: "All programmes",
      selection: { ...selection, programme: undefined },
      active: selection.programme === undefined,
    },
    ...options.programmes.map((programme) => ({
      label: programme.name,
      selection: { ...selection, programme: programme.slug },
      active: selection.programme === programme.slug,
    })),
  ];

  return (
    <div className="flex flex-col gap-5">
      <ChipGroup label="Year" chips={yearChips} basePath={basePath} />
      <ChipGroup label="Programme" chips={programmeChips} basePath={basePath} />
    </div>
  );
}
