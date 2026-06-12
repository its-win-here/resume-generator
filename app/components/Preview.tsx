'use client'

import { PreviewProps } from '@/app/types'; 
import { defaultMaxListeners } from 'events';
import { Span } from 'next/dist/trace';

export default function Preview({
    name, 
    email,
    linkedin,
    educationList,
    expList,
} : PreviewProps) {
    return (
        <div style={{ display: 'flex', justifyContent: 'center', 
            padding: '40px 20px', minHeight: '100%' 
        }}>
            <style jsx global>{`
                @media print {
                    /* Hide the outer screen container padding and background colors */
                    body, html {
                        background-color: #ffffff !important;
                        margin: 0 !important;
                        padding: 0 !important;
                    }
                
                    /* Force the print engine to hide extra page breaks and margins */
                    @page {
                        size: A4;
                        margin: 0; /* Let our inner container handling padding print natively */
                    }

                    /* Targets our A4 Sheet directly during print */
                    .print-sheet {
                        width: 210mm !important;
                        height: 297mm !important; /* Lock to exact A4 height */
                        min-height: 297mm !important;
                        box-shadow: none !important; /* Remove screen shadow drop */
                        padding: 20mm !important;
                        margin: 0 !important;
                        page-break-inside: avoid !important;
                        page-break-after: avoid !important;
                    }
                }
            `}</style>

            {/* A4 Paper Sheet */}
            <div
                style={{
                    width:'210mm',
                    minHeight:'297mm',
                    backgroundColor:'#ffffff',
                    boxShadow: '0 10px 25px rgba(0,0,0,0.1)',
                    padding: '20mm', 
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '24px',
                    boxSizing: 'border-box',
                    color: '#000000',
                    fontFamily: 'Arial, sans-serif', 
                }}
            >
                {/* Header */}
                <div
                    style={{
                        textAlign:'center',
                        borderBottom:'2px solid #000',
                        paddingBottom:'16px'
                    }}
                >
                    <h1
                        style={{
                            margin:'0 0 8px 0',
                            fontSize:'32px',
                            textTransform:'uppercase',
                            letterSpacing:'2px'
                        }}
                    >
                        {name || 'YOUR NAME'}
                    </h1>
                    <div
                        style={{
                            fontSize:'14px',
                            color: 'blue',
                            display:'flex',
                            justifyContent:'center',
                            gap:'16px'
                        }}
                    >
                        {email && <a href={email}><u>{email}</u></a>}
                        {linkedin && <a href={linkedin}><u>LinkedIn</u></a>}
                    </div>

                </div>

                {/* Education */}
                {educationList && educationList.length > 0 && (
                    <div>
                        <h3
                            style={{
                                textTransform:'uppercase',
                                fontSize:'18px',
                                margin:'0 0 12px 0',
                                borderBottom:'1px solid #ccc',
                                paddingBottom:'4px'
                            }}
                        >
                            Education
                        </h3>
                        <div
                            style={{
                                display:'flex',
                                flexDirection:'column',
                                gap:'16px'
                            }}
                        >
                            {educationList.map((edu) => (
                                <div key={edu.id} 
                                    style={{
                                        display:'flex',
                                        justifyContent:'space-between',
                                        alignItems:'flex-start'
                                    }}
                                >
                                    <div>
                                        <strong style={{fontSize:'16px', display:'block'}}>
                                            {edu.school || 'YOUR UNIVERSITY NAME'}
                                        </strong>
                                        <span style={{fontSize:'15px', fontStyle:'italic', color:'#333'}}>
                                            {edu.degree || 'YOUR DEGREE'}
                                        </span>
                                    </div>
                                    <div style={{textAlign:'right', fontSize:'14px', minWidth:'120px'}}>
                                        <div>
                                            {edu.fromDate} {edu.fromDate && edu.toDate ? ' - ' : ''} {edu.toDate}
                                        </div>
                                        {edu.gpa && 
                                            <div style={{color:'#555', marginTop:'4px'}}>
                                                GPA: {edu.gpa}
                                            </div>
                                        }
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                {/* Experience */}
                {expList && expList.length > 0 && (
                    <div>
                        <h3
                            style={{
                                textTransform:'uppercase',
                                fontSize:'18px',
                                margin:'0 0 12px 0',
                                borderBottom:'1px solid #ccc',
                                paddingBottom:'4px'
                            }}
                        >
                            Experience
                        </h3>
                        <div style={{display:'flex', flexDirection:'column', gap:'16px'}}>
                            {expList.map((exp) => (
                                <div key={exp.id}
                                    style={{
                                        display:'flex',
                                        justifyContent:'space-between',
                                        alignItems:'flex-start'
                                    }}
                                >
                                    <div>
                                        <strong style={{fontSize:'16px', display:'block'}}>
                                            {exp.company || 'YOUR Organization NAME'}
                                        </strong>
                                        <span style={{fontSize:'15px', fontStyle:'italic', color:'#333'}}>
                                            {exp.role || 'Your Role there'}
                                        </span>
                                    </div>
                                    <div style={{textAlign:'right', fontSize:'14px', minWidth:'120px'}}>
                                        {exp.fromDate} {exp.fromDate && exp.toDate && ' - '} {exp.toDate}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                )}
            </div>
            
        </div>
    )
}