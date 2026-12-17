import React from 'react';
import { profile } from '../data';
import '../assets/styles/Footer.scss';

function Footer() {
  return (
    <footer>
      <p className="footer-contact">
        <a href={`mailto:${profile.email}`}>{profile.email}</a>
        <span className="dot">·</span>
        <a href={`tel:${profile.phone.replace(/\s+/g, '')}`}>{profile.phone}</a>
      </p>
      <p>
        © {new Date().getFullYear()} {profile.name} · Edited with care in the dark.
      </p>
    </footer>
  );
}

export default Footer;
