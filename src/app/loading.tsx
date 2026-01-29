'use client'

export default function Loading() {
  return (
    <div className="fixed inset-0 bg-gradient-to-br from-primary via-secondary to-accent flex items-center justify-center z-50 overflow-hidden">
      {/* Animated background particles */}
      <div className="absolute inset-0">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute w-2 h-2 bg-white/10 rounded-full animate-float"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 3}s`,
              animationDuration: `${3 + Math.random() * 2}s`
            }}
          />
        ))}
      </div>

      <div className="flex flex-col items-center space-y-8 z-10">
        {/* Animated Character */}
        <div className="relative">
          {/* Character Body */}
          <div className="w-20 h-24 bg-gradient-to-b from-blue-400 to-blue-600 rounded-t-full relative">
            {/* Head */}
            <div className="w-16 h-16 bg-gradient-to-b from-yellow-300 to-yellow-500 rounded-full absolute -top-8 left-2 shadow-lg">
              {/* Eyes */}
              <div className="absolute top-4 left-3 w-2 h-2 bg-black rounded-full animate-pulse"></div>
              <div className="absolute top-4 right-3 w-2 h-2 bg-black rounded-full animate-pulse" style={{ animationDelay: '0.5s' }}></div>
              {/* Mouth */}
              <div className="absolute bottom-3 left-1/2 transform -translate-x-1/2 w-4 h-2 bg-red-400 rounded-full"></div>
            </div>
            {/* Arms */}
            <div className="absolute -left-2 top-6 w-4 h-8 bg-gradient-to-b from-yellow-300 to-yellow-500 rounded-full animate-bounce" style={{ animationDelay: '0s' }}></div>
            <div className="absolute -right-2 top-6 w-4 h-8 bg-gradient-to-b from-yellow-300 to-yellow-500 rounded-full animate-bounce" style={{ animationDelay: '0.3s' }}></div>
          </div>
          {/* Legs */}
          <div className="flex justify-center space-x-2 mt-1">
            <div className="w-3 h-6 bg-gradient-to-b from-blue-600 to-blue-800 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
            <div className="w-3 h-6 bg-gradient-to-b from-blue-600 to-blue-800 rounded-full animate-bounce" style={{ animationDelay: '0.4s' }}></div>
          </div>
        </div>

        {/* Spinning Rings */}
        <div className="relative">
          <div className="w-24 h-24 border-4 border-white/20 border-t-white rounded-full animate-spin"></div>
          <div className="absolute inset-2 border-4 border-transparent border-r-blue-400 rounded-full animate-spin" style={{ animationDirection: 'reverse', animationDuration: '1.5s' }}></div>
          <div className="absolute inset-4 border-4 border-transparent border-b-purple-400 rounded-full animate-spin" style={{ animationDuration: '1s' }}></div>
        </div>
      </div>

      <style dangerouslySetInnerHTML={{
        __html: `
          .progress {
            animation: progress 3s ease-in-out infinite;
          }
          @keyframes progress {
            0% { width: 0%; }
            100% { width: 100%; }
          }
        `
      }} />
    </div>
  );
}