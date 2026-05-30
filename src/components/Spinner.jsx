export default function Spinner({ fullPage = false, size = 'md' }) {
  const sizeClasses = {
    sm: 'h-5 w-5',
    md: 'h-8 w-8',
    lg: 'h-12 w-12',
    xl: 'h-16 w-16',
  };

  const spinner = (
    <div className={`${sizeClasses[size]} relative`}>
      <div className="absolute inset-0 rounded-full border-2 border-slate-700"></div>
      <div className="absolute inset-0 rounded-full border-2 border-transparent border-t-indigo-500 border-r-cyan-500 animate-spin"></div>
    </div>
  );

  if (fullPage) {
    return (
      <div className="fixed inset-0 flex items-center justify-center bg-slate-900/80 backdrop-blur-sm z-50">
        <div className="flex flex-col items-center gap-4">
          <div className="relative">
            <div className="h-16 w-16 rounded-full border-2 border-slate-700"></div>
            <div className="absolute inset-0 h-16 w-16 rounded-full border-2 border-transparent border-t-indigo-500 border-r-cyan-500 animate-spin"></div>
          </div>
          <p className="text-slate-400 text-sm animate-pulse">Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex items-center justify-center py-12">
      <div className="flex flex-col items-center gap-3">
        {spinner}
        <p className="text-slate-400 text-sm animate-pulse">Loading...</p>
      </div>
    </div>
  );
}
