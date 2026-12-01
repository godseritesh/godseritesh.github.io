import { ArrowDownToLine, ArrowRight, ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { getResume, resumePdfUrl } from '../data/resumeLoader';

const { personal, links, technical_skills, work_experience } = getResume();

const emailLink = `mailto:${personal.email}?subject=Backend%20engineering%20role`;

const stories = [
  {
    company: 'Jupiter Money',
    title: 'Linking cards to surface statement insights',
    result: 'Insights from linked card statements',
    context: 'Customers could link a card and see insights from its statements in the same flow. I owned the delivery gateway and statement ingestion pipeline behind that experience.',
    takeaway: 'I used idempotent processing, per-thread leases, and outbox relays. Retry tests showed no duplicate writes, and reconciliation matched down to the paisa.',
  },
  {
    company: 'PayU Payments',
    title: 'Handling failures in bill payment processing',
    result: '40,000+ transactions per hour',
    context: 'I built a Kafka-driven orchestration service for external bill-payment integrations, with idempotent retries and dead-letter queues.',
    takeaway: 'Retries and dead-letter queues served different purposes: one gave a failed operation another chance, while the other kept unprocessed messages available for follow-up.',
  },
];

export default function Home() {
  return (
    <div className="frame">
      <section className="hero work-hero" aria-labelledby="home-title">
        <div>
          <p className="meta">{personal.name} ? {work_experience[0].company}</p>
          <h1 id="home-title">Backend engineering for finance</h1>
          <div className="actions">
            <Link className="button primary" to="/#work">See selected work <ArrowRight /></Link>
          </div>
        </div>
        <figure className="portrait">
          <img src="./ritesh-godse-portrait.png" alt="Ritesh Godse outdoors" width={800} height={800} />
        </figure>
      </section>

      <section id="work" className="work-section" aria-labelledby="work-title">
        <header>
          <h2 id="work-title">Selected work</h2>
        </header>
        <article className="featured-work" aria-labelledby="finance-assistant-title">
          <div>
            <p className="meta">Jupiter Money</p>
            <h3 id="finance-assistant-title">Personal finance assistant</h3>
          </div>
          <div>
            <p className="story-result">95%+ routing accuracy across 521 evaluation cases</p>
            <p>I co-built a WhatsApp assistant for spending, tax, and investing. We limited routing to a defined set of tasks, used typed memory, and applied deterministic checks to verify numerical outputs.</p>
          </div>
        </article>
        <div className="work-stories">
          {stories.map(story => (
            <details key={story.title} name="work-stories">
              <summary>
                <span className="meta">{story.company}</span>
                <span className="story-title">{story.title}</span>
                <span className="story-result">{story.result}</span>
                <span className="story-toggle" aria-hidden="true" />
              </summary>
              <div className="story-body">
                <p>{story.context}</p>
                <p>{story.takeaway}</p>
              </div>
            </details>
          ))}
        </div>
        <div className="actions">
          <a className="text-link" href={resumePdfUrl} download>Download résumé <ArrowDownToLine /></a>
          <a className="text-link" href={emailLink}>Email Ritesh <ArrowUpRight /></a>
          <Link className="text-link" to="/about#experience">Full work experience <ArrowRight /></Link>
        </div>
      </section>

      <section className="split-section">
        <h2>Core skills</h2>
        <div>
          <ul className="inline-list">
            {technical_skills.Languages.map(skill => <li key={skill}>{skill}</li>)}
            {['Spring Boot', 'Kafka', 'PostgreSQL', 'LLM evaluations'].map(skill => <li key={skill}>{skill}</li>)}
          </ul>
          <div className="actions">
            <Link className="text-link" to="/about#skills">All technical skills <ArrowRight /></Link>
            <Link className="text-link" to="/projects">Personal projects <ArrowRight /></Link>
          </div>
        </div>
      </section>
      <section className="split-section">
        <h2>Get in touch</h2>
        <div>
          <p>If you’re hiring for a backend role, I’d like to hear what your team is building.</p>
          <div className="actions">
            <a className="button primary" href={emailLink}>Email Ritesh <ArrowUpRight /></a>
            <a className="text-link" href={links.linkedin}>LinkedIn</a>
            <a className="text-link" href={links.github}>GitHub</a>
          </div>
        </div>
      </section>
    </div>
  );
}
