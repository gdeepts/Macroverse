// DashboardPage.jsx

import { useEffect, useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import api from "../services/api";
import toast from "react-hot-toast";

const DashboardPage = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const [userData, setUserData] = useState(null);
  const [loading, setLoading] = useState(true);

  const [todayData, setTodayData] = useState({
    calories: 0,
    protein: 0,
    carbs: 0,
    fats: 0,
  });

  const [weeklyCalories, setWeeklyCalories] = useState([]); // for infographic
  const [streakDays, setStreakDays] = useState(0); // weekly progress ring

  const [darkMode, setDarkMode] = useState(
    () => localStorage.getItem("darkMode") === "true"
  );

  // 🌙 Dark mode toggle
  useEffect(() => {
    if (darkMode) document.documentElement.classList.add("dark");
    else document.documentElement.classList.remove("dark");
    localStorage.setItem("darkMode", darkMode.toString());
  }, [darkMode]);

  // 🔢 Number animation helper
  const animateValue = (start, end, setter) => {
    let startTime;
    const duration = 600;

    const step = (ts) => {
      if (!startTime) startTime = ts;
      const progress = Math.min((ts - startTime) / duration, 1);
      const value = Math.floor(start + (end - start) * progress);
      setter(value);
      if (progress < 1) requestAnimationFrame(step);
    };

    requestAnimationFrame(step);
  };

  useEffect(() => {
    fetchUserData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [location.pathname]);

  const fetchUserData = async () => {
    try {
      const response = await api.get("/auth/user/me");
      const data = response.data;
      setUserData(data);

      const todayISO = new Date().toISOString().split("T")[0];
      const currentMonth = new Date().getMonth();

      const monthLog = data.foodLogs?.monthlyLogs?.find(
        (log) => log.month === currentMonth
      );

      if (monthLog && Array.isArray(monthLog.dailyEntries)) {
        const entriesSorted = [...monthLog.dailyEntries].sort(
          (a, b) => new Date(a.date) - new Date(b.date)
        );

        // Last 7 days calories (for bar chart)
        const last7 = entriesSorted.slice(-7);
        const weekly = last7.map((entry) => {
          const d = new Date(entry.date);
          const label = d.toLocaleDateString("en-US", { weekday: "short" });
          return { label, calories: entry.calories || 0 };
        });
        setWeeklyCalories(weekly);

        // Weekly "intake days" (for progress ring)
        const intakeDays = last7.filter((e) => (e.calories || 0) > 0).length;
        setStreakDays(intakeDays);

        // Today entry for macros
        const todayEntry = entriesSorted.find(
          (e) => new Date(e.date).toISOString().split("T")[0] === todayISO
        );

        if (todayEntry) {
          animateValue(todayData.calories, todayEntry.calories || 0, (v) =>
            setTodayData((prev) => ({ ...prev, calories: v }))
          );
          animateValue(todayData.protein, todayEntry.protein || 0, (v) =>
            setTodayData((prev) => ({ ...prev, protein: v }))
          );
          animateValue(todayData.carbs, todayEntry.carbs || 0, (v) =>
            setTodayData((prev) => ({ ...prev, carbs: v }))
          );
          animateValue(todayData.fats, todayEntry.fats || 0, (v) =>
            setTodayData((prev) => ({ ...prev, fats: v }))
          );
        }
      }

      if (location.state?.refresh) {
  navigate(location.pathname, { replace: true, state: {} });
}

    } catch (error) {
      console.error("Failed to fetch user data:", error);
    } finally {
      setLoading(false);
    }
  };

  const today = new Date();
  const dayLabel = today.toLocaleDateString("en-US", { weekday: "long" });
  const dateLabel = today.toLocaleDateString("en-US", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });

  // Dummy activity stats (use real fields from backend if you have them)
  const stepsToday = userData?.activity?.stepsToday ?? 5500;
  const stepsTarget = userData?.activity?.stepsTarget ?? 8000;
  const waterGlasses = userData?.activity?.waterGlasses ?? 6;
  const waterTarget = userData?.activity?.waterTarget ?? 12;

  const breakfastKcal =
    userData?.todayMeals?.breakfastCalories ?? `${456} - ${512}`;
  const lunchKcal =
    userData?.todayMeals?.lunchCalories ?? `${456} - ${512}`;

  const macrosTotal =
    todayData.protein + todayData.carbs + todayData.fats || 1;
  const macroPercent = (val) =>
    Math.round((val / macrosTotal) * 100) || 0;

  const maxWeeklyCalories =
    weeklyCalories.length > 0
      ? Math.max(...weeklyCalories.map((d) => d.calories))
      : 1;

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen bg-slate-50 dark:bg-slate-950">
        <div className="animate-spin rounded-full h-12 w-12 border-4 border-emerald-500 border-t-transparent" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-50 transition-colors">
      {/* Floating refresh */}
      <button
        onClick={fetchUserData}
        className="fixed bottom-20 right-5 z-30 rounded-full bg-emerald-500 px-4 py-3 text-white shadow-lg hover:bg-emerald-600 active:scale-95 transition-transform"
      >
        ⟳
      </button>

      {/* Top bar */}
      <header className="bg-slate-50/80 dark:bg-slate-950/80 backdrop-blur border-b border-slate-200/70 dark:border-slate-800">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-emerald-100 text-lg">
              🥗
            </div>
            <div>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Good {today.getHours() < 12 ? "morning" : "evening"},
              </p>
              <p className="font-semibold">
  {userData?.name || userData?.email || "User"}
</p>

            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="flex items-center rounded-full bg-emerald-50 dark:bg-slate-800 px-3 py-1 text-xs">
              <span className="mr-1 text-emerald-600 font-semibold">
                {userData?.credits ?? 0}
              </span>
              <span className="text-slate-500 dark:text-slate-300">
                credits
              </span>
            </div>

            <button
              onClick={() => setDarkMode(!darkMode)}
              className="flex h-9 w-9 items-center justify-center rounded-full bg-slate-100 dark:bg-slate-800"
            >
              {darkMode ? "🌙" : "☀️"}
            </button>

            <button
              onClick={() => navigate("/profile")}
              className="hidden sm:flex h-9 w-9 items-center justify-center rounded-full bg-emerald-500 text-sm font-semibold text-white"
            >
              {userData?.email?.[0]?.toUpperCase() || "U"}
            </button>
          </div>
        </div>
      </header>

      {/* Main content */}
      <main className="mx-auto max-w-5xl px-4 pb-24 pt-4">
        {/* Top hero card (like screenshot) */}
        <section className="rounded-3xl bg-white dark:bg-slate-900 shadow-sm px-4 py-4 sm:px-6 sm:py-6">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="text-xs uppercase tracking-wide text-slate-400">
                Daily intake
              </p>
              <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
                Your Weekly Progress
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {dayLabel}, {dateLabel}
              </p>
            </div>

            {/* Circular progress (days tracked this week) */}
            <div className="flex items-center gap-4">
              <div className="relative h-16 w-16">
                <div className="absolute inset-0 rounded-full bg-emerald-100" />
                <div
                  className="absolute inset-1 rounded-full border-4 border-emerald-500"
                  style={{
                    clipPath: `polygon(50% 0, 100% 0, 100% 100%, 0 100%, 0 0)`,
                  }}
                />
                <div className="absolute inset-[6px] rounded-full bg-white dark:bg-slate-900 flex items-center justify-center">
                  <span className="text-sm font-semibold text-emerald-600">
                    {streakDays || 0}d
                  </span>
                </div>
              </div>
              <div className="text-xs text-slate-500 dark:text-slate-400 max-w-[150px]">
                You’ve tracked intake for{" "}
                <span className="font-semibold text-emerald-600">
                  {streakDays || 0} / 7
                </span>{" "}
                days this week.
              </div>
            </div>
          </div>

          {/* Quick stats row (steps, water, daily calories) */}
          <div className="mt-4 grid grid-cols-3 gap-3 text-xs sm:text-sm">
            {/* Steps */}
            <div className="rounded-2xl bg-slate-50 dark:bg-slate-800 px-3 py-3">
              <p className="text-slate-500 flex items-center gap-1">
                <span>👣</span> Step to walk
              </p>
              <p className="mt-1 text-lg font-semibold">
                {stepsToday.toLocaleString()}
                <span className="ml-1 text-xs text-slate-500">steps</span>
              </p>
              <div className="mt-2 h-1.5 rounded-full bg-slate-200 dark:bg-slate-700">
                <div
                  className="h-full rounded-full bg-emerald-500"
                  style={{
                    width: `${Math.min(
                      100,
                      (stepsToday / stepsTarget) * 100
                    )}%`,
                  }}
                />
              </div>
            </div>

            {/* Water */}
            <div className="rounded-2xl bg-slate-50 dark:bg-slate-800 px-3 py-3">
              <p className="text-slate-500 flex items-center gap-1">
                <span>💧</span> Drink water
              </p>
              <p className="mt-1 text-lg font-semibold">
                {waterGlasses}
                <span className="ml-1 text-xs text-slate-500">glass</span>
              </p>
              <div className="mt-2 h-1.5 rounded-full bg-slate-200 dark:bg-slate-700">
                <div
                  className="h-full rounded-full bg-sky-500"
                  style={{
                    width: `${Math.min(
                      100,
                      (waterGlasses / waterTarget) * 100
                    )}%`,
                  }}
                />
              </div>
            </div>

            {/* Daily calories */}
            <div className="rounded-2xl bg-slate-50 dark:bg-slate-800 px-3 py-3">
              <p className="text-slate-500 flex items-center gap-1">
                <span>🔥</span> Daily intake
              </p>
              <p className="mt-1 text-lg font-semibold">
                {todayData.calories}
                <span className="ml-1 text-xs text-slate-500">kcal</span>
              </p>
              <p className="mt-1 text-[11px] text-slate-500">
                Auto-updated after each scan.
              </p>
            </div>
          </div>
        </section>

        {/* Calendar & Meals + Right side infographics */}
        <section className="mt-5 grid gap-5 lg:grid-cols-[2.2fr,1.5fr]">
          {/* Left: calendar + meals */}
          <div className="space-y-4">
            {/* Date strip */}
            <div className="rounded-3xl bg-white dark:bg-slate-900 shadow-sm px-4 py-3">
              <div className="flex items-center justify-between mb-3">
                <p className="text-sm font-semibold">Today</p>
                <p className="text-xs text-slate-500">
                  {dayLabel}, {dateLabel}
                </p>
              </div>
              <div className="flex justify-between text-center text-xs">
                {["S", "M", "T", "W", "T", "F", "S"].map((d, idx) => {
                  const isToday =
                    idx === today.getDay(); /* 0-6 */
                  return (
                    <div
                      key={d}
                      className="flex flex-1 flex-col items-center"
                    >
                      <span className="mb-1 text-[11px] text-slate-400">
                        {d}
                      </span>
                      <button
                        className={`flex h-8 w-8 items-center justify-center rounded-full text-xs ${
                          isToday
                            ? "bg-emerald-500 text-white shadow"
                            : "bg-slate-100 dark:bg-slate-800 text-slate-600"
                        }`}
                      >
                        {today.getDate() -
                          (today.getDay() - idx || 0)}
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Meals */}
            <div className="rounded-3xl bg-white dark:bg-slate-900 shadow-sm px-4 py-4">
              <h3 className="text-sm font-semibold mb-3">
                Today’s Meals
              </h3>
              <div className="space-y-3 text-xs sm:text-sm">
                {/* Breakfast card */}
                <div className="flex items-center justify-between rounded-2xl bg-slate-50 dark:bg-slate-800 px-3 py-3">
                  <div className="flex items-center gap-3">
                    <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-amber-100 text-lg">
                      🥞
                    </div>
                    <div>
                      <p className="font-semibold">Breakfast</p>
                      <p className="text-[11px] text-slate-500">
                        {dayLabel} morning
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-xs text-slate-500">Calories</p>
                    <p className="font-semibold">{breakfastKcal} kcal</p>
                  </div>
                </div>

                {/* Lunch card */}
                <div className="flex items-center justify-between rounded-2xl bg-slate-50 dark:bg-slate-800 px-3 py-3">
                  <div className="flex items-center gap-3">
                    <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-orange-100 text-lg">
                      🍛
                    </div>
                    <div>
                      <p className="font-semibold">Lunch time</p>
                      <p className="text-[11px] text-slate-500">
                        Keep it balanced
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-xs text-slate-500">Calories</p>
                    <p className="font-semibold">{lunchKcal} kcal</p>
                  </div>
                </div>
              </div>

              {/* Primary actions */}
              <div className="mt-4 grid grid-cols-2 gap-3 text-xs sm:text-sm">
                <button
                  onClick={() => navigate("/scan")}
                  className="flex items-center justify-center gap-2 rounded-2xl bg-emerald-500 py-3 font-semibold text-white shadow-sm active:scale-[0.98] transition-transform"
                >
                  <span></span> Scan Food
                </button>
                <button
                  onClick={() => navigate("/reports")}
                  className="flex items-center justify-center gap-2 rounded-2xl bg-slate-900 py-3 font-semibold text-white shadow-sm active:scale-[0.98] transition-transform"
                >
                  <span></span> View Reports
                </button>
              </div>
            </div>
          </div>

          {/* Right: infographics */}
          <div className="space-y-4">
            {/* Macros card */}
            <div className="rounded-3xl bg-white dark:bg-slate-900 shadow-sm px-4 py-4">
              <h3 className="text-sm font-semibold mb-3">
                Today’s Nutrition
              </h3>
              <div className="space-y-3 text-xs sm:text-sm">
                <MacroRow
                  label="Protein"
                  value={todayData.protein}
                  unit="g"
                  percent={macroPercent(todayData.protein)}
                  barClass="bg-sky-500"
                />
                <MacroRow
                  label="Carbs"
                  value={todayData.carbs}
                  unit="g"
                  percent={macroPercent(todayData.carbs)}
                  barClass="bg-emerald-500"
                />
                <MacroRow
                  label="Fats"
                  value={todayData.fats}
                  unit="g"
                  percent={macroPercent(todayData.fats)}
                  barClass="bg-amber-500"
                />
              </div>
            </div>

            {/* Weekly bar chart */}
            <div className="rounded-3xl bg-white dark:bg-slate-900 shadow-sm px-4 py-4">
              <div className="flex items-center justify-between mb-3">
                <div>
                  <h3 className="text-sm font-semibold">Calories</h3>
                  <p className="text-[11px] text-slate-500">
                    Last 7 days overview
                  </p>
                </div>
                <p className="text-xs text-slate-500">
                  Target:{" "}
                  <span className="font-semibold">
                    {userData?.dailyCalorieTarget ?? 1920} kcal
                  </span>
                </p>
              </div>

              <div className="flex h-32 items-end gap-2">
                {weeklyCalories.length === 0 && (
                  <p className="text-xs text-slate-500">
                    No log data yet for this week.
                  </p>
                )}

                {weeklyCalories.map((item) => (
                  <div
                    key={item.label}
                    className="flex flex-1 flex-col items-center justify-end gap-1"
                  >
                    <div className="relative flex-1 w-5 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                      <div
                        className="absolute bottom-0 left-0 right-0 rounded-full bg-emerald-400/90"
                        style={{
                          height: `${
                            (item.calories / maxWeeklyCalories) * 100 || 0
                          }%`,
                        }}
                      />
                    </div>
                    <p className="text-[11px] text-slate-500">
                      {item.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* About/Profile buttons */}
            <div className="grid grid-cols-2 gap-3 text-xs sm:text-sm">
              <button
                onClick={() => navigate("/about")}
                className="rounded-2xl bg-slate-100 dark:bg-slate-800 py-3 font-semibold flex items-center justify-center gap-2"
              >
                 About us
              </button>
              <button
                onClick={() => navigate("/profile")}
                className="rounded-2xl bg-slate-100 dark:bg-slate-800 py-3 font-semibold flex items-center justify-center gap-2"
              >
                 Profile
              </button>
            </div>
          </div>
        </section>
      </main>

      {/* Mobile bottom nav */}
      <nav className="fixed bottom-0 left-0 right-0 z-20 border-t border-slate-200 bg-white/95 px-6 py-2 text-xs shadow-inner dark:border-slate-800 dark:bg-slate-950/95 sm:hidden">
        <div className="mx-auto flex max-w-md items-center justify-between">
          <BottomNavItem label="Home" icon="🏠" onClick={() => navigate("/")} />
          <BottomNavItem
            label="Progress"
            icon="📊"
            onClick={() => navigate("/reports")}
          />
          <button
            onClick={() => navigate("/scan")}
            className="flex h-11 w-11 -translate-y-4 items-center justify-center rounded-full bg-emerald-500 text-lg shadow-lg text-white active:scale-95 transition-transform"
          >
            📷
          </button>
          <BottomNavItem
            label="About"
            icon="⭐"
            onClick={() => navigate("/about")}
          />
          <BottomNavItem
            label="Menu"
            icon="👤"
            onClick={() => navigate("/profile")}
          />
        </div>
      </nav>
    </div>
  );
};

// Small components
const MacroRow = ({ label, value, unit, percent, barClass }) => (
  <div>
    <div className="mb-1 flex items-center justify-between text-xs">
      <p>{label}</p>
      <p className="font-semibold">
        {value} <span className="text-[11px] text-slate-500">{unit}</span>
      </p>
    </div>
    <div className="h-1.5 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
      <div
        className={`h-full rounded-full ${barClass}`}
        style={{ width: `${Math.min(100, percent)}%` }}
      />
    </div>
    <p className="mt-1 text-[11px] text-slate-500">{percent}% of today</p>
  </div>
);

const BottomNavItem = ({ label, icon, onClick }) => (
  <button
    onClick={onClick}
    className="flex flex-col items-center gap-0.5 text-[11px] text-slate-500"
  >
    <span className="text-lg">{icon}</span>
    <span>{label}</span>
  </button>
);

export default DashboardPage;
