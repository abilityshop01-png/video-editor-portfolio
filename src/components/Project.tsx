import React, { useEffect, useState } from 'react';
import ArrowBackIosNewIcon from '@mui/icons-material/ArrowBackIosNew';
import ArrowForwardIosIcon from '@mui/icons-material/ArrowForwardIos';
import CloseIcon from '@mui/icons-material/Close';
import PlayArrowIcon from '@mui/icons-material/PlayArrow';
import { projects, type Project as ProjectType } from '../data';
import '../assets/styles/Project.scss';

const categories = ['All', ...Array.from(new Set(projects.map((item) => item.category)))];

function Project() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const visibleProjects =
    activeCategory === 'All'
      ? projects
      : projects.filter((item) => item.category === activeCategory);

  const activeProject: ProjectType | null =
    activeIndex === null ? null : projects[activeIndex];

  const step = (direction: number) => {
    setActiveIndex((current) => {
      if (current === null) return current;
      return (current + direction + projects.length) % projects.length;
    });
  };

  useEffect(() => {
    if (activeIndex === null) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setActiveIndex(null);
      if (event.key === 'ArrowRight') step(1);
      if (event.key === 'ArrowLeft') step(-1);
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [activeIndex]);

  return (
    <div className="projects-container" id="projects">
      <div className="section-heading">
        <span className="section-kicker">Selected work</span>
        <h1>Films &amp; videos</h1>
        <p>Real projects, real edits. Pick one and hit play.</p>
      </div>

      <div className="filter-row" role="group" aria-label="Filter projects by category">
        {categories.map((category) => (
          <button
            key={category}
            className={`filter-btn${activeCategory === category ? ' active' : ''}`}
            onClick={() => setActiveCategory(category)}
          >
            {category}
          </button>
        ))}
      </div>

      <div className="projects-grid">
        {visibleProjects.map((project) => {
          const index = projects.findIndex((item) => item.id === project.id);
          return (
            <article className="project" key={project.id}>
              <button
                className="project-thumb"
                onClick={() => setActiveIndex(index)}
                aria-label={`Play ${project.title}`}
              >
                <img src={project.poster} alt={`${project.title} video thumbnail`} loading="lazy" />
                <span className="thumb-scrim" />
                <span className="play-badge"><PlayArrowIcon fontSize="large" /></span>
                <span className="duration">{project.duration}</span>
                <span className="thumb-category">{project.category}</span>
              </button>
              <div className="project-info">
                <h2>
                  <button className="title-btn" onClick={() => setActiveIndex(index)}>
                    {project.title}
                  </button>
                </h2>
                <p>{project.description}</p>
                <div className="project-meta">
                  <span>{project.role}</span>
                  <div className="project-tags">
                    {project.tags.map((tag) => <span key={tag}>{tag}</span>)}
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      {activeProject && (
        <div
          className="video-modal"
          role="dialog"
          aria-modal="true"
          aria-label={activeProject.title}
          onClick={() => setActiveIndex(null)}
        >
          <button
            className="modal-close"
            onClick={() => setActiveIndex(null)}
            aria-label="Close video"
          >
            <CloseIcon />
          </button>
          <button
            className="modal-nav modal-prev"
            onClick={(event) => { event.stopPropagation(); step(-1); }}
            aria-label="Previous video"
          >
            <ArrowBackIosNewIcon />
          </button>
          <button
            className="modal-nav modal-next"
            onClick={(event) => { event.stopPropagation(); step(1); }}
            aria-label="Next video"
          >
            <ArrowForwardIosIcon />
          </button>
          <div className="modal-body" onClick={(event) => event.stopPropagation()}>
            <video
              key={activeProject.id}
              src={activeProject.src}
              poster={activeProject.poster}
              controls
              autoPlay
              playsInline
            />
            <div className="modal-meta">
              <div>
                <span className="modal-category">{activeProject.category}</span>
                <h3>{activeProject.title}</h3>
                <p>{activeProject.description}</p>
              </div>
              <span className="modal-role">{activeProject.role}</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Project;
