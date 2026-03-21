import React from "react";

const SERVICES = [
    {
        title: "Residential & Interior",
        description:
            "We bring the right light to every space, so your home feels exactly as you imagine.",
        count: "120",
        label: "Projects",
    },
    {
        title: "Design",
        description:
            "Lighting design that highlights architecture and supports how you live and work.",
        count: "250",
        label: "Projects",
    },
    {
        title: "Product",
        description:
            "We develop fixtures and systems that combine efficiency, comfort and aesthetics.",
        count: "95",
        label: "Projects",
    },
];

const DataSection = () => {
    return (
        <section className="relative flex items-center w-full bg-black h-screen overflow-hidden">
            <div
                aria-hidden="true"
                className="absolute top-0 right-0 w-full h-full z-0 pointer-events-none"
            >
                <div className="w-full h-full grid grid-cols-6 gap-0">
                    {Array.from({ length: 6 }).map((_, i) => (
                        <div
                            key={i}
                            className={`border border-neutral-800/90 group-hover:border-neutral-300 transition-all duration-500 border-t-0 border-l-0`}
                        />
                    ))}
                </div>
            </div>

            <div className="relative z-10 flex items-center  min-h-screen">
                <div
                    className="w-full h-full top-0 left-0 -z-5 absolute pointer-events-none"
                    style={{
                        background: `
        linear-gradient(to top, black 0%, transparent 8%, black 35%, black 65%, transparent 90%, black 100%)
      `,
                    }}
                >
                </div>

                <div
                    className="w-full h-full top-0 left-0 z-50 absolute pointer-events-none"
                    style={{
                        background: `
        linear-gradient(to left, black 0%, transparent 3%, transparent 97%, black 100%)
      `,
                    }}
                >
                </div>
                {/* Left column — services */}
                <div className="flex flex-col justify-center border-y border-neutral-800/90 h-[71.6vh] w-[58vw] pl-6 md:pl-0 py-16 md:py-0">
                    {SERVICES.map((item, i) => (
                        <div
                            key={item.title}
                            className={`py-8 pr-[10vw] relative pl-16 ${
                                i < SERVICES.length - 1
                                    ? "after:content-[''] after:absolute  after:bottom-0 after:left-0 after:right-0 after:h-px after:bg-gradient-to-r after:from-neutral-800/90 after:via-neutral-800/80 after:via-[95%] after:to-transparent"
                                    : ""
                            }`}
                        >
                            <h3 className="text-xl z-20 md:text-4xl lg:text-3xl text-white mb-2">
                                {item.title}
                            </h3>
                            <div className="flex flex-wrap items-baseline justify-between gap-2">
                                <p className="text-sm md:text-base text-white/70 max-w-md">
                                    {item.description}
                                </p>
                                <span className="text-sm text-white/70 whitespace-nowrap">
                                    {item.count} {item.label}
                                </span>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="flex items-center z-40 justify-start border-y relative  border-neutral-800/90  w-[42vw] p-6 md:p-0">
                    <div className="absolute flex flex-col justify-center items-center top-0 left-0 w-full h-full ">
                        {Array.from({ length: 3 }).map((_, i) => (
                            <div
                                key={i}
                                className={`border w-full h-full border-neutral-800/90 group-hover:border-neutral-300 transition-all duration-500 border-t-0 border-l-0`}
                            />
                        ))}
                    </div>
                    <div className="relative flex flex-col justify-between  w-full max-w-lg mr-12 z-50 bg-[#171717] h-[71.5vh] border-x border-b border-neutral-800/90 p-8 md:p-12">
                        <div className="flex flex-col">
                            <h2 className="text-3xl md:text-4xl font-medium text-white leading-tight mb-4">
                                We are lighting
                                <br />
                                consultants with
                                <br />
                                experience in the field
                            </h2>
                            <p className="text-sm md:text-base text-white/80 leading-relaxed mb-10 max-w-md">
                                We started from the idea that good light is not
                                just brightness—it shapes how spaces feel and
                                how people work. Many projects fail because
                                lighting is an afterthought. We put it at the
                                centre.
                            </p>
                        </div>
                        <div className="flex flex-wrap gap-12 md:gap-16">
                            <div>
                                <span className="block text-4xl md:text-5xl font-bold text-neutral-400">
                                    320+
                                </span>
                                <span className="text-sm md:text-base text-white/80">
                                    Clients we have lit
                                </span>
                            </div>
                            <div>
                                <span className="block text-4xl md:text-5xl font-bold text-neutral-400">
                                    100+
                                </span>
                                <span className="text-sm md:text-base text-white/80">
                                    Projects delivered
                                </span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default DataSection;
