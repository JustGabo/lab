import Typography from "@/app/components/typography";
import { MoveUpRight } from "lucide-react";
import Image from "next/image";
import React from "react";

const Hero = () => {
    return (
        <div className="hero-container">
            <div className="hero-top-container">
                <div className="first-hero-image-container">
                    <div className="hero-top-img-container">
                        <Image
                            src={"/parallax/hero-image-3.jpg"}
                            alt="image"
                            fill
                            className="image"
                        />
                    </div>
                    <Typography variant="label" className="top-container-text">
                        EMBARACE BOLD ELEGANCE WITH GAUCHERE'S DARING EDGE.
                    </Typography>
                </div>
                <div className="hero-top-img-container">
                    <Image
                        src={"/parallax/hero-image-2.jpg"}
                        alt="image"
                        fill
                        className="image"
                    />
                </div>
                <div className="hero-top-img-third-container">
                    <Image
                        src={"/parallax/hero-image-1.jpg"}
                        alt="image"
                        fill
                        className="image"
                    />
                </div>
            </div>
            <div className="hero-bottom-container">
                <div className="learn-more-container">
                <Typography variant="small" className="learn-more">LEARN MORE</Typography>
                <MoveUpRight className="w-4 h-4 " />
                </div>
                <Typography className="hero-bottom-text">PARALLAX</Typography>
            </div>
        </div>
    );
};

export default Hero;
