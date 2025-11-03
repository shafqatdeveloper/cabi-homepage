"use client";

import React from "react";

const Testimonials = () => {
    const reviews = [
        {
            name: "Candice Wu",
            location: "New York, USA, March 2024",
            ratings: 5,
            comment:
                "We've been using Cabi to kick start every new ride operation and can't imagine managing our fleet without it.",
        },
        {
            name: "Mollie Hall",
            location: "New York, USA, March 2024",
            ratings: 5,
            comment:
                "Love the simplicity of Cabi and the fast customer support. It’s become an essential part of our operations.",
        },
        {
            name: "Kelly Williams",
            location: "New York, USA, March 2024",
            ratings: 5,
            comment:
                "Cabi has saved us countless hours. We can assign jobs, track drivers, and manage everything from one place.",
        },
    ];

    const renderStars = (count) => {
        return [...Array(count)].map((_, i) => (
            <span key={i} className="home-testimonial-star">★</span>
        ));
    };

    return (
        <div className="home-testimonials-section w-100">
            <div className="text-center mb-4">
                <h3 className="fw-bold">What Our Clients Say</h3>
                <p className="p3 mt-3">
                    Trusted by businesses worldwide to streamline their taxi operations
                </p>
            </div>

            <div className="home-testimonials-grid">
                {reviews.map((review, index) => (
                    <div className="home-testimonial-card" key={index}>
                        <h3 className="home-testimonial-name">{review.name}</h3>
                        <p className="home-testimonial-location p4">{review.location}</p>
                        <div className="home-testimonial-stars mt-0">{renderStars(review.ratings)}</div>
                        <p className="p2 home-testimonial-comment">&quot;{review.comment}&quot;</p>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Testimonials;
