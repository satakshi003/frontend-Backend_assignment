import { useState } from "react";
import API from "../api/axios";
import { useNavigate, Link } from "react-router-dom";

export default function Login() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    email: "",
    password: "",
    role: "user",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await API.post("/auth/login", {
        email: form.email,
        password: form.password,
      });

      const loggedInUser = res.data.data.user;

      // Validate selected role with actual DB role
      if (loggedInUser.role !== form.role) {
        alert(
          `This account is registered as "${loggedInUser.role}". Please select the correct role.`
        );
        return;
      }

      navigate("/dashboard");
    } catch (err) {
      alert(err.response?.data?.message || "Login failed");
    }
  };

  return (
    <div className="container">
      <div className="card">
        <h2>Login</h2>
        <form onSubmit={handleSubmit}>
          <input
            name="email"
            placeholder="Email"
            onChange={handleChange}
            required
          />
          <input
            name="password"
            type="password"
            placeholder="Password"
            onChange={handleChange}
            required
          />

          {/* Role Selection */}
          {/* Role Selection */}
<div
  style={{
    display: "flex",
    justifyContent: "center",
    gap: "30px",
    marginBottom: "20px",
    marginTop: "10px",
  }}
>
  <label style={{ display: "flex", alignItems: "center", gap: "6px" }}>
    <input
      type="radio"
      name="role"
      value="user"
      checked={form.role === "user"}
      onChange={handleChange}
    />
    User
  </label>

  <label style={{ display: "flex", alignItems: "center", gap: "6px" }}>
    <input
      type="radio"
      name="role"
      value="admin"
      checked={form.role === "admin"}
      onChange={handleChange}
    />
    Admin
  </label>
</div>

          <button type="submit">Login</button>
        </form>

        <div className="link">
          <Link to="/register">Create an account</Link>
        </div>
      </div>
    </div>
  );
}