import { Link } from 'react-router-dom';
import { getResume } from '../data/resumeLoader';

const { personal, links } = getResume();

export const Footer = () => (
  <footer className="site-footer">
    <div className="frame footer-inner">
      <div><p className="wordmark">{personal.name}</p><p className="meta">{personal.role} · {personal.location}</p></div>
      <div className="actions">
        <a className="text-link" href={links.github}>GitHub</a>
        <a className="text-link" href={links.linkedin}>LinkedIn</a>
        <Link className="text-link" to="/contact">Contact</Link>
      </div>
    </div>
  </footer>
);
