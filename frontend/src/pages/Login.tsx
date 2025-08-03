import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import AuthLayout from '../components/AuthLayout';

const Login = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // 🔒 Replace this with real auth logic
    if (email && password) navigate('/home'); 
  };

  return (
    <AuthLayout>
      <h4 className="fw-bold mb-3 text-primary">Se connecter</h4>
      <form onSubmit={handleSubmit}>
        <div className="form-group text-start mb-3">
          <label>Email</label>
          <input type="email" className="form-control" value={email}
            onChange={(e) => setEmail(e.target.value)} required />
        </div>
        <div className="form-group text-start mb-4">
          <label>Mot de passe</label>
          <input type="password" className="form-control" value={password}
            onChange={(e) => setPassword(e.target.value)} required />
        </div>
        <button type="submit" className="btn btn-primary w-100">Connexion</button>
        <p className="mt-3 text-muted">Pas de compte ? <span className="text-decoration-underline text-primary" style={{cursor: 'pointer'}} onClick={() => navigate('/register')}>Créer un compte</span></p>
      </form>
    </AuthLayout>
  );
};

export default Login;
