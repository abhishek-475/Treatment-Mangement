import React, { useState } from 'react'
import { useNavigate } from "react-router-dom";


function Login() {

    const [user, setUser] = useState("");
    const [pass, setPass] = useState("");
    const nav = useNavigate();

    const submit = (e) => {
        e.preventDefault();
        // demo auth — replace with real API later
        localStorage.setItem("token", "demo-token");
        nav("/");
    };


    return (
        <div className="min-h-screen flex items-center justify-center bg-neutral-50">
            <form onSubmit={submit} className="w-full max-w-md bg-white p-6 rounded-2xl shadow">
                <h2 className="text-2xl font-semibold mb-4">Sign in</h2>
                <label className="text-sm">Username</label>
                <input required value={user} onChange={(e) => setUser(e.target.value)}
                    className="w-full p-2 border rounded mb-3" />
                <label className="text-sm">Password</label>
                <input required type="password" value={pass} onChange={(e) => setPass(e.target.value)}
                    className="w-full p-2 border rounded mb-4" />
                <button type="submit" className="w-full py-2 rounded bg-black text-white">Sign in</button>
            </form>
        </div>
    )
}

export default Login
