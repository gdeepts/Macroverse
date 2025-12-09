// components/dashboard/CalorieLineChart.jsx
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const CalorieLineChart = ({ dailyEntries }) => {
  // Format data for chart (last 7 days)
  const data = dailyEntries.slice(-7).map((entry, index) => ({
    day: new Date(entry.date).toLocaleDateString('en-US', { weekday: 'short' }),
    calories: entry.calories
  }));

  return (
    <div className="bg-white rounded-xl shadow-lg p-6">
      <h3 className="text-xl font-semibold mb-4">7-Day Calorie Trend</h3>
      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="day" />
          <YAxis />
          <Tooltip />
          <Line 
            type="monotone" 
            dataKey="calories" 
            stroke="#10B981" 
            strokeWidth={3}
            dot={{ r: 5 }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};

export default CalorieLineChart;