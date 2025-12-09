import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import SignUpForm from '../components/auth/SignUpForm';
import ErrorMessage from '../components/common/ErrorMessage';

const SignUpPage = () => {
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { signup } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (email, password) => {
    setError('');
    setLoading(true);

    const result = await signup(email, password);

    if (result.success) {
      navigate('/login', {
        state: { message: 'Account created successfully! Please log in.' }
      });
    } else {
      setError(result.message);
    }

    setLoading(false);
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 
      bg-slate-100 dark:bg-slate-950 transition-colors">

      <div className="
        w-full max-w-md rounded-2xl
        bg-white/70 dark:bg-slate-900/30
        backdrop-blur-xl shadow-2xl
        border border-slate-300 dark:border-white/10
        p-8">

        <div className="text-center mb-6">
          <span className="text-4xl block mb-2">🥗</span>
          <h1 className="text-3xl font-bold text-emerald-600 dark:text-emerald-400">
            NutriScan
          </h1>
          <p className="text-slate-600 dark:text-slate-400 mt-1">
            Create your account
          </p>
        </div>

        {error && <ErrorMessage message={error} onClose={() => setError('')} />}

        <SignUpForm onSubmit={handleSubmit} isLoading={loading} />

        <p className="text-center mt-6 text-slate-700 dark:text-slate-300">
          Already have an account?{" "}
          <Link to="/login" className="text-emerald-600 dark:text-emerald-400 font-semibold hover:underline">
            Sign In
          </Link>
        </p>
      </div>
    </div>
  );
};

export default SignUpPage;
