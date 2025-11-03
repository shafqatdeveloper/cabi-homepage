import React from "react";
import { CustomButton } from "..";

const BookingForm = () => {
    return (
        <div className="home-booking-form-wrapper d-flex justify-content-center align-items-center w-100 position-relative z-1">
            <div className="home-booking-form-container shadow-lg rounded-4 bg-white py-4 px-3">
                <h3 className="text-center mb-4">
                    Book Your Complimentary Demo
                </h3>

                <form className="home-booking-form d-flex justify-content-center align-items-end gap-3 mb-3">
                    <div className="home-booking-form-group">
                        <label className="form-label fw-semibold small">Name*</label>
                        <input type="text" className="home-booking-form-control rounded-3" />
                    </div>

                    <div className="home-booking-form-group">
                        <label className="form-label fw-semibold small">Company Name</label>
                        <input type="text" className="home-booking-form-control rounded-3" />
                    </div>

                    <div className="home-booking-form-group">
                        <label className="form-label fw-semibold small">Phone Number</label>
                        <input type="number" className="home-booking-form-control rounded-3" />
                    </div>

                    <div className="home-booking-form-group">
                        <label className="form-label fw-semibold small">Email*</label>
                        <input type="email" className="home-booking-form-control rounded-3" />
                    </div>
                    <div className="home-booking-form-group">
                        <CustomButton />
                    </div>
                </form>
            </div>
        </div>
    );
};

export default BookingForm;
