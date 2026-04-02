const features = [
  {
    title: "Shared State",
    description:
      "Agents and frontend apps share a unified state layer — no more duplicated logic or out-of-sync interfaces.",
    icon: (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
        <rect x="2" y="2" width="7" height="7" rx="1.5" stroke="#818CFF" strokeWidth="1.5"/>
        <rect x="11" y="2" width="7" height="7" rx="1.5" stroke="#818CFF" strokeWidth="1.5"/>
        <rect x="2" y="11" width="7" height="7" rx="1.5" stroke="#818CFF" strokeWidth="1.5"/>
        <rect x="11" y="11" width="7" height="7" rx="1.5" stroke="#818CFF" strokeWidth="1.5"/>
      </svg>
    ),
    accent: "#818CFF",
  },
  {
    title: "Tool-Based GenUI",
    description:
      "Agents generate UI components dynamically via tool calls — rendering rich, interactive interfaces on the fly.",
    icon: (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
        <path d="M3 10H17M10 3V17" stroke="#6FE6F6" strokeWidth="1.5" strokeLinecap="round"/>
        <circle cx="10" cy="10" r="7.5" stroke="#6FE6F6" strokeWidth="1.5"/>
      </svg>
    ),
    accent: "#6FE6F6",
  },
  {
    title: "Agentic Chat",
    description:
      "Full-duplex streaming chat between agents and users with structured message passing and real-time updates.",
    icon: (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
        <path d="M4 4H16C16.55 4 17 4.45 17 5V12C17 12.55 16.55 13 16 13H6L3 16V5C3 4.45 3.45 4 4 4Z" stroke="#A78BFA" strokeWidth="1.5" strokeLinejoin="round"/>
      </svg>
    ),
    accent: "#A78BFA",
  },
  {
    title: "Human in the Loop",
    description:
      "Pause agent workflows at critical decision points and request human confirmation before proceeding.",
    icon: (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
        <circle cx="10" cy="7" r="3" stroke="#6FE6F6" strokeWidth="1.5"/>
        <path d="M4 17C4 14.24 6.69 12 10 12C13.31 12 16 14.24 16 17" stroke="#6FE6F6" strokeWidth="1.5" strokeLinecap="round"/>
      </svg>
    ),
    accent: "#6FE6F6",
  },
  {
    title: "Subgraphs",
    description:
      "Compose complex agent pipelines from modular subgraphs — enabling reusable, composable agentic workflows.",
    icon: (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
        <circle cx="5" cy="10" r="2.5" stroke="#818CFF" strokeWidth="1.5"/>
        <circle cx="15" cy="5" r="2.5" stroke="#818CFF" strokeWidth="1.5"/>
        <circle cx="15" cy="15" r="2.5" stroke="#818CFF" strokeWidth="1.5"/>
        <path d="M7.5 10L12.5 5.5M7.5 10L12.5 14.5" stroke="#818CFF" strokeWidth="1.5" strokeLinecap="round"/>
      </svg>
    ),
    accent: "#818CFF",
  },
  {
    title: "Predictive Updates",
    description:
      "Agents predict and stream partial UI state updates before full completion — creating buttery-smooth interactions.",
    icon: (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
        <path d="M10 3V7M10 13V17M3 10H7M13 10H17" stroke="#A78BFA" strokeWidth="1.5" strokeLinecap="round"/>
        <circle cx="10" cy="10" r="3" stroke="#A78BFA" strokeWidth="1.5"/>
      </svg>
    ),
    accent: "#A78BFA",
  },
  {
    title: "Agentic GenUI",
    description:
      "Generative UI that adapts dynamically to agent state — rendering the right component for every moment.",
    icon: (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
        <rect x="3" y="3" width="14" height="10" rx="1.5" stroke="#6FE6F6" strokeWidth="1.5"/>
        <path d="M7 17H13M10 13V17" stroke="#6FE6F6" strokeWidth="1.5" strokeLinecap="round"/>
      </svg>
    ),
    accent: "#6FE6F6",
  },
];

export default function Features() {
  return (
    <section className="relative py-24 border-t border-white/10">
      <div className="max-w-[1152px] mx-auto px-6">
        {/* Section header */}
        <div className="text-center mb-16">
          <p className="text-xs uppercase tracking-widest font-semibold text-[#AFAFB7] mb-3">
            Protocol Capabilities
          </p>
          <h2 className="text-3xl md:text-4xl font-semibold text-white tracking-tight">
            Everything agents need to talk to users
          </h2>
          <p className="text-[#AFAFB7] mt-4 max-w-[520px] mx-auto text-base leading-relaxed">
            AG-UI defines a rich event stream so your agents can do far more than send text messages.
          </p>
        </div>

        {/* Cards grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="group relative rounded-2xl border border-white/10 bg-white/[0.03] p-6 hover:bg-white/[0.06] hover:border-white/20 transition-all duration-200 cursor-pointer"
            >
              {/* Accent glow on hover */}
              <div
                className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                style={{
                  background: `radial-gradient(ellipse at top left, ${feature.accent}15, transparent 60%)`,
                }}
              />

              <div className="relative z-10">
                <div className="mb-4 w-9 h-9 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center">
                  {feature.icon}
                </div>
                <h3 className="text-white font-semibold text-base mb-2">{feature.title}</h3>
                <p className="text-[#AFAFB7] text-sm leading-relaxed">{feature.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
