export interface LinkItem {
  name: string;
  path?: string;
  children?: LinkItem[];
}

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
