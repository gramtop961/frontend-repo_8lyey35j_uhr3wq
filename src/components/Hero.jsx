import React from 'react';
import Spline from '@splinetool/react-spline';

export default function Hero() {
  return (
    <section className="relative min-h-[90vh] w-full overflow-hidden">
      {/* 3D Spline Background */}
      <div className="absolute inset-0">
        <Spline
          scene="https://prod.spline.design/8nsoLg1te84JZcE9/scene.splinecode"
          style={{ width: '100%', height: '100%' }}
        />
      </div>

      {/* Gradient overlay for readability (doesn't block interaction) */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-white/60 via-white/30 to-white" />

      {/* Content */}
      <div className="relative z-10 mx-auto flex max-w-7xl flex-col items-center px-6 pt-28 text-center md:pt-36">
        <span className="mb-4 inline-flex items-center gap-2 rounded-full bg-white/80 px-4 py-2 text-xs font-medium text-slate-700 shadow-sm ring-1 ring-slate-200 backdrop-blur">
          <span className="h-2 w-2 rounded-full bg-emerald-500" />
          Now in beta — Join the early adopters
        </span>
        <h1 className="font-display text-4xl font-semibold leading-tight text-slate-900 md:text-6xl">
          Communicate your projects with clarity
        </h1>
        <p className="mt-4 max-w-2xl text-base text-slate-600 md:text-lg">
          A modern space—like LinkedIn, but focused on your work. Turn ideas into crisp narratives,
          highlight impact, and share progress with the world.
        </p>

        <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row">
          <a
            href="#get-started"
            className="inline-flex items-center justify-center rounded-lg bg-slate-900 px-6 py-3 text-white shadow-lg transition hover:bg-slate-800"
          >
            Get started free
          </a>
          <a
            href="#features"
            className="inline-flex items-center justify-center rounded-lg bg-white/80 px-6 py-3 text-slate-900 ring-1 ring-slate-200 backdrop-blur transition hover:bg-white"
          >
            Explore features
          </a>
        </div>

        <div className="mt-10 grid w-full max-w-2xl grid-cols-2 gap-4 opacity-90 sm:max-w-3xl md:mt-14">
          <div className="rounded-xl bg-white/80 p-4 text-left shadow-sm ring-1 ring-slate-200 backdrop-blur">
            <p className="text-sm font-medium text-slate-700">Clean, professional profiles</p>
            <p className="mt-1 text-sm text-slate-500">Showcase outcomes, metrics, and lessons learned.</p>
          </div>
          <div className="rounded-xl bg-white/80 p-4 text-left shadow-sm ring-1 ring-slate-200 backdrop-blur">
            <p className="text-sm font-medium text-slate-700">Narrative-first posts</p>
            <p className="mt-1 text-sm text-slate-500">Structure updates that read like a story.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
