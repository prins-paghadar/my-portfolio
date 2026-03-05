import './Resume.css';
import resumePDF from '../assets/PRINS PAGHADAR.pdf';

export default function Resume() {
  const handleDownload = () => {
    const link = document.createElement('a');
    link.href = resumePDF;
    link.download = 'PRINS_PAGHADAR_Resume.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="resume-container">
      <h1>Resume</h1>
      
      <div className="resume-upload-section">
        <h2>Download My Resume</h2>
        <p>Click the button below to download my resume in PDF format</p>
        
        <div className="resume-preview-pdf">
          <iframe 
            src={resumePDF} 
            title="Resume Preview"
            className="pdf-preview"
          />
        </div>

        <button onClick={handleDownload} className="download-btn">
          📥 Download Resume (PDF)
        </button>
      </div>
    </div>
  );
}
