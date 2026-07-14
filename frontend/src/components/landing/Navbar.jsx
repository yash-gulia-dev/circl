import { NavLink } from "react-router-dom";
import Logo from "../ui/Logo";
import Button from "../ui/Button";

const LINKS = [
  { to: "/", label: "Home" },
  { to: "/features", label: "Features" },
  { to: "/for-groups", label: "For Groups" },
  { to: "/about", label: "About Us" },
];

export default function Navbar() {
  return (
    <header className="absolute inset-x-0 top-0 z-20 flex items-center justify-between px-6 py-6 lg:px-12">
      <Logo />

      <nav className="hidden items-center gap-9 md:flex">
        {LINKS.map((link) => (
          <NavLink
            key={link.to}
            to={link.to}
            end={link.to === "/"}
            className={({ isActive }) =>
              `relative pb-1 text-sm font-medium transition-colors ${
                isActive
                  ? "text-circl-orange after:absolute after:inset-x-0 after:-bottom-[1px] after:h-[2px] after:rounded-full after:bg-circl-gradient"
                  : "text-ink-200 hover:text-white"
              }`
            }
          >
            {link.label}
          </NavLink>
        ))}
      </nav>

      <div className="flex items-center gap-6">
        <NavLink
          to="/login"
          className="hidden text-sm font-medium text-ink-200 hover:text-white sm:block"
        >
          Log in
        </NavLink>
        <Button as={NavLink} to="/signup" size="md">
          Get Started
        </Button>
      </div>
    </header>
  );
}
