import React from 'react'
import { CustomButton } from '..'

const ContactUs = () => {
    return (
        <div className='d-flex flex-column gap-0 align-items-center justify-content-center home-cta-component'>
            <h3 className='w-75 text-center'>Moving Your Business Forward With Cabi Software
            </h3>
            <p className='p2'>We are a global technology company with deep experience in driver and fleet management. Cabi is our intelligent ride management platform designed to help businesses manage drivers, assign jobs, and track real-time locations with ease. Built with modern cloud technology and top-level security, Cabi offers a seamless solution for real-time job dispatching and live driver tracking — all in one powerful system.
            </p>
            <CustomButton title='CONTACT US' className='mt-3' />
        </div>
    )
}

export default ContactUs
