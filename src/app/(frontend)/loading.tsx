
export default function Loading() {
  return (
    <div className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-background/90 backdrop-blur-md">
      {/* Premium Loader Container */}
      <div className="relative flex flex-col items-center justify-center gap-8">

        {/* Animated Rings */}
        <div className="relative flex h-24 w-24 items-center justify-center">
          {/* Outer spreading glow */}
          <div className="absolute inset-0 rounded-full border-2 border-primary-light animate-[ping_2s_cubic-bezier(0,0,0.2,1)_infinite] opacity-20"></div>

          {/* Track ring */}
          <div className="absolute inset-2 rounded-full border-[3px] border-gray-100"></div>

          {/* Primary spinning ring */}
          <div className="absolute inset-2 rounded-full border-[3px] border-transparent border-t-primary border-r-primary animate-spin"></div>

          {/* Secondary counter-spinning ring */}
          <div className="absolute inset-6 rounded-full border-[3px] border-transparent border-b-primary-light border-l-primary-light animate-[spin_1.5s_linear_infinite_reverse]"></div>

          {/* Center core */}
          <div className="absolute h-3 w-3 rounded-full bg-brand-gradient animate-pulse shadow-md"></div>
        </div>

        {/* Loading Text */}
        <div className="flex flex-col items-center gap-2">
          <p className="text-sm font-bold uppercase tracking-[0.3em] text-primary">
            Loading
          </p>
          {/* Bouncing dots */}
          <div className="flex items-center gap-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-primary-light animate-bounce" style={{ animationDelay: '0ms' }}></span>
            <span className="h-1.5 w-1.5 rounded-full bg-primary-light animate-bounce" style={{ animationDelay: '150ms' }}></span>
            <span className="h-1.5 w-1.5 rounded-full bg-primary-light animate-bounce" style={{ animationDelay: '300ms' }}></span>
          </div>
        </div>

      </div>
    </div>
  )
}
