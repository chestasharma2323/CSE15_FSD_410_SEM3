import { useState } from "react";

function Login() {

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  const login = (e) => {

    e.preventDefault();

    const user = JSON.parse(localStorage.getItem("user"));

    if (!user) {
      setMessage("No account found. Please Sign Up.");
      return;
    }

    if (email === user.email && password === user.password) {
      setMessage("Login Successful ✅");
    } else {
      setMessage("Invalid Email or Password ❌");
    }

  };

  return (

    <div className="container">

      <form className="signup-card" onSubmit={login}>

        <h2>Login</h2>

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e)=>setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e)=>setPassword(e.target.value)}
        />

        <button className="signup-btn">
          Login
        </button>

        <p>{message}</p>

      </form>

    </div>

  );
}

export default Login;