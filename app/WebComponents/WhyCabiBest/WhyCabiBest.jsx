"use client";

import React from 'react'
import { MdHeadphones, MdOutlineSecurity, MdOutlineWork } from 'react-icons/md';
import { RiMapPin2Line } from 'react-icons/ri';
import { BiBarChartAlt2 } from 'react-icons/bi';
import { HiOutlineDeviceMobile } from 'react-icons/hi';

const WhyCabiBest = () => {
    const features = [
        {
            icon: <MdOutlineWork size={22} />,
            title: "Smart Job Assignment",
            description: "Easily assign and manage driver jobs in real-time with just a few clicks from the company panel.",
        },
        {
            icon: <RiMapPin2Line size={22} />,
            title: "Live Driver Tracking",
            description: "Monitor pickup and drop locations with accurate, real-time tracking for each ride.",
        },
        {
            icon: <BiBarChartAlt2 size={22} />,
            title: "Driver Performance Insights",
            description: "Track driver activity, trip history, and earnings with detailed analytics and reporting.",
        },
        {
            icon: <HiOutlineDeviceMobile size={22} />,
            title: "Dual App Ecosystem",
            description: "Seamless experience between company and driver apps — both fully integrated and synchronized.",
        },
        {
            icon: <MdOutlineSecurity size={22} />,
            title: "Secure & Scalable Platform",
            description: "Built with enterprise-grade security and cloud infrastructure for reliable, secure operations.",
        },
        {
            icon: <MdHeadphones size={22} />,
            title: "Always-On Support",
            description: "Get help anytime through our 24/7 technical and customer support for smooth operations.",
        },
    ];

    return (
        <div className="home-why-cabi-section w-100 d-flex flex-column justify-content-center align-items-center">
            <div className="why-cabi-text-box text-center p-1 p-md-4 rounded">
                <h3 className="fw-bold">Why Cabi Service is the Smarter Choice</h3>
                <p className="p2 mt-4 mb-0">
                    Explore how Cabi helps you run smarter, safer, and more efficient cab operations —
                    all from one powerful platform.
                </p>
            </div>

            <section className="why-cabi-best-container mt-3 px-0 mx-md-2">
                <div className="row g-5 justify-content-center">
                    {features.map((feature) => (
                        <div key={feature.title} className="col-12 col-sm-10 col-md-6 col-lg-4 d-flex cabi-feature-title">
                            <div className="d-flex gap-4 align-items-start why-cabi-feature-card w-100">
                                <span className="why-cabi-feature-icon d-flex align-items-center justify-content-center bg-white">
                                    {feature.icon}
                                </span>
                                <div className="why-cabi-feature-text">
                                    <h6>{feature.title}</h6>
                                    <p className="text-light p4 small mb-0">{feature.description}</p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </section>
        </div>
    );
};

export default WhyCabiBest;
