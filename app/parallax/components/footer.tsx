import React from "react";
import { Search, X } from "lucide-react";

const Footer = () => {
    return (
        <section className="footer-container-new">
            {/* Top Right Icons */}

            <div className="footer-content-wrapper">
                {/* Left: Newsletter Section */}
                <div className="footer-newsletter-section">
                    <h2 className="text-2xl font-semibold">JOIN OUR NEWSLETTER</h2>
                    <p className="text-sm">
                        FOR QUIET UPDATES ON NEW ARRIVALS, EDITORIAL STORIES, AND SEASONAL HIGHLIGHTS.
                    </p>
                    <form className="footer-newsletter-form">
                        <input
                            type="email"
                            placeholder="SIGN UP WITH YOUR EMAIL"
                            className="footer-email-input"
                        />
                        <button type="submit" className="footer-subscribe-button">
                            SUBSCRIBE
                        </button>
                    </form>
                </div>

                {/* Right: Navigation Links */}
                <div className="footer-links-section">
                    {/* Customer Care Column */}
                    <div className="footer-link-column">
                        <h3 className="footer-column-title">CUSTOMER CARE</h3>
                        <ul className="footer-link-list">
                            <li>
                                <a href="#" className="footer-link">SHIPPING & RETURNS</a>
                            </li>
                            <li>
                                <a href="#" className="footer-link">ORDER TRACKING</a>
                            </li>
                            <li>
                                <a href="#" className="footer-link">SIZE GUIDE</a>
                            </li>
                            <li>
                                <a href="#" className="footer-link">ABOUT US</a>
                            </li>
                        </ul>
                    </div>

                    {/* Shop Column */}
                    <div className="footer-link-column">
                        <h3 className="footer-column-title">SHOP</h3>
                        <ul className="footer-link-list">
                            <li>
                                <a href="#" className="footer-link">NEW ARRIVALS</a>
                            </li>
                            <li>
                                <a href="#" className="footer-link">BEST SELLERS</a>
                            </li>
                            <li>
                                <a href="#" className="footer-link">ALL COLLECTIONS</a>
                            </li>
                        </ul>
                    </div>

                    {/* Contact Column */}
                    <div className="footer-link-column">
                        <h3 className="footer-column-title">CONTACT</h3>
                        <ul className="footer-link-list">
                            <li>
                                <a href="#" className="footer-link">EMAIL US</a>
                            </li>
                            <li>
                                <a href="#" className="footer-link">STORE LOCATIONS</a>
                            </li>
                            <li>
                                <a href="#" className="footer-link">CLIENT SERVICES</a>
                            </li>
                            <li>
                                <a href="#" className="footer-link">SOCIAL MEDIAS</a>
                            </li>
                        </ul>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Footer;
