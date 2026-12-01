import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { getResume } from '../data/resumeLoader';

const { work_experience, education } = getResume();

const earlierMilestones = [
  { dates: 'Jan 2025 ? Jun 2025', title: 'JPMorgan Chase & Co. (contract)', note: 'Contributed to cloud migration pipelines and API integrations.' },
  { dates: '2023?2024', title: 'NSS VIIT', note: 'Served as vice president and helped build the campus platform for event registration and volunteering.' },
  { dates: 'Aug 2022 ? Nov 2022', title: 'HCL Technologies', note: 'Worked on natural language processing, computer vision, and data analytics as an R&D intern.' },
  { dates: '2021', title: 'Indian Army TES-46', note: 'Ranked in the top 10 of 400 cadets at the Services Selection Board.' },
  { dates: '2019?2021', title: 'Junior college', note: 'Learned Python and took AI courses while preparing for engineering entrance exams.' },
  { dates: '2009?2019', title: 'School years', note: 'Served as head boy in primary school and Red House captain in secondary school.' },
  { dates: '2003', title: 'Satara', note: 'Born in Satara.' },
];

export default function Journey() {
  return (
    <div className="frame page">
      <header className="page-header">
        <h1>Journey</h1>
        <p className="lede">From studying AI and data science to building payment infrastructure and AI finance tools</p>
      </header>
      <ol className="timeline">
        {work_experience.map(job => (
          <li key={job.company}>
            <p className="meta">{job.dates}</p>
            <article>
              <h2>{job.company}</h2>
              <p className="role">{job.title}</p>
              <ul className="detail-list">{job.highlights.map(item => <li key={item}>{item}</li>)}</ul>
            </article>
          </li>
        ))}
        {education.map(school => (
          <li key={school.institution}>
            <p className="meta">{school.dates}</p>
            <article>
              <h2>{school.institution}</h2>
              <p>{school.degree}</p>
              <p className="meta">CGPA {school.cgpa}</p>
            </article>
          </li>
        ))}
      </ol>
      <section aria-labelledby="earlier-title">
        <h2 id="earlier-title">Earlier milestones</h2>
        <ol className="timeline">
          {earlierMilestones.map(item => (
            <li key={item.title}>
              <p className="meta">{item.dates}</p>
              <article><h3>{item.title}</h3><p>{item.note}</p></article>
            </li>
          ))}
        </ol>
      </section>
      <Link className="button" to="/contact">Get in touch <ArrowRight /></Link>
    </div>
  );
}
