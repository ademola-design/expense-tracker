const data = [
  {
    id: crypto.randomUUID(),
    description: "Groceries",
    category: "Food",
    price: 1200,
    date: new Date("2026-02-17")
  },
  {
    id: crypto.randomUUID(),
    description: "Petrol",
    category: "Transport",
    price: 800,
    date: new Date("2026-04-21")
  },
  {
    id: crypto.randomUUID(),
    description: "Movie",
    category: "Entertainment",
    price: 600,
    date: new Date("2026-06-5")
  },
  //   {description: "Books", category: "Education", price: 2200},
  //   {description: "Light Bill", category: "Utilities", price: 450}
];

export default data;
