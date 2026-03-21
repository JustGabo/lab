import type { Metadata } from "next";
import RandomFontText from "./components/random-text";

export const metadata: Metadata = {
    title: "Random Font",
    description: "Random Font of my projects",
};

export default function Home() {
  return (
    <main className="p-20 text-6xl font-bold h-screen w-full flex items-center justify-center bg-[#FAFAFA]">
      <RandomFontText text="welcome" />
    </main>
  );
}
