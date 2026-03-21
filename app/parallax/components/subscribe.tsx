import Typography from "@/app/components/typography";
import Image from "next/image";
import React from "react";

const Subscribe = () => {
    return (
        <div className="subscribe-container">
            <Typography
                variant="h1"
                weight="bold"
                className="text-black subscribe-text"
            >
                Subscribe to newsletter
            </Typography>

            <section className="img-container">
                <article className="img-article">
                    <Image
                        src="/parallax/subscribe/model1.png"
                        alt="subscribe-image"
                        fill
                        className="object-cover"
                    />
                </article>
                <article className="img-article">
                    <div className="second-image-container">
                        <Image
                            src="/parallax/subscribe/model3.png"
                            alt="subscribe-image"
                            fill
                            className="object-cover"
                        />
                    </div>
                    <div className="second-image-text-container">
                        <Typography
                            variant="h3"
                            weight="bold"
                            className="second-image-text text-black"
                        >
                            Versatile personality
                        </Typography>
                        <Typography
                            variant="small"
                            weight="medium"
                            className="second-image-text text-neutal-800"
                        >
                            stay ahead with parallax join our newsletter for
                            exclusive updates on new arrivals and exclusive
                            offers.
                        </Typography>
                    </div>
                </article>
            </section>
        </div>
    );
};

export default Subscribe;
