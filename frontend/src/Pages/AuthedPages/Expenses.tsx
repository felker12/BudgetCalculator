import { useEffect, useState } from "react";
import { type UserRecord } from "../../Data/UserInfo.ts";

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

const Expenses = () => {
  const id = localStorage.getItem("id");
  const [user, setUser] = useState<UserRecord | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (id === null) return;

    console.log("id of the user: " + id);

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

  return (
    <div>
      <span>{user.firstName}</span>
      <span>{user.lastName}</span>
      <span>{user.email}</span>
      <span>{user.yearlyIncome}</span>

      <div>
        <span>Expenses:</span>

        {user.expenses.length === 0 ? (
          <span>No expenses. Add some.</span>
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
    </div>
  );
};

export default Expenses;
