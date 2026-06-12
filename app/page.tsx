'use client'; 

import { useState, useRef } from "react";
import { useReactToPrint } from "react-to-print";
import Form from "./components/Form"; 
import Preview from "./components/Preview";
import Navbar from "./components/Navbar";
import { Schoolbell } from "next/font/google";

export default function Page() {
  const [name, setName] = useState(''); 
  const [email, setEmail] = useState('');
  const [linkedin, setLinkedin] = useState(''); 
  const [educationList, setEducationList] = useState([{
    id : '1', 
    school : '',
    fromDate : '', 
    toDate : '', 
    degree : '',
    gpa : '', 
  }]); 
  const [ExpList, setExpList] = useState([{
    id : '1', 
    company : '', 
    role : '',
    fromDate : '',
    toDate : '', 
  }]); 

  // functions
  // Education
  const addEducationList = () => {
    const newEdu = {
      id : Date.now().toString(),
      school : '',
      fromDate : '', 
      toDate : '', 
      degree : '',
      gpa : '', 
    };
    setEducationList([...educationList, newEdu]); 
  }; 

  const updateEducationList = (id : string, field : string, value : string) => {
    const newEduList = educationList.map((edu) => {
      if (edu.id == id) {
        return {...edu, [field] : value}; 
      }
      return edu; 
    })
    setEducationList(newEduList); 
  }; 

  const delEducationList = (id : string) => {
    const newEduList = educationList.filter((edu) => edu.id !== id); 
    setEducationList(newEduList); 
  }; 

  // Work ExpListerience 
  const addExpList = () => {
    const newExpList = {
      id : Date.now().toString(), 
      company : '', 
      role : '',
      fromDate : '',
      toDate : '', 
    }; 
    setExpList([...ExpList, newExpList]); 
  }; 

  const updateExpList = (id : string, field : string, value : string) => {
    const newExpList = ExpList.map((e) => {
      if (e.id === id) {
        return {...e, [field] : value}; 
      }
      return e; 
    }); 
    setExpList(newExpList); 
  }; 

  const delExpList = (id : string) => {
    const newExpList = ExpList.filter((e) => e.id !== id); 
    setExpList(newExpList); 
  }; 

  // Navbar Functions
  const handleReset = () => {
    if (window.confirm("Do you want to clear all data? This action cannot be undone.")) {
      setName('');
      setEmail('');
      setLinkedin('');
      setEducationList([{
        id : crypto.randomUUID(), 
        school : '',
        fromDate : '',
        toDate : '',
        degree : '',
        gpa : ''
      }])
      setExpList([{
        id : crypto.randomUUID(),
        company : '',
        role : '',
        fromDate : '',
        toDate : ''
      }])
    }
  };

  const resumeRef = useRef<HTMLDivElement>(null);

  const handlePrint = useReactToPrint({
    contentRef: resumeRef, 
    documentTitle: `${name ? name.replace(/\s+/g, '_') : 'My'}_Resume`,
  });

  const handleDownloadPdf = () => {
    handlePrint();
  };

  return (
    <div
      style={{
        display:'flex',
        width:'100vw',
        height:'100vh',
        overflow:'hidden'
      }}
    >

      <div style={{flex:'1', overflowY:'auto'}} >
        <div ref={resumeRef}>
          <Preview 
            name={name}
            email={email}
            linkedin={linkedin}
            educationList={educationList}
            expList={ExpList}
          />
        </div>
      </div>

      <div style={{
          flex:'1', 
          display:'flex',
          flexDirection:'column'
        }}
      >
        <Navbar 
          handleReset={handleReset}
          handleDownloadPDF={handleDownloadPdf}
        />
        <div style={{overflowY:'auto', flex:'1'}}>
          <Form 
            name={name}
            setName={setName}
            email={email}
            setEmail={setEmail}
            linkedin={linkedin}
            setLinkedin={setLinkedin}
            educationList={educationList}
            expList={ExpList}
            addEducationList={addEducationList}
            updateEducationList={updateEducationList}
            delEducationList={delEducationList}
            addExpList={addExpList}
            updateExpList={updateExpList}
            delExpList={delExpList}
          />
        </div>
      </div>
    </div>
  )
}

