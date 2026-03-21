"use client";

import React from "react";

const FEATURES_1 = [
    {
        title: "AI-powered routing",
        description: "Describe your priorities, we optimize the rest.",
        illustration: "chat",
    },
    {
        title: "Live insights",
        description: "See your network in real time.",
        illustration: "charts",
    },
    {
        title: "Edit in place",
        description: "Click any device or rule to refine instantly.",
        illustration: "grid",
    },
] as const;

const FEATURES = [
    {
        title: "AI-powered routing",
        description: "Describe your priorities, we optimize the rest.",
        illustration: "chat",
    },
    {
        title: "Live insights",
        description: "See your network in real time.",
        illustration: "charts",
    },
    {
        title: "Edit in place",
        description: "Click any device or rule to refine instantly.",
        illustration: "grid",
    },
    {
        title: "Export & reports",
        description: "Human-readable, export-ready data.",
        illustration: "code",
    },
    {
        title: "Safe changes",
        description: "Review before applying, rollback in one click.",
        illustration: "diff",
    },
    {
        title: "Predictive bandwidth",
        description: "Anticipate demand, avoid slowdowns.",
        illustration: "spark",
    },
] as const;

const Features = () => {
    return (
        <section className="relative z-10 w-full px-6 py-24 md:py-32">
            <div className="h-px bg-gradient-to-r mb-16 w-[50%] mx-auto from-transparent via-fuchsia-400/75 to-transparent" />
            {/* <div className="absolute top-0 left-0 w-full h-full bg-black/25 z-10 pointer-events-none" /> */}
            <div className="mx-auto max-w-6xl">
                <header className="mx-auto max-w-3xl text-center">
                    <h2 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl md:text-5xl">
                        Features that <em>simplify</em> your network
                    </h2>
                    <p className="mt-4 text-lg text-white/70">
                        Everything you need to manage your internet without the
                        complexity, guesswork, or support tickets.
                    </p>
                </header>

                <section className="mt-16 flex flex-col gap-5">
                    <article className=" grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                        <div
                            className="relative  h-[45vh] -z-10 rounded-2xl  bg-neutral-900"
                            style={{
                                background: `
                            linear-gradient(to top, purple 0%, purple 5%, transparent 70%, black 100%)
                            `,
                            }}
                        >
                            <div className="relative w-full h-full p-6 border-t border-l border-fuchsia-950/60 rounded-2xl flex flex-col">
                                <div
                                    className="w-full h-full rounded-2xl absolute top-0 left-0 -z-5"
                                    style={{
                                        background: `
                            linear-gradient(to right, #490047 0%, black 1%, transparent 90%, transparent 100%)
                        `,
                                    }}
                                />
                                <h3 className="text-lg z-40 font-semibold text-white">
                                    Chat to build
                                </h3>
                                <p className="mt-2 text-sm z-40 text-white/60">
                                    Describe your priorities, we optimize the
                                    rest.
                                </p>
                                <div className="mt-4 z-40 flex flex-1 flex-col gap-2 overflow-hidden rounded-lg bg-black/40 p-2.5 ring-1 ring-white/5">
                                    <div className="ml-0 mr-auto max-w-[80%] rounded-lg rounded-bl-none bg-fuchsia-500/20 px-2.5 py-1.5 text-[10px] text-white/90">
                                        Prioritize gaming 6–11pm. Throttle
                                        streaming during work.
                                    </div>
                                    <div className="ml-auto mr-0 max-w-[80%] rounded-lg rounded-br-none bg-fuchsia-500/25 px-2.5 py-1.5 text-[10px] text-white/90">
                                        I&apos;ll create rules for gaming
                                        priority and streaming limits.
                                    </div>
                                    <div className="mt-auto flex items-center gap-1.5 rounded bg-white/5 px-2 py-1.5 text-[10px] text-white/50">
                                        <span>Ask me anything...</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div
                            className="relative  h-[45vh] -z-10 rounded-2xl  bg-neutral-900"
                            style={{
                                background: `
                            linear-gradient(to top, purple 0%, purple 5%, transparent 70%, black 100%)
                            `,
                            }}
                        >
                            <div className="relative w-full h-full p-6 border-t border-fuchsia-950/60 rounded-2xl flex flex-col">
                                <h3 className="text-lg z-40 font-semibold text-white">
                                    Live insights
                                </h3>
                                <p className="mt-2 text-sm z-40 text-white/60">
                                    See your network in real time.
                                </p>
                                <div className="mt-4 z-40 flex flex-1 flex-col gap-2 overflow-hidden rounded-lg bg-black/40 p-2.5 ring-1 ring-white/5">
                                    <div className="flex items-center gap-1.5 rounded bg-white/5 px-2 py-1 text-[10px] text-white/50">
                                        Create modern analytics...
                                    </div>
                                    <div className="h-px bg-gradient-to-r from-transparent via-fuchsia-400/40 to-transparent" />
                                    <div className="grid grid-cols-3 gap-1.5">
                                        <div className="h-8 rounded bg-fuchsia-500/10 ring-1 ring-fuchsia-400/20" />
                                        <div className="h-8 rounded bg-fuchsia-500/10 ring-1 ring-fuchsia-400/20" />
                                        <div className="h-8 rounded bg-fuchsia-500/10 ring-1 ring-fuchsia-400/20" />
                                        <div className="col-span-2 h-10 rounded bg-fuchsia-500/10 ring-1 ring-fuchsia-400/20" />
                                        <div className="h-10 rounded-full border border-dashed border-fuchsia-400/30" />
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div
                            className="relative  h-[45vh] -z-10 rounded-2xl  bg-neutral-900"
                            style={{
                                background: `
                            linear-gradient(to top, purple 0%, purple 5%, transparent 70%, black 100%)
                            `,
                            }}
                        >
                            <div className="relative w-full h-full p-6 border-t border-r border-fuchsia-950/60 rounded-2xl flex flex-col">
                                <div
                                    className="w-full h-full rounded-2xl absolute top-0 left-0 -z-5"
                                    style={{
                                        background: `
                            linear-gradient(to left, #490047 0%, black 1%, transparent 90%, transparent 100%)
                        `,
                                    }}
                                />
                                <h3 className="text-lg z-40 font-semibold text-white">
                                    Edit in place
                                </h3>
                                <p className="mt-2 text-sm z-40 text-white/60">
                                    Click any device or rule to refine
                                    instantly.
                                </p>
                                <div className="mt-4 z-40 flex flex-1 flex-col gap-2 overflow-hidden rounded-lg bg-black/40 p-2.5 ring-1 ring-white/5">
                                    <div className="grid grid-cols-2 gap-1.5">
                                        {[1, 2, 3, 4].map((i) => (
                                            <div
                                                key={i}
                                                className={`h-10 rounded ${
                                                    i === 2
                                                        ? "ring-1 ring-fuchsia-400/50 ring-offset-1 ring-offset-black/80"
                                                        : "bg-white/5 ring-1 ring-white/10"
                                                }`}
                                            />
                                        ))}
                                    </div>
                                    <div className="mt-auto flex items-center justify-center gap-2 rounded bg-white/5 py-1.5">
                                        <div className="h-1 w-1 rounded-full bg-fuchsia-400/90" />
                                        <div className="h-1 w-1 rounded-full bg-white/30" />
                                        <div className="h-1 w-1 rounded-full bg-white/30" />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </article>
                    <article className=" grid gap-6 sm:grid-cols-2 lg:grid-cols-2">
                        <div
                            className="relative  h-[45vh] -z-10 rounded-2xl  bg-neutral-900"
                            style={{
                                background: `
                                linear-gradient(to bottom, purple 0%, purple 5%, transparent 95%, purple 100%)
                            `,
                            }}
                        >
                            <div className="relative flex flex-col gap-10 overflow-hidden w-full h-full p-6 border-b  border-fuchsia-950/60 rounded-2xl">
                                <div
                                    className="w-full h-full rounded-2xl absolute top-0 left-0 -z-20"
                                    style={{
                                        background: `
                            linear-gradient(to right, #490047 0%, black 1%, transparent 95%, transparent 100%),
                            linear-gradient(to top, #490047 0%, black 10%, transparent 95%, transparent 100%)
                        `,
                                    }}
                                />
                                <div className="z-40 flex flex-1 flex-col">
                                    <h3 className="text-lg font-semibold text-white">
                                        Clean code export
                                    </h3>
                                    <p className="mt-2 text-sm text-white/60">
                                        Human-readable, export-ready configs.
                                    </p>
                                    <div className="mt-4 flex flex-1 flex-col gap-2 bg-black/20 p-3 ring-1 rounded-xl ring-white/5 overflow-hidden">
                                        <div className="grid grid-cols-4 gap-2">
                                            {[1, 2, 3, 4].map((i) => (
                                                <div
                                                    key={i}
                                                    className="rounded-lg bg-white/5 p-2 ring-1 ring-white/10"
                                                >
                                                    <div className="h-5 w-5 rounded bg-white/20" />
                                                    <div className="mt-2 h-2 w-full rounded bg-white/10" />
                                                    <div className="mt-1.5 h-2 w-3/4 rounded bg-white/10" />
                                                </div>
                                            ))}
                                        </div>
                                        <div className="grid flex-1 grid-cols-2 gap-2">
                                            {[1, 2].map((i) => (
                                                <div
                                                    key={i}
                                                    className="flex flex-col rounded-lg bg-white/5 p-2 ring-1 ring-white/10"
                                                >
                                                    <div className="h-5 w-5 shrink-0 rounded bg-white/20" />
                                                    <div className="mt-2 h-2 w-full rounded bg-white/10" />
                                                    <div className="mt-1.5 h-2 w-3/4 rounded bg-white/10" />
                                                    <div className="mt-3 min-h-[2.5rem] flex-1 rounded bg-white/10" />
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div
                            className="relative  h-[45vh] -z-10 rounded-2xl  bg-neutral-900"
                            style={{
                                background: `
                linear-gradient(to bottom, purple 0%, purple 5%, transparent 95%, purple 100%)
              `,
                            }}
                        >
                            <div className="relative w-full h-full p-6 border-b border-fuchsia-950/60 rounded-2xl flex flex-col">
                                <div
                                    className="w-full h-full rounded-2xl absolute top-0 left-0 -z-5"
                                    style={{
                                        background: `
                            linear-gradient(to left, #490047 0%, black 1%, transparent 95%, transparent 100%),
                            linear-gradient(to top, #490047 0%, black 10%, transparent 95%, transparent 100%)
                        `,
                                    }}
                                />
                                <h3 className="text-lg z-40 font-semibold text-white">
                                    Safe changes
                                </h3>
                                <p className="mt-2 text-sm z-40 text-white/60">
                                    Review before applying, rollback in one
                                    click.
                                </p>
                                <div className="mt-4 z-40 flex flex-1 gap-2 overflow-hidden">
                                    <div className="flex flex-1 flex-col overflow-hidden rounded bg-black/30 p-2 font-mono text-[9px] ring-1 ring-white/5">
                                        <span className="text-white/50">1</span>
                                        <span className="text-white/50">2</span>
                                        <span className="text-red-400/80">
                                            - qos: 2
                                        </span>
                                        <span className="text-emerald-400/80">
                                            + qos: 1
                                        </span>
                                    </div>
                                    <div className="flex w-[40%] flex-col rounded bg-black/50 p-2 ring-1 ring-white/15">
                                        <p className="text-[10px] font-medium text-white/90">
                                            Apply
                                        </p>
                                        <div className="mt-1 rounded bg-white/5 px-1.5 py-1 text-[8px] text-white/50">
                                            home.netpilot.app
                                        </div>
                                        <button className="mt-auto rounded bg-fuchsia-500/40 px-2 py-1 text-[9px] text-white ring-1 ring-fuchsia-400/40">
                                            Apply
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </article>
                </section>
            </div>
        </section>
    );
};

export default Features;


// "use client";

// import React from "react";

// const FEATURES_1 = [
//     {
//         title: "AI-powered routing",
//         description: "Describe your priorities, we optimize the rest.",
//         illustration: "chat",
//     },
//     {
//         title: "Live insights",
//         description: "See your network in real time.",
//         illustration: "charts",
//     },
//     {
//         title: "Edit in place",
//         description: "Click any device or rule to refine instantly.",
//         illustration: "grid",
//     },
// ] as const;

// const FEATURES = [
//     {
//         title: "AI-powered routing",
//         description: "Describe your priorities, we optimize the rest.",
//         illustration: "chat",
//     },
//     {
//         title: "Live insights",
//         description: "See your network in real time.",
//         illustration: "charts",
//     },
//     {
//         title: "Edit in place",
//         description: "Click any device or rule to refine instantly.",
//         illustration: "grid",
//     },
//     {
//         title: "Export & reports",
//         description: "Human-readable, export-ready data.",
//         illustration: "code",
//     },
//     {
//         title: "Safe changes",
//         description: "Review before applying, rollback in one click.",
//         illustration: "diff",
//     },
//     {
//         title: "Predictive bandwidth",
//         description: "Anticipate demand, avoid slowdowns.",
//         illustration: "spark",
//     },
// ] as const;

// function FeatureCard({
//     title,
//     description,
//     illustration,
// }: {
//     title: string;
//     description: string;
//     illustration: string;
// }) {
//     return (
//         <article className="group relative rounded-2xl border border-white/10 bg-white/[0.03] p-6 backdrop-blur-sm transition-colors hover:border-white/20 hover:bg-white/[0.06]">
//             <div className="mb-4 flex h-32 items-center justify-center rounded-xl bg-white/[0.04] ring-1 ring-white/5">
//                 <span className="text-4xl text-white/20" aria-hidden>
//                     {illustration === "chat" && "💬"}
//                     {illustration === "charts" && "📊"}
//                     {illustration === "grid" && "▦"}
//                     {illustration === "code" && "</>"}
//                     {illustration === "diff" && "⇄"}
//                     {illustration === "spark" && "◇"}
//                 </span>
//             </div>
//             <h3 className="text-lg font-semibold text-white">{title}</h3>
//             <p className="mt-2 text-sm text-white/60">{description}</p>
//         </article>
//     );
// }

// function FeatureCard_1({
//     title,
//     description,
//     illustration,
// }: {
//     title: string;
//     description: string;
//     illustration: string;
// }) {
//     return (
//         <article
//             className="group relative rounded-2xl  h-[45vh] z-50  p-6  transition-colors bg-neutral-950"
//             style={{
//                 background: `
//                 linear-gradient(to top, purple 0%, purple 5%, transparent 70%, black 100%)
//                 `,
//             }}
//         >
//             <div
//                 className="w-full h-full absolute top-0 left-0 -z-5"
//                 style={{
//                     background: `
//         linear-gradient(to right, black 0%, black 10%, transparent 90%, transparent 100%)
//       `,
//                 }}
//             />
//             <div className="relative">
//                 <div className="mb-4 flex h-32 z-50 items-center justify-center rounded-xl bg-neutral-950 ring-1 ring-white/5">
//                     <span className="text-4xl text-white/20" aria-hidden>
//                         {illustration === "chat" && "💬"}
//                         {illustration === "charts" && "📊"}
//                         {illustration === "grid" && "▦"}
//                         {illustration === "code" && "</>"}
//                         {illustration === "diff" && "⇄"}
//                         {illustration === "spark" && "◇"}
//                     </span>
//                 </div>
//                 <h3 className="text-lg font-semibold text-white">{title}</h3>
//                 <p className="mt-2 text-sm text-white/60">{description}</p>
//             </div>
//         </article>
//     );
// }
// const Features = () => {
//     return (
//         <section className="relative z-10 w-full px-6 py-24 md:py-32">
//             <div className="absolute top-0 left-0 w-full h-full bg-black/25 z-10 pointer-events-none" />
//             <div className="mx-auto max-w-6xl">
//                 <header className="mx-auto max-w-3xl text-center">
//                     <h2 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl md:text-5xl">
//                         Features that <em>simplify</em> your network
//                     </h2>
//                     <p className="mt-4 text-lg text-white/70">
//                         Everything you need to manage your internet without the
//                         complexity, guesswork, or support tickets.
//                     </p>
//                 </header>

//                 <section className="mt-16 flex flex-col gap-5">
//                     <article className=" grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
//                         <div
//                             className="relative  h-[45vh] -z-10 rounded-2xl  bg-neutral-900"
//                             style={{
//                                 background: `
//                             linear-gradient(to top, #010f68 0%, #010f68 5%, transparent 70%, black 100%)
//                             `,
//                             }}
//                         >
//                             <div className="relative w-full bg-[#010f68]. h-full p-6 border-t border-l border-blue-950 rounded-2xl">
//                                 <div
//                                     className="w-full h-full rounded-2xl absolute top-0 left-0 -z-5"
//                                     style={{
//                                         background: `
//                             linear-gradient(to right, #010f68 0%, black 1%, transparent 90%, transparent 100%)
//                         `,
//                                     }}
//                                 />
//                                 <h3 className="text-lg z-40 font-semibold text-white">
//                                      Chat to build
//                                  </h3>
//                                  <p className="mt-2 text-sm z-40 text-white/60">
//                                      Describe your priorities, we optimize the
//                                      rest.
//                                  </p>
//                                  <div className="mt-4 z-40 flex flex-1 flex-col gap-2 overflow-hidden rounded-lg bg-black/40 p-2.5 ring-1 ring-white/5">
//                                      <div className="ml-0 mr-auto max-w-[80%] rounded-lg rounded-bl-none bg-blue-500/20 px-2.5 py-1.5 text-[10px] text-white/90">
//                                          Prioritize gaming 6–11pm. Throttle
//                                          streaming during work.
//                                      </div>
//                                      <div className="ml-auto mr-0 max-w-[80%] rounded-lg rounded-br-none bg-fuchsia-500/25 px-2.5 py-1.5 text-[10px] text-white/90">
//                                          I&apos;ll create rules for gaming
//                                          priority and streaming limits.
//                                      </div>
//                                      <div className="mt-auto flex items-center gap-1.5 rounded bg-white/5 px-2 py-1.5 text-[10px] text-white/50">
//                                          <span>Ask me anything...</span>
//                                      </div>
//                                  </div>
//                             </div>
//                         </div>
//                         <div
//                             className="relative  h-[45vh] -z-10 rounded-2xl  bg-neutral-900"
//                             style={{
//                                 background: `
//                             linear-gradient(to top, #010f68 0%, #010f68 5%, transparent 70%, black 100%)
//                             `,
//                             }}
//                         >
//                             <div className="relative w-full h-full p-6 border-t border-blue-950 rounded-2xl">
//                             <h3 className="text-lg z-40 font-semibold text-white">
//                                      Live insights
//                                  </h3>
//                                  <p className="mt-2 text-sm z-40 text-white/60">
//                                      See your network in real time.
//                                  </p>
//                                  <div className="mt-4 z-40 flex flex-1 flex-col gap-2 overflow-hidden rounded-lg bg-black/40 p-2.5 ring-1 ring-white/5">
//                                      <div className="flex items-center gap-1.5 rounded bg-white/5 px-2 py-1 text-[10px] text-white/50">
//                                          Create modern analytics...
//                                      </div>
//                                      <div className="h-px bg-gradient-to-r from-transparent via-blue-400/40 to-transparent" />
//                                      <div className="grid grid-cols-3 gap-1.5">
//                                          <div className="h-8 rounded bg-blue-500/10 ring-1 ring-blue-400/20" />
//                                          <div className="h-8 rounded bg-blue-500/10 ring-1 ring-blue-400/20" />
//                                          <div className="h-8 rounded bg-blue-500/10 ring-1 ring-blue-400/20" />
//                                          <div className="col-span-2 h-10 rounded bg-blue-500/10 ring-1 ring-blue-400/20" />
//                                          <div className="h-10 rounded-full border border-dashed border-blue-400/30" />
//                                      </div>
//                                  </div>
//                             </div>
//                         </div>
//                         <div
//                             className="relative  h-[45vh] -z-10 rounded-2xl  bg-neutral-900"
//                             style={{
//                                 background: `
//                             linear-gradient(to top, #010f68 0%, #010f68 5%, transparent 70%, black 100%)
//                             `,
//                             }}
//                         >
//                             <div className="relative w-full h-full p-6 border-t border-r border-blue-950 rounded-2xl">
//                                 <div
//                                     className="w-full h-full rounded-2xl absolute top-0 left-0 -z-5"
//                                     style={{
//                                         background: `
//                             linear-gradient(to left, #010f68 0%, black 1%, transparent 90%, transparent 100%)
//                         `,
//                                     }}
//                                 />
//                                 <h3 className="text-lg z-40 font-semibold text-white">
//                                      Edit in place
//                                  </h3>
//                                  <p className="mt-2 text-sm z-40 text-white/60">
//                                      Click any device or rule to refine
//                                      instantly.
//                                  </p>
//                                  <div className="mt-4 z-40 flex flex-1 flex-col gap-2 overflow-hidden rounded-lg bg-black/40 p-2.5 ring-1 ring-white/5">
//                                      <div className="grid grid-cols-2 gap-1.5">
//                                          {[1, 2, 3, 4].map((i) => (
//                                              <div
//                                                  key={i}
//                                                  className={`h-10 rounded ${
//                                                      i === 2
//                                                          ? "ring-1 ring-blue-400/50 ring-offset-1 ring-offset-black/80"
//                                                          : "bg-white/5 ring-1 ring-white/10"
//                                                  }`}
//                                              />
//                                          ))}
//                                      </div>
//                                      <div className="mt-auto flex items-center justify-center gap-2 rounded bg-white/5 py-1.5">
//                                          <div className="h-1 w-1 rounded-full bg-blue-400/90" />
//                                          <div className="h-1 w-1 rounded-full bg-white/30" />
//                                          <div className="h-1 w-1 rounded-full bg-white/30" />
//                                     </div>
//                                 </div>
//                             </div>
//                         </div>
//                     </article>
//                     <article className=" grid gap-6 sm:grid-cols-2 lg:grid-cols-2">
//                         <div
//                             className="relative  h-[45vh] -z-10 rounded-2xl  bg-neutral-900"
//                             style={{
//                                 background: `
//                                 linear-gradient(to bottom, #010f68 0%, #010f68 5%, transparent 95%, #010f68 100%)
//                             `,
//                             }}
//                         >
//                             <div className="relative w-full h-full p-6 border-b  border-blue-950 rounded-2xl">
//                                 <div
//                                     className="w-full h-full rounded-2xl absolute top-0 left-0 -z-5"
//                                     style={{
//                                         background: `
//                             linear-gradient(to right, #010f68 0%, black 1%, transparent 95%, transparent 100%),
//                             linear-gradient(to top, #010f68 0%, black 10%, transparent 95%, transparent 100%)
//                         `,
//                                     }}
//                                 />
//                                 <h3 className="text-lg font-semibold text-white">
//                                          Clean code export
//                                      </h3>
//                                      <p className="mt-2 text-sm text-white/60">
//                                          Human-readable, export-ready configs.
//                                      </p>
//                                      <div className="mt-4 flex flex-1 flex-col gap-2 bg-black/20 p-3 ring-1 rounded-xl ring-white/5 overflow-hidden">
//                                          <div className="grid grid-cols-4 gap-2">
//                                              {[1, 2, 3, 4].map((i) => (
//                                                  <div
//                                                      key={i}
//                                                      className="rounded-lg bg-white/5 p-2 ring-1 ring-white/10"
//                                                  >
//                                                      <div className="h-5 w-5 rounded bg-white/20" />
//                                                      <div className="mt-2 h-2 w-full rounded bg-white/10" />
//                                                      <div className="mt-1.5 h-2 w-3/4 rounded bg-white/10" />
//                                                  </div>
//                                              ))}
//                                          </div>
//                                          <div className="grid flex-1 grid-cols-2 gap-2">
//                                              {[1, 2].map((i) => (
//                                                  <div
//                                                      key={i}
//                                                      className="flex flex-col rounded-lg bg-white/5 p-2 ring-1 ring-white/10"
//                                                  >
//                                                      <div className="h-5 w-5 shrink-0 rounded bg-white/20" />
//                                                      <div className="mt-2 h-2 w-full rounded bg-white/10" />
//                                                      <div className="mt-1.5 h-2 w-3/4 rounded bg-white/10" />
//                                                      <div className="mt-3 min-h-[2.5rem] flex-1 rounded bg-white/10" />
//                                                  </div>
//                                              ))}
//                                          </div>
//                                      </div>
//                             </div>
//                         </div>

//                         <div
//                             className="relative  h-[45vh] -z-10 rounded-2xl  bg-neutral-900"
//                             style={{
//                                 background: `
//                 linear-gradient(to bottom, #010f68 0%, #010f68 5%, transparent 95%, #010f68 100%)
//               `,
//                             }}
//                         >
//                             <div className="relative w-full h-full p-6 border-b  border-blue-950 rounded-2xl">
//                                 <div
//                                     className="w-full h-full rounded-2xl absolute top-0 left-0 -z-5"
//                                     style={{
//                                         background: `
//                             linear-gradient(to left, #010f68 0%, black 1%, transparent 95%, transparent 100%),
//                             linear-gradient(to top, #010f68 0%, black 10%, transparent 95%, transparent 100%)
//                         `,
//                                     }}
//                                 />
//                                 <h3 className="text-lg z-40 font-semibold text-white">
//                                      Safe changes
//                                  </h3>
//                                  <p className="mt-2 text-sm z-40 text-white/60">
//                                      Review before applying, rollback in one
//                                      click.
//                                  </p>
//                                  <div className="mt-4 z-40 flex flex-1 gap-2 overflow-hidden">
//                                      <div className="flex flex-1 flex-col overflow-hidden rounded bg-black/30 p-2 font-mono text-[9px] ring-1 ring-white/5">
//                                          <span className="text-white/50">1</span>
//                                          <span className="text-white/50">2</span>
//                                          <span className="text-red-400/80">
//                                              - qos: 2
//                                          </span>
//                                          <span className="text-emerald-400/80">
//                                              + qos: 1
//                                          </span>
//                                      </div>
//                                      <div className="flex w-[40%] flex-col rounded bg-black/50 p-2 ring-1 ring-white/15">
//                                          <p className="text-[10px] font-medium text-white/90">
//                                              Apply
//                                          </p>
//                                          <div className="mt-1 rounded bg-white/5 px-1.5 py-1 text-[8px] text-white/50">
//                                              home.netpilot.app
//                                          </div>
//                                          <button className="mt-auto rounded bg-fuchsia-500/40 px-2 py-1 text-[9px] text-white ring-1 ring-fuchsia-400/40">
//                                              Apply
//                                          </button>
//                                      </div>
//                                  </div>
//                             </div>
//                         </div>
//                     </article>
//                 </section>
//             </div>
//         </section>
//     );
// };

// export default Features;
