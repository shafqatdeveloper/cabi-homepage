import React from 'react'
import { RiArrowRightUpLine } from 'react-icons/ri'

const CustomButton = ({ title = "SUBMIT", type = "submit", className = "" }) => {
    return (
        <button
            type={type}
            className={`btn btn-primary rounded-2 fw-semibold tilt-btn d-flex align-items-center gap-0 px-3 ${className}`}
        >
            {title}
            <RiArrowRightUpLine id="arrow-icon" size={20} />
        </button>
    )
}

export default CustomButton
