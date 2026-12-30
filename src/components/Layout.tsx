import { Link, NavLink, Outlet, ScrollRestoration } from "react-router-dom";

const navClass = ({ isActive }: { isActive: boolean }) =>
  `py-2 font-semibold underline-offset-8 hover:underline ${isActive ? "underline decoration-play decoration-2" : ""}`;

export const Layout = () => (
  <div className="flex min-h-screen flex-col">
    <header className="border-b border-rule">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-3">
        <Link to="/">
          <img src="/logo.png" alt="PH Tube, home" width={148} height={33} />
        </Link>
        <nav aria-label="Main" className="flex gap-6">
          <NavLink to="/" end className={navClass}>
            Films
          </NavLink>
          <NavLink to="/blog" className={navClass}>
            Blog
          </NavLink>
        </nav>
      </div>
    </header>
    <main className="flex-1">
      <Outlet />
    </main>
    <footer className="border-t border-rule">
      <p className="mx-auto max-w-7xl px-5 py-6 text-sm text-soft">
        The films are made by{" "}
        <a href="https://studio.blender.org/films/" className="underline" target="_blank" rel="noopener">
          Blender Studio
        </a>{" "}
        and play from YouTube. PH Tube is a practice project by Nizam Chowdhury.
      </p>
    </footer>
    <ScrollRestoration />
  </div>
);
