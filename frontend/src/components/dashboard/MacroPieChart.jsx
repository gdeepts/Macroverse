// components/dashboard/MacroPieChart.jsx
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from 'recharts';

const MacroPieChart = ({ protein, carbs, fats }) => {
  // Calculate caloric contribution
  const proteinCals = protein * 4;
  const carbsCals = carbs * 4;
  const fatsCals = fats * 9;
  const total = proteinCals + carbsCals + fatsCals;

  const data = [
    { name: 'Protein', value: Math.round((proteinCals / total) * 100) },
    { name: 'Carbs', value: Math.round((carbsCals / total) * 100) },
    { name: 'Fats', value: Math.round((fatsCals / total) * 100) }
  ];

  const COLORS = ['#3B82F6', '#10B981', '#EF4444']; // Blue, Green, Red

  return (
    <div className="bg-white rounded-xl shadow-lg p-6">
      <h3 className="text-xl font-semibold mb-4">Macro Distribution</h3>
      <ResponsiveContainer width="100%" height={300}>
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            labelLine={false}
            label={({ name, value }) => `${name}: ${value}%`}
            outerRadius={80}
            fill="#8884d8"
            dataKey="value"
          >
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
            ))}
          </Pie>
          <Tooltip />
          <Legend />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
};

export default MacroPieChart;