'use client'
import Link from 'next/link'
import React from 'react'
import Image from 'next/image'
import { CiMenuBurger } from 'react-icons/ci'
import { AiOutlineMenu } from 'react-icons/ai'

const width = window && window.innerWidth

const Navbar = () => {
    return (
        <nav className="navbar navbar-expand-lg navbar-light bg-white shadow-sm">
            <div className="container-fluid px-lg-5">
                <Link className="navbar-brand d-flex align-items-center gap-2" href="/">
                    <Image
                        src="/logo-11.png"
                        alt="Cabi"
                        width={width > 800 ? 145 : 100}
                        height={10}
                        className="img-fluid"
                    />
                </Link>

                <button
                    className="btn border-0 p-0 bg-transparent navbar-toggler"
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target="#navbarNav"
                    aria-controls="navbarNav"
                    aria-expanded="false"
                    aria-label="Toggle navigation"
                >
                    <AiOutlineMenu size={20} color='#595C5F' />
                </button>

                <div className="collapse navbar-collapse justify-content-end" id="navbarNav">
                    <ul className="navbar-nav">
                        <li className="nav-item">
                            <Link className="nav-link active fw-semibold position-relative" href="#">
                                Home
                                <span className="active-underline"></span>
                            </Link>
                        </li>
                        <li className="nav-item">
                            <Link className="nav-link" href="#">About Us</Link>
                        </li>
                        <li className="nav-item">
                            <Link className="nav-link" href="#">Features</Link>
                        </li>
                        <li className="nav-item">
                            <Link className="nav-link" href="#">Contact</Link>
                        </li>
                        <li className="nav-item">
                            <Link className="nav-link" href="#">Pricing</Link>
                        </li>
                    </ul>
                </div>
            </div>
        </nav>
    )
}

export default Navbar
