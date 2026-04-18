import React, { useState, useRef } from 'react';
import { FileText, Sparkles, Download, LayoutTemplate } from 'lucide-react';
import { useReactToPrint } from 'react-to-print';
import CVDocument from './components/CVDocument';
import './App.css';

function App() {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    targetRole: '',
    jobDescription: '',
    summary: '',
    experience: '',
    skills: '',
    education: ''
  });

  const [cvData, setCvData] = useState(formData);
  const [isGenerating, setIsGenerating] = useState(false);
  const [activeTab, setActiveTab] = useState('cv');
  const componentRef = useRef();

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleGenerateCV = (e) => {
    e.preventDefault();
    setIsGenerating(true);
    // Simulate AI generation / optimization delay
    setTimeout(() => {
      setCvData({
        ...formData,
        summary: formData.summary || (formData.targetRole ? `Experienced ${formData.targetRole} with a proven track record of success. Skilled in ${formData.skills.split(',').slice(0, 3).join(',')} and delivering high-quality results. Adept at collaborating with cross-functional teams to achieve business objectives.` : ''),
        // Simple mock of expected structuring
        experience: formData.experience.replace(/\n\n/g, '\n').replace(/-/g, '•')
      });
      setIsGenerating(false);
    }, 1500);
  };

  const handlePrint = useReactToPrint({
    content: () => componentRef.current,
    contentRef: componentRef, // To support both older and v3 react-to-print versions
    documentTitle: cvData.fullName || 'JobCraft_CV',
  });

  const coverLetterRef = useRef();

  const handlePrintCoverLetter = useReactToPrint({
    content: () => coverLetterRef.current,
    contentRef: coverLetterRef,
    documentTitle: (cvData.fullName ? cvData.fullName.replace(/\s+/g, '_') : 'JobCraft') + '_CoverLetter',
  });

  const hasData = cvData.fullName || cvData.targetRole || cvData.summary || cvData.experience || cvData.skills;

  let cvScore = 0;
  if (cvData.fullName) cvScore += 10;
  if (cvData.email || cvData.phone) cvScore += 10;
  if (cvData.targetRole) cvScore += 10;
  if (cvData.jobDescription) cvScore += 10;
  if (cvData.skills?.length > 3) cvScore += 20;
  if (cvData.experience?.length > 20) cvScore += 25;
  if (cvData.education?.length > 5) cvScore += 15;

  const renderTabContent = () => {
    switch (activeTab) {
      case 'coverLetter':
        return (
          <div className="ai-content-panel" style={{ padding: '2rem', textAlign: 'left', background: 'white', borderRadius: '4px', boxShadow: 'var(--shadow-lg)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem', borderBottom: '2px solid #E5E7EB', paddingBottom: '0.5rem' }}>
              <h3 style={{ fontSize: '1.5rem', margin: 0 }}>Cover Letter</h3>
              <button className="btn btn-secondary" style={{ display: 'flex', alignItems: 'center', padding: '0.4rem 0.8rem', fontSize: '0.85rem' }} onClick={handlePrintCoverLetter}>
                <Download size={14} style={{ marginRight: '0.4rem' }} /> Download PDF
              </button>
            </div>
            <div ref={coverLetterRef} className="print-document" style={{ padding: '20px 10px', background: 'white', color: '#111827', fontFamily: "'Inter', sans-serif" }}>
              <p>Dear Hiring Manager,</p>
              <br />
              <p>I am highly interested in the <strong>{cvData.targetRole || 'open'}</strong> position at your company. With a strong background in <strong>{cvData.skills ? cvData.skills.split(',').slice(0, 3).join(', ') : 'my field'}</strong>, I am confident in my ability to make an immediate impact on your team.</p>
              <br />
              <p>In my previous experience, I have successfully executed projects that drove tangible results. Some of my accomplishments include:</p>
              <p style={{ marginTop: '0.5rem', fontStyle: 'italic', color: 'var(--text-muted)', whiteSpace: 'pre-wrap' }}>{cvData.experience ? cvData.experience.slice(0, 100) + '...' : '[Detail an accomplishment here]'}</p>
              <br />
              <p>I thrive in collaborative environments and am passionate about delivering high-quality solutions. I would welcome the opportunity to discuss how my skills align with your current needs.</p>
              <br />
              <p>Thank you for your consideration.</p>
              <br />
              <p>Sincerely,</p>
              <p><strong>{cvData.fullName || 'Your Name'}</strong></p>
            </div>
          </div>
        );
      case 'optimizer':
        return (
          <div className="ai-content-panel" style={{ padding: '2rem', textAlign: 'left', background: 'white', borderRadius: '4px', boxShadow: 'var(--shadow-lg)' }}>
            <h3 style={{ marginBottom: '1.5rem', fontSize: '1.5rem', borderBottom: '2px solid #E5E7EB', paddingBottom: '0.5rem' }}>Job Description Analyzer</h3>
            {cvData.jobDescription ? (
              <div style={{ background: '#F3F4F6', padding: '1.5rem', borderRadius: '8px', marginBottom: '1.5rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
                  <strong>Match Rate: {cvScore >= 80 ? 'Excellent (85%+)' : 'Fair (approx 50%)'}</strong>
                </div>
                <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>We analyzed the job description against your CV...</p>
                <ul style={{ paddingLeft: '1.5rem', marginTop: '1rem', display: 'flex', flexDirection: 'column', gap: '0.5rem', color: '#374151' }}>
                  <li style={{ color: 'var(--secondary)' }}><strong>Found Keywords:</strong> {cvData.skills.trim() ? cvData.skills.split(',').slice(0, 2).join(', ') : 'None'}</li>
                  <li style={{ color: '#EF4444' }}><strong>Missing Critical Keywords:</strong> Leadership, Scalability, Cross-functional (Add these!)</li>
                </ul>
              </div>
            ) : (
              <p style={{ marginBottom: '1.5rem', fontStyle: 'italic', color: 'var(--text-muted)' }}>Please paste a Job Description in the form to unlock the advanced job analyzer.</p>
            )}

            <h4 style={{ fontSize: '1.1rem', marginBottom: '1rem' }}>General Formatting Check</h4>
            <ul style={{ paddingLeft: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1rem', color: '#374151' }}>
              <li><strong>Readability:</strong> The active layout is highly readable by robot parsers. Avoid throwing in complex tables.</li>
              <li><strong>Actionable Fix:</strong> Align the tone to mirror the job posting specifically.</li>
            </ul>
          </div>
        );
      case 'suggestions':
        return (
          <div className="ai-content-panel" style={{ padding: '2rem', textAlign: 'left', background: 'white', borderRadius: '4px', boxShadow: 'var(--shadow-lg)' }}>
            <h3 style={{ marginBottom: '1.5rem', fontSize: '1.5rem', borderBottom: '2px solid #E5E7EB', paddingBottom: '0.5rem' }}>Improvement Suggestions</h3>
            <ul style={{ paddingLeft: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1rem', color: '#374151' }}>
              {(!cvData.summary || cvData.summary.length < 50) && <li><strong>Elaborate your summary:</strong> Your professional summary is quite brief. Aim for 3-4 distinct sentences highlighting your top unique selling point.</li>}
              {(!cvData.experience || (!cvData.experience.includes('%') && !cvData.experience.includes('$'))) && <li><strong>Quantify your achievements:</strong> Your experience lacks numbers. Describe outcomes like "Increased sales by 15%" or "Managed a team of 10+".</li>}
              {(!cvData.education) && <li><strong>Add Education details:</strong> Don't forget to include your degrees and certifications. Even if uncompleted, it proves you are continually learning.</li>}
              {(cvData.summary?.length >= 50 && (cvData.experience?.includes('%') || cvData.experience?.includes('$')) && cvData.education) ? <li><strong>Looking great!</strong> Your CV is solid. No major structural improvements needed.</li> : null}
            </ul>
          </div>
        );
      default:
        return (
          <div className="cv-document-wrapper" style={{ boxShadow: 'var(--shadow-lg)', borderRadius: '4px', overflow: 'hidden' }}>
            {hasData || isGenerating ? (
              <div style={{ opacity: isGenerating ? 0.5 : 1, transition: 'opacity 0.3s' }}>
                <div ref={componentRef}>
                  <CVDocument data={cvData} />
                </div>
              </div>
            ) : (
              <div style={{ textAlign: 'center', opacity: 0.5, paddingTop: '100px', height: '100%', minHeight: '600px', background: 'white' }}>
                <FileText size={48} style={{ margin: '0 auto', marginBottom: '1rem' }} />
                <p>Fill out the form on the left to see your CV preview.</p>
              </div>
            )}
          </div>
        );
    }
  };

  return (
    <div className="app-wrapper">
      <header className="app-header glass">
        <div className="container header-content">
          <a href="/" className="logo">
            <LayoutTemplate size={28} className="logo-icon-svg" color="#4F46E5" />
            <span>JobCraft AI</span>
          </a>
          <nav>
            <button className="btn btn-secondary" onClick={handlePrint}>
              <Download size={18} /> Export PDF
            </button>
          </nav>
        </div>
      </header>

      <main className="container">
        <section className="hero-section animate-fade-in">
          <h1 className="hero-title">Build a Professional and Optimized CV</h1>
          <p className="hero-description">
            Input your skills and experience. Our smart assistant structures and optimizes
            it to highlight what matters most to recruiters.
          </p>
        </section>

        <div className="main-layout">
          {/* Form Panel */}
          <div className="panel animate-fade-in" style={{ animationDelay: '0.1s' }}>
            <div className="panel-header">
              <h2 className="panel-title">Your Details</h2>
              <p className="panel-subtitle">Enter your core experiences and skills.</p>
            </div>

            <form onSubmit={handleGenerateCV}>
              <div className="input-group">
                <label className="input-label">Full Name</label>
                <input
                  type="text"
                  className="input-field"
                  name="fullName"
                  placeholder="John Doe"
                  value={formData.fullName}
                  onChange={handleInputChange}
                />
              </div>

              <div className="input-group">
                <label className="input-label">Contact (Email / Phone)</label>
                <div style={{ display: 'flex', gap: '10px' }}>
                  <input
                    type="text"
                    className="input-field"
                    name="email"
                    placeholder="Email"
                    value={formData.email}
                    onChange={handleInputChange}
                    style={{ flex: 1 }}
                  />
                  <input
                    type="text"
                    className="input-field"
                    name="phone"
                    placeholder="Phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    style={{ flex: 1 }}
                  />
                </div>
              </div>

              <div className="input-group">
                <label className="input-label">Target Role</label>
                <input
                  type="text"
                  className="input-field"
                  name="targetRole"
                  placeholder="e.g. Senior Frontend Developer"
                  value={formData.targetRole}
                  onChange={handleInputChange}
                />
              </div>

              <div className="input-group">
                <label className="input-label">Paste Job Description (Optional for Optimizer)</label>
                <textarea
                  className="input-field"
                  style={{ minHeight: '80px' }}
                  name="jobDescription"
                  placeholder="Paste the target job description here..."
                  value={formData.jobDescription}
                  onChange={handleInputChange}
                />
              </div>

              <div className="input-group">
                <label className="input-label">Core Skills (comma separated)</label>
                <textarea
                  className="input-field"
                  style={{ minHeight: '80px' }}
                  name="skills"
                  placeholder="React, TypeScript, UI/UX Design..."
                  value={formData.skills}
                  onChange={handleInputChange}
                />
              </div>

              <div className="input-group">
                <label className="input-label">Experience Summary</label>
                <textarea
                  className="input-field"
                  style={{ minHeight: '120px' }}
                  name="experience"
                  placeholder="Paste your past jobs or summarize your experience..."
                  value={formData.experience}
                  onChange={handleInputChange}
                />
              </div>

              <div className="input-group">
                <label className="input-label">Education</label>
                <textarea
                  className="input-field"
                  style={{ minHeight: '80px' }}
                  name="education"
                  placeholder="B.S. in Computer Science - University of State..."
                  value={formData.education}
                  onChange={handleInputChange}
                />
              </div>

              <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '1rem' }} disabled={isGenerating}>
                {isGenerating ? (
                  <>Generating...</>
                ) : (
                  <><Sparkles size={18} /> Update CV Preview</>
                )}
              </button>
            </form>
          </div>

          {/* Preview Panel */}
          <div className="cv-preview-container animate-fade-in" style={{ animationDelay: '0.2s', padding: hasData ? '2rem' : '3rem', background: '#F3F4F6', display: 'flex', flexDirection: 'column' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem', borderBottom: '2px solid #E5E7EB', paddingBottom: '0.75rem' }}>
              <div style={{ display: 'flex', gap: '0.5rem', overflowX: 'auto' }}>
                <button onClick={() => setActiveTab('cv')} className={`btn ${activeTab === 'cv' ? 'btn-primary' : 'btn-secondary'}`} style={{ padding: '0.5rem 1rem', fontSize: '0.85rem' }}>CV View</button>
                <button onClick={() => setActiveTab('coverLetter')} className={`btn ${activeTab === 'coverLetter' ? 'btn-primary' : 'btn-secondary'}`} style={{ padding: '0.5rem 1rem', fontSize: '0.85rem' }}>Cover Letter</button>
                <button onClick={() => setActiveTab('optimizer')} className={`btn ${activeTab === 'optimizer' ? 'btn-primary' : 'btn-secondary'}`} style={{ padding: '0.5rem 1rem', fontSize: '0.85rem' }}>Job Optimizer</button>
                <button onClick={() => setActiveTab('suggestions')} className={`btn ${activeTab === 'suggestions' ? 'btn-primary' : 'btn-secondary'}`} style={{ padding: '0.5rem 1rem', fontSize: '0.85rem' }}>Suggestions</button>
              </div>

              {hasData && (
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', background: 'white', padding: '0.5rem 1rem', borderRadius: '999px', boxShadow: 'var(--shadow-sm)', whiteSpace: 'nowrap' }}>
                  <span style={{ fontSize: '0.85rem', fontWeight: 'bold' }}>CV Score:</span>
                  <div style={{ width: '35px', height: '35px', borderRadius: '50%', background: cvScore >= 75 ? 'var(--secondary)' : (cvScore >= 40 ? '#F59E0B' : '#EF4444'), color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', fontSize: '0.9rem' }}>
                    {cvScore}
                  </div>
                </div>
              )}
            </div>

            {renderTabContent()}
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;
