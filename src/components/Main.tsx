import React, { useEffect, useState } from 'react';
import ArrowDownwardIcon from '@mui/icons-material/ArrowDownward';
import CloseIcon from '@mui/icons-material/Close';
import PlayArrowIcon from '@mui/icons-material/PlayArrow';
import { profile, showreel, stats } from '../data';
import '../assets/styles/Main.scss';

const portrait = `${process.env.PUBLIC_URL}/images/talha-portrait.jpg`;

function Main() {
  const [reelOpen, setReelOpen] = useState(false);

  useEffect(() => {
    if (!reelOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setReelOpen(false);
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [reelOpen]);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="container hero-container" id="home">
      <div className="hero">
        <div className="hero-copy">
          <div className="eyebrow">
            <span className="eyebrow-dot" />
            {profile.availability}
          </div>

          <div className="hero-identity">
            <div className="portrait-ring">
              <img src={portrait} alt={`${profile.name} portrait`} className="portrait" />
            </div>
            <div>
              <p className="hero-greeting">Hi, I&apos;m</p>
              <h1><span className="accent-text">{profile.name}</span></h1>
              <h2>{profile.role}</h2>
            </div>
          </div>

          <p className="hero-tagline">{profile.tagline}</p>
          <p className="hero-intro">{profile.intro}</p>

          <div className="hero-actions">
            <button className="btn btn-primary" onClick={() => scrollTo('projects')}>
              View selected work <ArrowDownwardIcon fontSize="small" />
            </button>
            <button className="btn btn-ghost" onClick={() => scrollTo('contact')}>
              Let&apos;s talk
            </button>
          </div>

          <div className="hero-socials">
            <a href={profile.socials.youtube} target="_blank" rel="noreferrer">YouTube</a>
            <span className="dot-separator" />
            <a href={profile.socials.instagram} target="_blank" rel="noreferrer">Instagram</a>
            <span className="dot-separator" />
            <a href={profile.socials.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
          </div>
        </div>

        <div className="hero-reel">
          <div className="reel-frame">
            <video
              src={showreel.src}
              poster={showreel.poster}
              autoPlay
              muted
              loop
              playsInline
              preload="metadata"
              aria-label="Showreel preview"
            />
            <div className="reel-shade" />
            <span className="reel-label">PROMO REEL · FULL HD</span>
            <button
              className="reel-play"
              onClick={() => setReelOpen(true)}
              aria-label="Play showreel with sound"
            >
              <PlayArrowIcon fontSize="large" />
            </button>
          </div>
          <div className="reel-caption">
            <span className="film-strip" aria-hidden="true" />
            <span>Press play — the good part starts right away</span>
          </div>
        </div>
      </div>

      <div className="stats-strip">
        {stats.map((stat) => (
          <div className="stat" key={stat.label}>
            <strong>{stat.value}</strong>
            <span>{stat.label}</span>
          </div>
        ))}
      </div>

      {reelOpen && (
        <div
          className="video-modal"
          role="dialog"
          aria-modal="true"
          aria-label="Editing promo reel"
          onClick={() => setReelOpen(false)}
        >
          <button className="modal-close" onClick={() => setReelOpen(false)} aria-label="Close promo reel">
            <CloseIcon />
          </button>
          <div className="modal-body" onClick={(event) => event.stopPropagation()}>
            <video src={showreel.src} poster={showreel.poster} controls autoPlay playsInline />
            <div className="modal-meta">
              <h3>Editing Promo Reel</h3>
              <p>A cinematic look at the edit desk — the pace, precision and polish behind every cut.</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Main;
