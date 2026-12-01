import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, X } from 'lucide-react';

interface ProjectModalProps {
  isOpen: boolean;
  onClose: () => void;
  projectName: string;
  projectUrl: string;
  fallbackUrl?: string;
}

export function ProjectModal({ isOpen, onClose, projectName, projectUrl, fallbackUrl }: ProjectModalProps) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [status, setStatus] = useState<'loading' | 'ready' | 'timedout'>('loading');

  useEffect(() => {
    const element = dialog.current;
    if (!isOpen || !element) return;

    const opener = document.activeElement;
    element.showModal();
    return () => {
      element.close();
      if (opener instanceof HTMLElement) opener.focus();
    };
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    setStatus('loading');
    const timer = window.setTimeout(() => {
      setStatus(current => current === 'loading' ? 'timedout' : current);
    }, 15000);
    return () => window.clearTimeout(timer);
  }, [isOpen, projectUrl]);

  if (!isOpen) return null;

  return (
    <dialog className="preview-dialog" ref={dialog} aria-labelledby="preview-title" onCancel={event => {
      event.preventDefault();
      onClose();
    }} onClick={event => {
      if (event.target === event.currentTarget) onClose();
    }}>
      <header className="preview-header">
        <h2 id="preview-title">{projectName}</h2>
        <div className="actions">
          <a className="text-link" href={fallbackUrl || projectUrl} target="_blank" rel="noreferrer">Open in new tab <ArrowUpRight /></a>
          <button className="icon-button" aria-label="Close preview" onClick={onClose} autoFocus><X /></button>
        </div>
      </header>
      <div className="preview-body" aria-busy={status === 'loading'}>
        <iframe key={projectUrl} src={projectUrl} title={projectName}
          sandbox="allow-same-origin allow-scripts allow-popups allow-forms"
          onLoad={() => setStatus('ready')} />
        {status === 'loading' && <p role="status">Loading preview</p>}
        {status === 'timedout' && <p role="status">Preview is taking longer than expected</p>}
      </div>
    </dialog>
  );
}
