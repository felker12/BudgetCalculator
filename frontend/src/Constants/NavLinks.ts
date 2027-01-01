export type LinkItem =
  | { name: string; path: string; children?: never }
  | { name: string; children: LinkItem[]; path?: never };

export const Links: LinkItem[] = [
  { name: "Home", path: "/" },
  {
    name: "Users",
    children: [
      { name: "New User", path: "/new-user" },
      { name: "Login", path: "/login" },
    ],
  },
];

export const AuthedLinks: LinkItem[] = [
  { name: "Expenses", path: "/expenses" },
  { name: "Expense Breakdown", path: "/expense-breakdown" },
];

export const CombinedLinks: LinkItem[] = [...Links, ...AuthedLinks];
