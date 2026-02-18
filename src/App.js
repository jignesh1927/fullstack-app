import { useState } from "react";
import Home from "./components/home";
import Profile from "./components/profile";


function App() {
  const [page, setPage] = useState("login");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [profileId, setProfileId] = useState(null);


  // REGISTER
  const registerUser = async () => {
    const res = await fetch("http://localhost:5000/api/users/register", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ name, email, password })
    });

    const data = await res.json();

    if (data._id) {
      alert("Registered Successfully");
      setPage("login");
    } else {
      alert("Error registering");
    }
  };

  // LOGIN
  const loginUser = async () => {
    const res = await fetch("http://localhost:5000/api/users/login", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ email, password })
    });

    const data = await res.json();

    if (data.token) {
      localStorage.setItem("token", data.token);
      alert("Login Successful");
      setPage("home");
    } else {
      alert("Invalid Credentials");
    }
  };

  if (page === "profile") {
  return <Profile userId={profileId} setPage={setPage} />;
}

  // HOME PAGE
 if (page === "home") {
  return <Home setPage={setPage} setProfileId={setProfileId} />;
}


  // REGISTER PAGE
  if (page === "register") {
    return (
      <div className="container">
        <h2>Register</h2>

        <input
          placeholder="Name"
          onChange={(e) => setName(e.target.value)}
        />
        <br />

        <input
          placeholder="Email"
          onChange={(e) => setEmail(e.target.value)}
        />
        <br />

        <input
          type="password"
          placeholder="Password"
          onChange={(e) => setPassword(e.target.value)}
        />
        <br />

        <button onClick={registerUser}>Register</button>

        <p style={{ cursor: "pointer" }} onClick={() => setPage("login")}>
          Go to Login
        </p>
      </div>
    );
  }

  // LOGIN PAGE (default)
  return (
    <div className="container">
      <h2>Login</h2>

      <input
        placeholder="Email"
        onChange={(e) => setEmail(e.target.value)}
      />
      <br />

      <input
        type="password"
        placeholder="Password"
        onChange={(e) => setPassword(e.target.value)}
      />
      <br />

      <button className="primary-btn" onClick={loginUser}>Login</button>

      <p style={{ cursor: "pointer" }} onClick={() => setPage("register")}>
        Go to Register
      </p>
    </div>
  );
}

export default App;
