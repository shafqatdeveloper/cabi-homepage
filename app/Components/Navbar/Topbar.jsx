'use client'
import Link from 'next/link'
import React from 'react'
import { FaFacebookF, FaInstagram, FaTwitter, FaYoutube, FaPhoneAlt } from 'react-icons/fa'
import { IoMail } from 'react-icons/io5'

const Topbar = () => {
    return (
        <>
            <div id="topbar" className="d-flex justify-content-between align-items-center">
                <div className="contact-links">
                    <Link className="contact-link-topbar" id='phone-link' href="tel:07950900190">
                        <FaPhoneAlt size={13} />
                        07950900190
                    </Link>
                    <Link className="contact-link-topbar" href="mailto:info@metadevzone.com">
                        <IoMail size={16} />
                        info@metadevzone.com
                    </Link>
                </div>

                <div className="social-links d-none d-md-flex">
                    <Link className="social-link" href="https://facebook.com">
                        <FaFacebookF size={14} />
                    </Link>
                    <Link className="social-link" href="https://instagram.com">
                        <FaInstagram size={14} />
                    </Link>
                    <Link className="social-link" href="https://twitter.com">
                        <FaTwitter size={14} />
                    </Link>
                    <Link className="social-link" href="https://youtube.com">
                        <FaYoutube size={14} />
                    </Link>
                </div>
            </div>
        </>
    )
}

export default Topbar
