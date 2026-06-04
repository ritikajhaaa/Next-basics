"use client"
import axios from "axios";
import { useState } from "react";

export default function login() {

  const [data , setData] = useState({
    email: "",
    password: ""
  });

  const handleform = (e) => {
    const {name , value} = e.target
    setData((prev) => ({
      ...prev , 
      [name]: value
    }));
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    try{
      const res = await axios.post('http://localhost:3000/api/users/login' , 
        {
          email: data.email,
          password: data.password
        },
        {
          withCredentials: true,
          headers: {
            "content-type": "application/json",
          }
        }
      )

      if(res){
        console.log("Login succesfully");
      }
    }catch(error: any){
      console.log("Something went wrong" , error);
    }
  }
  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-950 px-4">
      <div className="w-full max-w-md bg-slate-900 border border-slate-800 shadow-2xl rounded-2xl p-6 sm:p-8">
        <h2 className="text-3xl font-bold text-center text-white mb-2">
          Login
        </h2>

        <p className="text-center text-slate-400 mb-6">
          Login to get started
        </p>

        <form onSubmit={handleSubmit} className="space-y-5">

          {/* Email */}
          <div>
            <label className="block text-slate-300 font-medium mb-2">
              Email
            </label>
            <input
              type="email"
              name="email"
              placeholder="Enter email"
              value={data.email}
              onChange={handleform}
              className="w-full bg-slate-800 border border-slate-700 text-white placeholder-slate-500 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition"
              required
            />
          </div>

          {/* Password */}
          <div>
            <label className="block text-slate-300 font-medium mb-2">
              Password
            </label>
            <input
              type="password"
              name="password"
              value={data.password}
              onChange={handleform}
              placeholder="Enter password"
              className="w-full bg-slate-800 border border-slate-700 text-white placeholder-slate-500 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition"
              required
            />
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full bg-indigo-600 text-white py-3 rounded-lg font-semibold hover:bg-indigo-500 active:scale-95 transition-all duration-300"
          >
            Login
          </button>
        </form>

        <p className="text-center text-slate-400 mt-6 text-sm">
          Already have an account?{" "}
          <span className="text-indigo-400 cursor-pointer hover:text-indigo-300 transition">
            Login
          </span>
        </p>
      </div>
    </div>
  );
}