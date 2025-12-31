// import { useState } from "react";
// import { useNavigate } from "react-router-dom";


// function Login() {
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [msg, setMsg] = useState("");
//   const navigate = useNavigate();

//  const handleLogin = async (e) => {
//   e.preventDefault();

//   const formData = new URLSearchParams();
//   formData.append("username", email); // ⚠️ email -> username
//   formData.append("password", password);

//   const res = await fetch("http://127.0.0.1:8000/auth/login", {
//     method: "POST",
//     headers: {
//       "Content-Type": "application/x-www-form-urlencoded",
//     },
//     body: formData,
//   });

//   const data = await res.json();

//   if (res.ok) {
//   const data = await res.json();
//   localStorage.setItem("token", data.access_token);
//   navigate("/"); //  AUTO REDIRECT
// }
//  else {
//     setMsg("Login failed");
//   }
// };


//   return (
//     <div>
//       <h2>Login</h2>

//       <form onSubmit={handleLogin}>
//         <input
//           type="email"
//           placeholder="Email"
//           value={email}
//           onChange={(e) => setEmail(e.target.value)}
//           required
//         />

//         <input
//           type="password"
//           placeholder="Password"
//           value={password}
//           onChange={(e) => setPassword(e.target.value)}
//           required
//         />

//         <button type="submit">Login</button>
//       </form>

//       <p>{msg}</p>
//     </div>
//   );
// }

// export default Login;
// import { useState } from "react";
// import { useNavigate } from "react-router-dom";

// function Login() {
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [msg, setMsg] = useState("");
//   const navigate = useNavigate();

//   const handleLogin = async (e) => {
//     e.preventDefault();

//     try {
//       const formData = new URLSearchParams();
//       formData.append("username", email);
//       formData.append("password", password);

//       const res = await fetch("http://127.0.0.1:8000/auth/login", {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/x-www-form-urlencoded",
//         },
//         body: formData,
//       });

//       const data = await res.json(); // ✅ ONLY ONCE

//       if (!res.ok) {
//         setMsg(data.detail || "Login failed");
//         return;
//       }

//       // ✅ SUCCESS
//       localStorage.setItem("token", data.access_token);
//       setMsg("Login successful");

//       // ✅ redirect to welcome page
//       navigate("/");
//     } catch (err) {
//       setMsg("Server error");
//       console.error(err);
//     }
//   };

//   return (
//     <div>
//       <h2>Login</h2>

//       <form onSubmit={handleLogin}>
//         <input
//           type="email"
//           placeholder="Email"
//           value={email}
//           onChange={(e) => setEmail(e.target.value)}
//           required
//         />

//         <input
//           type="password"
//           placeholder="Password"
//           value={password}
//           onChange={(e) => setPassword(e.target.value)}
//           required
//         />

//         <button type="submit">Login</button>
//       </form>

//       <p>{msg}</p>
//     </div>
//   );
// }

// export default Login;

import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../auth.css";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [msg, setMsg] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();

    const formData = new URLSearchParams();
    formData.append("username", email);
    formData.append("password", password);

    const res = await fetch("http://127.0.0.1:8000/auth/login", {
      method: "POST",
      headers: {
        "Content-Type": "application/x-www-form-urlencoded",
      },
      body: formData,
    });

    const data = await res.json();

    if (!res.ok) {
      setMsg(data.detail || "Login failed");
      return;
    }

    localStorage.setItem("token", data.access_token);
    navigate("/");
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h2>Login</h2>

        <form onSubmit={handleLogin}>
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <button type="submit">Login</button>
        </form>

        <p className="auth-msg">{msg}</p>

        <div className="auth-link">
          Don’t have an account?{" "}
          <span onClick={() => navigate("/signup")}>Signup</span>
        </div>
      </div>
    </div>
  );
}

export default Login;



