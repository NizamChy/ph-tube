export const KINDS = ["Comedy", "Adventure", "Science fiction"] as const;
export type Kind = (typeof KINDS)[number];

export interface Film {
  /** The film's id on YouTube. */
  id: string;
  title: string;
  kind: Kind;
  seconds: number;
  published: string;
  views: number;
  about: string;
}

/** The day the view counts below were read from YouTube. */
export const COUNTED_ON = "2026-12-30";

export const FILMS: Film[] = [
  {
    id: "aqz-KE-bpKQ",
    title: "Big Buck Bunny",
    kind: "Comedy",
    seconds: 635,
    published: "2014-11-10",
    views: 23728799,
    about: "A gentle giant of a rabbit gets even with three small bullies.",
  },
  {
    id: "WhWc3b3KhnY",
    title: "Spring",
    kind: "Adventure",
    seconds: 464,
    published: "2019-04-04",
    views: 11094209,
    about: "A shepherd girl and her dog face old spirits to bring the season on.",
  },
  {
    id: "_cMxraX_5RE",
    title: "Sprite Fright",
    kind: "Comedy",
    seconds: 630,
    published: "2021-10-29",
    views: 9656487,
    about: "Rowdy teenagers in the woods meet mushroom creatures that are not as sweet as they look.",
  },
  {
    id: "mN0zPOpADL4",
    title: "Agent 327: Operation Barbershop",
    kind: "Comedy",
    seconds: 232,
    published: "2017-05-15",
    views: 9504820,
    about: "A secret agent goes undercover in a barbershop, and the haircut goes wrong.",
  },
  {
    id: "eRsGyueVLvQ",
    title: "Sintel",
    kind: "Adventure",
    seconds: 888,
    published: "2010-09-30",
    views: 5884901,
    about: "A lonely young woman searches the world for the baby dragon she once cared for.",
  },
  {
    id: "R6MlUcmOul8",
    title: "Tears of Steel",
    kind: "Science fiction",
    seconds: 734,
    published: "2012-09-26",
    views: 2714291,
    about: "In a future Amsterdam, a team replays an old break-up to stop the robots.",
  },
  {
    id: "UXqq0ZvbOnk",
    title: "Charge",
    kind: "Science fiction",
    seconds: 263,
    published: "2022-12-15",
    views: 2594122,
    about: "An old man breaks into a battery factory, and its guard is waiting.",
  },
  {
    id: "Z4C82eyhwgU",
    title: "Caminandes 2: Gran Dillama",
    kind: "Comedy",
    seconds: 146,
    published: "2013-11-22",
    views: 1320260,
    about: "Koro the llama wants the berries on the other side of an electric fence.",
  },
  {
    id: "Y-rmzh0PI3c",
    title: "Cosmos Laundromat",
    kind: "Science fiction",
    seconds: 731,
    published: "2015-08-10",
    views: 1313253,
    about: "A sheep tired of his island is offered other lives by a strange salesman.",
  },
  {
    id: "u9lj-c29dxI",
    title: "Wing It!",
    kind: "Comedy",
    seconds: 238,
    published: "2023-09-12",
    views: 1203584,
    about: "A careful cat has built a rocket. A dog cannot wait to fly it.",
  },
  {
    id: "SkVqJ1SGeL0",
    title: "Caminandes 3: Llamigos",
    kind: "Comedy",
    seconds: 150,
    published: "2016-01-29",
    views: 1089413,
    about: "Koro the llama and a penguin fight over the same berries in the snow.",
  },
  {
    id: "PVGeM40dABA",
    title: "Coffee Run",
    kind: "Adventure",
    seconds: 185,
    published: "2020-05-29",
    views: 1022639,
    about: "Fuelled by coffee, a young woman runs through the memories of a past love.",
  },
  {
    id: "pKmSdY56VtY",
    title: "Hero",
    kind: "Adventure",
    seconds: 237,
    published: "2018-04-16",
    views: 917207,
    about: "A hand-drawn adventure made to show 2D animation in Blender.",
  },
  {
    id: "TLkA0RELQ1g",
    title: "Elephants Dream",
    kind: "Science fiction",
    seconds: 654,
    published: "2009-07-14",
    views: 454430,
    about: "Two men walk through an endless machine, and see two different places.",
  },
  {
    id: "lqiN98z6Dak",
    title: "Glass Half",
    kind: "Comedy",
    seconds: 193,
    published: "2015-10-30",
    views: 260367,
    about: "Two art critics cannot agree on what they are looking at.",
  },
  {
    id: "RJnKaAtBPhA",
    title: "The Daily Dweebs",
    kind: "Comedy",
    seconds: 60,
    published: "2017-10-19",
    views: 256997,
    about: "One minute in the life of a pet dog with a problem to solve.",
  },
];

export const findFilm = (id: string | undefined) => FILMS.find((film) => film.id === id);
export const thumbnail = (id: string) => `https://i.ytimg.com/vi/${id}/mqdefault.jpg`;

export const clock = (seconds: number) =>
  `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, "0")}`;
export const shortCount = (views: number) =>
  new Intl.NumberFormat("en", { notation: "compact", maximumFractionDigits: 1 }).format(views);
