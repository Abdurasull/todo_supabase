import { supabase } from "@/lib/supabase/cllient";

export const addTodo = async (title: string) => {
  return supabase.from("todos").insert([{ title }]).select();
};

export const getTodos = async () => {
  return supabase.from("todos").select("*");
};

export const deleteTodo = async (id: string) => {
  return supabase.from("todos").delete().eq("id", id);

}

export const updateTodo = async (id: string, title: string, completed: boolean) => {
  return supabase.from("todos").update({ title, completed }).eq("id", id);
}