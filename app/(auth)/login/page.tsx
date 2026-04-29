"use client";

import { useState } from "react";
import { signIn } from "@/services/auth.service";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const router = useRouter();

  const handleLogin = async () => {
  
    try {

      
      await signIn(email, password);      
      router.push("/dashboard");
    } catch (e: any) {
      alert(e.message);
    }
  };

  return (
    <div className="p-10 max-w-md mx-auto">
      <h1 className="text-2xl font-bold">Login</h1>

      <input
        className="border p-2 w-full mt-4"
        placeholder="Email"
        onChange={(e) => setEmail(e.target.value)}
      />

      <input
        className="border p-2 w-full mt-2"
        type="password"
        placeholder="Password"
        onChange={(e) => setPassword(e.target.value)}
      />

      <button
        onClick={handleLogin}
        className="bg-green-500 text-white w-full mt-4 p-2"
      >
        Login
      </button>
      <p className="mt-4">Don't have an account? <Link href="/register" className="text-blue-500">Sign Up</Link></p>
    </div>
  );
}