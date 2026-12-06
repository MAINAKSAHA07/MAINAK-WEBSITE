import { lazy, Suspense } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Work from './components/Work';
import Experience from './components/Experience';
import About from './components/About';
import Blog from './components/Blog';
import Contact from './components/Contact';
import Faq from './components/Faq';
import Footer from './components/Footer';
import ChatBot from './components/ChatBot';
import ScrollManager from './components/ScrollManager';
import DoorIntro from './components/DoorIntro';
import CaseStudy from './pages/CaseStudy';

const BlogsPage = lazy(() => import('./components/BlogsPage'));
const BlogPost = lazy(() => import('./components/BlogPost'));
const Games = lazy(() => import('./pages/Games'));
const InteractiveBallsGame = lazy(() => import('./pages/games/InteractiveBallsGame'));
const StackGame = lazy(() => import('./pages/games/StackGame'));

const Home = () => (
  <>
    <Hero />
    <Work />
    <Experience />
    <About />
    <Blog />
    <Faq />
    <Contact />
  </>
);

function App() {
  return (
    <Router>
      <ScrollManager />
      <DoorIntro />
      <div aria-hidden className="light-wash" />
      <div className="relative z-10 min-h-screen text-ink-text">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-ink-text focus:px-4 focus:py-2 focus:text-ink-bg"
        >
          Skip to content
        </a>
        <Navbar />
        <main id="main">
          <Suspense fallback={<div className="min-h-[80vh]" />}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/work/:slug" element={<CaseStudy />} />
            <Route path="/blog" element={<BlogsPage />} />
            <Route path="/blog/:slug" element={<BlogPost />} />
            <Route path="/games" element={<Games />} />
            <Route path="/games/interactive-balls" element={<InteractiveBallsGame />} />
            <Route path="/games/stack-game" element={<StackGame />} />
          </Routes>
          </Suspense>
        </main>
        <Footer />
        <ChatBot />
      </div>
    </Router>
  );
}

export default App;
