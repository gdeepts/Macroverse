// FoodResultPage.jsx — Final Dark Theme + Micros Fix + Premium UI

import { useLocation, useNavigate } from "react-router-dom";
import { useEffect } from "react";
import Button from "../components/common/Button";

// Icons for macros
const macroIcons = {
  calories: "🔥",
  protein: "💪",
  carbs: "🥖",
  fats: "🥑",
};

const FoodResultPage = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const nutrients = location.state?.nutrients;

  useEffect(() => {
    if (!nutrients) navigate("/scan");
  }, []);

  if (!nutrients) return null;

  // -------------------------
  // FIX: Convert micros object → array
  // -------------------------

  const formatMicronutrientName = (str) => {
    return str
      .replace(/([A-Z])/g, " $1") // split camelCase
      .replace(/^./, (c) => c.toUpperCase()); // uppercase first letter
  };

  const microsObject = nutrients.micros || {};

  const micros = Object.entries(microsObject).map(([key, value]) => ({
    name: formatMicronutrientName(key),
    level: value,
    description: "", // optional placeholder, backend can add descriptions later
  }));

  const macros = nutrients.macros || {};

  return (
    <div className="min-h-screen bg-[#0D1117] text-white transition-colors pb-20">

      {/* Header */}
      <header className="bg-[#0D1117]/80 backdrop-blur-md border-b border-[#1F2937] px-4 py-4 flex items-center gap-3">
        <button
          onClick={() => navigate("/scan")}
          className="h-10 w-10 flex items-center justify-center rounded-xl bg-[#1F2937] hover:bg-[#2A3441] transition"
        >
          ←
        </button>
        <h1 className="text-xl font-bold">Food Analysis Result</h1>
      </header>

      <div className="max-w-4xl mx-auto px-4 py-8">

        {/* SUCCESS BANNER */}
        <div className="rounded-3xl bg-gradient-to-r from-emerald-500 to-green-600 p-6 shadow-lg flex items-center gap-4">
          <div className="text-5xl">🥗</div>
          <div>
            <h2 className="text-2xl font-bold">Analysis Complete!</h2>
            <p className="opacity-90">Here’s a detailed look at your meal.</p>
          </div>
        </div>

        {/* MACRO SECTION */}
        <section className="mt-8 rounded-3xl bg-[#161B22]/80 backdrop-blur-xl border border-[#1F2937] p-6 shadow-xl">
          <h3 className="text-xl font-semibold mb-4 flex items-center gap-2">
            🔥 Macronutrient Breakdown
          </h3>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {Object.entries(macros).map(([key, value]) => (
              <div
                key={key}
                className="rounded-2xl bg-[#1F2937] p-4 shadow-md border border-[#2D333B]"
              >
                <div className="text-3xl mb-2">
                  {macroIcons[key.toLowerCase()] || "🍽️"}
                </div>
                <p className="text-sm text-gray-400 capitalize">{key}</p>
                <p className="text-xl font-bold mt-1 text-emerald-400">
                  {value}
                  <span className="text-sm text-gray-400 ml-1">
                    {key === "calories" ? "kcal" : "g"}
                  </span>
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* MICRO SECTION */}
        <section className="mt-8 rounded-3xl bg-[#161B22]/80 backdrop-blur-xl border border-[#1F2937] p-6 shadow-xl">
          <h3 className="text-xl font-semibold mb-4 flex items-center gap-2">
            🧪 Micronutrients
          </h3>

          <div className="space-y-3">
            {micros.map((m, idx) => (
              <div
                key={idx}
                className="rounded-xl bg-[#1F2937] p-4 border border-[#2D333B] flex items-center justify-between"
              >
                <div>
                  <p className="font-semibold text-gray-200">{m.name}</p>
                  <p className="text-xs text-gray-400">
                    {m.description || "Micronutrient information"}
                  </p>
                </div>

                <span
                  className={`text-sm font-bold ${
                    m.level === "High"
                      ? "text-green-400"
                      : m.level === "Moderate"
                      ? "text-yellow-400"
                      : m.level === "Low"
                      ? "text-red-400"
                      : "text-gray-400"
                  }`}
                >
                  {m.level}
                </span>
              </div>
            ))}
          </div>

          {/* Note */}
          <div className="mt-4 bg-blue-900/30 border border-blue-800 text-blue-300 p-4 text-sm rounded-xl">
            ℹ️ Micronutrient values are estimates.  
            For medical advice, consult a nutrition expert.
          </div>
        </section>

        {/* ACTION BUTTONS */}
        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-4">
          <button
            onClick={() => navigate("/scan")}
            className="bg-emerald-500 hover:bg-emerald-600 py-3 rounded-2xl text-lg font-semibold shadow-md"
          >
            Scan Another Meal
          </button>

          <button
            onClick={() => navigate("/dashboard")}
            className="border border-[#2D333B] bg-[#1F2937] py-3 rounded-2xl text-lg font-semibold hover:bg-[#2A3441] transition"
          >
            Back to Dashboard
          </button>
        </div>

        {/* TIP */}
        <div className="mt-10 bg-[#1E293B]/70 border border-[#334155] p-6 rounded-2xl shadow-lg">
          <h4 className="font-semibold text-yellow-400 mb-2 flex items-center gap-2">
            💡 Tip
          </h4>
          <p className="text-gray-300 text-sm leading-relaxed">
            Your daily intake has been updated automatically.  
            Visit your Dashboard to see today’s calories, macros, and weekly progress.
          </p>
        </div>
      </div>
    </div>
  );
};

export default FoodResultPage;
