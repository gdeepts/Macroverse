
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { creditsAPI } from "../services/api";
import api from "../services/api";
import ErrorMessage from "../components/common/ErrorMessage";
import Button from "../components/common/Button";

const ProfilePage = () => {
  const { logout } = useAuth();
  const navigate = useNavigate();
  const [userData, setUserData] = useState(null);

  const [loading, setLoading] = useState(true);
  const [creditsLoading, setCreditsLoading] = useState(false);

  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");

  const [emailNotifications, setEmailNotifications] = useState(true);
  const [autoSave, setAutoSave] = useState(true);

  useEffect(() => {
    fetchUserData();
  }, []);

  const fetchUserData = async () => {
    try {
      const res = await api.get("/auth/user/me");
      setUserData(res.data);
    } catch (err) {
      setError("Failed to load profile");
    } finally {
      setLoading(false);
    }
  };

  const handleAddCredits = async () => {
    setCreditsLoading(true);
    setError("");
    setSuccess("");

    try {
      const res = await creditsAPI.addCredits();
      setUserData((prev) => ({ ...prev, credits: res.data.credits }));
      setSuccess("Successfully added 5 credits! 💳");
      setTimeout(() => setSuccess(""), 3000);
    } catch (err) {
      setError("Failed to add credits");
    } finally {
      setCreditsLoading(false);
    }
  };

  const handleLogout = () => {
  logout();
  navigate("/");   
};


  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen bg-slate-950">
        <div className="animate-spin h-12 w-12 border-4 border-emerald-400 border-t-transparent rounded-full"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-100 dark:bg-slate-950 text-slate-900 dark:text-white">

      {/* Top header with back button */}
      <header className="sticky top-0 z-20 bg-slate-50/70 dark:bg-slate-950/70 backdrop-blur-md border-b border-slate-200/50 dark:border-slate-800/50 px-4 py-4 flex items-center gap-3">
        <button
          onClick={() => navigate("/dashboard")}
          className="h-10 w-10 flex items-center justify-center rounded-xl bg-slate-200 dark:bg-slate-800 hover:bg-slate-300 dark:hover:bg-slate-700 transition"
        >
          ←
        </button>

        <h1 className="text-xl font-bold">Profile Settings</h1>
      </header>

      <main className="max-w-3xl mx-auto px-4 pt-6 space-y-8">

        {/* SUCCESS + ERROR */}
        {error && <ErrorMessage message={error} onClose={() => setError("")} />}
        {success && (
          <div className="rounded-xl bg-emerald-500/10 border border-emerald-400 p-4 text-emerald-300 text-sm font-medium">
            {success}
          </div>
        )}

        {/* PROFILE CARD — Gradient Ring + Glass Card */}
        <section className="relative">
          <div className="absolute inset-0 blur-3xl bg-emerald-500/20 dark:bg-emerald-400/10 -z-10 rounded-3xl" />

          <div className="rounded-3xl bg-white/30 dark:bg-slate-900/30 backdrop-blur-xl border border-white/20 dark:border-slate-700/30 shadow-xl p-6">
            <div className="flex items-center gap-5">

              {/* Gradient avatar ring */}
              <div className="relative">
                <div className="absolute inset-0 rounded-full bg-gradient-to-br from-emerald-400 to-blue-500 blur-md opacity-40"></div>
                <div className="relative h-20 w-20 rounded-full bg-slate-900 dark:bg-slate-800 flex items-center justify-center text-3xl font-bold text-white shadow-xl border border-white/20">
                  {userData?.email?.[0]?.toUpperCase() || "U"}
                </div>
              </div>

              {/* User info */}
              <div>
                <p className="text-lg font-semibold">
                  {userData?.name || userData?.email}
                </p>
                <p className="text-sm text-slate-500 dark:text-slate-400">
                  Member since {new Date().toLocaleDateString("en-US", { month: "short", year: "numeric" })}
                </p>
                <span className="mt-2 inline-block px-3 py-1 rounded-full bg-emerald-100 dark:bg-emerald-900/40 text-emerald-600 dark:text-emerald-300 text-xs font-medium">
                  Active Account
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* CREDIT CARD — Premium Glass UI */}
        <section>
          <div className="relative">
            <div className="absolute inset-0 blur-2xl bg-emerald-500/30 dark:bg-emerald-400/10 rounded-3xl -z-10"></div>

            <div className="rounded-3xl bg-gradient-to-br from-emerald-500/90 to-emerald-700/90 dark:from-emerald-600/70 dark:to-emerald-800/80 backdrop-blur-xl shadow-2xl border border-white/20 p-6 text-white">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm opacity-80">Available Credits</p>
                  <p className="text-5xl font-bold mt-1">{userData?.credits ?? 0}</p>
                  <p className="text-xs opacity-80 mt-2">
                    You can scan {Math.floor((userData?.credits || 0) / 5)} meals
                  </p>
                </div>

                <div className="text-6xl opacity-20">💳</div>
              </div>

              <button
                onClick={handleAddCredits}
                disabled={creditsLoading}
                className="mt-6 w-full bg-white/90 text-emerald-700 font-semibold py-3 rounded-xl shadow hover:bg-white transition active:scale-95"
              >
                {creditsLoading ? "Adding..." : "+ Add 5 Credits"}
              </button>
            </div>
          </div>
        </section>

        {/* BASIC SETTINGS */}
        <section className="space-y-4">
          <h2 className="text-lg font-semibold">Preferences</h2>

          {/* SETTINGS TILE CARD */}
          <div className="rounded-3xl bg-white/20 dark:bg-slate-900/20 backdrop-blur-xl border border-white/20 dark:border-slate-700/30 shadow-xl p-4 space-y-6">

            {/* Email notifications */}
            <SettingToggle
              label="Email Notifications"
              desc="Receive weekly nutrition updates"
              enabled={emailNotifications}
              setEnabled={setEmailNotifications}
            />

            <div className="border-t border-slate-200/40 dark:border-slate-700/40"></div>

            {/* Auto-save scans */}
            <SettingToggle
              label="Auto-save Scans"
              desc="Automatically save your food scan history"
              enabled={autoSave}
              setEnabled={setAutoSave}
            />
          </div>
        </section>

        {/* ABOUT CREDITS INFO */}
        <section className="rounded-3xl bg-blue-50 dark:bg-blue-900/20 border border-blue-200/50 dark:border-blue-800/40 p-6">
          <h3 className="font-semibold text-blue-900 dark:text-blue-300 mb-3 flex items-center gap-2">
            ℹ️ About Credits
          </h3>
          <ul className="text-sm text-blue-800 dark:text-blue-400 space-y-1">
            <li>• Each food scan costs 5 credits</li>
            <li>• Credits do not expire</li>
            <li>• Monthly reports are free</li>
          </ul>
        </section>

        {/* DANGER ZONE */}
       {/* Logout Button (small, clean) */}
<div className="flex justify-center pt-4 pb-10">
  <button
    onClick={handleLogout}
    className="px-6 py-3 rounded-xl 
               bg-red-100 text-red-600
               dark:bg-red-900/30 dark:text-red-300
               hover:bg-red-200 dark:hover:bg-red-800 
               transition font-semibold text-sm shadow 
               active:scale-95"
  >
    Logout
  </button>
</div>


      </main>
    </div>
  );
};


const SettingToggle = ({ label, desc, enabled, setEnabled }) => (
  <div className="flex items-center justify-between">
    <div>
      <p className="font-medium">{label}</p>
      <p className="text-sm text-slate-500 dark:text-slate-400">{desc}</p>
    </div>

    <button
      onClick={() => setEnabled(!enabled)}
      className={`relative inline-flex h-7 w-14 items-center rounded-full transition ${
        enabled ? "bg-emerald-500" : "bg-slate-500/40"
      }`}
    >
      <span
        className={`inline-block h-5 w-5 transform rounded-full bg-white shadow transition ${
          enabled ? "translate-x-7" : "translate-x-1"
        }`}
      ></span>
    </button>
  </div>
);

export default ProfilePage;
