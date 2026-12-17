# Video Editor Portfolio

A cinematic, responsive portfolio for a video editor, built from [Yuji Sato's React Portfolio Template](https://github.com/yujisatojr/react-portfolio-template).

It includes a hero with a playing showreel, an expertise section, an experience timeline, a filterable work gallery with a video lightbox, and a contact form that opens the visitor's email app.

## Run locally

```bash
npm install
npm start
```

Open [http://localhost:3000](http://localhost:3000).

Production build:

```bash
npm run build
```

`homepage` is set to `"."`, so the build can be hosted from any static path (including GitHub Pages subfolders).

## Make it yours

Almost all editable content lives in **`src/data.ts`**:

- `profile` — name, role, email, location, social links
- `projects` — the videos in the Work section (title, description, category, video and poster paths)
- `showreel` — the hero video
- `services` — the Expertise cards
- `experience` — the timeline entries
- `stats` — the numbers strip under the hero

The name is set to `Talha Yousaf` in `profile.name` / `profile.initials` (`src/data.ts`) and in the `<title>` / OG tags in `public/index.html`. Update the email and social links in `profile` to your real ones.

### Swapping videos

Videos live in `public/videos/` and their poster images in `public/images/posters/`. Paths in `data.ts` start with `/` because files in `public/` are served from the site root.

To make a poster from a new video with ffmpeg:

```bash
ffmpeg -y -ss 3 -i public/videos/my-video.mp4 -frames:v 1 -vf "scale=1280:-2" -q:v 3 public/images/posters/my-video.jpg
```

### Contact form

The form validates input and then opens a `mailto:` link using the email in `profile.email`. No API keys or backend required. If you want a true in-page send, wire up EmailJS or your own endpoint in `src/components/Contact.tsx`.

## Structure

```
src/
  data.ts                 # all portfolio content
  App.tsx                 # page sections + dark/light mode
  index.scss              # global theme / shared styles
  components/
    Main.tsx              # hero + showreel + stats
    Expertise.tsx         # services
    Timeline.tsx          # experience
    Project.tsx           # filterable work gallery + video modal
    Contact.tsx           # contact form
    Navigation.tsx        # navbar + mobile drawer
    Footer.tsx
  assets/styles/          # per-section styles
public/
  videos/                 # your MP4 files
  images/posters/         # generated thumbnails
```
