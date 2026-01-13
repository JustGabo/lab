import React from "react";
import Typography from "../components/typography";

const Inspired = () => {
    return (
        <div className="absolute bottom-5 left-5">
            <Typography variant="small" weight="normal" className="group">
            Inspired by{" "}
            <a
                href="https://www.lundevweb.com/"
                target="_blank"
                className="text-[#b7b5b5] hover:text-yellow-400 group-hover:text-yellow-400 transition-colors duration-300 cursor-pointer font-medium text-sm"
            >
                Lun dev
            </a>
            </Typography>
        </div>
    );
};

export default Inspired;
