import { DynamicRoutePage } from '@/app/WebPages'
import React from 'react'

const page = async ({ params }) => {
    const { id } = await params
    return (
        <DynamicRoutePage id={id} />
    )
}

export default page
