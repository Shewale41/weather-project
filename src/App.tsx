import { ReactLenis } from 'lenis/react'
import Header from './components/Header'
import Hero from './components/Hero'
import Marquee from './components/Marquee'
import FeaturedProjects from './components/FeaturedProjects'
// import ContentCreationSection from './components/ContentCreationSection'
import CTASection from './components/CTASection'
import { SmoothCursor } from '@/components/ui/smooth-cursor'
import { useEffect } from 'react'

function App() {

  useEffect(() => {
  const milestones = [25, 50, 75, 100];
  const reached = new Set<number>();

  const handleScroll = () => {
    const scrollTop = window.scrollY;
    const docHeight =
      document.documentElement.scrollHeight - window.innerHeight;
    if (docHeight <= 0) return;

    const percent = Math.round((scrollTop / docHeight) * 100);

    milestones.forEach((m) => {
      if (percent >= m && !reached.has(m)) {
        reached.add(m);
        (window as unknown as { umami?: { track: (e: string, d?: object) => void } })
          .umami?.track(`Scroll ${m}%`);
      }
    });
  };

  // Fires only if the tab is actually visible (bots don't stay 30s)
  const activeTimer = setTimeout(() => {
    if (document.visibilityState === 'visible') {
      (window as unknown as { umami?: { track: (e: string) => void } })
        .umami?.track('Engaged 30s+');
    }
  }, 30000);

  window.addEventListener('scroll', handleScroll, { passive: true });
  return () => {
    window.removeEventListener('scroll', handleScroll);
    clearTimeout(activeTimer);
  };
}, []);

  return (
    <ReactLenis root options={{ lerp: 0.06, wheelMultiplier: 0.6, smoothWheel: true }}>
      <SmoothCursor />
      <div className="relative">
        <div className="splash" id="splash">
          <div className="splash-row splash-row-top">
            <div className="splash-box"></div>
            <div className="splash-box"></div>
            <div className="splash-box"></div>
            <div className="splash-box"></div>
            <div className="splash-box"></div>
          </div>
          <div className="splash-row splash-row-bottom">
            <div className="splash-box"></div>
            <div className="splash-box"></div>
            <div className="splash-box"></div>
            <div className="splash-box"></div>
            <div className="splash-box"></div>
          </div>
        </div>
        <Header />
        <Hero />
        <Marquee direction="left" />
        <FeaturedProjects />
        <Marquee direction="right" />
        {/* <ContentCreationSection /> */}
        <CTASection />
      </div>
    </ReactLenis>
  )
}

export default App
