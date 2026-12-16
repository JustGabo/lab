"use client";
import { useEffect, useRef, useState, type ReactNode } from "react";
import Projects from "@/projects.json";
import Footer from "./footer";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import gsap from "gsap";
import { HugeiconsIcon, type IconSvgElement } from "@hugeicons/react";
import {
    BrowserIcon,
    ComponentIcon,
    CubeIcon,
    DashboardSquare01Icon,
    EaseInOutIcon,
    File01Icon,
    LayoutBottomIcon,
} from "@hugeicons/core-free-icons";
import { HomeIcon, Search } from "lucide-react";
import {
    categories,
    categoryLabel,
    groups,
    pieces,
    type CategoryId,
} from "./catalog";

const Main = () => {
    const [modal, setModal] = useState<{ active: boolean; index: number }>({
        active: false,
        index: 0,
    });
    const [selected, setSelected] = useState<CategoryId | "overview">("overview");
    const [query, setQuery] = useState("");
    const searchRef = useRef<HTMLInputElement>(null);

    useEffect(() => {
        const onKey = (event: KeyboardEvent) => {
            if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
                event.preventDefault();
                searchRef.current?.focus();
            }
        };
        window.addEventListener("keydown", onKey);
        return () => window.removeEventListener("keydown", onKey);
    }, []);

    const scoped =
        selected === "overview"
            ? pieces
            : pieces.filter((piece) => piece.categories.includes(selected));
    const needle = query.trim().toLowerCase();
    const visible = needle
        ? scoped.filter((piece) =>
            piece.title.toLowerCase().includes(needle) ||
            piece.categories.some((category) =>
                categoryLabel(category).toLowerCase().includes(needle)
            )
        )
        : scoped;
    const heading =
        selected === "overview" ? "Overview" : categoryLabel(selected);

    return (
        <div className="relative flex h-dvh items-stretch gap-3 overflow-hidden bg-black p-3">
            {
                /* <Header />
            <Hero />
            <div className='grid grid-cols-2 gap-5'>
                {Projects.map((project) => (
                    <ProjectCard key={project.id} project={project} />
                ))}
            </div>
            <Footer /> */
            }
            <aside className="metal-panel flex h-full w-[260px] shrink-0 flex-col overflow-hidden text-white">
            <div className="gallery-scroll relative z-10 flex h-full min-h-0 flex-col gap-6 overflow-y-auto px-3 py-5">
                <div className="flex items-center gap-2 px-2">
                    <div className="w-6 text-xs font-semibold aspect-square rounded-md bg-white text-black flex items-center justify-center">
                        <span>SG</span>
                    </div>
                    <p className="font-medium">SandBox</p>
                </div>

                <div className="flex flex-col gap-2">
                    <label className="metal-search flex items-center gap-2 h-9 rounded-[10px] px-3 text-neutral-600">
                        <Search className="w-3.5 h-3.5 shrink-0" strokeWidth={1.75} />
                        <input
                            ref={searchRef}
                            value={query}
                            onChange={(event) => setQuery(event.target.value)}
                            placeholder="Buscar"
                            className="min-w-0 flex-1 bg-transparent text-[13px] text-neutral-300 placeholder:text-neutral-500 outline-none"
                        />
                        {query ? null : (
                            <span className="text-[11px] text-neutral-500">Ctrl K</span>
                        )}
                    </label>

                <nav className="flex flex-col gap-5">
                    <SidebarButton
                        active={selected === "overview"}
                        count={pieces.length}
                        label="Overview"
                        onClick={() => setSelected("overview")}
                        icon={<HomeIcon className="w-4 h-4" />}
                    />

                    {groups.map((group) => (
                        <div key={group.label} className="flex flex-col gap-0.5">
                            <p className="px-2 pb-1 text-[11px] font-medium tracking-wide text-neutral-600">
                                {group.label}
                            </p>
                            {group.items.map((id) => {
                                const category = categories.find((item) => item.id === id);
                                if (!category) return null;
                                return (
                                    <SidebarButton
                                        key={id}
                                        active={selected === id}
                                        count={pieces.filter((piece) => piece.categories.includes(id)).length}
                                        label={category.label}
                                        onClick={() => setSelected(id)}
                                        icon={
                                            <HugeiconsIcon
                                                icon={categoryIcons[id]}
                                                size={16}
                                                strokeWidth={1.75}
                                            />
                                        }
                                    />
                                );
                            })}
                        </div>
                    ))}
                </nav>
                </div>
            </div>
            </aside>
            <main className="flex min-w-0 flex-1 flex-col overflow-hidden">
                <div className="px-5 pt-5 pb-4 flex items-baseline gap-3">
                    <h2 className="text-white text-xl font-medium">{heading}</h2>
                    <p className="text-sm text-neutral-500">{visible.length}</p>
                </div>
                <div className="gallery-scroll flex-1 overflow-y-auto px-5 pb-5">
                    {visible.length === 0 ? (
                        <p className="pt-10 text-sm text-neutral-500">
                            {needle ? "No matches." : `Nothing in ${heading} yet.`}
                        </p>
                    ) : (
                        <ul className="grid grid-cols-2 gap-3">
                            {visible.map((piece) => (
                                <li key={piece.href}>
                                    <Link
                                        href={piece.href}
                                        className="group gallery-card block overflow-clip rounded-xl"
                                    >
                                        <div className="relative bg-neutral-950" style={{ aspectRatio: "21 / 10" }}>
                                            {piece.image ? (
                                                <img
                                                    src={piece.image}
                                                    alt=""
                                                    className="absolute inset-0 h-full w-full object-cover"
                                                />
                                            ) : null}
                                        </div>
                                        <div className="gallery-card-foot flex items-center justify-between gap-3 px-3 py-2.5">
                                            <p className="text-sm font-medium text-neutral-100">
                                                {piece.title}
                                            </p>
                                            {selected === "overview" && (
                                                <p className="text-xs text-neutral-500 shrink-0">
                                                    {piece.categories.map(categoryLabel).join(" · ")}
                                                </p>
                                            )}
                                        </div>
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    )}
                </div>
            </main>

            {/* <div className="w-full h-[calc(100vh-40px)] flex items-center justify-center">
                <ul className="text-neutral-800 w-[40vw] flex flex-col">
                    {Projects.map((project, index) => (
                        <Link
                            className="text-3xl group font-medium"
                            href={`${project.link}`}
                            key={project.id}
                        >
                            <li
                                className={`flex border-b py-9 px-5 text-neutral-500 border-neutral-200 items-center justify-between ${
                                    index === 0 ? "border-t" : "border-t-none"
                                }`}
                                onMouseEnter={() => {
                                    setModal({ active: true, index: index });
                                }}
                                onMouseLeave={() => {
                                    setModal({ active: false, index: index });
                                }}
                            >
                                <h2 className="transition-all duration-300 group-hover:text-neutral-800 group-hover:-translate-x-3">
                                    {project.title}
                                </h2>

                                <p className="font-medium text-base transition-all duration-300 text-neutral-500 group-hover:translate-x-3 group-hover:text-neutral-800">
                                    {project.description}
                                </p>
                            </li>
                        </Link>
                    ))}
                </ul>
            </div>
            <Modal modal={modal} projects={Projects} /> */}
        </div>
    );
};

export default Main;

const categoryIcons: Record<CategoryId, IconSvgElement> = {
    landings: BrowserIcon,
    pages: File01Icon,
    sections: DashboardSquare01Icon,
    footers: LayoutBottomIcon,
    components: ComponentIcon,
    motion: EaseInOutIcon,
    "three-d": CubeIcon,
};

function SidebarButton({
    active,
    count,
    label,
    onClick,
    icon,
}: {
    active: boolean;
    count: number;
    label: string;
    onClick: () => void;
    icon: ReactNode;
}) {
    return (
        <button
            type="button"
            onClick={onClick}
            aria-current={active ? "page" : undefined}
            className={`flex items-center gap-2 w-full text-left text-[13px] rounded-[10px] px-2 h-9 ${
                active
                    ? "metal-active text-neutral-100"
                    : "text-neutral-400 hover:bg-white/5 hover:text-neutral-200"
            }`}
        >
            <span className="w-6 aspect-square flex items-center justify-center">
                {icon}
            </span>
            <span className="font-medium">{label}</span>
            <span className="ml-auto text-xs tabular-nums text-neutral-500">{count}</span>
        </button>
    );
}

function Modal(
    { modal, projects }: {
        modal: { active: boolean; index: number };
        projects: {
            id: number;
            title: string;
            description: string;
            image: string;
            color: string;
        }[];
    },
) {
    const container = useRef(null);
    const cursor = useRef(null);
    // const cursorText = useRef(null);

    const scaleAnimation = {
        initial: { scale: 0, x: "-50%", y: "-50%" },
        open: {
            scale: 1,
            x: "-50%",
            y: "-50%",
            transition: { duration: 0.4, ease: [0.76, 0, 0.24, 1] as const },
        },
        closed: {
            scale: 0,
            x: "-50%",
            y: "-50%",
            transition: { duration: 0.4, ease: [0.32, 0, 0.67, 0] as const },
        },
    };

    const { active, index } = modal;

    useEffect(() => {
        const moveContainerX = gsap.quickTo(container.current, "left", {
            duration: 0.8,
            ease: "power3",
        });
        const moveContainerY = gsap.quickTo(container.current, "top", {
            duration: 0.8,
            ease: "power3",
        });

        // const moveCursorX = gsap.quickTo(cursor.current, "left", {
        //     duration: 0.5,
        //     ease: "power3",
        // });
        // const moveCursorY = gsap.quickTo(cursor.current, "top", {
        //     duration: 0.5,
        //     ease: "power3",
        // });

        // const moveCursorTextX = gsap.quickTo(cursorText.current, "left", {
        //     duration: 0.45,
        //     ease: "power3",
        // });
        // const moveCursorTextY = gsap.quickTo(cursorText.current, "top", {
        //     duration: 0.45,
        //     ease: "power3",
        // });

        window.addEventListener("mousemove", (e: MouseEvent) => {
            const { clientX, clientY } = e;
            moveContainerX(clientX);
            moveContainerY(clientY);
            // moveCursorX(clientX);
            // moveCursorY(clientY);
            // moveCursorTextX(clientX);
            // moveCursorTextY(clientY);
        });
    }, []);

    return (
        <>
            <motion.div
                ref={container}
                variants={scaleAnimation}
                initial="initial"
                animate={active ? "open" : "closed"}
                className="w-[300px] pointer-events-none z-10 h-[250px] overflow-hidden top-0 absolute flex items-center justify-center"
            >
                <motion.div
                    style={{
                        top: `${index * -100}%`,
                        transition: "top 0.5s cubic-bezier(0.76, 0, 0.24, 1)",
                    }}
                    className="w-full h-full absolute"
                >
                    {projects.map((project, index) => (
                        <motion.div
                            style={{ backgroundColor: project.color }}
                            key={project.id}
                            className="relative bg-[#343434] w-full h-full flex items-center justify-center"
                        >
                            <Image
                                className="h-auto"
                                src={project.image}
                                width={250}
                                height={0}
                                alt="image"
                            />
                        </motion.div>
                    ))}
                </motion.div>
            </motion.div>

            {/* <motion.div
                ref={cursor}
                variants={scaleAnimation}
                style={{ backgroundColor: projects[index].color }}
                initial="initial"
                animate={active ? "open" : "closed"}
                className="aspect-square w-[60px] rounded-full pointer-events-none absolute z-50 flex items-center justify-center"
            >
            </motion.div> */}

            {/* <motion.div
                ref={cursorText}
                variants={scaleAnimation}
                initial="initial"
                animate={active ? "open" : "closed"}
                className="aspect-square w-[60px] rounded-full bg-transparent transition-transform duration-75 pointer-events-none absolute z-50  flex items-center justify-center"
            >
                <span className="text-white text-xs font-medium">View</span>
            </motion.div> */}
        </>
    );
}
