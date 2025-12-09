// components/reports/MonthSelector.jsx
const MonthSelector = ({ selectedMonth, onMonthChange }) => {
  const months = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"
  ];

  const currentMonth = new Date().getMonth();
  const currentYear = new Date().getFullYear();

  return (
    <div className="space-y-4">

      {/* Label */}
      <label className="block text-slate-700 dark:text-slate-300 font-medium mb-1">
        Select Month
      </label>

      {/* Dropdown */}
      <select
        value={selectedMonth}
        onChange={(e) => onMonthChange(Number(e.target.value))}
        className="
          w-full px-4 py-3 rounded-xl font-medium
          bg-white dark:bg-[#161B22]
          text-slate-700 dark:text-slate-200
          border border-slate-300 dark:border-[#2D333B]
          shadow-sm focus:ring-2 focus:ring-emerald-500 focus:border-transparent
          transition-all
        "
      >
        {months.map((month, index) => (
          <option
            key={index}
            value={index}
            className="dark:bg-[#161B22] dark:text-slate-200"
          >
            {month} {currentYear}
            {index === currentMonth && " (Current)"}
          </option>
        ))}
      </select>

      {/* Info Card */}
      <div
        className="
          rounded-xl p-4 text-sm
          bg-slate-100 dark:bg-[#151A21]
          border border-slate-200 dark:border-[#2D333B]
          shadow-sm
        "
      >
        <p className="font-semibold mb-1 text-slate-800 dark:text-slate-200">
          📅 Selected: {months[selectedMonth]} {currentYear}
        </p>
        <p className="text-slate-600 dark:text-slate-400">
          Generate a comprehensive health report with AI insights, charts, and
          personalized recommendations.
        </p>
      </div>
    </div>
  );
};

export default MonthSelector;
