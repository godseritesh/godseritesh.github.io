import { getResume } from '../data/resumeLoader';

export default function Certifications() {
  const { certifications } = getResume();

  return (
    <div className="frame page">
      <header className="page-header"><h1>Certifications</h1></header>
      <section className="split-section">
        <h2>Backend engineering</h2>
        <ul className="detail-list">
          {certifications.map(title => <li key={title}>{title}</li>)}
        </ul>
      </section>
    </div>
  );
}
