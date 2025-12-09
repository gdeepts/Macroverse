// components/dashboard/TodaysSummary.jsx
const TodaysSummary = ({ calories, protein, carbs, fats }) => {
  const nutrients = [
    {
      label: 'Calories',
      value: calories,
      unit: '',
      icon: '🔥',
      color: 'bg-red-100',
      textColor: 'text-red-600'
    },
    {
      label: 'Protein',
      value: protein,
      unit: 'g',
      icon: '💪',
      color: 'bg-blue-100',
      textColor: 'text-blue-600'
    },
    {
      label: 'Carbs',
      value: carbs,
      unit: 'g',
      icon: '🌾',
      color: 'bg-green-100',
      textColor: 'text-green-600'
    },
    {
      label: 'Fats',
      value: fats,
      unit: 'g',
      icon: '🥑',
      color: 'bg-yellow-100',
      textColor: 'text-yellow-600'
    }
  ];

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
      {nutrients.map((nutrient, index) => (
        <div
          key={index}
          className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow"
        >
          <div className="flex items-center justify-between mb-3">
            <p className="text-gray-500 text-sm font-medium">{nutrient.label}</p>
            <div className={`w-10 h-10 ${nutrient.color} rounded-full flex items-center justify-center`}>
              <span className="text-2xl">{nutrient.icon}</span>
            </div>
          </div>
          <p className={`text-3xl font-bold ${nutrient.textColor}`}>
            {nutrient.value}
            <span className="text-lg ml-1">{nutrient.unit}</span>
          </p>
        </div>
      ))}
    </div>
  );
};

export default TodaysSummary;