import React, { useState } from 'react';
import { Mail, Phone, Edit3, RefreshCw, Check, X } from 'lucide-react';
import './CVDocument.css';

const CVDocument = ({ data }) => {
    const { fullName, email, phone, targetRole, summary, experience, skills, education } = data;
    const [regenerating, setRegenerating] = useState({});

    const [editedData, setEditedData] = useState({});
    const [editingSection, setEditingSection] = useState(null);
    const [editBuffer, setEditBuffer] = useState('');

    const currentData = { ...data, ...editedData };
    const skillsList = currentData.skills ? currentData.skills.split(',').map(s => s.trim()).filter(s => s) : [];

    const handleRegenerate = (section) => {
        setRegenerating(prev => ({ ...prev, [section]: true }));
        setTimeout(() => {
            setRegenerating(prev => ({ ...prev, [section]: false }));

            let improvedText = currentData[section];
            if (section === 'summary') {
                improvedText = "Results-driven professional with a proven track record of optimizing workflows, leading cross-functional teams, and delivering high-impact solutions. Adept at leveraging innovative strategies to boost overall performance and exceed business objectives.";
            } else if (section === 'experience') {
                improvedText = "• Spearheaded the deployment of scalable solutions, enhancing system efficiency by over 40%.\n• Orchestrated cross-functional collaboration to deliver 3 major product releases ahead of schedule.\n• Formulated robust testing protocols reducing critical bugs in production by 85%.";
            } else if (section === 'education') {
                improvedText = (currentData.education || "Bachelor of Science") + " (Graduated with Honors)\nRelevant Coursework: Advanced Algorithms, Systems Architecture, and Design Patterns.";
            } else if (section === 'skills') {
                improvedText = "Leadership, Agile Methodologies, Strategic Planning, Cross-functional Collaboration, " + (currentData.skills || "React, Node.js");
            }

            setEditedData(prev => ({ ...prev, [section]: improvedText }));
        }, 1200);
    };

    const handleEditStart = (sectionId, content) => {
        setEditingSection(sectionId);
        setEditBuffer(content);
    };

    const handleEditSave = (sectionId) => {
        setEditedData(prev => ({ ...prev, [sectionId]: editBuffer }));
        setEditingSection(null);
    };

    const SectionHeader = ({ title, sectionId, rawContent }) => (
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid #E5E7EB', paddingBottom: '0.5rem', marginBottom: '1rem' }}>
            <h2 className="cv-section-title" style={{ borderBottom: 'none', margin: 0, paddingBottom: 0 }}>{title}</h2>
            <div className="section-actions" style={{ display: 'flex', gap: '0.4rem' }}>
                <button title="Edit Section" className="icon-btn" onClick={() => handleEditStart(sectionId, rawContent)}><Edit3 size={14} /></button>
                <button title="Regenerate with AI" className="icon-btn" onClick={() => handleRegenerate(sectionId)}>
                    <RefreshCw size={14} className={regenerating[sectionId] ? 'spin' : ''} />
                </button>
            </div>
        </div>
    );

    return (
        <div className="cv-paper">
            <div className="cv-header">
                <h1 className="cv-name">{currentData.fullName || 'Your Name'}</h1>
                <div className="cv-role">{currentData.targetRole || 'Target Role'}</div>

                {currentData.email && (
                    <div className="cv-contact">
                        {currentData.email && (
                            <div className="cv-contact-item">
                                <Mail size={14} /> {currentData.email}
                            </div>
                        )}
                        {currentData.phone && (
                            <div className="cv-contact-item">
                                <Phone size={14} /> {currentData.phone}
                            </div>
                        )}
                    </div>
                )}
            </div>

            {currentData.summary && (
                <div className="cv-section">
                    <SectionHeader title="Professional Summary" sectionId="summary" rawContent={currentData.summary} />
                    {editingSection === 'summary' ? (
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                            <textarea style={{ width: '100%', minHeight: '100px', padding: '0.5rem', fontFamily: 'inherit', borderRadius: '4px', border: '1px solid var(--primary)' }} value={editBuffer} onChange={e => setEditBuffer(e.target.value)} />
                            <div style={{ display: 'flex', gap: '0.5rem', justifyContent: 'flex-end' }}>
                                <button className="btn btn-secondary" style={{ padding: '0.25rem 0.5rem', fontSize: '0.85rem' }} onClick={() => setEditingSection(null)}><X size={14} /> Cancel</button>
                                <button className="btn btn-primary" style={{ padding: '0.25rem 0.5rem', fontSize: '0.85rem' }} onClick={() => handleEditSave('summary')}><Check size={14} /> Save</button>
                            </div>
                        </div>
                    ) : (
                        <div className="cv-text" style={{ opacity: regenerating['summary'] ? 0.4 : 1, transition: 'opacity 0.2s' }}>{currentData.summary}</div>
                    )}
                </div>
            )}

            {skillsList.length > 0 && (
                <div className="cv-section">
                    <SectionHeader title="Core Competencies" sectionId="skills" rawContent={currentData.skills} />
                    {editingSection === 'skills' ? (
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                            <textarea style={{ width: '100%', minHeight: '60px', padding: '0.5rem', fontFamily: 'inherit', borderRadius: '4px', border: '1px solid var(--primary)' }} value={editBuffer} onChange={e => setEditBuffer(e.target.value)} />
                            <div style={{ display: 'flex', gap: '0.5rem', justifyContent: 'flex-end' }}>
                                <button className="btn btn-secondary" style={{ padding: '0.25rem 0.5rem', fontSize: '0.85rem' }} onClick={() => setEditingSection(null)}><X size={14} /> Cancel</button>
                                <button className="btn btn-primary" style={{ padding: '0.25rem 0.5rem', fontSize: '0.85rem' }} onClick={() => handleEditSave('skills')}><Check size={14} /> Save</button>
                            </div>
                        </div>
                    ) : (
                        <div className="cv-skills-list" style={{ opacity: regenerating['skills'] ? 0.4 : 1, transition: 'opacity 0.2s' }}>
                            {skillsList.map((skill, index) => (
                                <span key={index} className="cv-skill-pill">{skill}</span>
                            ))}
                        </div>
                    )}
                </div>
            )}

            {currentData.experience && (
                <div className="cv-section">
                    <SectionHeader title="Professional Experience" sectionId="experience" rawContent={currentData.experience} />
                    {editingSection === 'experience' ? (
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                            <textarea style={{ width: '100%', minHeight: '150px', padding: '0.5rem', fontFamily: 'inherit', borderRadius: '4px', border: '1px solid var(--primary)' }} value={editBuffer} onChange={e => setEditBuffer(e.target.value)} />
                            <div style={{ display: 'flex', gap: '0.5rem', justifyContent: 'flex-end' }}>
                                <button className="btn btn-secondary" style={{ padding: '0.25rem 0.5rem', fontSize: '0.85rem' }} onClick={() => setEditingSection(null)}><X size={14} /> Cancel</button>
                                <button className="btn btn-primary" style={{ padding: '0.25rem 0.5rem', fontSize: '0.85rem' }} onClick={() => handleEditSave('experience')}><Check size={14} /> Save</button>
                            </div>
                        </div>
                    ) : (
                        <div className="cv-text" style={{ opacity: regenerating['experience'] ? 0.4 : 1, transition: 'opacity 0.2s' }}>{currentData.experience}</div>
                    )}
                </div>
            )}

            {currentData.education && (
                <div className="cv-section">
                    <SectionHeader title="Education" sectionId="education" rawContent={currentData.education} />
                    {editingSection === 'education' ? (
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                            <textarea style={{ width: '100%', minHeight: '80px', padding: '0.5rem', fontFamily: 'inherit', borderRadius: '4px', border: '1px solid var(--primary)' }} value={editBuffer} onChange={e => setEditBuffer(e.target.value)} />
                            <div style={{ display: 'flex', gap: '0.5rem', justifyContent: 'flex-end' }}>
                                <button className="btn btn-secondary" style={{ padding: '0.25rem 0.5rem', fontSize: '0.85rem' }} onClick={() => setEditingSection(null)}><X size={14} /> Cancel</button>
                                <button className="btn btn-primary" style={{ padding: '0.25rem 0.5rem', fontSize: '0.85rem' }} onClick={() => handleEditSave('education')}><Check size={14} /> Save</button>
                            </div>
                        </div>
                    ) : (
                        <div className="cv-text" style={{ opacity: regenerating['education'] ? 0.4 : 1, transition: 'opacity 0.2s' }}>{currentData.education}</div>
                    )}
                </div>
            )}
        </div>
    );
};

export default CVDocument;
