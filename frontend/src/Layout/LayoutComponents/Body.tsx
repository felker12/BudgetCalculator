import { Outlet } from "react-router";

const Body = () => {
  return (
    <main className="grow px-2">
      {/* Child routes render right here */}
      <Outlet />
    </main>
  );
};

export default Body;
