import React from 'react';
import Hero from './components/Hero.jsx';
import Features from './components/Features.jsx';
import StoryFlow from './components/StoryFlow.jsx';
import CTA from './components/CTA.jsx';

export default function App() {
  return (
    <div className="min-h-screen bg-white text-slate-900">
      {/* Simple top nav */}
      <header className="fixed inset-x-0 top-0 z-30 border-b border-slate-100 bg-white/80 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-3">
          <div className="flex items-center gap-2">
            <div className="h-6 w-6 rounded-md bg-slate-900" />
            <span className="font-display text-lg font-semibold">Clarity</span>
          </div>
          <nav className="hidden items-center gap-6 text-sm text-slate-600 md:flex">
            <a href="#features" className="hover:text-slate-900">Features</a>
            <a href="#get-started" className="hover:text-slate-900">Get started</a>
          </nav>
          <div className="flex items-center gap-3">
            <a href="#" className="hidden text-sm text-slate-600 hover:text-slate-900 md:inline">Sign in</a>
            <a href="#get-started" className="rounded-lg bg-slate-900 px-3 py-2 text-sm text-white hover:bg-slate-800">Join beta</a>
          </div>
        </div>
      </header>

      <main>
        <Hero />
        <Features />
        <StoryFlow />
        <CTA />
      </main>

      <footer className="border-t border-slate-100 py-8">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-6 text-sm text-slate-500 md:flex-row">
          <p>© {new Date().getFullYear()} Clarity. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <a href="#" className="hover:text-slate-700">Privacy</a>
            <a href="#" className="hover:text-slate-700">Terms</a>
            <a href="#" className="hover:text-slate-700">Contact</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
