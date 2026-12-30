export type ExpenseCategory = string;
export type ExpenseCategoryList = ExpenseCategory[];

export interface ExpenseCategoryGroup {
  name: string;
  categories: ExpenseCategoryList;
}

export const expenseCategoryGroups: ExpenseCategoryGroup[] = [
  {
    name: "Housing",
    categories: [
      "Mortgage",
      "Rent",
      "Property Taxes",
      "Home Insurance",
      "Home Maintenance",
      "Home Improvement",
      "Home Care",
      "HOA Fees",
      "Furniture",
      "Appliances",
      "Lawn Care",
      "Pest Control",
    ],
  },
  {
    name: "Utilities",
    categories: [
      "Electricity",
      "Natural Gas",
      "Water",
      "Sewer",
      "Trash",
      "Internet",
      "Phone",
      "Cable",
      "Heating Oil",
      "Propane",
    ],
  },
  {
    name: "Food & Dining",
    categories: [
      "Groceries",
      "Restaurants",
      "Fast Food",
      "Coffee",
      "Food Delivery",
      "Work Lunches",
      "Snacks",
    ],
  },
  {
    name: "Transportation",
    categories: [
      "Car Payment",
      "Fuel",
      "Car Insurance",
      "Car Maintenance",
      "Car Repairs",
      "Vehicle Registration",
      "Parking",
      "Tolls",
      "Public Transportation",
      "Rideshare",
      "Car Wash",
    ],
  },
  {
    name: "Health & Wellness",
    categories: [
      "Health Insurance",
      "Dental Insurance",
      "Vision Insurance",
      "Medical Expenses",
      "Dental Expenses",
      "Vision Expenses",
      "Prescriptions",
      "Medical Supplies",
      "Gym Membership",
      "Fitness Equipment",
      "Mental Health",
    ],
  },
  {
    name: "Personal & Household",
    categories: [
      "Clothing",
      "Shoes",
      "Personal Care",
      "Haircuts",
      "Household Supplies",
      "Cleaning Supplies",
      "Laundry",
      "Toiletries",
    ],
  },
  {
    name: "Entertainment & Hobbies",
    categories: [
      "Video Games",
      "Movies",
      "Music",
      "Books",
      "Hobbies",
      "Events",
      "Sports",
      "Board Games",
      "Collectibles",
      "Recreation",
    ],
  },
  {
    name: "Subscriptions & Memberships",
    categories: [
      "Video Streaming",
      "Music Streaming",
      "Gaming Subscriptions",
      "News Subscriptions",
      "Shopping Memberships",
      "Club Memberships",
      "Other Subscriptions",
    ],
  },
  {
    name: "Technology",
    categories: [
      "Electronics",
      "Computer Hardware",
      "Computer Accessories",
      "Software",
      "Cloud Storage",
      "Website Hosting",
      "Domain Registration",
      "Mobile Devices",
      "AI Services",
    ],
  },
  {
    name: "Debt & Financial",
    categories: [
      "Credit Card Payments",
      "Student Loans",
      "Personal Loans",
      "Bank Fees",
      "Interest Payments",
      "Financial Services",
      "Taxes",
    ],
  },
  {
    name: "Insurance",
    categories: [
      "Life Insurance",
      "Disability Insurance",
      "Umbrella Insurance",
      "Other Insurance",
    ],
  },
  {
    name: "Savings & Investments",
    categories: [
      "Emergency Fund",
      "Retirement",
      "Investments",
      "General Savings",
      "Vacation Savings",
      "Home Savings",
      "Vehicle Savings",
    ],
  },
  {
    name: "Family & Children",
    categories: [
      "Childcare",
      "School Supplies",
      "Children's Clothing",
      "Child Support",
      "Children's Activities",
      "Allowance",
      "Tuition",
    ],
  },
  {
    name: "Pets",
    categories: [
      "Pet Food",
      "Pet Supplies",
      "Veterinary Expenses",
      "Pet Insurance",
      "Pet Grooming",
      "Pet Boarding",
      "Pet Medication",
    ],
  },
  {
    name: "Travel & Vacation",
    categories: [
      "Hotels",
      "Flights",
      "Car Rental",
      "Vacation",
      "Travel Expenses",
      "Travel Insurance",
      "Tourist Attractions",
    ],
  },
  {
    name: "Education & Career",
    categories: [
      "Education",
      "Professional Development",
      "Online Courses",
      "Certifications",
      "Educational Materials",
      "Professional Memberships",
      "Conferences",
      "Work Expenses",
    ],
  },
  {
    name: "Business",
    categories: [
      "Business Expenses",
      "Office Supplies",
      "Advertising",
      "Business Insurance",
      "Business Software",
      "Contractor Payments",
      "Equipment",
      "Business Travel",
    ],
  },
  {
    name: "Gifts & Giving",
    categories: [
      "Gifts",
      "Birthday Gifts",
      "Holiday Gifts",
      "Wedding Gifts",
      "Donations",
      "Charity",
    ],
  },
  {
    name: "Miscellaneous",
    categories: [
      "Unexpected Expenses",
      "Legal Expenses",
      "Government Fees",
      "Other",
    ],
  },
];

export const expenseCategories: ExpenseCategoryList =
  expenseCategoryGroups.flatMap((group) => group.categories);

export const getExpenseCategoryGroup = (category: ExpenseCategory): string => {
  return (
    expenseCategoryGroups.find((group) => group.categories.includes(category))
      ?.name ?? "Miscellaneous"
  );
};

export interface Expense {
  id: string;
  name: string;
  category: ExpenseCategory;
  amount: number;
  monthlyOccurrences: number;
}

export type NewExpense = Omit<Expense, "id">;
