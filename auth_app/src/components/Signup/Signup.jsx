/*import { useState } from "react";

function Signup() {
  const [userName, setUserName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [message, setMessage] = useState("");

  const handleSignup = (e) => {
    e.preventDefault(); 

    if (!userName || !email || !password || !confirmPassword) {
      setMessage("Please fill all fields");
      return;
    }

    if (password !== confirmPassword) {
      setMessage("Passwords do not match");
      return;
    }

    const userData = {
      userName,
      email,
      password,
    };

    localStorage.setItem("user", JSON.stringify(userData));

    setMessage("Registered Successfully!");

    setUserName("");
    setEmail("");
    setPassword("");
    setConfirmPassword("");
  };*/
/*


/*
return (
  <div className="h-screen flex items-center justify-center bg-gradient-to-r from-purple-500 via-pink-500 to-red-500">
    <div className="w-full max-w-md bg-white/20 backdrop-blur-lg shadow-xl rounded-2xl p-8">
      <h2 className="text-3xl font-bold text-center text-white mb-6">Create Account</h2>

      <form className="space-y-5">
        <div>
          <label className="block text-sm font-medium text-white mb-1">Username</label>
          <input
            type="text"
            placeholder="Enter your username"*/
/*  value={userName}
  onChange={(e) => setUserName(e.target.value)}*/
/*  className="w-full px-4 py-2 rounded-xl border border-white/40 bg-white/20 text-white placeholder-gray-200 focus:outline-none focus:ring-2 focus:ring-pink-400"
/>
</div>

<div>
<label className="block text-sm font-medium text-white mb-1">Email</label>
<input
  type="email"
  placeholder="Enter your email"*/
/*value={email}
onChange={(e) => setEmail(e.target.value)}*/
/* className="w-full px-4 py-2 rounded-xl border border-white/40 bg-white/20 text-white placeholder-gray-200 focus:outline-none focus:ring-2 focus:ring-pink-400"
/>
</div>

<div>
<label className="block text-sm font-medium text-white mb-1">Password</label>
<input
 type="password"
 placeholder="Create a password"*/
/*value={password}
onChange={(e) => setPassword(e.target.value)}*/
/* className="w-full px-4 py-2 rounded-xl border border-white/40 bg-white/20 text-white placeholder-gray-200 focus:outline-none focus:ring-2 focus:ring-pink-400"
/>
</div>

<div>
<label className="block text-sm font-medium text-white mb-1">Confirm Password</label>
<input
 type="password"
 placeholder="Re-enter your password"*/
/* value={confirmPassword}
 onChange={(e) => setConfirmPassword(e.target.value)}*/
/*  className="w-full px-4 py-2 rounded-xl border border-white/40 bg-white/20 text-white placeholder-gray-200 focus:outline-none focus:ring-2 focus:ring-pink-400"
/>
</div>

<button*/
/* type="submit"
 onClick={handleSignup}*/
/*className="w-full py-2 rounded-xl bg-gradient-to-r from-pink-500 to-red-500 text-white font-semibold hover:opacity-90 transition"
>
Sign Up
</button>

{message && (
<p className="text-center text-white font-medium mt-3">{message}</p>
)}

<div className="flex items-center my-4">
<div className="flex-grow h-px bg-white/40"></div>
<span className="px-2 text-white text-sm">or</span>
<div className="flex-grow h-px bg-white/40"></div>
</div>

<button
type="button"
className="w-full py-2 rounded-xl border border-white/40 bg-white/20 text-white font-medium hover:bg-white/30 transition"
>
Sign Up with Google
</button>

<p className="text-center text-white text-sm mt-4">
Already have an account?{" "}
<a href="/signin" className="underline hover:text-gray-200">
  Sign In
</a>
</p>
</form>
</div>
</div>
);
//}

export default Signup;*/

