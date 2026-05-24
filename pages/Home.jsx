import Navbar from '@/portfolio/Navbar';
import HeroSection from '@/portfolio/HeroSection';
import AboutSection from '@/portfolio/AboutSection';
import WorkSection from '@/portfolio/WorkSection';
import ContactSection from '@/portfolio/ContactSection';
import SectionTransition from '@/portfolio/SectionTransition';


const IMAGES = {
  journalism: 'https://media.base44.com/images/public/69ff36e8a9a1229c678221e2/d1c0d8fbb_generated_5f747291.png',
  dance:      'https://media.base44.com/images/public/69ff36e8a9a1229c678221e2/275a94e62_generated_4e5f9750.png',
  singer:     'https://media.base44.com/images/public/69ff36e8a9a1229c678221e2/254a17b97_generated_6c7e535a.png',
  actress:    'https://media.base44.com/images/public/69ff36e8a9a1229c678221e2/2d04fd382_generated_d67a2a63.png',
  portrait:   'https://media.base44.com/images/public/69ff36e8a9a1229c678221e2/1f1d76e2d_generated_0741f8e4.png',
};

const workImages = [IMAGES.journalism, IMAGES.dance, IMAGES.singer, IMAGES.actress, IMAGES.portrait];

export default function Home() {
  return (
    <div className="min-h-screen bg-background overflow-x-hidden">
      <Navbar />
      <HeroSection portraitImage={IMAGES.portrait} />
      <SectionTransition />
      <AboutSection portraitImage={IMAGES.portrait} journalismImage={IMAGES.journalism} />
      <SectionTransition />
      <WorkSection images={workImages} />
      <SectionTransition />
      <ContactSection />
    </div>
  );
}