import React from "react";
import "./style.css";
import Image from "next/image";

const Content = () => {
    return (
        <div className="images-container">
            <div className="image-1 image-container">
                <Image
                    src={"/demon-slayer/tengen.jpg"}
                    alt="image-1"
                    fill
                    className="image image-1"
                />
            </div>
            <div className="image-2 image-container">
                <Image
                    src={"/demon-slayer/rengoku.jpg"}
                    alt="image-2"
                    fill
                    className="image image-2"
                />
            </div>
            <div className="image-3 image-container">
                <Image
                    src={"/demon-slayer/yorichi.jpg"}
                    alt="image-3"
                    fill
                    className="image image-3"
                />
            </div>
            <div className="image-4 image-container">
                <Image
                    src={"/demon-slayer/zenitsu.jpg"}
                    alt="image-4"
                    fill
                    className="image image-4"
                />
            </div>
            <div className="image-5 image-container">
                <Image
                    src={"/demon-slayer/tanjiro.webp"}
                    alt="image-5"
                    fill
                    className="image image-5"
                />
            </div>
        </div>
    );
};

export default Content;
