import React from "react";

const PeelPage = () => {
    return (
        <div className="min-h-screen bg-[#070707] text-center text-[#7D7D7D] flex justify-center">
            <main className="w-5xl h-screen pt-[25vh] flex flex-col items-center gap-9">
                <header className="flex items-center justify-center">
                    <h1 className="text-[#DEDEDE] text-[2.8rem] leading-14 w-[65%] text-center font-semibold -tracking-[3%]">
                        Extract design <div className="w-10 aspect-square rounded-lg border-[2px] bg-neutral-900 border-neutral-800 inline-block"/> tokens from any <div className="w-10 aspect-square rounded-lg border-[2px] bg-neutral-900 border-neutral-800 inline-block"/> image
                    </h1>
                </header>

                <p className="w-[50%]">
                    Drop screenshots onto an infinite canvas, run AI analysis,
                    and get structured design tokens — colors, typography, and
                    styles.
                </p>
            </main>
        </div>
    );
};

export default PeelPage;
