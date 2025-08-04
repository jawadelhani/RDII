import { useState } from "react";
import { useNavigate } from "react-router-dom";
import AuthLayout from "../components/AuthLayout";
import { useLogin } from "../hooks/useLogin";
import { toast } from "react-toastify";
import { loginSchema } from "../schema/SchemaAuth";

const Login = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const { mutate: login, isPending, error } = useLogin();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const result = loginSchema.safeParse({ email, password });

    if (!result.success) {
        const firstError = result.error.issues[0];
        toast.error(firstError.message); 
        return;
    }
    
    login(result.data, {
      onSuccess: () => {
        toast.success("Connexion réussie !");
        navigate("/");
      },
      onError: () => {
        toast.error(error?.message || "Erreur lors de la connexion");
      },
    });
  };

  return (
    <AuthLayout>
      <h4 className="fw-bold mb-3 text-primary">Se connecter</h4>
      <form onSubmit={handleSubmit}>
        <div className="form-group text-start mb-3">
          <label>Email</label>
          <input
            type="email"
            className="form-control"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>
        <div className="form-group text-start mb-4">
          <label>Mot de passe</label>
          <input
            type="password"
            className="form-control"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>
        <button type="submit" className="btn btn-primary w-100">
          Connexion
        </button>
        <p className="mt-3 text-muted">
          Pas de compte ?{" "}
          <span
            className="text-decoration-underline text-primary"
            style={{ cursor: "pointer" }}
            onClick={() => navigate("/register")}
          >
            Créer un compte
          </span>
        </p>
      </form>
    </AuthLayout>
  );
};

export default Login;
