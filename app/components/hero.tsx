import React from "react";
import Typography from "./typography";

const Hero = () => {
    const scrollToBottom = () => {
        window.scrollTo({
            top: document.body.scrollHeight,
            behavior: "smooth",
        });
    };

    return (
        <div className="w-full h-[50dvh] items-center flex justify-center">
            <div className="w-[55%] text-center ">
                <Typography variant="h6" weight="medium" className="text-neutral-500">
                    This is a web dedicated to showcase my capabilities and
                    skills for creating exceptional user experiences and
                    crafting beautiful, modern interfaces. Some projects are
                    inspired by talented creators and designers, learn about the
                    process{" "}
                    <button
                        onClick={scrollToBottom}
                        className="text-[#7a7a7a] cursor-pointer underline font-medium text-base"
                    >
                        below
                    </button>.
                </Typography>
            </div>
        </div>
    );
};

export default Hero;
