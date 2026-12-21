import TextInput from "../Components/Ui/TextInput.tsx";
import { type UserInfo } from "../Data/UserInfo.ts";
import { useNavigate } from "react-router";

const createUser = async (url: string, payload: UserInfo): Promise<string> => {
  const response = await fetch(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    throw new Error(`Request failed with status ${response.status}`);
  }

  return response.text();
};

const NewUser = () => {
  const navigate = useNavigate();
  const handleSubmit = async (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    // Handle form submission logic here
    const formData = new FormData(e.currentTarget);

    const data: UserInfo = {
      FirstName: String(formData.get("firstName") ?? ""),
      LastName: String(formData.get("lastName") ?? ""),
      email: String(formData.get("email") ?? ""),
      password: String(formData.get("password") ?? ""),
      YearlyIncome: Number(formData.get("income")),
      Expenses: [],
    };

    const result = await createUser("api/add-user", data);

    if (result) {
      navigate("/login");
    }
  };

  return (
    <div className="mx-auto max-w-md h-screen flex">
      <div className="flex flex-col gap-4 justify-center w-full">
        <h1>Add User</h1>
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <TextInput label="First Name" name="firstName" required />
          <TextInput label="Last Name" name="lastName" required />
          <TextInput
            label="Income"
            name="income"
            type="number"
            step="1.00"
            required
          />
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
            Add User
          </button>
        </form>
      </div>
    </div>
  );
};

export default NewUser;
