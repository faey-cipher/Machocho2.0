import Navbar from '@/portfolio/Navbar';
import HeroSection from '@/portfolio/HeroSection';
import AboutSection from '@/portfolio/AboutSection';
import WorkSection from '@/portfolio/WorkSection';
import ContactSection from '@/portfolio/ContactSection';
import SectionTransition from '@/portfolio/SectionTransition';


const IMAGES = {
  dance:      'https://media.base44.com/images/public/69ff36e8a9a1229c678221e2/275a94e62_generated_4e5f9750.png',
  singer:     'https://media.base44.com/images/public/69ff36e8a9a1229c678221e2/254a17b97_generated_6c7e535a.png',
  actress:    'https://media.base44.com/images/public/69ff36e8a9a1229c678221e2/2d04fd382_generated_d67a2a63.png',
  portrait:   'journalism.jpg',
  journalism: '/journalism.jpg',
};

const workImages = [IMAGES.dance, IMAGES.singer, IMAGES.actress, IMAGES.portrait];

// Video helper functions (usable by sections like WorkSection)
const normalizeYouTubeId = (input) => {
  const DEFAULT_YOUTUBE_ID = 'dQw4w9WgXcQ';

  if (!input || typeof input !== 'string') return DEFAULT_YOUTUBE_ID;
  const trimmed = input.trim();
  if (!trimmed) return DEFAULT_YOUTUBE_ID;

  // If already looks like an ID (11 chars typical), accept it
  if (/^[a-zA-Z0-9_-]{11}$/.test(trimmed)) return trimmed;

  // watch?v=...
  const watchMatch = trimmed.match(/[?&]v=([^&#]+)/i);
  if (watchMatch?.[1]) return watchMatch[1];

  // Channel URLs (e.g. https://www.youtube.com/@Channel) can't be converted to a single video id here.
  // Fallback to a known-good video.
  return DEFAULT_YOUTUBE_ID;
};

const makeYouTubeEmbedUrl = (videoId, { autoplay = false } = {}) => {
  const normalizedId = normalizeYouTubeId(videoId);

  const params = new URLSearchParams({
    autoplay: autoplay ? '1' : '0',
    rel: '0',
    modestbranding: '1',
  });

  return `https://www.youtube.com/embed/${normalizedId}?${params.toString()}`;
};


export default function Home() {
  return (
    <div className="min-h-screen overflow-x-hidden">
      <Navbar />
      <HeroSection portraitImage={IMAGES.portrait} />
      <SectionTransition />
      <AboutSection portraitImage={IMAGES.portrait} journalismImage={IMAGES.journalism} />
      <SectionTransition />
      <WorkSection images={workImages} getVideoEmbedUrl={makeYouTubeEmbedUrl} />
      <SectionTransition />
      <ContactSection />
    </div>
  );
}