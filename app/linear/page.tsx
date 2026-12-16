import { Archivo_Black, Inter } from "next/font/google";

const sans = Inter({
    subsets: ["latin"],
    weight: ["400", "500"],
});

const display = Archivo_Black({
    subsets: ["latin"],
    weight: "400",
});

const columns = [
    { title: "Product", links: ["Intake", "Plan", "Build", "AI", "Pricing", "Security"] },
    {
        title: "Features",
        links: [
            "Asks",
            "Agents",
            "Cloud Coding Agent",
            "Customer Requests",
            "Insights",
            "Mobile",
            "Reviews",
            "Integrations",
            "Changelog",
        ],
    },
    { title: "Company", links: ["About", "Customers", "Careers", "Now", "Method", "Quality", "Brand"] },
    {
        title: "Resources",
        links: ["Switch", "Download", "Documentation", "Developers", "Enterprise", "Startups", "Status", "Legal"],
    },
    { title: "Connect", links: ["Contact us", "Community", "X (Twitter)", "GitHub", "YouTube"] },
];

const legal = ["Privacy", "Terms", "Other Policies"];

export default function LinearPage() {
    return (
        <main className={`${sans.className} relative flex h-dvh flex-col overflow-hidden bg-[#08090a] text-[#f7f8f8]`}>
            <section className="relative z-10 mx-auto flex w-full max-w-[1280px] flex-1 flex-col px-8 pt-10 pb-[42vh]">
                <div className="grid grid-cols-2 gap-x-8 gap-y-10 sm:grid-cols-3 lg:grid-cols-5">
                    {columns.map((column) => (
                        <div key={column.title}>
                            <p className="mb-3 text-[13px] font-medium">{column.title}</p>
                            <ul className="flex flex-col">
                                {column.links.map((item) => (
                                    <li key={item}>
                                        <a href={`#${item.toLowerCase().replace(/\s+/g, "-")}`} className="inline-block py-1 text-[13px] text-[#8a8f98] transition-colors hover:text-white">
                                            {item}
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>
                <div className="mt-auto flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-white/8 pt-5 text-[13px] text-[#8a8f98]">
                    <span className="font-medium text-[#f7f8f8]">Linear</span>
                    {legal.map((item) => (
                        <a key={item} href={`#${item.toLowerCase().replace(/\s+/g, "-")}`} className="transition-colors hover:text-white">
                            {item}
                        </a>
                    ))}
                    <span className="lg:ml-auto">© 2026 Linear</span>
                </div>
            </section>
            <div
                aria-hidden="true"
                className={`${display.className} pointer-events-none absolute bottom-0 left-1/2 w-max text-white`}
                style={{ fontSize: "min(26vw, 42vh)", transform: "translate(-50%, 2%)" }}
            >
                <span
                    className="absolute bg-white"
                    style={{ top: "0.05em", right: 0, width: "62%", height: "0.16em" }}
                />
                <p className="whitespace-nowrap leading-none tracking-[-0.045em]">linear</p>
            </div>
        </main>
    );
}
