// components/results/NutrientCard.jsx
const NutrientCard = ({ macros }) => {
  const nutrients = [
    {
      label: 'Calories',
      value: macros.calories,
      unit: 'kcal',
      icon: '🔥',
      color: 'text-red-600',
      bgColor: 'bg-red-50',
      borderColor: 'border-red-200'
    },
    {
      label: 'Protein',
      value: macros.protein,
      unit: 'g',
      icon: '💪',
      color: 'text-blue-600',
      bgColor: 'bg-blue-50',
      borderColor: 'border-blue-200'
    },
    {
      label: 'Carbs',
      value: macros.carbs,
      unit: 'g',
      icon: '🌾',
      color: 'text-green-600',
      bgColor: 'bg-green-50',
      borderColor: 'border-green-200'
    },
    {
      label: 'Fats',
      value: macros.fats,
      unit: 'g',
      icon: '🥑',
      color: 'text-yellow-600',
      bgColor: 'bg-yellow-50',
      borderColor: 'border-yellow-200'
    }
  ];

  return (
    <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
      <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center">
        <span className="mr-2">📊</span>
        Macronutrients
      </h2>
      
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {nutrients.map((nutrient, index) => (
          <div
            key={index}
            className={`${nutrient.bgColor} ${nutrient.borderColor} border-2 rounded-xl p-4 text-center`}
          >
            <div className="text-3xl mb-2">{nutrient.icon}</div>
            <p className="text-sm text-gray-600 font-medium mb-1">
              {nutrient.label}
            </p>
            <p className={`text-2xl font-bold ${nutrient.color}`}>
              {nutrient.value}
              <span className="text-sm ml-1">{nutrient.unit}</span>
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default NutrientCard;