import React from 'react';

const steps = [
  {
    step: '1',
    title: 'Capture the essence',
    desc: 'Start with the problem, your approach, and the outcome. We provide prompts to make it effortless.'
  },
  {
    step: '2',
    title: 'Structure your narrative',
    desc: 'Add milestones, metrics, visuals, and lessons learned. Keep everything concise and scannable.'
  },
  {
    step: '3',
    title: 'Share with clarity',
    desc: 'Publish to your profile, share privately, or invite collaborators for review before going live.'
  }
];

export default function StoryFlow() {
  return (
    <section className="relative border-y border-slate-100 bg-slate-50/50 py-20">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-display text-3xl font-semibold text-slate-900 md:text-4xl">
            A simple flow for clearer project stories
          </h2>
          <p className="mt-3 text-slate-600">
            From idea to impact, guide your audience through what matters most.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {steps.map((s) => (
            <div key={s.step} className="relative rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200">
              <div className="absolute -top-3 left-6 inline-flex h-8 w-8 items-center justify-center rounded-full bg-slate-900 text-sm font-semibold text-white shadow-md">
                {s.step}
              </div>
              <h3 className="mt-4 text-lg font-semibold text-slate-900">{s.title}</h3>
              <p className="mt-2 text-sm text-slate-600">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
