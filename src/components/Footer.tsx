import React from 'react';
import InstagramIcon from '@mui/icons-material/Instagram';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import YouTubeIcon from '@mui/icons-material/YouTube';
import { profile } from '../data';
import '../assets/styles/Footer.scss';

function Footer() {
  return (
    <footer>
      <div className="footer-socials">
        <a href={profile.socials.youtube} target="_blank" rel="noreferrer" aria-label="YouTube">
          <YouTubeIcon />
        </a>
        <a href={profile.socials.instagram} target="_blank" rel="noreferrer" aria-label="Instagram">
          <InstagramIcon />
        </a>
        <a href={profile.socials.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">
          <LinkedInIcon />
        </a>
      </div>
      <p>
        © {new Date().getFullYear()} {profile.name} · Edited with care in the dark.
      </p>
    </footer>
  );
}

export default Footer;
