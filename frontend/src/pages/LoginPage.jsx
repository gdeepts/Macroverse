import { useState, useEffect } from 'react';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import LoginForm from '../components/auth/LoginForm';
import ErrorMessage from '../components/common/ErrorMessage';

const LoginPage = () => {
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const [successMessage, setSuccessMessage] = useState(location.state?.message || '');

  useEffect(() => {
    if (successMessage) {
      const timer = setTimeout(() => setSuccessMessage(''), 5000);
      return () => clearTimeout(timer);
    }
  }, [successMessage]);

  const handleSubmit = async (email, password) => {
    setError('');
    setLoading(true);

    const result = await login(email, password);
    if (result.success) navigate('/dashboard');
    else setError(result.message);

    setLoading(false);
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 
      bg-slate-100 dark:bg-slate-950 transition-colors">

      {/* GLASS CARD */}
      <div className="
        w-full max-w-md rounded-2xl
        bg-white/70 dark:bg-slate-900/30 
        backdrop-blur-xl shadow-2xl
        border border-slate-300 dark:border-white/10
        p-8 transition-colors">

        {/* Logo */}
        <div className="text-center mb-6">
          <span className="text-4xl block mb-2">🥗</span>
          <h1 className="text-3xl font-bold text-emerald-600 dark:text-emerald-400">
            NutriScan
          </h1>
          <p className="text-slate-600 dark:text-slate-400 mt-1">
            Sign in to continue tracking
          </p>
        </div>

        {successMessage && (
          <div className="bg-green-100 dark:bg-green-900/40 
              text-green-700 dark:text-green-300
              border border-green-300 dark:border-green-800
              p-3 rounded-lg mb-4">
            {successMessage}
          </div>
        )}

        {error && <ErrorMessage message={error} onClose={() => setError('')} />}

        <LoginForm onSubmit={handleSubmit} isLoading={loading} />

        <p className="text-center mt-6 text-slate-700 dark:text-slate-300">
          Don’t have an account?{" "}
          <Link to="/signup" className="text-emerald-600 dark:text-emerald-400 font-semibold hover:underline">
            Sign Up
          </Link>
        </p>
      </div>
    </div>
  );
};

export default LoginPage;
