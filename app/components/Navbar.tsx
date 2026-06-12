'use clients'

import { NavbarProps } from '@/app/types'; 
import { handler } from 'next/dist/build/templates/app-route';

export default function Navbar({
    handleReset,
    handleDownloadPDF
} : NavbarProps) {
    return (
        <div style={{display: 'flex', flexDirection: 'row', justifyContent:'space-around'}}>
            <button
                style={{
                    alignSelf: 'flex-end', padding: '6px 12px', backgroundColor: '#0075cf', 
                    color: 'white', border: 'none', borderRadius: '6px', cursor: 'pointer' 
                }}
                type='button'
                onClick={handleDownloadPDF}
            >
                Download PDF
            </button>
            <h1 style={{color:'blueviolet', fontSize:'24px', fontFamily:'fantasy'}}>
                Resume Builder
            </h1>
            <button
                style={{
                    alignSelf: 'flex-end', padding: '6px 12px', backgroundColor: '#cb1555', 
                    color: 'white', border: 'none', borderRadius: '6px', cursor: 'pointer' 
                }}
                type='button'
                onClick={handleReset}
            >
                Reset
            </button>
        </div>
    )
}