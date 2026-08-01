import { supabase } from "./supabaseClient";
import { parseLocalDate } from "./dateUtils";

// Supabase returns `date` as a "YYYY-MM-DD" string and `price` as a numeric.
// The components expect a Date object and a number, so rows are mapped on the
// way in and only plain values are sent on the way out.
function toExpense(row) {
  return {
    id: row.id,
    description: row.description,
    category: row.category,
    price: Number(row.price),
    date: parseLocalDate(row.date),
  };
}

export async function fetchExpenses() {
  const { data, error } = await supabase
    .from("expenses")
    .select("id, description, category, price, date")
    .order("created_at", { ascending: true })
    .order("date", { ascending: true });

  if (error) throw error;
  return data.map(toExpense);
}

export async function createExpense({ description, category, price, date }) {
  const { data, error } = await supabase
    .from("expenses")
    .insert({ description, category, price, date })
    .select("id, description, category, price, date")
    .single();

  if (error) throw error;
  return toExpense(data);
}

export async function deleteExpense(id) {
  const { error } = await supabase.from("expenses").delete().eq("id", id);
  if (error) throw error;
}
