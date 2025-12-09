// ScanFoodPage.jsx — FIXED + UPDATED VERSION

import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { foodAPI, creditsAPI } from "../services/api";
import ImageUpload from "../components/scan/ImageUpload";
import ImagePreview from "../components/scan/ImagePreview";
import CreditsWarning from "../components/scan/CreditsWarning";
import toast from "react-hot-toast";

const ScanFoodPage = () => {
  const [selectedImage, setSelectedImage] = useState(null);
  const [preview, setPreview] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const navigate = useNavigate();

  const handleImageSelect = (file, err) => {
    if (err) {
      setError(err);
      return;
    }
    setSelectedImage(file);
    setPreview(URL.createObjectURL(file));
    setError("");
  };

  const handleAnalyze = async () => {
    if (!selectedImage) return;

    setLoading(true);
    setError("");

    try {
      // 1️⃣ Analyze food
      const response = await foodAPI.analyzeFoodImage(selectedImage);

      console.log("Analyze Response:", response.data);

      // FIX: Extract nutrients properly for all API formats
      const nutrients = response.data?.nutrients || response.data;

      if (!nutrients) throw new Error("No nutrient data returned");

      // 2️⃣ Reduce credits
      await creditsAPI.reduceCredits();

      // 3️⃣ Navigate to food result page
      navigate("/food-result", {
        state: { nutrients }
      });

    } catch (err) {
      console.error(err);
      setError(err?.response?.data?.error || err.message);
      toast.error("Failed to analyze.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F5F7FA] dark:bg-slate-950 transition-colors">

      {/* Header */}
      <header className="bg-[#F5F7FA]/80 dark:bg-slate-950/80 backdrop-blur border-b border-slate-200 dark:border-slate-800 px-4 py-4 flex items-center gap-3">
        <button
          onClick={() => navigate("/dashboard")}
          className="h-10 w-10 flex items-center justify-center rounded-xl bg-slate-200 dark:bg-slate-800 hover:bg-slate-300 dark:hover:bg-slate-700 transition"
        >
          ←
        </button>
        <h1 className="text-xl font-bold text-slate-900 dark:text-white">
          Scan Your Food
        </h1>
      </header>

      {/* Credits Warning */}
      <div className="max-w-3xl mx-auto px-4 mt-6">
        <CreditsWarning credits={10} />
      </div>

      {/* Upload / Preview Card */}
      <div className="max-w-3xl mx-auto px-4 mt-6">
        <div className="rounded-3xl bg-white/40 dark:bg-slate-900/40 backdrop-blur-xl shadow-xl border border-white/20 dark:border-slate-800 p-8">

          {!preview ? (
            <ImageUpload onImageSelect={handleImageSelect} error={error} />
          ) : (
            <ImagePreview
              image={preview}
              onRemove={() => {
                setSelectedImage(null);
                setPreview(null);
              }}
              onAnalyze={handleAnalyze}
              isAnalyzing={loading}
            />
          )}

        </div>
      </div>
    </div>
  );
};

export default ScanFoodPage;
