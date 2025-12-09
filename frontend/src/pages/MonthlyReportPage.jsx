// MonthlyReportPage.jsx — Light + Dark theme, no white blocks in dark mode

import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { foodAPI } from "../services/api";
import MonthSelector from "../components/reports/MonthSelector";
import ErrorMessage from "../components/common/ErrorMessage";

const MonthlyReportPage = () => {
  const navigate = useNavigate();
  const [selectedMonth, setSelectedMonth] = useState(new Date().getMonth());
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleGenerateReport = async () => {
    setLoading(true);
    setError("");

    try {
      const response = await foodAPI.getMonthlyReport(selectedMonth);
      const blob = new Blob([response.data], { type: "application/pdf" });
      const url = window.URL.createObjectURL(blob);

      const link = document.createElement("a");
      link.href = url;
      link.download = `monthly_report_${selectedMonth + 1}.pdf`;
      link.click();

      window.URL.revokeObjectURL(url);
    } catch (err) {
      setError(err.response?.data?.error || "Failed to generate report");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-[#0D1117] text-slate-900 dark:text-white pb-20 transition-colors">

      {/* Header (same style as other pages) */}
      <header className="bg-slate-50/80 dark:bg-[#0D1117]/80 backdrop-blur-md border-b border-slate-200 dark:border-[#1F2937] px-4 py-4 flex items-center gap-3">
        <button
          onClick={() => navigate("/dashboard")}
          className="h-10 w-10 flex items-center justify-center rounded-xl bg-slate-200 dark:bg-[#1F2937] hover:bg-slate-300 dark:hover:bg-[#2A3441] transition"
        >
          ←
        </button>

        <h1 className="text-xl font-bold">Monthly Health Report</h1>
      </header>

      <div className="max-w-3xl mx-auto px-4 py-8">
        {error && (
          <ErrorMessage message={error} onClose={() => setError("")} />
        )}

        {/* Main Container */}
        <div
          className="
            rounded-3xl 
            bg-white/90 dark:bg-[#161B22]/80
            backdrop-blur-xl 
            border border-slate-200 dark:border-[#1F2937]
            shadow-xl 
            p-8
          "
        >
          {/* Month Selector */}
          <MonthSelector
            selectedMonth={selectedMonth}
            onMonthChange={setSelectedMonth}
          />

          {/* Generate Button */}
          <button
            onClick={handleGenerateReport}
            disabled={loading}
            className="
              w-full mt-6 
              bg-emerald-500 
              hover:bg-emerald-600 
              disabled:opacity-50 
              py-3 
              text-lg 
              font-semibold 
              rounded-2xl 
              shadow-md
              text-white
            "
          >
            {loading ? "Generating PDF..." : "Generate Report"}
          </button>

          {/* Info Block */}
          <div
            className="
              mt-8
              bg-blue-50 dark:bg-[#1E293B]/60 
              border border-blue-200 dark:border-[#334155] 
              rounded-2xl 
              p-6 
              shadow-md
            "
          >
            <h3 className="font-semibold text-blue-900 dark:text-blue-300 mb-3 flex items-center gap-2">
              📄 What’s Included
            </h3>

            <ul className="list-disc list-inside space-y-2 text-sm text-blue-800 dark:text-blue-100">
              <li>AI-generated monthly nutrition insights</li>
              <li>Macro distribution pie chart</li>
              <li>Daily calorie intake trends</li>
              <li>Weekly performance comparison</li>
              <li>Personalized recommendations</li>
            </ul>

            <p className="mt-4 text-xs text-blue-700 dark:text-blue-300 opacity-80">
              The report is automatically generated based on your food logs for the selected month.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MonthlyReportPage;
