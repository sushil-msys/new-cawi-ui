export default function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden pt-14">
      {/* Atmospheric blur blobs */}
      <div
        className="pointer-events-none absolute left-1/2 top-1/3 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full"
        style={{
          background: "#818CFF",
          opacity: 0.18,
          filter: "blur(140px)",
        }}
      />
      <div
        className="pointer-events-none absolute left-1/3 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full"
        style={{
          background: "#6FE6F6",
          opacity: 0.13,
          filter: "blur(140px)",
        }}
      />
      <div
        className="pointer-events-none absolute right-1/4 top-2/3 w-[400px] h-[400px] rounded-full"
        style={{
          background: "#7C3AED",
          opacity: 0.1,
          filter: "blur(120px)",
        }}
      />

      {/* Badge */}
      <div className="relative z-10 flex items-center gap-2 mb-6">
        <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-white/15 bg-white/5 text-xs font-semibold text-[#AFAFB7] tracking-wide uppercase">
          <span className="w-1.5 h-1.5 rounded-full bg-[#6FE6F6] inline-block" />
          Open Protocol
        </span>
      </div>

      {/* Headline */}
      <div className="relative z-10 text-center max-w-[800px] px-6">
        <h1 className="text-5xl md:text-6xl lg:text-7xl font-semibold leading-[1.1] tracking-tight text-white mb-6">
          The Open Protocol for{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#818CFF] via-[#A78BFA] to-[#6FE6F6]">
            Agent↔User
          </span>{" "}
          Interaction
        </h1>
        <p className="text-[#AFAFB7] text-lg md:text-xl leading-relaxed max-w-[600px] mx-auto mb-10">
          AG-UI standardizes how AI agents connect with frontend applications — enabling seamless, real-time human-agent interaction across any framework.
        </p>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href="#"
            className="w-full sm:w-auto px-6 py-3 rounded-full bg-white text-black text-sm font-semibold hover:bg-white/90 transition-colors duration-150 text-center"
          >
            Explore the Protocol
          </a>
          <a
            href="#"
            className="w-full sm:w-auto px-6 py-3 rounded-full border border-white/20 bg-white/5 text-white text-sm font-semibold hover:bg-white/10 transition-colors duration-150 text-center"
          >
            See AG-UI in Action
          </a>
        </div>
      </div>

      {/* Partner logos bar */}
      <div className="relative z-10 mt-20 w-full border-t border-white/10">
        <p className="text-center text-xs text-[#AFAFB7] uppercase tracking-widest font-semibold mt-8 mb-6">
          Works with every major AI framework
        </p>
        <div className="flex items-center justify-center flex-wrap gap-8 px-6 pb-16 opacity-60">
          {["LangGraph", "Mastra", "Google", "Microsoft", "AWS", "CrewAI", "Vercel AI"].map((name) => (
            <span key={name} className="text-sm font-semibold text-[#AFAFB7] tracking-wide">
              {name}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
