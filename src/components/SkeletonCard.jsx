export default function SkeletonCard() {
  return (
    <div className="glass-card flex flex-col overflow-hidden animate-pulse">
      <div className="h-48 bg-white/5 p-4 flex items-center justify-center">
        <div className="w-32 h-32 bg-white/10 rounded-full"></div>
      </div>
      
      <div className="p-5 flex-1 flex flex-col">
        <div className="w-16 h-3 bg-white/10 rounded mb-3"></div>
        <div className="w-full h-5 bg-white/20 rounded mb-2"></div>
        <div className="w-2/3 h-5 bg-white/20 rounded mb-4"></div>
        
        <div className="space-y-2 mb-6">
          <div className="w-full h-3 bg-white/10 rounded"></div>
          <div className="w-5/6 h-3 bg-white/10 rounded"></div>
          <div className="w-4/6 h-3 bg-white/10 rounded"></div>
        </div>
        
        <div className="flex items-center justify-between mt-auto pt-4 border-t border-gaming-border">
          <div className="w-20 h-6 bg-white/20 rounded"></div>
          <div className="w-10 h-10 bg-white/10 rounded-lg"></div>
        </div>
      </div>
    </div>
  );
}
