"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import {
    FaApple,
    FaCar,
    FaGooglePlay,
} from "react-icons/fa";
import { BiSolidEditLocation, BiSolidShow } from "react-icons/bi";
import { MdHeadphones, MdMap } from "react-icons/md";
import { RiShieldCheckFill } from "react-icons/ri";

const CompanyApplication = () => {
    const [width, setWidth] = useState(0);

    useEffect(() => {
        const handleResize = () => setWidth(window.innerWidth);
        handleResize();
        window.addEventListener("resize", handleResize);
        return () => window.removeEventListener("resize", handleResize);
    }, []);

    const imageSize =
        width < 425 ? 250 : width < 768 ? 350 : 450;

    const features = [
        { icon: <FaCar size={16} />, description: "Faster ride assignment" },
        { icon: <BiSolidEditLocation size={16} />, description: "Reliable driver availability" },
        { icon: <MdMap size={16} />, description: "Accurate pickup & drop tracking" },
        { icon: <BiSolidShow size={16} />, description: "Real-time ride monitoring" },
        { icon: <RiShieldCheckFill size={16} />, description: "Improved ride safety and response" },
        { icon: <MdHeadphones size={16} />, description: "Better customer service control" },
    ];

    return (
        <div className="app-main-div w-100">
            <div className="d-flex flex-column flex-md-row align-items-center w-100 justify-content-center app-main-container">
                <section className="app-right-container text-center text-md-start">
                    <h3>Company Application</h3>
                    <p className="mt-4 p3 app-description">
                        The Cabi Driver App is built to simplify daily operations for drivers —
                        from receiving jobs and navigating routes to tracking earnings and managing
                        schedules, all in one smooth experience.
                    </p>

                    <div className="d-flex flex-column gap-3 mt-4">
                        {features.map((feature) => (
                            <div
                                className="d-flex align-items-center gap-2 m-0"
                                key={feature.description}
                            >
                                <span className="rounded-feature-icon">{feature.icon}</span>
                                <p className="rounded-feature-icon-description">{feature.description}</p>
                            </div>
                        ))}

                        <div className="download-app-cards d-flex flex-column flex-xl-row align-xl-items-center gap-5 mt-4">
                            <div className="d-flex align-items-center gap-2">
                                <div>
                                    <Image
                                        src="/apple-v2.webp"
                                        alt="Cabi Driver App on mobile screen"
                                        width={180}
                                        height={150}
                                        className="img-fluid"
                                    />
                                </div>
                            </div>
                            <div className="d-flex align-items-center gap-2">
                                <div>
                                    <Image
                                        src="/google-v2.webp"
                                        alt="Cabi Driver App on mobile screen"
                                        width={180}
                                        height={150}
                                        className="img-fluid"
                                    />
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                <section className="app-left-container d-flex justify-content-center">
                    <Image
                        src="/company-4.png"
                        alt="Cabi Driver App on mobile screen"
                        width={imageSize}
                        height={imageSize}
                        className="img-fluid"
                    />
                </section>
            </div>
        </div>
    );
};

export default CompanyApplication;
