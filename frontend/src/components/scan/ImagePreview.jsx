// components/scan/ImagePreview.jsx
import Button from '../common/Button';

const ImagePreview = ({ image, onRemove, onAnalyze, isAnalyzing }) => {
  const imageUrl = image instanceof File 
    ? URL.createObjectURL(image) 
    : image;

  return (
    <div className="space-y-4">
      <div className="relative rounded-xl overflow-hidden shadow-lg">
        <img
          src={imageUrl}
          alt="Food preview"
          className="w-full h-auto max-h-96 object-cover"
        />
        
        {isAnalyzing && (
          <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center">
            <div className="text-center text-white">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-white mx-auto mb-4"></div>
              <p className="text-lg font-semibold">Analyzing your food...</p>
              <p className="text-sm opacity-75">This may take a few seconds</p>
            </div>
          </div>
        )}
      </div>

      <div className="flex gap-4">
        <Button
          onClick={onAnalyze}
          fullWidth
          isLoading={isAnalyzing}
          disabled={isAnalyzing}
        >
          {isAnalyzing ? 'Analyzing...' : 'Analyze Food'}
        </Button>
        
        {!isAnalyzing && (
          <Button
            onClick={onRemove}
            variant="secondary"
            className="flex-shrink-0"
          >
            Remove
          </Button>
        )}
      </div>

      {isAnalyzing && (
        <div className="bg-green-50 border border-green-200 rounded-lg p-4 text-sm text-green-800">
          <p className="font-medium">🔍 AI is analyzing...</p>
          <p className="mt-1">Identifying food items and calculating nutrition values</p>
        </div>
      )}
    </div>
  );
};

export default ImagePreview;