import TextInput from "../Components/Ui/TextInput.tsx";
import { useNavigate, useOutletContext } from "react-router";
import { type LoginRequest } from "../Data/LoginRequest.ts";
import type { AuthOutletContext } from "../Layout/LayoutComponents/Body.tsx";

const handleLogin = async (
  url: string,
  payload: LoginRequest,
): Promise<string> => {
  const response = await fetch(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  });

  const result = await response.json();

  if (result.success) {
    localStorage.setItem("token", result.token);
    localStorage.setItem("id", result.id);
  }

  return result.success;
};

const Login = () => {
  const navigate = useNavigate();
  const { setAuthStatus } = useOutletContext<AuthOutletContext>();
  const handleSubmit = async (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();

    const formData = new FormData(e.currentTarget);

    const data: LoginRequest = {
      email: String(formData.get("email") ?? ""),
      password: String(formData.get("password") ?? ""),
    };

    const result = await handleLogin("api/check-login", data);

    if (result) {
      setAuthStatus(true);
      navigate("/expenses", { replace: true });
    }
  };
  return (
    <div className="mx-auto max-w-md h-screen flex">
      <div className="flex flex-col gap-4 justify-center w-full">
        <h1>Login</h1>
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <TextInput label="Email" name="email" type="email" required />
          <TextInput
            label="Password"
            name="password"
            type="password"
            required
          />
          <button
            type="submit"
            className="bg-slate-600 text-slate-300 py-2 px-4 rounded-md hover:bg-slate-400 hover:text-black transition-colors"
          >
            Login
          </button>
        </form>
      </div>
    </div>
  );
};

export default Login;
