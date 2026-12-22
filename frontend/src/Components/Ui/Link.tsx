import { NavLink } from "react-router";
import type { LinkItem } from "../../Constants/NavLinks";

function Link({ path, name }: LinkItem) {
  if (path === undefined) return null;

  return (
    <NavLink
      to={path}
      className={({ isActive }) =>
        `font-medium transition-colors hover:text-slate-300 ${
          isActive ? "text-slate-100 underline" : "text-slate-500"
        }`
      }
    >
      {name}
    </NavLink>
  );
}

export default Link;
