/*import { useState } from "react";

function Signin() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  const handleSignin = (e) => {
    e.preventDefault();

    const storedUser = JSON.parse(localStorage.getItem("user"));

    if (!storedUser) {
      setMessage(" sign up first user not found");
      return;
    }

    if (email === storedUser.email && password === storedUser.password) {
      setMessage(" Login Successful!");
      setEmail("");
      setPassword("");
    } else {
      setMessage(" Invalid Email or Password");
    }
  };*/

import { useState, useContext } from "react";
import { AuthContext } from "../../App";
import { useNavigate } from "react-router-dom";

export default function Signin() {
  const { user, signin } = useContext(AuthContext);
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  const handleSignin = (e) => {
    e.preventDefault();

    if (!email || !password) {
      setMessage("Email and password are required!");
      return;
    }

    const result = signin(email, password);

    if (result.success) {
      setMessage("Login Successful!");
      setTimeout(() => navigate("/"), 1500);
    } else {
      setMessage(result.message);
    }
  };

  return (
    <div className="h-screen flex items-center justify-center bg-gradient-to-r from-purple-500 via-pink-500 to-red-500">
      <div className="w-full max-w-md bg-white/20 backdrop-blur-lg shadow-xl rounded-2xl p-8">
        <h2 className="text-3xl font-bold text-center text-white mb-6">Sign In</h2>

        <form className="space-y-5" onSubmit={handleSignin}>

          <div>
            <label className="block text-sm font-medium text-white mb-1">Email</label>
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-2 rounded-xl border border-white/40 bg-white/20 text-white placeholder-gray-200 focus:outline-none focus:ring-2 focus:ring-pink-400"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-white mb-1">Password</label>
            <input
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-2 rounded-xl border border-white/40 bg-white/20 text-white placeholder-gray-200 focus:outline-none focus:ring-2 focus:ring-pink-400"
            />
          </div>

          <div className="flex items-center justify-between text-sm text-white">
            <label className="flex items-center gap-2">
              <input type="checkbox" className="accent-pink-500" />
              Remember me
            </label>
            <a href="#" className="hover:underline">Forgot Password?</a>
          </div>

          <button
            type="submit"
            className="w-full py-2 rounded-xl bg-gradient-to-r from-pink-500 to-red-500 text-white font-semibold hover:opacity-90 transition"
          >
            Sign In
          </button>

          {message && (
            <p className="text-center text-white font-medium mt-3">{message}</p>
          )}

          <div className="flex items-center my-5">
            <div className="flex-grow h-px bg-white/40"></div>
            <span className="px-2 text-white text-sm">or</span>
            <div className="flex-grow h-px bg-white/40"></div>
          </div>
          <button
            type="button"
            className="w-full py-2 rounded-xl border border-white/40 bg-white/20 text-white font-medium hover:bg-white/30 transition"
          >
            Continue with Google
          </button>
        </form>
      </div>
    </div>
  );
}
