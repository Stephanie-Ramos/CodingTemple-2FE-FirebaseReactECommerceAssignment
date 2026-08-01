import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { loginUser } from "../firebase/authService";
import { FirebaseError } from "firebase/app";

function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      await loginUser(email, password);

      alert("Login successful!");

      navigate("/");
    } catch (error: unknown) {
        console.error(error);

        if (error instanceof FirebaseError) {
            alert(error.code);
        } else if (error instanceof Error) {
            alert(error.message);
        } else {
            alert("An unexpected error occurred.");
        }
    }
  };

  return (
    <div className="container mt-4">
      <h2 className="text-dark">Login</h2>

      <form onSubmit={handleSubmit}>
        <input
          className="form-control mb-3"
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          className="form-control mb-3"
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button className="btn btn-success">
          Login
        </button>
      </form>
    </div>
  );
}

export default Login;