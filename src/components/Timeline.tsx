import React from 'react';
import WorkIcon from '@mui/icons-material/Work';
import { VerticalTimeline, VerticalTimelineElement } from 'react-vertical-timeline-component';
import 'react-vertical-timeline-component/style.min.css';
import { experience } from '../data';
import '../assets/styles/Timeline.scss';

function Timeline() {
  return (
    <div id="history" className="container">
      <div className="items-container">
        <div className="section-heading centered">
          <span className="section-kicker">The journey</span>
          <h1>Experience</h1>
          <p>Every cut has been a step toward sharper stories.</p>
        </div>
        <VerticalTimeline>
          {experience.map((item) => (
            <VerticalTimelineElement
              key={`${item.date}-${item.title}`}
              className="vertical-timeline-element--work"
              date={item.date}
              iconStyle={{ background: 'var(--accent)', color: '#0b0c10' }}
              icon={<WorkIcon />}
            >
              <h3 className="vertical-timeline-element-title">{item.title}</h3>
              <h4 className="vertical-timeline-element-subtitle">{item.place}</h4>
              <p>{item.description}</p>
            </VerticalTimelineElement>
          ))}
        </VerticalTimeline>
      </div>
    </div>
  );
}

export default Timeline;
