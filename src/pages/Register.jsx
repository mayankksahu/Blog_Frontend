import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

const Register = () => {
  const { register } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    role: "reader",
  });

  const handleSubmit = async (e) => {
  e.preventDefault();
  try {
    await register(form);
    navigate("/");
  } catch (error) {
    alert("Registration failed");
  }
};

  return (
    <div className="p-6 max-w-md mx-auto">
      <h1 className="text-xl font-bold mb-4">Register</h1>
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <input
          placeholder="Name"
          className="border p-2"
          onChange={(e) => setForm({ ...form, name: e.target.value })}
        />
        <input
          placeholder="Email"
          className="border p-2"
          onChange={(e) => setForm({ ...form, email: e.target.value })}
        />
        <input
          type="password"
          placeholder="Password"
          className="border p-2"
          onChange={(e) => setForm({ ...form, password: e.target.value })}
        />
        <select
          className="border p-2"
          onChange={(e) => setForm({ ...form, role: e.target.value })}
        >
          <option value="reader">Reader</option>
          <option value="writer">Writer</option>
        </select>
        <button className="bg-black text-white p-2">Register</button>
      </form>
    </div>
  );
};

export default Register;