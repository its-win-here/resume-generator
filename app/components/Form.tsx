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
    expList,
    addEducationList,
    updateEducationList,
    delEducationList,
    addExpList,
    updateExpList,
    delExpList,
} : FormProps) {
    return (
        <div style={{padding: '24px', display: 'flex', flexDirection: 'column', gap: '24px'}}>
            <h2>Resuduilder</h2>

            {/* personal details */}
            <div style={{padding: '12px', display: 'flex', flexDirection: 'column', gap: '16px'}}>
                <h3>Personal Details</h3>

                <input type='text'
                    placeholder='Your Full Name'
                    value ={name}
                    onChange={(e) => setName(e.target.value)}
                    style={{padding: '10px', border: '1px solid #ccc', borderRadius: '6px'}}
                />

                <input type="text" 
                    placeholder='Your Email Address'
                    value = {email}
                    onChange={(e) => setEmail(e.target.value)}
                    style={{padding: '10px', border: '1px solid #ccc', borderRadius: '6px'}}
                />

                <input type="text" 
                    placeholder='Your linkedin URL'
                    value = {linkedin}
                    onChange={(e) => setLinkedin(e.target.value)}
                    style={{padding: '10px', border: '1px solid #ccc', borderRadius: '6px'}}
                />
            </div>
            <hr style={{width: '100%', border: '0', borderTop: '1px solid #e0e0e0', margin: '0'}} />

            {/* Education */}
            <div style={{padding: '12px', display: 'flex', flexDirection: 'column', gap: '16px'}}>
                <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
                    <h3>Education</h3>
                    <button
                        type='button'
                        onClick={addEducationList}
                        style={{padding: '8px 14px', backgroundColor: '#0070f3',
                            color: 'white', border: 'none', borderRadius: '6px', cursor: 'pointer'
                        }}
                    >
                        + Add Education
                    </button>
                </div>

                {
                    educationList.map((edu) => (
                        <div 
                            key={edu.id}
                            style={{
                                padding: '16px',
                                border: '1px solid #e0e0e0',
                                borderRadius: '8px',
                                display: 'flex',
                                flexDirection: 'column',
                                gap: '12px'
                            }}
                        >
                            <input type="text" 
                                placeholder='University/ Institution Name'
                                value={edu.school}
                                onChange={(e) => updateEducationList(edu.id, 'school', e.target.value)}
                                style={{padding: '10px', border: '1px solid #ccc', borderRadius: '6px'}}
                            />

                            <input type="text"
                                placeholder='Full name of your qualification'
                                value={edu.degree}
                                onChange={(e) => updateEducationList(edu.id, 'degree', e.target.value)}
                                style={{ padding: '10px', border: '1px solid #ccc', borderRadius: '6px' }}
                            />

                            <input type="text"
                                placeholder='When did you start this qualification?'
                                value={edu.fromDate}
                                onChange={(e) => updateEducationList(edu.id, 'fromDate', e.target.value)}
                                style={{ padding: '10px', border: '1px solid #ccc', borderRadius: '6px' }}
                            />

                            <input type="text" 
                                placeholder='When did you graduated?'
                                value={edu.toDate}
                                onChange={(e) => updateEducationList(edu.id, 'toDate', e.target.value)}
                                style={{ padding: '10px', border: '1px solid #ccc', borderRadius: '6px' }}
                            />

                            <input type="text" 
                                placeholder='What is your GPA?'
                                value={edu.gpa}
                                onChange={(e) => updateEducationList(edu.id, 'gpa', e.target.value)}
                                style={{ padding: '10px', border: '1px solid #ccc', borderRadius: '6px' }}
                            />

                            {
                                educationList.length > 1 && (
                                    <button
                                        type='button'
                                        onClick={() => delEducationList(edu.id)}
                                        style={{ alignSelf: 'flex-end', padding: '6px 12px', backgroundColor: '#ff4d4d', 
                                            color: 'white', border: 'none', borderRadius: '6px', cursor: 'pointer' 
                                        }}
                                    >
                                        Remove
                                    </button>
                                )
                            }
                        </div>
                    ))
                }
            </div>
            <hr style={{width: '100%', border: '0', borderTop: '1px solid #e0e0e0', margin: '0'}} />

            {/* Experience */}
            <div style={{padding: '12px', display: 'flex', flexDirection: 'column', gap: '16px'}}>
                <div style={{display:'flex', justifyContent:'space-between', alignItems:'center'}}>
                    <h3>Experience</h3>
                    <button
                        type='button'
                        onClick={addExpList}
                        style={{padding: '8px 14px', backgroundColor: '#0070f3',
                            color: 'white', border: 'none', borderRadius: '6px', cursor: 'pointer'
                        }}
                    >
                        + Add Experience
                    </button>
                </div>
                
                {
                    expList.map((exp) => (
                        <div
                            key={exp.id}
                            style={{
                                padding: '16px',
                                border: '1px solid #e0e0e0',
                                borderRadius: '8px',
                                display: 'flex',
                                flexDirection: 'column',
                                gap: '12px'
                            }}
                        >
                            <input type="text" 
                                placeholder='What is the name of the organization?'
                                value={exp.company}
                                onChange={(e) => updateExpList(exp.id, 'company', e.target.value)}
                                style={{padding: '10px', border: '1px solid #ccc', borderRadius: '6px'}}
                            />

                            <input type="text" 
                                placeholder='What was your role there?'
                                value={exp.role}
                                onChange={(e) => updateExpList(exp.id, 'role', e.target.value)}
                                style={{padding: '10px', border: '1px solid #ccc', borderRadius: '6px'}}
                            />

                            <input type="text" 
                                placeholder='When did you start working?'
                                value={exp.fromDate}
                                onChange={(e) => updateExpList(exp.id, 'fromDate', e.target.value)}
                                style={{padding: '10px', border: '1px solid #ccc', borderRadius: '6px'}}
                            />

                            <input type="text" 
                                placeholder='Until when did you work?'
                                value={exp.toDate}
                                onChange={(e) => updateExpList(exp.id, 'toDate', e.target.value)}
                                style={{padding: '10px', border: '1px solid #ccc', borderRadius: '6px'}}
                            />

                            {
                                expList.length > 1 && (
                                    <button
                                        type='button'
                                        onClick={(e) => delExpList(exp.id)}
                                        style={{ alignSelf: 'flex-end', padding: '6px 12px', backgroundColor: '#ff4d4d', 
                                            color: 'white', border: 'none', borderRadius: '6px', cursor: 'pointer' 
                                        }}
                                    >
                                        Remove
                                    </button>
                                )
                            }
                        </div>
                    ))
                }

            </div>
        </div>
    ); 
}