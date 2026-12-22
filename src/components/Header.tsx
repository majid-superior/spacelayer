import logo from "../assets/logo.png";
import { Link } from "react-router-dom";
import { Navbar } from "./Navbar";
import { ThemeToggle } from "./ThemeToggle";

interface HeaderProps {
  brandName?: string;
}

export function Header({ brandName = "SpaceLayer" }: HeaderProps) {
  return (
    <header className="h-(--spacing-header) sticky top-0 z-(--z-hud) border-b border-border-subtle bg-canvas/85 backdrop-blur-md">
      <div className="max-w-(--container-max) mx-auto px-(--spacing-card) h-full flex items-center justify-between gap-4">
        <Link to="/" className="flex items-center gap-3 shrink-0">
          <img
            src={logo}
            alt={`${brandName} Logo`}
            className="w-9 h-9 object-contain hover:scale-105 transition-transform duration-200"
          />
          <span className="font-display text-xl font-bold tracking-tight text-brand-primary">
            {brandName}
          </span>
        </Link>

        <div className="flex items-center gap-2.5">
          <Navbar />
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
