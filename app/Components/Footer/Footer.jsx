import React from 'react'
import './Footer.css'
import Link from 'next/link'
import { FaApple, FaFacebookF, FaGooglePlay, FaInstagram, FaTwitter, FaYoutube } from 'react-icons/fa'
import { ImPhone } from 'react-icons/im'
import { HiOutlineCube } from 'react-icons/hi'

const Footer = () => {
    return (
        <div className='footer-main-div w-100 d-flex flex-column flex-md-row gap-5'>
            <div className='title-section d-flex flex-column gap-4'>
                <h2 className='fw-bold'>Cabi</h2>
                <p className='paragraph-p'>
                    Cabi is a smart ride management platform that helps businesses
                    streamline driver operations, improve efficiency, and grow with
                    real-time tracking and job assignment technology.
                </p>

                <div className='d-flex gap-4 footer-social-icons'>
                    <Link className='footer-social-icon-link' href='https://facebook.com'>
                        <FaFacebookF size={16} />
                    </Link>
                    <Link className='footer-social-icon-link' href='https://instagram.com'>
                        <FaInstagram size={16} />
                    </Link>
                    <Link className='footer-social-icon-link' href='https://twitter.com'>
                        <FaTwitter size={16} />
                    </Link>
                    <Link className='footer-social-icon-link' href='https://youtube.com'>
                        <FaYoutube size={16} />
                    </Link>
                </div>

                <div className='col-12 col-md-12 col-lg-6 contact-section d-none d-md-block d-lg-none mt-5'>
                    <h6 className='fw-semibold mb-3 right-title'>Contact Info</h6>
                    <div className='d-flex flex-column gap-2'>
                        <Link href='mailto:info@metadevzone.com' className='text-decoration-none text-light right-link d-flex align-items-center gap-2'>
                            <HiOutlineCube size={20} /> info@metadevzone.com
                        </Link>
                        <Link href='tel:07950900190' className='text-decoration-none text-light d-flex align-items-center gap-2 right-link'>
                            <ImPhone size={16} /> 07950900190
                        </Link>
                    </div>
                    <h6 className='download-app-title'>Download Our Apps</h6>
                    <div className='d-flex align-items-center gap-3'>
                        <div className="d-flex align-items-center gap-2 mt-3 dowload-app-btn">
                            <FaApple size={25} />
                            <div className="d-flex flex-column gap-0">
                                <p className='dowload-app-desc'>Dowload on the <br /> <span>
                                    App Store
                                </span></p>
                            </div>
                        </div>
                        <div className="d-flex align-items-center gap-2 mt-3 dowload-app-btn">
                            <FaGooglePlay size={20} />
                            <div className="d-flex flex-column gap-0">
                                <p className='dowload-app-desc'>Get it on <br /> <span>
                                    Play Store
                                </span></p>
                            </div>
                        </div>
                    </div>

                </div>
            </div>

            <div className='footer-links-section row w-100'>

                <div className='col-6 col-lg-3'>
                    <h6 className='fw-semibold mb-3 right-title'>Services</h6>
                    <div className='d-flex flex-column gap-2'>
                        {['Fleet Management', 'Company App', 'Driver App', 'GPS Tracking'].map((service) => (
                            <Link href='/' key={service} className='text-decoration-none text-light right-link'>
                                {service}
                            </Link>
                        ))}
                    </div>
                </div>

                <div className='col-6 col-lg-3'>
                    <h6 className='fw-semibold mb-3 right-title'>Company</h6>
                    <div className='d-flex flex-column gap-2'>
                        {['About Us', 'Features', 'Contact', 'Privacy Policy'].map((item) => (
                            <Link href='/' key={item} className='text-decoration-none text-light right-link'>
                                {item}
                            </Link>
                        ))}
                    </div>
                </div>

                <div className='col-12 col-md-12 col-lg-6 contact-section d-block d-md-none d-lg-block mt-5 mt-sm-0'>
                    <h6 className='fw-semibold mb-3 right-title'>Contact Info</h6>
                    <div className='d-flex flex-column gap-2'>
                        <Link href='mailto:info@metadevzone.com' className='text-decoration-none text-light right-link d-flex align-items-center gap-2'>
                            <HiOutlineCube size={20} /> info@metadevzone.com
                        </Link>
                        <Link href='tel:07950900190' className='text-decoration-none text-light d-flex align-items-center gap-2 right-link'>
                            <ImPhone size={16} /> 07950900190
                        </Link>
                    </div>
                    <h6 className='download-app-title '>Download Our Apps</h6>
                    <div className='d-flex flex-column flex-sm-row flex-md-column flex-xl-row align-items-xl-center gap-3'>
                        <div className="d-flex align-items-center gap-2 mt-3 dowload-app-btn">
                            <FaApple size={25} />
                            <div className="d-flex flex-column gap-0">
                                <p className='dowload-app-desc'>Dowload on the <br /> <span>
                                    App Store
                                </span></p>
                            </div>
                        </div>
                        <div className="d-flex align-items-center gap-2 mt-3 dowload-app-btn">
                            <FaGooglePlay size={20} />
                            <div className="d-flex flex-column gap-0">
                                <p className='dowload-app-desc'>Get it on <br /> <span>
                                    Play Store
                                </span></p>
                            </div>
                        </div>
                    </div>

                </div>

            </div>
        </div>
    )
}

export default Footer
