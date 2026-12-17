/**
 * EDIT THIS FILE TO MAKE THE PORTFOLIO YOURS.
 * All copy, links, videos and social details live here.
 */

export const profile = {
  name: 'Talha Yousaf',
  initials: 'TY',
  role: 'Video Editor & Visual Storyteller',
  tagline: 'I turn raw footage into stories people actually finish watching.',
  intro:
    'From recruitment films and brand stories to YouTube videos that keep people watching — I edit with a story-first mindset and a sharp eye for pacing, colour and sound.',
  location: 'Available worldwide · Remote friendly',
  email: 'muhammadtalhayousaf19@gmail.com',
  availability: 'Available for new projects',
  socials: {
    youtube: 'https://youtube.com/',
    instagram: 'https://instagram.com/',
    linkedin: 'https://linkedin.com/',
  },
};

export type Project = {
  id: string;
  title: string;
  category: string;
  description: string;
  role: string;
  duration: string;
  src: string;
  poster: string;
  tags: string[];
};

export const projects: Project[] = [
  {
    id: 'hr-team-culture',
    title: 'Behind Every Successful Team',
    category: 'Brand Film',
    description:
      'A culture film for Blue Cross Business Solutions built around the people behind the work. Warm, human and shaped to make the team feel like somewhere you belong.',
    role: 'Edit · Colour · Sound',
    duration: '1:54',
    src: '/videos/hr-team-culture.mp4',
    poster: '/images/posters/hr-team-culture.jpg',
    tags: ['Corporate', 'Storytelling'],
  },
  {
    id: 'blue-cross-hiring',
    title: 'Blue Cross Is Hiring',
    category: 'Recruitment',
    description:
      'A recruitment spot that turns an open role into an invitation. Tight cuts, clear messaging and motion that holds the energy from the first frame to the last.',
    role: 'Edit · Motion · Sound',
    duration: '0:30',
    src: '/videos/blue-cross-hiring.mp4',
    poster: '/images/posters/blue-cross-hiring.jpg',
    tags: ['Recruitment', 'Social Ad'],
  },
  {
    id: 'were-hiring',
    title: "We're Hiring",
    category: 'Recruitment',
    description:
      'A fast-paced hiring ad for freshers and experienced candidates alike. Built for feed-stopping clarity with bold typography and a confident rhythm.',
    role: 'Edit · Titles · Colour',
    duration: '0:22',
    src: '/videos/were-hiring.mp4',
    poster: '/images/posters/were-hiring.jpg',
    tags: ['Recruitment', 'Social Ad'],
  },
  {
    id: 'showreel',
    title: 'Editor Showreel',
    category: 'Showreel',
    description:
      'A compact look at the cuts, transitions and storytelling choices that define my style — how I pace a scene, build momentum and land the final frame.',
    role: 'Edit · Motion · Grade',
    duration: '0:48',
    src: '/videos/video-editor-showreel.mp4',
    poster: '/images/posters/video-editor-showreel.jpg',
    tags: ['Showreel', 'Montage'],
  },
  {
    id: 'premium-niches',
    title: 'Premium Niches',
    category: 'YouTube',
    description:
      'A research-driven YouTube segment on finding profitable niches. Structured for retention with clean graphics, pattern interrupts and a natural narration flow.',
    role: 'Edit · Graphics · Sound',
    duration: '0:54',
    src: '/videos/premium-niches.mp4',
    poster: '/images/posters/premium-niches.jpg',
    tags: ['YouTube', 'Long-form'],
  },
  {
    id: 'youtube-automation',
    title: 'YouTube Automation With Karlo',
    category: 'YouTube',
    description:
      'A creator-style explainer about starting a YouTube automation channel, reworked into an engaging, chapter-friendly edit with strong visual anchors.',
    role: 'Edit · Story · Graphics',
    duration: '0:52',
    src: '/videos/youtube-automation.mp4',
    poster: '/images/posters/youtube-automation.jpg',
    tags: ['YouTube', 'Explainer'],
  },
];

export const showreel = {
  src: '/videos/hero-showreel.mp4',
  poster: '/images/posters/hero-showreel.jpg',
};

export const stats = [
  { value: '6', label: 'Featured films' },
  { value: '4', label: 'Editing disciplines' },
  { value: '3', label: 'Content verticals' },
  { value: '100%', label: 'Story-first edits' },
];

export type Service = {
  title: string;
  description: string;
  icon: 'film' | 'motion' | 'grade' | 'youtube';
  tools: string[];
};

export const services: Service[] = [
  {
    title: 'Video Editing',
    description:
      'Story-led cuts with the rhythm to hold attention. Rough to final, from long-form documentaries to 15-second ads.',
    icon: 'film',
    tools: ['Premiere Pro', 'DaVinci Resolve', 'CapCut', 'Story pacing'],
  },
  {
    title: 'Motion & Titles',
    description:
      'Animated logos, lower thirds, kinetic typography and title sequences that give a brand a visual signature.',
    icon: 'motion',
    tools: ['After Effects', 'Illustrator', 'Blender', 'Type animation'],
  },
  {
    title: 'Colour & Sound',
    description:
      'The finishing layer: mood-setting colour, clean dialogue, thoughtful sound design and a mix that actually translates.',
    icon: 'grade',
    tools: ['Colour grading', 'Audio clean-up', 'Sound design', 'Adobe Audition'],
  },
  {
    title: 'YouTube & Social',
    description:
      'Retention-focused edits for creators and brands — long-form videos, shorts, cutdowns and thumbnails that earn the click.',
    icon: 'youtube',
    tools: ['Long-form', 'Shorts & Reels', 'Thumbnail design', 'Channel branding'],
  },
];

export type Experience = {
  date: string;
  title: string;
  place: string;
  description: string;
};

export const experience: Experience[] = [
  {
    date: 'Present',
    title: 'Senior Video Editor',
    place: 'Saif Automations',
    description:
      'Leading video editing and post-production, shaping stories from raw footage into polished, high-impact final cuts.',
  },
  {
    date: 'Previous',
    title: 'Video Editor',
    place: 'CH Tech',
    description:
      'Edited videos for digital and brand content, delivering clean, engaging cuts tailored to audience and platform.',
  },
  {
    date: 'Freelance',
    title: 'Video Editor',
    place: 'Freelance',
    description:
      'Worked with a range of clients on brand films, social content and YouTube videos, owning projects from brief to final delivery.',
  },
  {
    date: 'Present',
    title: 'Social Media Manager',
    place: 'Blue Cross Business Solutions',
    description:
      'Managed social media presence and produced video content to grow engagement and communicate the brand clearly.',
  },
  {
    date: 'Remote',
    title: 'Video Editor',
    place: 'Islamabad Properties',
    description:
      'Produced and edited property and promotional videos remotely, delivering ready-to-publish content on schedule.',
  },
];
