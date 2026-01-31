import React, { useState, useRef } from 'react';
// import { useReactToPrint } from 'react-to-print';

function App() {
  const [resumeData, setResumeData] = useState({
    name: '',
    email: '',
    phone: '',
    summary: '',
    experience: '',
    education: '',
    skills: ''
  });

  const componentRef = useRef();

  const handlePrint = useReactToPrint({
    content: () => componentRef.current,
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setResumeData({ ...resumeData, [name]: value });
  };

  return (
    <div style={{ padding: '20px', fontFamily: 'Arial, sans-serif' }}>
      <h1>Resume Generator</h1>
      
      {/* Form Section */}
      <div style={{ marginBottom: '20px' }}>
        <h2>Enter Your Details</h2>
        <form>
          <input 
            name="name" 
            placeholder="Full Name" 
            value={resumeData.name} 
            onChange={handleChange} 
            style={{ display: 'block', marginBottom: '10px', width: '100%', padding: '8px' }} 
          />
          <input 
            name="email" 
            placeholder="Email" 
            value={resumeData.email} 
            onChange={handleChange} 
            style={{ display: 'block', marginBottom: '10px', width: '100%', padding: '8px' }} 
          />
          <input 
            name="phone" 
            placeholder="Phone" 
            value={resumeData.phone} 
            onChange={handleChange} 
            style={{ display: 'block', marginBottom: '10px', width: '100%', padding: '8px' }} 
          />
          <textarea 
            name="summary" 
            placeholder="Professional Summary" 
            value={resumeData.summary} 
            onChange={handleChange} 
            style={{ display: 'block', marginBottom: '10px', width: '100%', padding: '8px', height: '80px' }} 
          />
          <textarea 
            name="experience" 
            placeholder="Work Experience" 
            value={resumeData.experience} 
            onChange={handleChange} 
            style={{ display: 'block', marginBottom: '10px', width: '100%', padding: '8px', height: '80px' }} 
          />
          <textarea 
            name="education" 
            placeholder="Education" 
            value={resumeData.education} 
            onChange={handleChange} 
            style={{ display: 'block', marginBottom: '10px', width: '100%', padding: '8px', height: '80px' }} 
          />
          <textarea 
            name="skills" 
            placeholder="Skills" 
            value={resumeData.skills} 
            onChange={handleChange} 
            style={{ display: 'block', marginBottom: '10px', width: '100%', padding: '8px', height: '80px' }} 
          />
        </form>
        <button onClick={handlePrint} style={{ padding: '10px 20px', backgroundColor: '#007bff', color: 'white', border: 'none', cursor: 'pointer' }}>
          Download PDF
        </button>
      </div>

      {/* Preview Section */}
      <div ref={componentRef} style={{ border: '1px solid #ccc', padding: '20px', maxWidth: '600px', backgroundColor: '#f9f9f9' }}>
        <h1>{resumeData.name}</h1>
        <p>{resumeData.email} | {resumeData.phone}</p>
        <h2>Professional Summary</h2>
        <p>{resumeData.summary}</p>
        <h2>Work Experience</h2>
        <p>{resumeData.experience}</p>
        <h2>Education</h2>
        <p>{resumeData.education}</p>
        <h2>Skills</h2>
        <p>{resumeData.skills}</p>
      </div>
    </div>
  );
}

export default App;