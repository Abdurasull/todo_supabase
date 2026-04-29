"use client"

import { useRouter } from "next/navigation"
import { signIn, signUp } from "@/services/auth.service"
import { useState } from "react"
import Link from "next/link"

export default function RegisterPage() {
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const router = useRouter();

    const handleSubmit = async () =>{
      try {
        await signUp(email, password);
        alert("Registratsiya muvaffaqiyatli amalga oshirildi! Iltimos, emailingizga kelgan xabarni tasdiqlab login.")
        router.push("/login")
      }catch(e: any){
        alert(e.message);
        return;
      }
    }

    return (
         <div className="p-10 max-w-md mx-auto">
          <h1 className="text-2xl font-bold">Register</h1>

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
            onClick={handleSubmit}
            className="bg-blue-500 text-white w-full mt-4 p-2"
          >
            Register
          </button>
          <p className="mt-4 text-center">
            Already have an account?{" "}
            <Link href="/login" className="text-blue-500">
              Login
            </Link>
          </p>
        </div>
    )
}