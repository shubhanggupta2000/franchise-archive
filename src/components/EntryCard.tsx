import type { Entry } from "../data/types";
import { getSigilUrl } from "./EntrySigil";

interface Props {
  entry: Entry;
  accent: string;
  displayOrder: number;
  onClick?: () => void;
  expanded?: boolean;
  franchiseId?: string;
}

function isEntryUpcoming(entry: Entry): boolean {
  if (entry.status !== "upcoming") return false;
  if (!entry.releaseDate) return true;

  const now = new Date();
  const today = [
    now.getFullYear(),
    String(now.getMonth() + 1).padStart(2, "0"),
    String(now.getDate()).padStart(2, "0"),
  ].join("-");

  return entry.releaseDate >= today;
}

export default function EntryCard({
  entry,
  accent,
  displayOrder,
  onClick,
  expanded,
  franchiseId,
}: Props) {
  const sigil = getSigilUrl(
    [entry.series, entry.title],
    undefined,
    franchiseId,
  );
  const isWideSigil =
    (franchiseId === "mcu" &&
      (entry.series === "What If...?" || entry.title.startsWith("What If...?"))) ||
    (franchiseId === "dceu" &&
      (entry.title === "The Batman" || entry.title.startsWith("Wonder Woman")));
  const isLightDceuSigil =
    franchiseId === "dceu" &&
    entry.title === "Batman v Superman: Dawn of Justice";
  const content = (
    <>
      <div className="flex w-12 shrink-0 flex-col items-center border-r border-dashed border-ink/25 pr-3 sm:w-16">
        <span className="font-mono text-[10px] uppercase tracking-wide text-ink/45">
          No.
        </span>
        <span className="font-display text-3xl leading-none text-ink sm:text-4xl">
          {String(displayOrder).padStart(2, "0")}
        </span>
      </div>
      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-2">
          <span
            className="rounded-sm px-1.5 py-0.5 font-mono text-[10px] uppercase tracking-wide text-paper"
            style={{ backgroundColor: accent }}
          >
            {entry.type}
          </span>
          <span className="font-mono text-[11px] text-ink/55">
            {entry.dateLabel}
          </span>
          {isEntryUpcoming(entry) && (
            <span className="rounded-sm border border-ink/30 px-1.5 py-0.5 font-mono text-[10px] uppercase tracking-wide text-ink/60">
              Upcoming
            </span>
          )}
        </div>
        <h3 className="mt-1 font-display text-xl leading-tight tracking-wide uppercase sm:text-2xl">
          {entry.title}
        </h3>
        <p className="mt-1 font-mono text-[11px] uppercase tracking-wide text-ink/50">
          {entry.saga}
        </p>
        <p className="mt-2 font-body text-sm leading-relaxed text-ink/85">
          {entry.synopsis}
        </p>
        {entry.note && (
          <p className="mt-2 font-body text-xs italic text-ink/55">
            {entry.note}
          </p>
        )}
      </div>
      {sigil && (
        <div
          className={`flex shrink-0 items-center justify-center ${isWideSigil ? "w-20 sm:w-28" : "w-14 sm:w-20"}`}
        >
          <img
            src={sigil}
            alt=""
            aria-hidden="true"
            className={`max-h-14 max-w-full object-contain sm:max-h-20${isLightDceuSigil ? " brightness-0" : ""}`}
          />
        </div>
      )}
    </>
  );

  const className =
    "paper-grain relative flex w-full gap-4 rounded-sm bg-paper p-4 text-left text-ink shadow-[0_6px_18px_rgba(0,0,0,0.25)] sm:p-5";

  return (
    <article
      className={`${className}${onClick ? " cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-bright" : ""}`}
      onClick={onClick}
      onKeyDown={
        onClick
          ? (event) => {
              if (event.key === "Enter" || event.key === " ") {
                event.preventDefault();
                onClick();
              }
            }
          : undefined
      }
      role={onClick ? "button" : undefined}
      tabIndex={onClick ? 0 : undefined}
      aria-expanded={onClick ? expanded : undefined}
      aria-label={onClick ? `Toggle details for ${entry.title}` : undefined}
    >
      {content}
    </article>
  );
}
