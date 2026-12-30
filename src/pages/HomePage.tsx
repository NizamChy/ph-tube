import type { CSSProperties } from "react";
import { useSearchParams } from "react-router-dom";
import { FilmCard } from "@/components/FilmCard";
import { Message } from "@/components/Message";
import { browse, LONGEST, readFilters, SORTS, writeFilters, type Filters, type Sort } from "@/lib/browse";
import { COUNTED_ON, FILMS, KINDS } from "@/lib/films";
import { useTitle } from "@/lib/useTitle";

export const HomePage = () => {
  useTitle();
  const [params, setParams] = useSearchParams();
  const filters = readFilters(params);
  const films = browse(FILMS, filters);
  const change = (next: Partial<Filters>) =>
    setParams(writeFilters({ ...filters, ...next }), { replace: true, preventScrollReset: true });
  const { minutes } = filters;

  return (
    <div className="mx-auto max-w-7xl px-5 pb-16">
      <section className="py-10 md:py-14">
        <h1 className="text-4xl font-extrabold leading-tight tracking-tight md:text-6xl">
          <label htmlFor="minutes">How long have you got?</label>
        </h1>
        <div className="mt-5 flex max-w-3xl flex-wrap items-center gap-x-6 gap-y-1">
          <input
            id="minutes"
            type="range"
            min={1}
            max={LONGEST}
            value={minutes}
            onChange={(event) => change({ minutes: Number(event.target.value) })}
            aria-valuetext={`${minutes} minutes`}
            className="timeline min-w-60 flex-1"
            style={{ "--done": `${((minutes - 1) / (LONGEST - 1)) * 100}%` } as CSSProperties}
          />
          <span className="w-28 text-2xl font-bold tabular-nums">{minutes} min</span>
        </div>
      </section>

      <div className="flex flex-wrap items-center justify-between gap-4 border-y border-rule py-3">
        <div role="group" aria-label="Kind of film" className="flex flex-wrap gap-2">
          {[null, ...KINDS].map((kind) => (
            <button
              key={kind ?? "All"}
              type="button"
              aria-pressed={filters.kind === kind}
              onClick={() => change({ kind })}
              className="h-10 rounded-full px-4 font-semibold hover:bg-play-tint aria-pressed:bg-play aria-pressed:text-white"
            >
              {kind ?? "All"}
            </button>
          ))}
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <input
            type="search"
            aria-label="Search films"
            placeholder="Search films"
            value={filters.search}
            onChange={(event) => change({ search: event.target.value })}
            className="h-10 w-48 rounded-md border border-[#8a8a8a] px-3"
          />
          <label className="flex items-center gap-2">
            <span className="text-soft">Sort</span>
            <select
              value={filters.sort}
              onChange={(event) => change({ sort: event.target.value as Sort })}
              className="h-10 rounded-md border border-[#8a8a8a] bg-white px-2"
            >
              {Object.entries(SORTS).map(([key, { label }]) => (
                <option key={key} value={key}>
                  {label}
                </option>
              ))}
            </select>
          </label>
        </div>
      </div>

      <p className="py-4 text-soft" role="status">
        {films.length === 1 ? "1 film fits" : `${films.length} films fit`}
      </p>

      {films.length === 0 ? (
        <Message title="No film fits">
          <button
            type="button"
            className="font-semibold text-play underline"
            onClick={() => change({ minutes: LONGEST, kind: null, search: "" })}
          >
            Show all films
          </button>
        </Message>
      ) : (
        <ul className="grid gap-x-5 gap-y-9 sm:grid-cols-2 lg:grid-cols-4">
          {films.map((film) => (
            <FilmCard key={film.id} film={film} />
          ))}
        </ul>
      )}
      <p className="mt-12 text-sm text-soft">
        View counts are from{" "}
        {new Date(COUNTED_ON).toLocaleDateString("en-GB", { dateStyle: "long", timeZone: "UTC" })}.
      </p>
    </div>
  );
};
