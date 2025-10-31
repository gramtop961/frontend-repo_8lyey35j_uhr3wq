import React from 'react';

export default function CTA() {
  return (
    <section id="get-started" className="relative py-20">
      <div className="mx-auto max-w-5xl rounded-3xl bg-gradient-to-br from-slate-900 to-slate-800 px-8 py-16 text-center text-white shadow-xl">
        <h2 className="font-display text-3xl font-semibold md:text-4xl">
          Share your work with confidence
        </h2>
        <p className="mx-auto mt-3 max-w-2xl text-slate-300">
          Create a profile, draft your first project narrative, and publish in minutes. It’s free to start.
        </p>
        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <a
            href="#"
            className="inline-flex items-center justify-center rounded-lg bg-white px-6 py-3 font-medium text-slate-900 shadow-lg transition hover:bg-slate-100"
          >
            Create your free account
          </a>
          <a
            href="#features"
            className="inline-flex items-center justify-center rounded-lg bg-white/10 px-6 py-3 font-medium text-white ring-1 ring-white/20 backdrop-blur transition hover:bg-white/15"
          >
            See what’s inside
          </a>
        </div>
        <p className="mt-6 text-xs text-slate-400">No credit card required</p>
      </div>
    </section>
  );
}
