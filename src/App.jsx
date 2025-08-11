import { useState } from "react";
import "./App.css";

function App() {
  const [tab, setTab] = useState("register");
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [token, setToken] = useState(null);
  const [profile, setProfile] = useState(null);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const registerUser = async (e) => {
    e.preventDefault();
    const res = await fetch("http://localhost:5000/api/auth/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });
    const data = await res.json();
    alert(data.message || "Registered!");
  };

  const loginUser = async (e) => {
    e.preventDefault();
    const res = await fetch("http://localhost:5000/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email: form.email, password: form.password }),
    });
    const data = await res.json();
    if (data.token) {
      setToken(data.token);
      alert("Login successful!");
    } else {
      alert(data.message || "Login failed");
    }
  };

  const getProfile = async () => {
    const res = await fetch("http://localhost:5000/api/profile", {
      headers: { Authorization: `Bearer ${token}` },
    });
    const data = await res.json();
    setProfile(data);
  };

  return (
    <div className="container">
      <h1>Portfolio Builder</h1>

      <div style={{ textAlign: "center", marginBottom: "20px" }}>
        <button onClick={() => setTab("register")}>Register</button>
        <button onClick={() => setTab("login")}>Login</button>
      </div>

      {tab === "register" && (
        <form onSubmit={registerUser}>
          <input name="name" placeholder="Name" onChange={handleChange} />
          <input name="email" placeholder="Email" type="email" onChange={handleChange} />
          <input name="password" placeholder="Password" type="password" onChange={handleChange} />
          <button type="submit">Register</button>
        </form>
      )}

      {tab === "login" && (
        <form onSubmit={loginUser}>
          <input name="email" placeholder="Email" type="email" onChange={handleChange} />
          <input name="password" placeholder="Password" type="password" onChange={handleChange} />
          <button type="submit">Login</button>
        </form>
      )}

      {token && (
        <div style={{ marginTop: "20px", textAlign: "center" }}>
          <button onClick={getProfile}>View Profile</button>
          {profile && (
            <div style={{ marginTop: "15px", background: "#fff", padding: "10px", borderRadius: "5px" }}>
              <h3>{profile.name}</h3>
              <p>Email: {profile.email}</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default App;
