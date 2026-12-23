import { useEffect, useState } from "react";
import { type UserRecord } from "../../Data/UserInfo.ts";
import Modal, { type ModalProps } from "../../Components/Ui/Modal.tsx";
import TextInput from "../../Components/Ui/TextInput";
import { type Expense } from "../../Data/Expense";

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
  const [user, setUser] = useState<UserRecord | null>(null);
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
  }, [id]);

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

      const result = await addExpense(data);

      console.log("result: " + result); //TODO
    };

    const props: ModalProps = {
      isOpen,
      OnClose: () => setAddExpenseOpen(false),
      title: "Add Expense",
      body: (
        <form onSubmit={handleAddExpenseSubmit}>
          <div className="p-3">
            <TextInput label="Name" name="name" required className="mb-2" />
            <TextInput
              label="Category"
              name="category"
              required
              className="mb-2"
            />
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
    <div className="justify-center flex flex-col">
      <span>{user.firstName}</span>
      <span>{user.lastName}</span>
      <span>{user.email}</span>
      <span>{user.yearlyIncome}</span>

      <div className="justify-center flex flex-col">
        <span>Expenses: </span>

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
      <button
        onClick={() => setAddExpenseOpen(true)}
        className="bg-slate-600 text-slate-300 py-2 px-4 rounded-md 
          hover:bg-slate-400 hover:text-black 
          transition-colors max-w-40 mt-2 mb-2"
      >
        Add Expense
      </button>
      {addExpenseOpen && <ExpenseModal isOpen={addExpenseOpen} />}
    </div>
  );
};

export default Expenses;
