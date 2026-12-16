export type CategoryId =
    | "landings"
    | "pages"
    | "sections"
    | "footers"
    | "components"
    | "motion"
    | "three-d";

export type Piece = {
    title: string;
    href: string;
    categories: CategoryId[];
    image?: string;
    focus?: "top" | "center";
};

export const categories: { id: CategoryId; label: string }[] = [
    { id: "landings", label: "Landings" },
    { id: "pages", label: "Pages" },
    { id: "sections", label: "Sections" },
    { id: "footers", label: "Footers" },
    { id: "components", label: "Components" },
    { id: "motion", label: "Motion" },
    { id: "three-d", label: "3D" },
];

export const groups: { label: string; items: CategoryId[] }[] = [
    { label: "Work", items: ["landings", "pages"] },
    { label: "Pieces", items: ["sections", "footers", "components"] },
    { label: "Lab", items: ["motion", "three-d"] },
];

export const pieces: Piece[] = [
    { title: "Lumière", href: "/lumiere", categories: ["landings"], image: "/gallery/lumiere1.png" },
    { title: "NetPilot", href: "/netpilot", categories: ["landings"], image: "/gallery/netpilot1.png" },
    { title: "Parallax", href: "/parallax", categories: ["landings"], image: "/gallery/parallax.png" },
    { title: "Iron Mike", href: "/mike-tyson", categories: ["landings"], image: "/gallery/iron-mike.png" },
    { title: "Demon Slayer", href: "/demon-slayer", categories: ["sections"], image: "/gallery/demon-slayer.png" },
    { title: "Shelter", href: "/shelter", categories: ["landings"], image: "/gallery/shelter.png", focus: "center" },
    { title: "Oasis", href: "/oasis", categories: ["landings"], image: "/gallery/oasis.png" },
    { title: "Les Paul", href: "/les-paul", categories: ["landings"], image: "/gallery/les-paul.png" },
    { title: "Open Road", href: "/open-road", categories: ["landings"] },
    { title: "F1", href: "/f1", categories: ["landings"], image: "/gallery/f1.png" },
    { title: "Peel", href: "/peel", categories: ["landings"], image: "/peel/demoImage.png" },
    { title: "Syntra", href: "/syntra", categories: ["landings"], image: "/syntra/syntraHero.png" },
    { title: "Chess", href: "/chess", categories: ["landings"], image: "/chess/pieces.png" },
    { title: "Immersive shop", href: "/shelter/immersive-shoping", categories: ["pages"], image: "/gallery/immersive-shop.png" },
    { title: "Long sleeve", href: "/parallax/long-sleeve", categories: ["pages", "sections"], image: "/gallery/nixtio.png" },
    { title: "Scroll gallery", href: "/scroll-gallery", categories: ["sections"], image: "/gallery/scroll-gallery.png" },
    { title: "Album card", href: "/album-card", categories: ["components"], image: "/gallery/album-card.png" },
    { title: "Immersive scroll", href: "/immersive-scroll", categories: ["motion", "sections"], image: "/gallery/immersive-scroll.png" },
    { title: "Time", href: "/time", categories: ["motion"] },
    { title: "Earth", href: "/earth-3d", categories: ["three-d"], image: "/gallery/earth-3d.png" },
    { title: "Cube", href: "/cube", categories: ["three-d"], image: "/gallery/cube-3d.png" },
    { title: "Traker", href: "/train", categories: ["footers", "sections"], image: "/gallery/traker.png" },
    { title: "Timberline", href: "/timberline", categories: ["footers", "sections"], image: "/gallery/timberline.png" },
    { title: "Booth", href: "/booth", categories: ["footers", "sections"], image: "/gallery/booth-1.png" },
    { title: "Northline", href: "/northline", categories: ["footers", "sections"], image: "/gallery/northline.png" },
    { title: "Trench", href: "/trench", categories: ["footers", "sections"], image: "/gallery/trench.png" },
    { title: "Halden", href: "/halden", categories: ["footers", "sections"], image: "/gallery/halden.png" },
    { title: "Stone bath", href: "/halden/bath", categories: ["sections"], image: "/gallery/stone-bath.png" },
    { title: "Bracken", href: "/bracken", categories: ["sections"], image: "/gallery/bracken.png" },
    { title: "Sable", href: "/sable", categories: ["footers"], image: "/gallery/sable.png" },
    { title: "Option wheel", href: "/option-wheel", categories: ["components", "motion"], image: "/gallery/option-wheel.png" },
    { title: "Arden", href: "/arden", categories: ["pages", "components"], image: "/gallery/arden.png" },
    { title: "Gooey", href: "/gooey", categories: ["components", "motion"], image: "/gallery/gooey.png" },
    { title: "Relay", href: "/relay", categories: ["components", "sections"] },
    // { title: "Linear", href: "/linear", categories: ["footers", "sections"] },
];

export const categoryLabel = (id: CategoryId) =>
    categories.find((category) => category.id === id)?.label ?? id;
