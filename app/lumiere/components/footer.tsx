import React from "react";

const FOOTER_LINKS = {
    information: [
        { label: "Outlet", href: "#outlet" },
        { label: "Shop", href: "#shop" },
        { label: "Project", href: "#project" },
    ],
    shipping: [
        { label: "Returns", href: "#returns" },
        { label: "Shop", href: "#shop" },
        { label: "Legacy", href: "#legacy" },
    ],
    contactUs: [
        { label: "Email", href: "mailto:hello@lumiere.com" },
        { label: "Store", href: "#store" },
        { label: "FAQ", href: "#faq" },
    ],
};

const Footer = () => {
    return (
        <footer className="w-full relative h-screen pt-14 flex flex-col justify-between bg-black text-white/90 mb-0">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 px-6 md:px-10 py-12 md:py-16">
                <div>
                    <p className="text-sm md:text-lg text-white/80 max-w-sm mb-4">
                        Don&apos;t miss out on our latest updates and exclusive
                        offers.
                    </p>
                    <button
                        type="button"
                        className="w-fit max-w-xs px-10 py-3.5 bg-neutral-900 rounded-3xl text-xs font-medium text-white/90 hover:bg-white/5 transition-colors"
                    >
                        SUBSCRIBE
                    </button>
                </div>
                <div className="flex flex-wrap gap-12 md:gap-16 lg:justify-end">
                    <div>
                        <h4 className="text-xs font-bold uppercase tracking-wider text-white mb-4">
                            Information
                        </h4>
                        <ul className="space-y-2">
                            {FOOTER_LINKS.information.map(({ label, href }) => (
                                <li key={label}>
                                    <a
                                        href={href}
                                        className="text-sm text-white/70 hover:text-white transition-colors"
                                    >
                                        {label}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>
                    <div>
                        <h4 className="text-xs font-bold uppercase tracking-wider text-white mb-4">
                            Shipping
                        </h4>
                        <ul className="space-y-2">
                            {FOOTER_LINKS.shipping.map(({ label, href }) => (
                                <li key={label}>
                                    <a
                                        href={href}
                                        className="text-sm text-white/70 hover:text-white transition-colors"
                                    >
                                        {label}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>
                    <div>
                        <h4 className="text-xs font-bold uppercase tracking-wider text-white mb-4">
                            Contact us
                        </h4>
                        <ul className="space-y-2">
                            {FOOTER_LINKS.contactUs.map(({ label, href }) => (
                                <li key={label}>
                                    <a
                                        href={href}
                                        className="text-sm text-white/70 hover:text-white transition-colors"
                                    >
                                        {label}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </div>

            <div className="flex flex-col">
                <div className="px-6 md:px-10 relative top-7  flex flex-wrap items-end gap-6 md:gap-10 text-sm text-white/60">
                    <address className="not-italic">
                        9 Cloudesley Road,<br />
                        London, N1 0FH
                    </address>
                    <a
                        href="tel:+442076868700"
                        className="hover:text-white/80 transition-colors"
                    >
                        +44 (0) 20 7686 8700
                    </a>
                    <span className="ml-auto">Made in England</span>
                </div>

                <div className="px-6 relative md:px-10   ">
                    {/* <div
                        className="w-full h-full top-0 left-0 z-5 absolute pointer-events-none"
                        style={{
                            background: `
        linear-gradient(to top, black 0%, black 5%, #1e1e1e 8%, #1e1e1e 10%, transparent 25%, transparent 100%)
      `,
                        }}
                    >
                    </div> */}
                    <p
                        className="text-6xl -left-4 relative md:text-[21.5vw]  font-bold tracking-tighter text-white/70 text-left"
                        aria-label="Lumière"
                    >
                        LUMIÈRE
                    </p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
