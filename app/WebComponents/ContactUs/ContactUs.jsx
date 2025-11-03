"use client";

import {
    FaChartBar,
    FaCloudUploadAlt,
    FaHeadphonesAlt,
    FaSearchLocation,
    FaUserTie,
} from "react-icons/fa";
import { FaLocationDot } from "react-icons/fa6";
import CustomButton from "@/app/Components/Button/CustomButton";

const ContactUsComponent = () => {
    const features = [
        { icon: <FaUserTie size={14} />, description: "Manage drivers and assign jobs in real-time" },
        { icon: <FaLocationDot size={14} />, description: "Track all active drivers with live GPS" },
        { icon: <FaChartBar size={14} />, description: "View performance and trip analytics" },
        { icon: <FaSearchLocation size={14} />, description: "Smart address search for quick dispatching" },
        { icon: <FaCloudUploadAlt size={14} />, description: "Upgrade plans and manage subscriptions anytime" },
        { icon: <FaHeadphonesAlt size={14} />, description: "24/7 support for all your business needs" },
    ];

    return (
        <div className="home-contactus-section w-100">
            <div className="home-contactus-container flex-column flex-md-row w-100">

                <section className="home-contactus-left">
                    <h3 className="fw-bold">Connect with the Cabi Team</h3>
                    <p className="p3 mt-4">
                        Have questions about your plan, features, or integration? We’re here to help.
                        Reach out to our team and we&apos;ll respond quickly with the support you need
                        to keep your operations running smoothly.
                    </p>

                    <div className="d-flex flex-column gap-3 mt-5">
                        {features.map((feature) => (
                            <div key={feature.description} className="d-flex align-items-center gap-2 m-0">
                                <span className="rounded-feature-icon p-2">{feature.icon}</span>
                                <p className="p3 text-black rounded-feature-icon-description">{feature.description}</p>
                            </div>
                        ))}
                    </div>
                </section>

                <section className="home-contactus-right">
                    <div className="home-contactus-form-container shadow-lg bg-white rounded-4 p-3 p-md-4">
                        <form className="home-contactus-form">
                            <div className="form-group w-100">
                                <label className="form-label small">Full Name</label>
                                <input type="text" className="form-control rounded-3" placeholder="Enter your full name" />
                            </div>

                            <div className="form-row d-flex gap-2">
                                <div className="form-group flex-fill">
                                    <label className="form-label small">Email Address</label>
                                    <input type="email" className="form-control rounded-3" placeholder="Enter your email" />
                                </div>
                                <div className="form-group flex-fill">
                                    <label className="form-label small">Country</label>
                                    <input type="text" className="form-control rounded-3" placeholder="e.g., Pakistan" />
                                </div>
                            </div>

                            <div className="form-group flex-fill w-100">
                                <label className="form-label small">Phone Number</label>
                                <input type="text" className="form-control rounded-3" placeholder="+92" />
                            </div>

                            <div className="form-group w-100">
                                <label className="form-label small">Message</label>
                                <textarea
                                    className="form-control rounded-3"
                                    placeholder="Type your message here..."
                                    rows="4"
                                ></textarea>
                            </div>

                            <div className="mt-4">
                                <CustomButton type="submit" title="SEND MESSAGE" />
                            </div>
                        </form>
                    </div>
                </section>
            </div>
        </div>
    );
};

export default ContactUsComponent;
