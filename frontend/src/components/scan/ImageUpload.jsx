// components/scan/ImageUpload.jsx
import { validateImage } from '../../utils/validation';
import ErrorMessage from '../common/ErrorMessage';

const ImageUpload = ({ onImageSelect, error }) => {
  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const validationError = validateImage(file);
    if (validationError) {
      onImageSelect(null, validationError);
      return;
    }

    onImageSelect(file, null);
  };

  return (
    <div className="space-y-4">
      <div className="border-2 border-dashed border-gray-300 rounded-xl p-8 text-center hover:border-green-500 transition-colors">
        <input
          type="file"
          accept="image/*"
          onChange={handleFileChange}
          className="hidden"
          id="image-upload"
        />
        
        <label
          htmlFor="image-upload"
          className="cursor-pointer block"
        >
          <svg
            className="mx-auto h-16 w-16 text-gray-400 mb-4"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
            />
          </svg>
          
          <p className="text-lg font-medium text-gray-700 mb-2">
            Click to upload food image
          </p>
          <p className="text-sm text-gray-500">
            PNG, JPG up to 5MB
          </p>
          
          <div className="mt-4">
            <span className="bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded-lg inline-block transition">
              Choose File
            </span>
          </div>
        </label>
      </div>

      {error && <ErrorMessage message={error} />}

      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 text-sm text-blue-800">
        <p className="font-medium mb-2">📸 Tips for best results:</p>
        <ul className="list-disc list-inside space-y-1">
          <li>Good lighting and clear focus</li>
          <li>Food should fill most of the frame</li>
          <li>Avoid shadows and reflections</li>
          <li>Single dish per scan works best</li>
        </ul>
      </div>
    </div>
  );
};

export default ImageUpload;