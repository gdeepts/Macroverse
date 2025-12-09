// components/reports/ReportPreview.jsx
const ReportPreview = ({ reportData }) => {
  if (!reportData) {
    return (
      <div className="bg-gray-50 rounded-xl p-8 text-center">
        <p className="text-gray-500">Generate a report to see preview</p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl shadow-lg p-6 space-y-6">
      <h3 className="text-xl font-bold text-gray-800 mb-4">Report Preview</h3>

      <div>
        <h4 className="font-semibold text-gray-700 mb-2 flex items-center">
          <span className="mr-2">📝</span>
          Overview
        </h4>
        <p className="text-gray-600 bg-gray-50 p-4 rounded-lg">
          {reportData.overview}
        </p>
      </div>

      <div>
        <h4 className="font-semibold text-gray-700 mb-2 flex items-center">
          <span className="mr-2">💡</span>
          Recommendations
        </h4>
        <p className="text-gray-600 bg-green-50 p-4 rounded-lg border border-green-200">
          {reportData.recommendations}
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        <div>
          <h4 className="font-semibold text-gray-700 mb-2 flex items-center">
            <span className="mr-2">📈</span>
            High Consumption
          </h4>
          <p className="text-gray-600 bg-orange-50 p-4 rounded-lg border border-orange-200 text-sm">
            {reportData.highConsumption}
          </p>
        </div>

        <div>
          <h4 className="font-semibold text-gray-700 mb-2 flex items-center">
            <span className="mr-2">📉</span>
            Low Consumption
          </h4>
          <p className="text-gray-600 bg-blue-50 p-4 rounded-lg border border-blue-200 text-sm">
            {reportData.lowConsumption}
          </p>
        </div>
      </div>

      <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 text-sm text-yellow-800">
        <p className="font-medium">⚠️ Preview Only</p>
        <p className="mt-1">
          Full report includes charts and detailed analysis. Download PDF to view complete report.
        </p>
      </div>
    </div>
  );
};

export default ReportPreview;