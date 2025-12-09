import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import Button from "../components/common/Button";
import { useEffect, useState } from "react";

const LandingPage = () => {
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();

  const [darkMode, setDarkMode] = useState(() => {
    return localStorage.getItem("darkMode") === "true";
  });

  useEffect(() => {
    if (isAuthenticated) navigate("/dashboard");
  }, [isAuthenticated, navigate]);

  // 🔘 Apply theme
  useEffect(() => {
    if (darkMode) document.documentElement.classList.add("dark");
    else document.documentElement.classList.remove("dark");

    localStorage.setItem("darkMode", darkMode.toString());
  }, [darkMode]);

  const features = [
    {
      icon: "📸",
      title: "AI-Powered Food Scanning",
      description: "Snap a photo and get instant nutritional analysis powered by advanced AI.",
    },
    {
      icon: "📊",
      title: "Track Your Progress",
      description: "Monitor daily calorie and macro intake with clean visuals and insights.",
    },
    {
      icon: "📄",
      title: "Monthly Health Reports",
      description: "Download personalized AI-powered PDF reports anytime.",
    },
    {
      icon: "🎯",
      title: "Smart Goals",
      description: "Set nutrition goals and track your progress effortlessly.",
    },
  ];

  return (
    <div
      className="
      min-h-screen
      text-slate-900 dark:text-white 
      bg-gradient-to-br 
      from-slate-100 via-white to-slate-200 
      dark:from-[#0E141B] dark:via-[#0F1A21] dark:to-[#0D131A]
      transition-colors
    "
    >
      {/* NAV */}
      <nav className="backdrop-blur-md bg-white/60 dark:bg-white/10 border-b border-black/10 dark:border-white/10 sticky top-0 z-40 transition">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">

          <div className="flex items-center gap-2">
            <span className="text-3xl">🥗</span>
            <span className="text-2xl font-bold text-emerald-600 dark:text-emerald-400">NutriScan</span>
          </div>

          <div className="flex items-center gap-6">
            {/* Theme Toggle */}
            <button
              onClick={() => setDarkMode(!darkMode)}
              className="h-10 w-10 flex items-center justify-center rounded-xl 
                         bg-slate-200 dark:bg-slate-800 
                         hover:bg-slate-300 dark:hover:bg-slate-700 transition"
            >
              {darkMode ? "🌙" : "☀️"}
            </button>

            <Link className="text-slate-700 dark:text-slate-300 hover:text-emerald-500 transition" to="/login">
              Login
            </Link>

            <Link to="/signup">
              <Button className="px-5">Get Started</Button>
            </Link>
          </div>
        </div>
      </nav>

      {/* HERO */}
      <header className="max-w-6xl mx-auto px-6 py-24 text-center transition">
        <h1 className="text-5xl md:text-6xl font-extrabold leading-tight mb-6">
          Track Your Nutrition with
          <span className="text-emerald-600 dark:text-emerald-400"> AI Precision</span>
        </h1>

        <p className="text-slate-600 dark:text-slate-300 text-xl max-w-3xl mx-auto mb-10">
          Transform your lifestyle with accurate, AI-powered food analysis.
          Snap, scan, and understand your food instantly.
        </p>

        <div className="flex justify-center gap-4 flex-wrap">
          <Link to="/signup">
            <Button className="px-8 py-4 text-lg bg-emerald-500 hover:bg-emerald-600">
              Start Free Trial
            </Button>
          </Link>
          <Link to="/login">
            <Button variant="outline" className="px-8 py-4 text-lg">
              Sign In
            </Button>
          </Link>
        </div>

        {/* Preview Box */}
        <div className="mt-16 max-w-4xl mx-auto p-8 rounded-3xl 
                        bg-white/70 dark:bg-white/5 
                        border border-slate-300 dark:border-white/10 
                        backdrop-blur-lg shadow-xl transition">
          <div className="aspect-video rounded-2xl 
                          bg-gradient-to-br from-emerald-300/30 to-blue-300/30 
                          dark:from-emerald-500/20 dark:to-blue-500/20
                          flex items-center justify-center">
            <div className="text-center">
              <span className="text-7xl block mb-3">📱</span>
              <p className="text-slate-700 dark:text-slate-300 text-lg">App Preview Coming Soon</p>
            </div>
          </div>
        </div>
      </header>

      {/* FEATURES */}
      <section className="py-20 bg-slate-100 dark:bg-[#0D1117] border-t border-slate-300/50 dark:border-white/10 transition">
        <div className="max-w-7xl mx-auto px-6">

          <h2 className="text-4xl font-bold text-center mb-3">Everything You Need</h2>
          <p className="text-slate-600 dark:text-slate-400 text-lg text-center mb-14">
            Tools designed to make healthy eating simple
          </p>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((f, i) => (
              <div
                key={i}
                className="bg-white/70 dark:bg-white/5 
                           border border-slate-300 dark:border-white/10 
                           rounded-2xl p-6 hover:bg-white/90 dark:hover:bg-white/10 
                           transition shadow-lg backdrop-blur-sm"
              >
                <div className="text-5xl mb-4">{f.icon}</div>
                <h3 className="text-xl font-semibold">{f.title}</h3>
                <p className="text-slate-600 dark:text-slate-400">{f.description}</p>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="py-20 bg-gradient-to-br 
                          from-white to-slate-100 
                          dark:from-[#0F131A] dark:to-[#101720]
                          transition">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-4xl font-bold text-center mb-3">How It Works</h2>
          <p className="text-slate-600 dark:text-slate-400 text-lg text-center mb-16">
            Three simple steps to smarter eating
          </p>

          <div className="grid md:grid-cols-3 gap-12">

            {[
              { step: 1, title: "Capture Your Meal", text: "Take a photo or upload from your gallery." },
              { step: 2, title: "AI Does The Work", text: "Instantly analyze nutrition using advanced AI." },
              { step: 3, title: "Track Progress", text: "Get insights, reports, and recommendations." },
            ].map((item, idx) => (
              <div key={idx} className="text-center">
                <div className="w-16 h-16 rounded-full bg-emerald-500 text-white flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                  {item.step}
                </div>
                <h3 className="text-xl font-semibold">{item.title}</h3>
                <p className="text-slate-600 dark:text-slate-400">{item.text}</p>
              </div>
            ))}

          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-r from-emerald-500 to-emerald-600 transition">
        <div className="max-w-4xl mx-auto text-center px-6">

          <h2 className="text-4xl font-bold mb-4 text-white">
            Ready to Start?
          </h2>

          <p className="text-emerald-100 text-lg mb-10">
            Join thousands improving their diet with AI
          </p>

          <Link to="/signup">
            <button
              className="
                bg-white text-emerald-600 font-semibold 
                px-10 py-4 rounded-xl shadow-lg 
                hover:bg-gray-100 transition text-lg mx-auto block
              "
            >
              Get Started for Free
            </button>
          </Link>

        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-slate-200 dark:bg-[#0B0F14] text-slate-700 dark:text-slate-400 py-10 border-t border-slate-300 dark:border-white/10 transition">
        <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center">

          <div className="flex items-center gap-2 mb-4 md:mb-0">
            <span className="text-3xl">🥗</span>
            <span className="text-2xl font-bold dark:text-white">NutriScan</span>
          </div>

          <p>© 2025 NutriScan. All Rights Reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;
