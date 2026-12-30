import { expect, test } from "vitest";
import { browse, LONGEST, readFilters, writeFilters } from "./browse";
import { clock, FILMS, KINDS, shortCount } from "./films";

const all = readFilters(new URLSearchParams());

test("without filters every film is listed, most viewed first", () => {
  const films = browse(FILMS, all);
  expect(films).toHaveLength(FILMS.length);
  expect(films.map((film) => film.views)).toEqual(FILMS.map((film) => film.views).sort((a, b) => b - a));
});

test("only films that fit in the time are listed", () => {
  const films = browse(FILMS, { ...all, minutes: 3 });
  expect(films.map((film) => film.title).sort()).toEqual([
    "Caminandes 2: Gran Dillama",
    "Caminandes 3: Llamigos",
    "The Daily Dweebs",
  ]);
});

test("the slider reaches from the shortest film to the longest", () => {
  expect(browse(FILMS, { ...all, minutes: 1 })).toHaveLength(1);
  expect(Math.max(...FILMS.map((film) => film.seconds))).toBeLessThanOrEqual(LONGEST * 60);
});

test("search ignores case and spaces around the words, and looks in the description", () => {
  expect(browse(FILMS, { ...all, search: " SINTEL " }).map((film) => film.title)).toEqual(["Sintel"]);
  expect(browse(FILMS, { ...all, search: "llama" })).toHaveLength(2);
});

test("films can be sorted by newest and by shortest", () => {
  expect(browse(FILMS, { ...all, sort: "newest" })[0]?.title).toBe("Wing It!");
  expect(browse(FILMS, { ...all, sort: "shortest" })[0]?.title).toBe("The Daily Dweebs");
});

test("every kind has films", () => {
  for (const kind of KINDS) expect(browse(FILMS, { ...all, kind }).length).toBeGreaterThan(0);
});

test("filters survive a trip through the address, and defaults stay out of it", () => {
  const filters = { minutes: 5, kind: "Comedy", sort: "newest", search: "a & b" } as const;
  expect(readFilters(new URLSearchParams(writeFilters(filters).toString()))).toEqual(filters);
  expect(writeFilters(all).toString()).toBe("");
});

test.each(["minutes=0", "minutes=99", "minutes=x", "minutes=2.5", "kind=Nope", "sort=__proto__"])(
  "a broken address (%s) falls back to the defaults",
  (query) => expect(readFilters(new URLSearchParams(query))).toEqual(all),
);

test("times and counts are easy to read", () => {
  expect(clock(60)).toBe("1:00");
  expect(clock(888)).toBe("14:48");
  expect(shortCount(23728799)).toBe("23.7M");
});
