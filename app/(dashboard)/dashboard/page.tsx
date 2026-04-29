"use client";
import { useEffect, useState } from "react";
import {
  addTodo,
  getTodos,
  deleteTodo,
  updateTodo,
} from "@/services/todo.service";
import { signOut } from "@/services/auth.service";
import { useRouter } from "next/navigation";

export default function Dashboard() {
  const [todos, setTodos] = useState<any[]>([]);
  const [title, setTitle] = useState("");

  const router = useRouter();

  useEffect(() => {
    getTodos().then((res) => setTodos(res.data || []));
  }, []);

  const handleAdd = async () => {
    if (!title.trim()) return;

    const res = await addTodo(title);
    
    setTodos([...(res.data || []), ...todos]); // yangi tepaga
    setTitle("");
  };

  const handleDelete = async (id: string) => {
    await deleteTodo(id);
    setTodos(todos.filter((t) => t.id !== id));
  };

  const handleToggle = async (id: string, title: string, current: boolean) => {
    const res = await updateTodo(id, title, !current);

    setTodos(
      todos.map((t) =>
        t.id === id ? { ...t, completed: !current } : t
      )
    );
  };

  const handleLogout = async () => {
    await signOut();
    router.push("/login");
  } 

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center">
      <div className="w-full max-w-md bg-white shadow-xl rounded-2xl p-6">

        <h1 className="text-2xl font-bold text-gray-800 mb-4 text-center">
          📝 Todo App
        </h1>

        <div className="flex gap-2 mb-4">
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Yangi vazifa yoz..."
            className="flex-1 border rounded-xl px-3 py-2 
            focus:outline-none focus:ring-2 focus:ring-green-500 
            text-black font-semibold"
          />
          <button
            onClick={handleAdd}
            className="bg-blue-500 text-white px-4 rounded-xl hover:bg-blue-600 transition"
          >
            Add
          </button>
        </div>

        <div className="space-y-2 max-h-80 overflow-y-auto">
          {todos.length === 0 ? (
            <p className="text-gray-400 text-center">Hali vazifalar yo‘q</p>
          ) : (
            todos.map((t) => (
              <div
                key={t.id}
                className="flex items-center justify-between bg-gray-100 border rounded-xl px-4 py-2 shadow-sm"
              >
                {/* Title */}
                <span
                  onClick={() => handleToggle(t.id, t.title, t.completed)}
                  className={`cursor-pointer ${
                    t.completed
                      ? "line-through text-gray-400"
                      : "text-black font-medium"
                  }`}
                >
                  {t.title}
                </span>

                <button
                  onClick={() => handleDelete(t.id)}
                  className="text-red-500 hover:text-red-700"
                >
                  ❌
                </button>

                
              </div>
              
            ))
          )}
        </div>
        <button
          onClick={handleLogout}
          className="mt-6 w-full bg-red-500 text-white py-2 rounded-xl hover:bg-red-600 transition"
        >
          Logout
        </button>
      </div>
    </div>
  );
}