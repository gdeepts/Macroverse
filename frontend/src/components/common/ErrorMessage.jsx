// components/common/ErrorMessage.jsx
const ErrorMessage = ({ message, onClose }) => {
  if (!message) return null;

  return (
    <div
      className="
        p-4 rounded-xl flex items-start gap-3
        bg-red-100 dark:bg-red-900/30
        border border-red-300 dark:border-red-800
        text-red-700 dark:text-red-300
        shadow-sm
      "
    >
      <svg
        className="h-5 w-5 flex-shrink-0"
        fill="currentColor"
        viewBox="0 0 20 20"
      >
        <path d="M10 18a8 8 0 110-16 8 8 0 010 16zm-1-5h2v2H9v-2zm0-6h2v4H9V7z" />
      </svg>

      <p className="flex-1 text-sm">{message}</p>

      {onClose && (
        <button onClick={onClose} className="hover:text-red-500 dark:hover:text-red-400">
          ✖
        </button>
      )}
    </div>
  );
};

export default ErrorMessage;
  