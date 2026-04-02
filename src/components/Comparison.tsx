const protocols = [
  {
    name: "AG-UI",
    isHighlighted: true,
    features: {
      "Real-time streaming": true,
      "Bidirectional events": true,
      "Frontend-native": true,
      "Framework agnostic": true,
      "Human-in-the-loop": true,
      "Generative UI": true,
      "Open standard": true,
    },
  },
  {
    name: "MCP",
    isHighlighted: false,
    features: {
      "Real-time streaming": false,
      "Bidirectional events": false,
      "Frontend-native": false,
      "Framework agnostic": true,
      "Human-in-the-loop": false,
      "Generative UI": false,
      "Open standard": true,
    },
  },
  {
    name: "A2A",
    isHighlighted: false,
    features: {
      "Real-time streaming": true,
      "Bidirectional events": true,
      "Frontend-native": false,
      "Framework agnostic": true,
      "Human-in-the-loop": false,
      "Generative UI": false,
      "Open standard": true,
    },
  },
];

const featureKeys = [
  "Real-time streaming",
  "Bidirectional events",
  "Frontend-native",
  "Framework agnostic",
  "Human-in-the-loop",
  "Generative UI",
  "Open standard",
];

function Check({ supported }: { supported: boolean }) {
  if (supported) {
    return (
      <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-[#818CFF]/20">
        <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
          <path d="M2 6L5 9L10 3" stroke="#818CFF" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </span>
    );
  }
  return (
    <span className="inline-flex items-center justify-center w-6 h-6">
      <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
        <path d="M3 3L9 9M9 3L3 9" stroke="#AFAFB7" strokeWidth="1.5" strokeLinecap="round"/>
      </svg>
    </span>
  );
}

export default function Comparison() {
  return (
    <section className="relative py-24 border-t border-white/10">
      {/* Background blob */}
      <div
        className="pointer-events-none absolute right-0 top-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full"
        style={{
          background: "#818CFF",
          opacity: 0.08,
          filter: "blur(120px)",
        }}
      />

      <div className="max-w-[1152px] mx-auto px-6 relative z-10">
        {/* Header */}
        <div className="text-center mb-14">
          <p className="text-xs uppercase tracking-widest font-semibold text-[#AFAFB7] mb-3">
            Protocol Comparison
          </p>
          <h2 className="text-3xl md:text-4xl font-semibold text-white tracking-tight">
            AG-UI vs other protocols
          </h2>
          <p className="text-[#AFAFB7] mt-4 max-w-[480px] mx-auto text-base leading-relaxed">
            AG-UI is purpose-built for the agent↔user layer — filling the gap that MCP and A2A leave open.
          </p>
        </div>

        {/* Table */}
        <div className="rounded-2xl border border-white/10 overflow-hidden">
          {/* Header row */}
          <div className="grid grid-cols-4 bg-white/[0.03] border-b border-white/10">
            <div className="px-6 py-4 text-xs uppercase tracking-widest text-[#AFAFB7] font-semibold">
              Feature
            </div>
            {protocols.map((p) => (
              <div
                key={p.name}
                className={`px-6 py-4 text-sm font-semibold text-center ${
                  p.isHighlighted ? "text-white" : "text-[#AFAFB7]"
                }`}
              >
                {p.isHighlighted ? (
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#818CFF]/20 border border-[#818CFF]/30 text-[#818CFF] text-xs font-semibold">
                    {p.name}
                    <span className="text-[10px] text-[#818CFF]/70">✦</span>
                  </span>
                ) : (
                  p.name
                )}
              </div>
            ))}
          </div>

          {/* Feature rows */}
          {featureKeys.map((key, i) => (
            <div
              key={key}
              className={`grid grid-cols-4 border-b border-white/[0.06] last:border-0 ${
                i % 2 === 0 ? "bg-transparent" : "bg-white/[0.015]"
              }`}
            >
              <div className="px-6 py-4 text-sm text-[#AFAFB7]">{key}</div>
              {protocols.map((p) => (
                <div key={p.name} className="px-6 py-4 flex items-center justify-center">
                  <Check supported={p.features[key as keyof typeof p.features]} />
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
