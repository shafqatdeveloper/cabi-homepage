import React from 'react'
import './Footer.css'
import Link from 'next/link'
const BottomBar = () => {
    return (
        <div className='bottombar-main-div d-flex flex-column flex-sm-row gap-3 align-items-center justify-content-between'>
            <p className='p-0 m-0'>Copyright &copy; 2025 - Developed by Meta Dev Zone</p>
            <div className='d-flex align-items-center gap-3 '>
                <Link className='bottombar-links-section' href={'#'}>Privacy Policy</Link>
                <Link className='bottombar-links-section' href={'#'}>Terms of Service</Link>
                <Link className='bottombar-links-section' href={'#'}>Cookie Policy</Link>
            </div>
        </div>
    )
}

export default BottomBar
