import { Links } from "../Constants/NavLinks.ts";
import Link from "./Ui/Link.tsx";

const Nav = () => {
  return (
    <nav>
      <ul className="flex gap-4">
        {Links.map((link) => (
          <li key={link.path}>
            <Link href={link.path}>{link.name}</Link>
          </li>
        ))}
      </ul>
    </nav>
  );
};

export default Nav;
