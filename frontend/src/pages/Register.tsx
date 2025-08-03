import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import AuthLayout from '../components/AuthLayout';

const Register = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: '', password: '', confirm: '' });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (form.password === form.confirm) {
      // 🔒 Real logic here
      navigate('/home');
    } else {
      alert("Les mots de passe ne correspondent pas !");
    }
  };

  return (
    <AuthLayout>
      <h4 className="fw-bold mb-3 text-primary">Créer un compte</h4>
      <form onSubmit={handleSubmit}>
        <div className="form-group text-start mb-3">
          <label>Email</label>
          <input type="email" name="email" className="form-control" value={form.email}
            onChange={handleChange} required />
        </div>
        <div className="form-group text-start mb-3">
          <label>Mot de passe</label>
          <input type="password" name="password" className="form-control" value={form.password}
            onChange={handleChange} required />
        </div>
        <div className="form-group text-start mb-4">
          <label>Confirmer le mot de passe</label>
          <input type="password" name="confirm" className="form-control" value={form.confirm}
            onChange={handleChange} required />
        </div>
        <button type="submit" className="btn btn-success w-100">S'inscrire</button>
        <p className="mt-3 text-muted">Déjà un compte ? <span className="text-decoration-underline text-primary" style={{cursor: 'pointer'}} onClick={() => navigate('/login')}>Se connecter</span></p>
      </form>
    </AuthLayout>
  );
};

export default Register;
