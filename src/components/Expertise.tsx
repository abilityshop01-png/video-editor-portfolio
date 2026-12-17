import React from 'react';
import AutoAwesomeIcon from '@mui/icons-material/AutoAwesome';
import ColorLensIcon from '@mui/icons-material/ColorLens';
import MovieIcon from '@mui/icons-material/Movie';
import VideoLibraryIcon from '@mui/icons-material/VideoLibrary';
import Chip from '@mui/material/Chip';
import { services, type Service } from '../data';
import '../assets/styles/Expertise.scss';

const icons: Record<Service['icon'], React.ReactNode> = {
  film: <MovieIcon fontSize="large" />,
  motion: <AutoAwesomeIcon fontSize="large" />,
  grade: <ColorLensIcon fontSize="large" />,
  youtube: <VideoLibraryIcon fontSize="large" />,
};

function Expertise() {
  return (
    <div className="container" id="expertise">
      <div className="skills-container">
        <div className="section-heading">
          <span className="section-kicker">What I do</span>
          <h1>Expertise</h1>
          <p>One editor, the full post-production toolkit. Here is what I bring to a project.</p>
        </div>

        <div className="skills-grid">
          {services.map((service) => (
            <div className="skill" key={service.title}>
              <div className="skill-icon">{icons[service.icon]}</div>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
              <div className="flex-chips">
                {service.tools.map((tool) => (
                  <Chip key={tool} className="chip" label={tool} size="small" />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Expertise;
