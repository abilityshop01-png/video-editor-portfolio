import React, { useState } from 'react';
import AlternateEmailIcon from '@mui/icons-material/AlternateEmail';
import SendIcon from '@mui/icons-material/Send';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import TextField from '@mui/material/TextField';
import { profile } from '../data';
import '../assets/styles/Contact.scss';

function Contact() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [nameError, setNameError] = useState(false);
  const [emailError, setEmailError] = useState(false);
  const [messageError, setMessageError] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const sendEmail = (event: React.FormEvent) => {
    event.preventDefault();

    setNameError(name.trim() === '');
    setEmailError(email.trim() === '');
    setMessageError(message.trim() === '');

    if (name.trim() === '' || email.trim() === '' || message.trim() === '') return;

    const subject = encodeURIComponent(`Project enquiry from ${name.trim()}`);
    const body = encodeURIComponent(`${message.trim()}\n\n— ${name.trim()}\n${email.trim()}`);
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
    setSubmitted(true);
    setName('');
    setEmail('');
    setMessage('');
  };

  return (
    <div id="contact" className="container">
      <div className="items-container">
        <div className="contact_wrapper">
          <div className="contact-copy">
            <span className="section-kicker">Let&apos;s make something</span>
            <h1>Contact Me</h1>
            <p>
              Got footage, an idea or a deadline? Tell me what you&apos;re working on and I&apos;ll get back
              to you with how I can help.
            </p>
            <a className="contact-email" href={`mailto:${profile.email}`}>
              <AlternateEmailIcon fontSize="small" /> {profile.email}
            </a>
            <div className="contact-socials">
              <a href={profile.socials.youtube} target="_blank" rel="noreferrer">YouTube</a>
              <a href={profile.socials.instagram} target="_blank" rel="noreferrer">Instagram</a>
              <a href={profile.socials.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
            </div>
            <p className="contact-note">{profile.location}</p>
          </div>

          <Box component="form" noValidate autoComplete="off" className="contact-form" onSubmit={sendEmail}>
            <div className="form-flex">
              <TextField
                required
                label="Your name"
                placeholder="What's your name?"
                value={name}
                onChange={(e) => setName(e.target.value)}
                error={nameError}
                helperText={nameError ? 'Please enter your name' : ''}
              />
              <TextField
                required
                label="Email"
                placeholder="How can I reach you?"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                error={emailError}
                helperText={emailError ? 'Please enter your email' : ''}
              />
            </div>
            <TextField
              required
              label="Tell me about the project"
              placeholder="What are you making, and when does it need to land?"
              multiline
              rows={7}
              className="body-form"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              error={messageError}
              helperText={messageError ? 'Please tell me a little about the project' : ''}
            />
            <Button type="submit" variant="contained" endIcon={<SendIcon />} className="submit-btn">
              Send message
            </Button>
            {submitted && (
              <p className="form-success" role="status">
                Your email app should open with the message ready to send. If it doesn&apos;t, email me directly above.
              </p>
            )}
          </Box>
        </div>
      </div>
    </div>
  );
}

export default Contact;
