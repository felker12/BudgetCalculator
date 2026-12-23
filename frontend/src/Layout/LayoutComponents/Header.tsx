import Nav from "../../Components/Nav.tsx";

interface HeaderProps {
  authStatus: boolean;
}

const Header = ({ authStatus }: HeaderProps) => {
  return (
    <header className="border-b border-slate-700 px-2 py-2 w-full bg-slate-900/70">
      <Nav authStatus={authStatus} />
    </header>
  );
};

export default Header;