/*
import { useState, useContext } from "react";
import { AuthContext } from "../../App";
import { useNavigate } from "react-router-dom";

export default function Signup() {
  const { signup } = useContext(AuthContext);
  const navigate = useNavigate();

  const [userName, setUserName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [message, setMessage] = useState("");

  const handleSignup = (e) => {
    e.preventDefault();

    if (!userName || !email || !password || !confirmPassword) {
      setMessage("All fields are required!");
      return;
    }

    if (password !== confirmPassword) {
      setMessage("Passwords do not match!");
      return;
    }

    signup({ userName, email, password });
    setMessage("Signup Successful!");
    setTimeout(() => navigate("/signin"), 1500);
  };

  return (
    <div className="h-screen flex items-center justify-center bg-gradient-to-r from-purple-500 via-pink-500 to-red-500">
      <div className="w-full max-w-md bg-white/20 backdrop-blur-lg shadow-xl rounded-2xl p-8">
        <h2 className="text-3xl font-bold text-center text-white mb-6">
          Create Account
        </h2>

        <form className="space-y-5" onSubmit={handleSignup}>

          <div>
            <label className="block text-sm font-medium text-white mb-1">
              Username
            </label>
            <input
              type="text"
              placeholder="Enter your username"
              value={userName}
              onChange={(e) => setUserName(e.target.value)}
              className="w-full px-4 py-2 rounded-xl border border-white/40 bg-white/20 text-white placeholder-gray-200 focus:outline-none focus:ring-2 focus:ring-pink-400"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-white mb-1">
              Email
            </label>
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-2 rounded-xl border border-white/40 bg-white/20 text-white placeholder-gray-200 focus:outline-none focus:ring-2 focus:ring-pink-400"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-white mb-1">
              Password
            </label>
            <input
              type="password"
              placeholder="Create a password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-2 rounded-xl border border-white/40 bg-white/20 text-white placeholder-gray-200 focus:outline-none focus:ring-2 focus:ring-pink-400"
            />
          </div>


          <div>
            <label className="block text-sm font-medium text-white mb-1">
              Confirm Password
            </label>
            <input
              type="password"
              placeholder="Re-enter your password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              className="w-full px-4 py-2 rounded-xl border border-white/40 bg-white/20 text-white placeholder-gray-200 focus:outline-none focus:ring-2 focus:ring-pink-400"
            />
          </div>


          <button
            type="submit"
            className="w-full py-2 rounded-xl bg-gradient-to-r from-pink-500 to-red-500 text-white font-semibold hover:opacity-90 transition"
          >
            Sign Up
          </button>

          {message && (
            <p className="text-center text-white font-medium mt-3">{message}</p>
          )}

          <div className="flex items-center my-4">
            <div className="flex-grow h-px bg-white/40"></div>
            <span className="px-2 text-white text-sm">or</span>
            <div className="flex-grow h-px bg-white/40"></div>
          </div>

          <button
            type="button"
            className="w-full py-2 rounded-xl border border-white/40 bg-white/20 text-white font-medium hover:bg-white/30 transition"
          >
            Sign Up with Google
          </button>

          <p className="text-center text-white text-sm mt-4">
            Already have an account?{" "}
            <a href="/signin" className="underline hover:text-gray-200">
              Sign In
            </a>
          </p>
        </form>
      </div>
    </div>
  );
}*/


import { useState, useContext } from "react";
import { AuthContext } from "../../App";
import { useNavigate } from "react-router-dom";

export default function Signup() {
  const { signup } = useContext(AuthContext);
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [message, setMessage] = useState("");

  const handleSignup = (e) => {
    e.preventDefault();

    if (!name || !email || !password || !confirmPassword) {
      setMessage("All fields are required!");
      return;
    }

    if (password !== confirmPassword) {
      setMessage("Passwords do not match!");
      return;
    }

    signup({ name, email, password });
    setMessage("Signup Successful!");
    setTimeout(() => navigate("/signin"), 1500);
  };

  return (
    <div className="h-screen flex items-center justify-center bg-gradient-to-r from-purple-500 via-pink-500 to-red-500">
      <div className="w-full max-w-md bg-white/20 backdrop-blur-lg shadow-xl rounded-2xl p-8">
        <h2 className="text-3xl font-bold text-center text-white mb-6">Sign Up</h2>

        <form className="space-y-5" onSubmit={handleSignup}>
          <div>
            <label className="block text-sm font-medium text-white mb-1">Name</label>
            <input
              type="text"
              placeholder="Enter your name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-4 py-2 rounded-xl border border-white/40 bg-white/20 text-white placeholder-gray-200 focus:outline-none focus:ring-2 focus:ring-pink-400"
            />
          </div>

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

          <div>
            <label className="block text-sm font-medium text-white mb-1">Confirm Password</label>
            <input
              type="password"
              placeholder="Re-enter your password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              className="w-full px-4 py-2 rounded-xl border border-white/40 bg-white/20 text-white placeholder-gray-200 focus:outline-none focus:ring-2 focus:ring-pink-400"
            />
          </div>

          <button
            type="submit"
            className="w-full py-2 rounded-xl bg-gradient-to-r from-pink-500 to-red-500 text-white font-semibold hover:opacity-90 transition"
          >
            Sign Up
          </button>

          {message && (
            <p className="text-center text-white font-medium mt-3">{message}</p>
          )}

          <div className="flex items-center my-4">
            <div className="flex-grow h-px bg-white/40"></div>
            <span className="px-2 text-white text-sm">or</span>
            <div className="flex-grow h-px bg-white/40"></div>
          </div>

          <button
            type="button"
            className="w-full py-2 rounded-xl border border-white/40 bg-white/20 text-white font-medium hover:bg-white/30 transition"
          >
            Sign Up with Google
          </button>

          <p className="text-center text-white text-sm mt-4">
            Already have an account?{" "}
            <a href="/signin" className="underline hover:text-gray-200">
              Sign In
            </a>
          </p>
        </form>
      </div>
    </div>
  );
}

