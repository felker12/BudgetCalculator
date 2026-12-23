import { Outlet } from "react-router";
import type { Dispatch, SetStateAction } from "react";

export interface AuthOutletContext {
  authStatus: boolean;
  setAuthStatus: Dispatch<SetStateAction<boolean>>;
}

type BodyProps = AuthOutletContext;

const Body = ({ authStatus, setAuthStatus }: BodyProps) => {
  return (
    <main className="grow px-2">
      {/* Child routes render right here */}
      <Outlet context={{ authStatus, setAuthStatus }} />
    </main>
  );
};

export default Body;
