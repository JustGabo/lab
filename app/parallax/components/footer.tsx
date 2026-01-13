import Typography from "@/app/components/typography";
import { Facebook, Instagram, Linkedin, Twitter } from "lucide-react";
import React from "react";

const Footer = () => {
    return (
        <section className="footer-container">
            <div className="footer-top-content-container">
                <article className="left-container">
                    <Typography
                        variant="h1"
                        weight="semibold"
                        className="text-black uppercase"
                    >
                        Parallax
                    </Typography>
                    <Typography
                        variant="h6"
                        weight="normal"
                        className="footer-text main-footer-text"
                    >
                        From everyday essential to statement pieces, our curated
                        collection is designed to celebrate your style, wherever
                        life takes you.
                    </Typography>
                    <div className="social-container">
                        <div className="social-icon-container">
                            <Linkedin className="w-5 h-5 text-black" />
                        </div>
                        <div className="social-icon-container">
                            <Instagram className="w-5 h-5 text-black" />
                        </div>
                        <div className="social-icon-container">
                            <Twitter className="w-5 h-5 text-black" />
                        </div>
                    </div>
                </article>

                <article className="right-container">
                    <div className="links-container content-container">
                        <Typography
                            variant="h4"
                            weight="medium"
                            className="text-black"
                        >
                            Product
                        </Typography>
                        <ul>
                            <li>Hero</li>
                            <li>Subscribe</li>
                            <li>About</li>
                        </ul>
                    </div>
                    <div className="links-container content-container">
                        <Typography
                            variant="h4"
                            weight="medium"
                            className="text-black"
                        >
                            Links
                        </Typography>
                        <ul>
                            <li>About us</li>
                            <li>News</li>
                            <li>Contact Us</li>
                        </ul>
                    </div>
                    <div className="legal-container content-container">
                        <Typography
                            variant="h4"
                            weight="medium"
                            className="text-black"
                        >
                            Legal
                        </Typography>
                        <ul>
                            <li>Privacy Policy</li>
                            <li>Terms of Service</li>
                        </ul>
                    </div>
                </article>
            </div>

            <hr />

            <div className="footer-bottom-content-container">
                <Typography variant="h6" weight="medium" className="text-black footer-bottom-links">© 2025 Parallax. All rights reserved.</Typography>

                <div className="footer-bottom-content-links-container">
                    <Typography variant="small" weight="medium" className="text-black footer-bottom-links">Privacy Policy</Typography>
                    <Typography variant="small" weight="medium" className="text-black footer-bottom-links">Terms of Service</Typography>
                    <Typography variant="small" weight="medium" className="text-black footer-bottom-links">Cookie Settings</Typography>
                </div>
            </div>
        </section>
    );
};

export default Footer;
