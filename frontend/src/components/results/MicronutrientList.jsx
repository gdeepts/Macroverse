// components/results/MicronutrientList.jsx
const MicronutrientList = ({ micros }) => {
  const micronutrients = [
    {
      label: 'Vitamin A',
      value: micros.vitaminA,
      icon: '🥕',
      description: 'Important for vision and immune function'
    },
    {
      label: 'Vitamin C',
      value: micros.vitaminC,
      icon: '🍊',
      description: 'Antioxidant and immune support'
    },
    {
      label: 'Iron',
      value: micros.iron,
      icon: '🥩',
      description: 'Essential for oxygen transport'
    },
    {
      label: 'Calcium',
      value: micros.calcium,
      icon: '🥛',
      description: 'Builds strong bones and teeth'
    }
  ];

  return (
    <div className="bg-white rounded-xl shadow-lg p-6">
      <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center">
        <span className="mr-2">💊</span>
        Micronutrients
      </h2>
      
      <div className="space-y-4">
        {micronutrients.map((nutrient, index) => (
          <div
            key={index}
            className="flex items-start p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
          >
            <div className="text-3xl mr-4">{nutrient.icon}</div>
            <div className="flex-1">
              <div className="flex items-center justify-between mb-1">
                <h3 className="font-semibold text-gray-800">{nutrient.label}</h3>
                <span className="text-lg font-bold text-green-600">
                  {nutrient.value}
                </span>
              </div>
              <p className="text-sm text-gray-600">{nutrient.description}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-6 bg-blue-50 border border-blue-200 rounded-lg p-4 text-sm text-blue-800">
        <p className="font-medium">ℹ️ Note:</p>
        <p className="mt-1">
          Micronutrient values are estimates. For precise dietary needs, consult
          a nutritionist or healthcare professional.
        </p>
      </div>
    </div>
  );
};

export default MicronutrientList;