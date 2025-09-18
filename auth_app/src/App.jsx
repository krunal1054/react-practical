/*import { Routes, Route, Link } from "react-router-dom"
import Signin from "./components/Signin/SIgnin"
import Signup from "./components/Signup/Signup"


export default function App() {
  return (
    <div>*/
//   {/* Example Navbar */}
/* <nav className="p-4 bg-indigo-600 text-white flex gap-4">
   <Link to="/">Home</Link>
   <Link to="/signin">Sign In</Link>
   <Link to="/signup">Sign Up</Link>
 </nav>*/

// {/* Routes */}
/* <Routes>
   <Route path="/" element={<h1 className="text-center mt-10 text-3xl">Welcome Home</h1>} />
   <Route path="/signin" element={<Signin />} />
   <Route path="/signup" element={<Signup />} />
 </Routes>
</div>
)
}*/
/*
import { Routes, Route, Link } from "react-router-dom";
import { createContext, useState } from "react";
import Signin from "./components/Signin/SIgnin"
import Signup from "./components/Signup/Signup"

export const AuthContext = createContext();

export default function App() {
  const [user, setUser] = useState(null);

  const signup = (userData) => {
    setUser(userData);
  };

  const signin = (email, password) => {
    if (user && user.email === email && user.password === password) {
      return { success: true, message: "Login Successful!" };
    }
    return { success: false, message: "Invalid Email or Password" };
  };

  return (
    <AuthContext.Provider value={{ user, signup, signin }}>
      <div>
        <nav className="p-4 bg-indigo-600 text-white flex gap-4">
          <Link to="/">Home</Link>
          <Link to="/signin">Sign In</Link>
          <Link to="/signup">Sign Up</Link>
        </nav>

        <Routes>
          <Route
            path="/"
            element={<h1 className="text-center mt-10 text-3xl">Welcome Home</h1>}
          />
          <Route path="/signin" element={<Signin />} />
          <Route path="/signup" element={<Signup />} />
        </Routes>
      </div>
    </AuthContext.Provider>
  );
}
*/


/*
app.jsx=>
import { Routes, Route, Link } from "react-router-dom";
import { createContext, useState } from "react";
import Signin from "./components/Signin/Signin";
import Signup from "./components/Signup/Signup";
import Profile from "./components/Profile/ProfileUpdate";


export const AuthContext = createContext();

export default function App() {
  const [user, setUser] = useState(null);

  const signup = (userData) => {
    setUser(userData);
  };

  const signin = (email, password) => {
    if (user && user.email === email && user.password === password) {
      return { success: true, message: "Login Successful!" };
    }
    return { success: false, message: "Invalid Email or Password" };
  };

  const updateProfile = (updatedData) => {
    setUser(updatedData);
  };

  
  return (
    <AuthContext.Provider value={{ user, signup, signin, updateProfile }}>
      <div>
        <nav className="p-4 bg-indigo-600 text-white flex gap-4">
          <Link to="/">Home</Link>
          <Link to="/signin">Sign In</Link>
          <Link to="/signup">Sign Up</Link>
          <Link to="/profile">Profile</Link>
        </nav>

        <Routes>
          <Route
            path="/"
            element={
              user ? (
                <div className="text-center mt-10">
                  <h1 className="text-3xl font-bold">Welcome Home</h1>
                  <div className="mt-5 p-4 border rounded-lg shadow-md max-w-md mx-auto bg-gray-100">
                    <h2 className="text-xl font-semibold">Profile Details</h2>
                    <p><strong>Name:</strong> {user.name}</p>
                    <p><strong>Email:</strong> {user.email}</p>
                    <p><strong>Password:</strong> {user.password}</p>
                  </div>
                </div>
              ) : (
                <h1 className="text-center mt-10 text-3xl">Welcome Home</h1>
              )
            }
          />
          <Route path="/signin" element={<Signin />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/profile" element={<Profile />} />
        </Routes>
      </div>
    </AuthContext.Provider>
  );
}
*/

import { Routes, Route, Link } from "react-router-dom";
import { createContext, useState } from "react";
import Signin from "./components/Signin/Signin";
import Signup from "./components/Signup/Signup";
import Profile from "./components/Profile/ProfileUpdate";

export const AuthContext = createContext();

export default function App() {
  const [user, setUser] = useState(null);

  const signup = (userData) => {
    setUser(userData);
  };

  const signin = (email, password) => {
    if (user && user.email === email && user.password === password) {
      return { success: true, message: "Login Successful!" };
    }
    return { success: false, message: "Invalid Email or Password" };
  };

  const updateProfile = (updatedData) => {
    setUser(updatedData);
  };

  const logout = () => {
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, signup, signin, updateProfile, logout }}>
      <div>
        <nav className="p-4 bg-indigo-600 text-white flex gap-4">
          <Link to="/">Home</Link>
          {user ? (
            <>
              <Link to="/profile">Profile</Link>
              <button onClick={logout} className="hover:underline">
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/signin">Sign In</Link>
              <Link to="/signup">Sign Up</Link>
            </>
          )}
        </nav>

        <Routes>
          <Route
            path="/"
            element={
              user ? (
                <div className="text-center mt-10">
                  <h1 className="text-3xl font-bold">Welcome Home</h1>
                  <div className="mt-5 p-4 border rounded-lg shadow-md max-w-md mx-auto bg-gray-100">
                    <h2 className="text-xl font-semibold">Profile Details</h2>
                    <p><strong>Name:</strong> {user.name}</p>
                    <p><strong>Email:</strong> {user.email}</p>
                    <p><strong>Password:</strong> {user.password}</p>
                  </div>
                </div>
              ) : (
                <h1 className="text-center mt-10 text-3xl">Welcome Home</h1>
              )
            }
          />
          <Route path="/signin" element={<Signin />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/profile" element={<Profile />} />
        </Routes>
      </div>
    </AuthContext.Provider>
  );
}