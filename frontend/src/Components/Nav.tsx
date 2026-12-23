//import { useLocation } from "react-router";
import { Links, CombinedLinks, type LinkItem } from "../Constants/NavLinks.ts";
import Link from "./Ui/Link.tsx";
import { ChevronDown } from "lucide-react";

interface NavProps {
  authStatus: boolean;
}
const Nav = ({ authStatus }: NavProps) => {
  //const location = useLocation();

  const links = authStatus ? CombinedLinks : Links;

  return (
    <nav>
      <ul className="flex gap-4">
        {links.map((link: LinkItem) => {
          const hasChildren = Boolean(link.children?.length);

          if (hasChildren) {
            return (
              <li key={link.name} className="relative group">
                <button
                  type="button"
                  className="text-slate-500 hover:text-slate-300 font-medium transition-colors inline-flex items-center gap-1 cursor-pointer"
                >
                  <span>{link.name}</span>
                  <ChevronDown className="w-4 h-4 transition-transform duration-400 group-hover:rotate-180 group-focus-within:rotate-180" />
                </button>

                <ul
                  className="absolute left-0 hidden group-hover:block 
                  group-focus-within:block bg-slate-800 shadow-md
                  rounded border min-w-37.5 z-10 border-slate-600"
                >
                  {link.children!.map((child) => (
                    <li key={child.name} className="ml-2">
                      <Link {...child} />
                    </li>
                  ))}
                </ul>
              </li>
            );
          }

          return (
            <li key={link.name}>
              <Link {...link} />
            </li>
          );
        })}
      </ul>
    </nav>
  );
};

export default Nav;
