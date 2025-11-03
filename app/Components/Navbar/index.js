import React from 'react'
import Topbar from './Topbar'
import Navbar from './Navbar'
import './index.css'

const NavIndex = () => {
    return (
        <div className='fixed-top nav-fix'>
            <Topbar />
            <Navbar />
        </div>
    )
}

export default NavIndex
