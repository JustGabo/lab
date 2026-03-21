import React from "react";
import Typography from "./typography";

const Footer = () => {
    return (
        <div className="w-full h-[60dvh] flex flex-col items-center">
            <Typography variant="h6" weight="medium" className="text-neutral-500 w-[60%] text-center h-[90%] flex items-center justify-center">
                You'll find projects inspired by talented creators and
                designers, but each one is uniquely reimagined and built from
                scratch. These works demonstrate my ability to understand design
                principles and translate them into functional, engaging digital
                experiences.
            </Typography>
            <div className="w-full h-[10%] flex items-end justify-end">
            <a href="https://ketchao.dev" target="_blank" className="text-[#787676] font-medium cursor-pointer  text-base">Find me</a>
            </div>
        </div>
    );
};

export default Footer;
