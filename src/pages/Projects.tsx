import { lazy, Suspense, useState } from 'react';
import { ArrowUpRight, Github } from 'lucide-react';
import { getResume } from '../data/resumeLoader';

const { projects } = getResume();
const ProjectModal = lazy(() => import('../components/ProjectModal').then(module => ({ default: module.ProjectModal })));

export default function Projects() {
  const [selected, setSelected] = useState<(typeof projects)[number] | null>(null);

  return (
    <div className="frame page">
      <header className="page-header">
        <h1>Projects</h1>
        <p className="lede">Seat allocation, campus volunteering, and festival navigation</p>
      </header>
      {projects.map(project => (
        <article className="split-section" key={project.name}>
          <header>
            <h2>{project.name}</h2>
            <p className="meta">{project.stack}</p>
          </header>
          <div>
            <p>{project.summary}</p>
            <ul className="detail-list">
              {project.technical_details.map(detail => <li key={detail}>{detail}</li>)}
            </ul>
            <div className="actions">
              <button className="button" type="button" onClick={() => setSelected(project)}>Preview</button>
              <a className="text-link" href={project.live_url} target="_blank" rel="noreferrer">Live site <ArrowUpRight /></a>
              {project.repo_url && (
                <a className="text-link" href={project.repo_url} target="_blank" rel="noreferrer">Source <Github /></a>
              )}
            </div>
          </div>
        </article>
      ))}
      {selected && (
        <Suspense fallback={<p role="status">Loading preview</p>}>
          <ProjectModal isOpen onClose={() => setSelected(null)} projectName={selected.name}
            projectUrl={selected.live_url} fallbackUrl={selected.live_url} />
        </Suspense>
      )}
    </div>
  );
}
