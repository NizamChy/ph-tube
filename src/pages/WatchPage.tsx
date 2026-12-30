import { Link, useParams } from "react-router-dom";
import { FilmCard } from "@/components/FilmCard";
import { browse, readFilters } from "@/lib/browse";
import { clock, FILMS, findFilm, shortCount } from "@/lib/films";
import { useTitle } from "@/lib/useTitle";
import { NotFoundPage } from "./NotFoundPage";

export const WatchPage = () => {
  const film = findFilm(useParams().id);
  useTitle(film?.title);
  if (!film) return <NotFoundPage />;

  const others = FILMS.filter(({ id }) => id !== film.id);
  const sameKind = browse(others, { ...readFilters(new URLSearchParams()), kind: film.kind }).slice(0, 4);

  return (
    <>
      <div className="bg-black">
        <iframe
          key={film.id}
          src={`https://www.youtube-nocookie.com/embed/${film.id}?rel=0`}
          title={film.title}
          allow="autoplay; encrypted-media; fullscreen; picture-in-picture"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
          className="mx-auto aspect-video max-h-[72vh] w-full max-w-7xl"
        />
      </div>
      <div className="mx-auto max-w-7xl px-5 py-8">
        <h1 className="text-3xl font-extrabold tracking-tight md:text-4xl">{film.title}</h1>
        <p className="mt-1 text-soft">
          {clock(film.seconds)} long, {shortCount(film.views)} views, published in{" "}
          {film.published.slice(0, 4)}
        </p>
        <p className="mt-4 max-w-2xl text-lg">{film.about}</p>

        <div className="mb-4 mt-12 flex flex-wrap items-baseline justify-between gap-3">
          <h2 className="text-2xl font-bold">More {film.kind.toLowerCase()}</h2>
          <Link to="/" className="font-semibold text-play underline">
            All films
          </Link>
        </div>
        <ul className="grid gap-x-5 gap-y-9 sm:grid-cols-2 lg:grid-cols-4">
          {sameKind.map((other) => (
            <FilmCard key={other.id} film={other} />
          ))}
        </ul>
      </div>
    </>
  );
};
