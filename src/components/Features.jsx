import React from 'react';
import { Rocket, MessageSquare, Users, Shield } from 'lucide-react';

const features = [
  {
    icon: Rocket,
    title: 'Outcome-first profiles',
    desc: 'Replace job titles with impact. Showcase results, metrics, and the story behind your work.'
  },
  {
    icon: MessageSquare,
    title: 'Guided storytelling',
    desc: 'Structured prompts help you write clear project updates without staring at a blank page.'
  },
  {
    icon: Users,
    title: 'Collaborative reviews',
    desc: 'Invite teammates or mentors to leave thoughtful feedback on drafts before publishing.'
  },
  {
    icon: Shield,
    title: 'Privacy controls',
    desc: 'Decide who sees what. Share publicly, privately, or with specific groups.'
  }
];

export default function Features() {
  return (
    <section id="features" className="relative mx-auto max-w-7xl px-6 py-20">
      <div className="mx-auto max-w-2xl text-center">
        <h2 className="font-display text-3xl font-semibold text-slate-900 md:text-4xl">
          Everything you need to tell a clearer story
        </h2>
        <p className="mt-3 text-slate-600">
          Clean design, smart structure, and all the essentials to help your work speak for itself.
        </p>
      </div>

      <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {features.map((f) => (
          <div
            key={f.title}
            className="group rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200 transition hover:shadow-md"
          >
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-slate-900 text-white shadow-md">
              <f.icon className="h-6 w-6" />
            </div>
            <h3 className="mt-5 text-lg font-semibold text-slate-900">{f.title}</h3>
            <p className="mt-2 text-sm text-slate-600">{f.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
