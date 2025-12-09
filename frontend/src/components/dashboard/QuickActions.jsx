// components/dashboard/QuickActions.jsx
import { useNavigate } from 'react-router-dom';

const QuickActions = () => {
  const navigate = useNavigate();

  const actions = [
    {
      title: 'Scan New Food',
      description: 'Upload or capture food image',
      icon: '📸',
      gradient: 'from-green-500 to-green-600',
      hoverGradient: 'hover:from-green-600 hover:to-green-700',
      path: '/scan'
    },
    {
      title: 'View Reports',
      description: 'Generate monthly health insights',
      icon: '📊',
      gradient: 'from-blue-500 to-blue-600',
      hoverGradient: 'hover:from-blue-600 hover:to-blue-700',
      path: '/reports'
    },
    {
      title: 'Food History',
      description: 'View all scanned meals',
      icon: '📝',
      gradient: 'from-purple-500 to-purple-600',
      hoverGradient: 'hover:from-purple-600 hover:to-purple-700',
      path: '/history'
    },
    {
      title: 'Profile Settings',
      description: 'Manage account and credits',
      icon: '⚙️',
      gradient: 'from-gray-500 to-gray-600',
      hoverGradient: 'hover:from-gray-600 hover:to-gray-700',
      path: '/profile'
    }
  ];

  return (
    <div className="mb-8">
      <h2 className="text-2xl font-bold text-gray-800 mb-4">Quick Actions</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {actions.map((action, index) => (
          <button
            key={index}
            onClick={() => navigate(action.path)}
            className={`bg-gradient-to-r ${action.gradient} ${action.hoverGradient} text-white p-6 rounded-xl shadow-lg transition transform hover:scale-105 text-left`}
          >
            <div className="text-4xl mb-3">{action.icon}</div>
            <h3 className="text-lg font-semibold mb-1">{action.title}</h3>
            <p className="text-sm opacity-90">{action.description}</p>
          </button>
        ))}
      </div>
    </div>
  );
};

export default QuickActions;