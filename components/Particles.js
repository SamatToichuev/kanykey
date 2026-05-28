export default function Particles(){
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
      <div className="w-full h-full relative">
        <div className="absolute left-8 top-16 w-3 h-3 rounded-full particle-dot opacity-80 animate-float" />
        <div className="absolute left-1/3 top-24 w-5 h-5 rounded-full particle-glow opacity-70 animate-float delay-200" />
        <div className="absolute right-16 top-1/4 w-4 h-4 rounded-full particle-dot opacity-60 animate-float delay-400" />
        <div className="absolute right-10 bottom-20 w-3 h-3 rounded-full bg-peach opacity-35 animate-float delay-600" />
        <div className="absolute left-1/2 top-3/4 w-2 h-2 rounded-full bg-blush opacity-30 animate-float delay-800" />
      </div>
    </div>
  )
}
