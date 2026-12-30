import { Link } from "react-router-dom";
import { clock, shortCount, thumbnail, type Film } from "@/lib/films";

export const FilmCard = ({ film }: { film: Film }) => (
  <li>
    <Link to={`/watch/${film.id}`} className="group block rounded-md">
      <span className="relative block overflow-hidden rounded-md bg-ink">
        <img
          src={thumbnail(film.id)}
          alt=""
          width={320}
          height={180}
          loading="lazy"
          className="aspect-video w-full object-cover group-hover:opacity-80"
        />
        <span className="absolute bottom-2 right-2 rounded bg-black/85 px-1.5 text-sm font-semibold tabular-nums text-white">
          {clock(film.seconds)}
        </span>
      </span>
      <span className="mt-2 block text-lg font-bold leading-snug group-hover:text-play">{film.title}</span>
      <span className="text-sm text-soft">
        {shortCount(film.views)} views, {film.published.slice(0, 4)}
      </span>
    </Link>
  </li>
);
