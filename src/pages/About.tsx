import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { getResume } from '../data/resumeLoader';

const resume = getResume();

export default function About() {
  return (
    <div className="frame page">
      <header className="page-header">
        <h1>About</h1>
        <p className="lede">{resume.personal.short_bio}</p>
      </header>
      <section id="experience" className="split-section">
        <h2>Experience</h2>
        <div className="stack">
          {resume.work_experience.map(job => (
            <article className="entry" key={job.company}>
              <header className="entry-header">
                <h3>{job.company}</h3>
                <p className="meta">{job.dates}</p>
              </header>
              <p className="role">{job.title}</p>
              <ul className="detail-list">{job.highlights.map(item => <li key={item}>{item}</li>)}</ul>
            </article>
          ))}
        </div>
      </section>
      <section className="split-section">
        <h2>Education</h2>
        {resume.education.map(school => (
          <article key={school.institution}>
            <header className="entry-header">
              <h3>{school.institution}</h3><p className="meta">{school.dates}</p>
            </header>
            <p>{school.degree}</p>
            <p className="meta">CGPA {school.cgpa}</p>
          </article>
        ))}
      </section>
      <section id="skills" className="split-section">
        <h2>Technical skills</h2>
        <dl className="skills">
          {Object.entries(resume.technical_skills).map(([group, skills]) => (
            <div key={group}><dt>{group}</dt><dd>{skills.join(', ')}</dd></div>
          ))}
        </dl>
      </section>
      <section className="split-section">
        <h2>Certifications</h2>
        <div>
          <ul className="detail-list">{resume.certifications.map(item => <li key={item}>{item}</li>)}</ul>
          <Link to="/certifications" className="text-link">View certifications</Link>
        </div>
      </section>
      <section className="split-section">
        <h2>Achievements</h2>
        <div>
          <ul className="detail-list">{resume.extracurriculars.map(item => <li key={item}>{item}</li>)}</ul>
          <a className="text-link" href={resume.links.paper}>Read the IEEE paper <ArrowUpRight /></a>
        </div>
      </section>
    </div>
  );
}
