export default function LoadingSpinner() {
  return (
    <div className="flex flex-col items-center justify-center py-12">
      <div className="relative">
        {/* Outer spinning ring */}
        <div className="w-16 h-16 border-4 border-gray-200 border-t-ipl-blue rounded-full animate-spin"></div>
        
        {/* Inner cricket ball */}
        <div className="absolute inset-2 w-8 h-8 bg-gradient-to-r from-red-500 to-red-600 rounded-full flex items-center justify-center animate-pulse">
          <div className="w-1 h-6 bg-white rounded-full opacity-80"></div>
        </div>
      </div>
      
      <div className="mt-6 text-center">
        <h3 className="text-lg font-semibold text-gray-700">Loading IPL Data</h3>
        <p className="text-sm text-gray-500 mt-1">Fetching the latest scores and stats...</p>
        
        {/* Loading dots */}
        <div className="flex items-center justify-center space-x-1 mt-3">
          <div className="w-2 h-2 bg-ipl-blue rounded-full animate-bounce"></div>
          <div className="w-2 h-2 bg-ipl-blue rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
          <div className="w-2 h-2 bg-ipl-blue rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
        </div>
      </div>
    </div>
  );
}