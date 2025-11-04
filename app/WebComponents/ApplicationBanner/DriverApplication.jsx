"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import {
    FaApple,
    FaGooglePlay,
} from "react-icons/fa";
import { BiNetworkChart } from "react-icons/bi";
import { MdHeadphones, MdMap, MdOutlineNavigation, MdOutlineWork } from "react-icons/md";
import { PiMapPinFill } from "react-icons/pi";
import { HiOutlineCurrencyDollar } from "react-icons/hi";

const DriverApplication = () => {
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
        { icon: <MdOutlineWork size={16} />, description: "Live job requests" },
        { icon: <BiNetworkChart size={16} />, description: "Real-time pickup tracking" },
        { icon: <PiMapPinFill size={16} />, description: "Drop location updates" },
        { icon: <MdOutlineNavigation size={16} />, description: "Route navigation support" },
        { icon: <HiOutlineCurrencyDollar size={16} />, description: "Earnings summary" },
        { icon: <MdHeadphones size={16} />, description: "Support & help center" },
    ];

    return (
        <div className="app-main-div w-100">
            <div className="d-flex flex-column flex-md-row align-items-center w-100 justify-content-center app-main-container">
                <section className="app-left-container d-none d-md-flex justify-content-center ">
                    <Image
                        src="/driver-2.png"
                        alt="Driver Application"
                        width={imageSize}
                        height={imageSize}
                        className="img-fluid"
                    />
                </section>
                <section className="app-right-container">
                    <h3>Driver Application</h3>
                    <p className="p3 mt-4 app-description">
                        The Cabi Driver App makes it easy for drivers to receive job requests, follow real-time navigation, and manage their trips. It&apos;s built for speed, accuracy, and smooth daily operation.
                    </p>

                    <div className="d-flex flex-column gap-3 mt-4">
                        {features.map((feature) => (
                            <div
                                className="d-flex align-items-center gap-2 m-0"
                                key={feature.description}
                            >
                                <span className="rounded-feature-icon p-2">{feature.icon}</span>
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

                <section className="app-left-container d-flex d-md-none justify-content-center ">
                    <Image
                        src="/driver-2.png"
                        alt="Driver Application"
                        width={imageSize}
                        height={imageSize}
                        className="img-fluid"
                    />
                </section>


            </div>
        </div>
    );
};

export default DriverApplication;
