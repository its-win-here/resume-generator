'use client'

import { FormProps } from '@/app/types'; 

export default function Form({
    name, 
    setName,
    email,
    setEmail,
    linkedin,
    setLinkedin,
    educationList,
    setEducationList,
    expList,
    setExpList, 
    addEducationList,
    updateEducationList,
    delEducationList,
    addExpList,
    updateExpList,
    delExpList,
} : FormProps) {
    return (
        <div style={{padding: '24px', display: 'flex', flexDirection: 'column', gap: '24px'}}>
            <h2>Resume Builder</h2>
        </div>
    ); 
}