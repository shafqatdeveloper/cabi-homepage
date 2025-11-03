import React from 'react'
import './Homepage.css'
import { BookingForm, CompanyApplication, ContactUs, ContactUsComponent, DriverApplication, Hero, Testimonials, WhyCabiBest } from '@/app/WebComponents'
const HomePage = () => {
    return (
        <div className='h-100'>
            <Hero />
            <BookingForm />
            <ContactUs />
            <CompanyApplication />
            <DriverApplication />
            <WhyCabiBest />
            <ContactUsComponent />
            <Testimonials />
        </div>
    )
}

export default HomePage
