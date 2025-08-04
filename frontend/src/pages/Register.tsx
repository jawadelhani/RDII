import { useState } from "react";
import { useNavigate } from "react-router-dom";
import AuthLayout from "../components/AuthLayout";
import { useRegister } from "../hooks/useRegister";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { registerSchema } from "../schema/SchemaAuth";

const Register = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: "", password: "", confirm: "" });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const { mutate: register, isPending, error } = useRegister();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const result = registerSchema.safeParse(form);

    if (!result.success) {
        const firstError = result.error.issues[0];
        toast.error(firstError.message); 
        return;
    }
    
    register(
      { email: form.email, password: form.password },
      {
        onSuccess: () => {
          toast.success("Compte créé avec succès !");
          navigate("/login");
        },
        onError: () => {
          toast.error(error?.message || "Erreur lors de l'inscription");
        },
      }
    );
  };

  return (
    <AuthLayout>
      <h4 className="fw-bold mb-3 text-primary">Créer un compte</h4>
      <form onSubmit={handleSubmit}>
        <div className="form-group text-start mb-3">
          <label>Email</label>
          <input
            type="email"
            name="email"
            className="form-control"
            value={form.email}
            onChange={handleChange}
            required
          />
        </div>
        <div className="form-group text-start mb-3">
          <label>Mot de passe</label>
          <input
            type="password"
            name="password"
            className="form-control"
            value={form.password}
            onChange={handleChange}
            required
          />
        </div>
        <div className="form-group text-start mb-4">
          <label>Confirmer le mot de passe</label>
          <input
            type="password"
            name="confirm"
            className="form-control"
            value={form.confirm}
            onChange={handleChange}
            required
          />
        </div>
        <button type="submit" className="btn btn-success w-100">
          S'inscrire
        </button>
        <p className="mt-3 text-muted">
          Déjà un compte ?{" "}
          <span
            className="text-decoration-underline text-primary"
            style={{ cursor: "pointer" }}
            onClick={() => navigate("/login")}
          >
            Se connecter
          </span>
        </p>
      </form>
    </AuthLayout>
  );
};

export default Register;
