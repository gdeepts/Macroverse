// components/scan/CreditsWarning.jsx
import { Link } from 'react-router-dom';

const CreditsWarning = ({ credits, threshold = 10 }) => {
  if (credits >= threshold) return null;

  const isLow = credits < 5;
  const isZero = credits === 0;

  return (
    <div
      className={`rounded-xl p-4 border ${
        isZero
          ? 'bg-red-50 border-red-200 text-red-800'
          : isLow
          ? 'bg-orange-50 border-orange-200 text-orange-800'
          : 'bg-yellow-50 border-yellow-200 text-yellow-800'
      }`}
    >
      <div className="flex items-start">
        <span className="text-2xl mr-3">
          {isZero ? '🚫' : isLow ? '⚠️' : '💡'}
        </span>
        <div className="flex-1">
          <h4 className="font-semibold mb-1">
            {isZero
              ? 'No Credits Remaining'
              : isLow
              ? 'Low Credits'
              : 'Running Low on Credits'}
          </h4>
          <p className="text-sm mb-3">
            {isZero ? (
              <>You need credits to scan food. Each scan costs 5 credits.</>
            ) : (
              <>
                You have <strong>{credits} credits</strong> remaining. Each scan
                costs 5 credits.
              </>
            )}
          </p>
          <Link
            to="/profile"
            className={`inline-block px-4 py-2 rounded-lg font-medium transition ${
              isZero
                ? 'bg-red-600 hover:bg-red-700 text-white'
                : 'bg-green-600 hover:bg-green-700 text-white'
            }`}
          >
            Add Credits
          </Link>
        </div>
      </div>
    </div>
  );
};

export default CreditsWarning;