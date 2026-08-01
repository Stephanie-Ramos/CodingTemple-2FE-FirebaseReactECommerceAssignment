import { useState } from "react";
import { useNavigate } from "react-router-dom";

import { registerUser } from "../firebase/authService";

function Register() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] =
    useState("");

  const handleSubmit = async (
    e: React.FormEvent
  ) => {
    e.preventDefault();

    try {
      await registerUser(email, password);

      alert("Registration successful!");

      navigate("/");
    } catch (error) {
      console.error(error);
      alert("Registration failed.");
    }
  };

  return (
    <div className="container mt-4">

      <h2 className="text-dark">Register</h2>

      <form onSubmit={handleSubmit}>

        <input
          className="form-control mb-3"
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) =>
            setEmail(e.target.value)
          }
        />

        <input
          className="form-control mb-3"
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) =>
            setPassword(e.target.value)
          }
        />

        <button className="btn btn-primary">
          Register
        </button>

      </form>

    </div>
  );
}

export default Register;