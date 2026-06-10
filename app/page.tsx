'use client'; 

import { useState } from "react";
import Form from "./components/Form"; 
import Preview from "./components/Preview";
import { Schoolbell } from "next/font/google";

export default function Page() {
  const [name, setName] = useState(''); 
  const [email, setEmail] = useState('');
  const [linkedin, setLinkedin] = useState(''); 
  const [education, setEducation] = useState([{
    id : '1', 
    school : '',
    fromDate : '', 
    toDate : '', 
    major : '',
    gpa : '', 
  }]); 
  const [exp, setExp] = useState([{
    id : '1', 
    company : '', 
    role : '',
    fromDate : '',
    toDate : '', 
  }]); 

  // functions
  // Education
  const addEducation = () => {
    const newEdu = {
      id : Date.now().toString(),
      school : '',
      fromDate : '', 
      toDate : '', 
      major : '',
      gpa : '', 
    };
    setEducation([...education, newEdu]); 
  }; 

  const updateEducation = (id : string, field : string, value : string) => {
    const newEduList = education.map((edu) => {
      if (edu.id == id) {
        return {...edu, [field] : value}; 
      }
      return edu; 
    })
    setEducation(newEduList); 
  }; 

  const delEducation = (id : string) => {
    const newEduList = education.filter((edu) => edu.id !== id); 
    setEducation(newEduList); 
  }; 

  // Work Experience 
  const addExp = () => {
    const newExp = {
      id : Date.now().toString(), 
      company : '', 
      role : '',
      fromDate : '',
      toDate : '', 
    }; 
    setExp([...exp, newExp]); 
  }; 

  const updateExp = (id : string, field : string, value : string) => {
    const newExp = exp.map((e) => {
      if (e.id === id) {
        return {...e, [field] : value}; 
      }
      return e; 
    }); 
    setExp(newExp); 
  }; 

  const delExp = (id : string) => {
    const newExp = exp.filter((e) => e.id !== id); 
    setExp(newExp); 
  }; 
}

