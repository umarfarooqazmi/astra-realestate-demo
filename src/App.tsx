import { lazy, Suspense, useEffect, type ReactNode } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import Nav from './components/Nav';
import Footer from './components/Footer';
import MobileActionBar, { FloatingWhatsApp } from './components/MobileActionBar';
import { initSmoothScroll, scrollTop, ScrollTrigger } from './lib/smooth';
import { site, type FeatureKey } from './config/site.config';
import Home from './pages/Home';

const Projects = lazy(() => import('./pages/Projects'));
const ProjectDetail = lazy(() => import('./pages/ProjectDetail'));
const About = lazy(() => import('./pages/About'));
const Amenities = lazy(() => import('./pages/Amenities'));
const HomeLoans = lazy(() => import('./pages/HomeLoans'));
const NRI = lazy(() => import('./pages/NRI'));
const Gallery = lazy(() => import('./pages/Gallery'));
const Testimonials = lazy(() => import('./pages/Testimonials'));
const Contact = lazy(() => import('./pages/Contact'));
const Credits = lazy(() => import('./pages/Credits'));
const NotFound = lazy(() => import('./pages/NotFound'));

/** Feature-toggled route: renders 404 when the toggle is off. */
const Gate = ({ feature, children }: { feature: FeatureKey; children: ReactNode }) => (site.features[feature] ? <>{children}</> : <NotFound />);

function Page({ children }: { children: ReactNode }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      initial={reduce ? false : { opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0, transitionEnd: { transform: 'none' } }}
      exit={reduce ? undefined : { opacity: 0, y: -12, transition: { duration: 0.25 } }}
      transition={{ duration: 0.7, ease: [0.22, 0.61, 0.36, 1] }}
      onAnimationComplete={() => ScrollTrigger.refresh()}
    >
      {children}
    </motion.div>
  );
}

export default function App() {
  const location = useLocation();

  useEffect(() => initSmoothScroll(), []);
  useEffect(() => {
    if (!location.hash) scrollTop();
  }, [location.pathname, location.hash]);

  const r = (el: ReactNode) => <Page>{el}</Page>;
  return (
    <>
      <Nav />
      <main id="main" className="min-h-[60vh]">
        <Suspense fallback={<div className="h-screen" aria-busy="true" />}>
          <AnimatePresence mode="wait" initial={false}>
            <Routes location={location} key={location.pathname}>
              <Route path="/" element={r(<Home />)} />
              <Route path="/projects" element={r(<Projects />)} />
              <Route path="/projects/:slug" element={r(<ProjectDetail />)} />
              <Route path="/about" element={r(<About />)} />
              <Route path="/amenities" element={r(<Amenities />)} />
              <Route path="/home-loans" element={r(<Gate feature="showEMICalculator"><HomeLoans /></Gate>)} />
              <Route path="/nri" element={r(<Gate feature="showNRISection"><NRI /></Gate>)} />
              <Route path="/gallery" element={r(<Gallery />)} />
              <Route path="/testimonials" element={r(<Gate feature="showTestimonials"><Testimonials /></Gate>)} />
              <Route path="/contact" element={r(<Contact />)} />
              <Route path="/credits" element={r(<Credits />)} />
              <Route path="*" element={r(<NotFound />)} />
            </Routes>
          </AnimatePresence>
        </Suspense>
      </main>
      <Footer />
      <MobileActionBar />
      <FloatingWhatsApp />
    </>
  );
}
