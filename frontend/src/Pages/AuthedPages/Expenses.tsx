import { useEffect, useState } from "react";
import { type UserExpenseInfo } from "../../Data/UserInfo.ts";
import Modal, { type ModalProps } from "../../Components/Ui/Modal.tsx";
import TextInput from "../../Components/Ui/TextInput";
import { type Expense, expenseCategoryGroups } from "../../Data/Expense";

const getUser = async () => {
  const token = localStorage.getItem("token");

  const response = await fetch("/api/get-user", {
    method: "GET",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  if (!response.ok) {
    throw new Error(`Request failed: ${response.status}`);
  }

  return response.json();
};

const addExpense = async (payload: Expense): Promise<string> => {
  const token = localStorage.getItem("token");

  const response = await fetch("/api/add-expense", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    throw new Error(`Request failed: ${response.status}`);
  }

  return response.text();
};

const Expenses = () => {
  const id = localStorage.getItem("id");
  const [user, setUser] = useState<UserExpenseInfo | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [addExpenseOpen, setAddExpenseOpen] = useState(false);

  useEffect(() => {
    if (id === null) return;

    const loadUser = async () => {
      try {
        setUser(await getUser());
      } catch {
        setError("Failed to load user.");
      }
    };

    void loadUser();
  }, [id, addExpenseOpen]);

  if (id === null) return <span>Please log in.</span>;
  if (error) return <span>{error}</span>;
  if (user === null) return <span>Loading...</span>;

  const ExpenseModal = ({ isOpen }: { isOpen: boolean }) => {
    const handleAddExpenseSubmit = async (
      e: React.SubmitEvent<HTMLFormElement>,
    ) => {
      e.preventDefault();

      const formData = new FormData(e.currentTarget);

      const data: Expense = {
        name: String(formData.get("name") ?? ""),
        category: String(formData.get("category") ?? ""),
        amount: Number(formData.get("amount")),
        monthlyOccurrences: Number(formData.get("monthlyOccurrences")),
      };

      await addExpense(data);
    };

    const props: ModalProps = {
      isOpen,
      OnClose: () => setAddExpenseOpen(false),
      title: "Add Expense",
      body: (
        <form onSubmit={handleAddExpenseSubmit}>
          <div className="p-3">
            <TextInput label="Name" name="name" required className="mb-2" />
            <select
              name="category"
              required
              defaultValue=""
              className="bg-slate-700 border-2 shadow-lg w-full text-gray-300"
            >
              <option value="" disabled className="text-gray-300">
                Select a category
              </option>

              {expenseCategoryGroups.map((group) => (
                <optgroup key={group.name} label={group.name}>
                  {group.categories.map((category) => (
                    <option key={category} value={category}>
                      {category}
                    </option>
                  ))}
                </optgroup>
              ))}
            </select>
            <TextInput
              label="Amount"
              name="amount"
              type="number"
              required
              className="mb-2"
            />
            <TextInput
              label="MonthlyOccurrences"
              name="monthlyOccurrences"
              type="number"
              required
              className="mb-2"
            />
            <button
              type="submit"
              className="bg-slate-600 text-slate-300 py-2 px-4 rounded-md hover:bg-slate-400 hover:text-black transition-colors"
            >
              Add Expense
            </button>
            <button></button>
          </div>
        </form>
      ),
    };

    return <Modal {...props} />;
  };

  return (
    <div
      className="justify-center flex flex-col 
      border-2 border-gray-900 max-w-xl 
      mx-auto mt-28 p-4 rounded-2xl 
      shadow-gray-950 shadow-lg
      bg-slate-700/80"
    >
      <div className="justify-center flex flex-col">
        <h2 className="text-lg font-bold mb-1">User Info</h2>
        <span>First Name: {user.firstName}</span>
        <span>Last Name: {user.lastName}</span>
        <span>Email: {user.email}</span>
        <span>Yearly income (after tax): {user.yearlyIncome}</span>
      </div>

      <div className="justify-center flex flex-col mt-4">
        <h3 className="text-lg font-bold mb-1">Expenses: </h3>

        {user.expenses.length === 0 ? (
          <span>No expenses. </span>
        ) : (
          <ul>
            {user.expenses.map((expense, index) => (
              <li key={index}>
                {expense.name}: ${expense.amount}
              </li>
            ))}
          </ul>
        )}
      </div>

      <div className="mt-4 justify-center flex flex-col">
        <h4 className="text-lg font-bold mb-1">Expense Information</h4>
        <span>Monthly Income (after tax): ${user.monthlyIncome}</span>
        <span>Total Monthly Expenses: ${user.totalMonthlyExpenses}</span>
        <span className="mt-2 font-semibold">
          Remaining Montly Income: ${user.remainingMonthlyIncome}
        </span>
      </div>

      <button
        onClick={() => setAddExpenseOpen(true)}
        className="bg-slate-600 text-slate-300 py-2 px-4 rounded-md 
          hover:bg-slate-400 hover:text-black 
          transition-colors max-w-40 mt-6 mb-2"
      >
        Add Expense
      </button>
      {addExpenseOpen && <ExpenseModal isOpen={addExpenseOpen} />}
    </div>
  );
};

export default Expenses;
