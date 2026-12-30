import { KINDS, type Film, type Kind } from "./films";

/** The slider's right end, in minutes: long enough for every film. */
export const LONGEST = 15;

export const SORTS = {
  views: { label: "Most viewed", compare: (a: Film, b: Film) => b.views - a.views },
  newest: { label: "Newest", compare: (a: Film, b: Film) => b.published.localeCompare(a.published) },
  shortest: { label: "Shortest", compare: (a: Film, b: Film) => a.seconds - b.seconds },
};
export type Sort = keyof typeof SORTS;

export interface Filters {
  minutes: number;
  kind: Kind | null;
  sort: Sort;
  search: string;
}

/** Filters live in the address, so a list can be shared and the back button works. */
export const readFilters = (params: URLSearchParams): Filters => {
  const minutes = Number(params.get("minutes"));
  const sort = params.get("sort") ?? "";
  return {
    minutes: Number.isInteger(minutes) && minutes >= 1 && minutes <= LONGEST ? minutes : LONGEST,
    kind: KINDS.find((kind) => kind === params.get("kind")) ?? null,
    sort: Object.hasOwn(SORTS, sort) ? (sort as Sort) : "views",
    search: params.get("search") ?? "",
  };
};

export const writeFilters = ({ minutes, kind, sort, search }: Filters) => {
  const params = new URLSearchParams();
  if (minutes !== LONGEST) params.set("minutes", String(minutes));
  if (kind) params.set("kind", kind);
  if (sort !== "views") params.set("sort", sort);
  if (search) params.set("search", search);
  return params;
};

export const browse = (films: Film[], { minutes, kind, sort, search }: Filters) => {
  const words = search.trim().toLowerCase();
  return films
    .filter(
      (film) =>
        film.seconds <= minutes * 60 &&
        (!kind || film.kind === kind) &&
        `${film.title} ${film.about}`.toLowerCase().includes(words),
    )
    .sort(SORTS[sort].compare);
};
