export interface Education {
    id : string; 
    school : string; 
    fromDate : string; 
    toDate : string; 
    degree : string;
    gpa : string;
}

export interface Experience {
    id : string;
    company : string; 
    role : string;
    fromDate : string;
    toDate : string;
}
export interface FormProps {
    name : string;
    setName : (val : string) => void;
    email : string;
    setEmail : (val : string) => void;
    linkedin : string;
    setLinkedin : (val : string) => void;
    educationList : Education[]; 
    expList : Experience[];
    addEducationList : () => void;
    updateEducationList : (id : string, field : keyof Education, value : string) => void; 
    delEducationList : (id : string) => void; 
    addExpList : () => void;
    updateExpList : (id : string, field : keyof Experience, value : string) => void; 
    delExpList : (id : string) => void; 
}

export interface PreviewProps {
    name : string; 
    email : string; 
    linkedin : string; 
    educationList : Education[];
    expList : Experience[]; 
}

export interface NavbarProps {
    handleReset : () => void;
    handleDownloadPDF : () => void;
}