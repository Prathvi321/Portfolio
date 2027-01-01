import React from 'react';

const LeadershipCommunication = () => {
  return (
    <section
      id="leadership-communication"
      aria-labelledby="leadership-title"
      className="bg-transparent px-4 py-16 text-white sm:px-8 lg:px-12 lg:py-24"
    >
      <div className="mx-auto w-full max-w-[1700px]">
        <h2 id="leadership-title" className="mb-8 text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
          My <span className="text-blue-400">Impact</span>
        </h2>

        <div className="grid gap-7 lg:grid-cols-2 lg:gap-12">
          <article className="glass-panel flex flex-col justify-center rounded-2xl border border-blue-400/25 bg-[radial-gradient(ellipse_at_top_right,rgba(37,99,235,0.24),transparent_75%)] p-6 sm:p-8">
            <div className="flex items-center justify-between gap-4">
              <p className="text-4xl font-extrabold tracking-tight text-blue-400 sm:text-5xl">1st place</p>
              <svg aria-hidden="true" className="h-14 w-14 shrink-0 text-blue-400" viewBox="0 0 56 56" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M15 9h26v11c0 10-6 16-13 16s-13-6-13-16V9ZM15 13H8v4c0 6 4 10 9 10m24-14h7v4c0 6-4 10-9 10M28 36v5c0 4-3 6-8 6h16c-5 0-8-2-8-6" />
                <path fill="currentColor" stroke="none" d="m28 14 2.4 4.8 5.3.8-3.8 3.7.9 5.3-4.8-2.5-4.8 2.5.9-5.3-3.8-3.7 5.3-.8Z" />
              </svg>
            </div>
            <h3 className="mt-4 text-xl font-semibold sm:text-2xl">University Hackathon</h3>
            <p className="mt-2 max-w-[60ch] text-base leading-relaxed text-slate-300">
              Led a team of four that built a traffic management prototype using AI and IoT in 48 hours.
            </p>
          </article>

          <div className="glass-panel flex flex-col justify-center rounded-2xl p-6 sm:p-8">
            <article className="flex items-start gap-4 border-b border-white/[0.15] pb-6">
              <svg aria-hidden="true" className="mt-1 h-6 w-6 shrink-0 text-blue-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z" />
                <path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z" />
                <path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0" />
                <path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5" />
              </svg>
              <div>
                <h3 className="text-xl font-semibold">Founder, Sagar Sync</h3>
                <p className="mt-2 max-w-[60ch] text-base leading-relaxed text-slate-300">
                  Built a student-led digital agency with friends—pitching local shops and businesses on websites, branding, reels production, and workflow automation.
                </p>
              </div>
            </article>

            <article className="flex items-start gap-4 pt-6">
              <svg aria-hidden="true" className="mt-1 h-6 w-6 shrink-0 text-blue-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <ellipse cx="12" cy="5" rx="9" ry="3" />
                <path d="M3 5v14a9 3 0 0 0 18 0V5" />
                <path d="M3 12a9 3 0 0 0 18 0" />
              </svg>
              <div>
                <h3 className="text-xl font-semibold">Open-Source CAD &amp; Physics Datasets</h3>
                <p className="mt-2 max-w-[60ch] text-base leading-relaxed text-slate-300">
                  Created and published the Mechanical Intelligence &amp; Tools CAD Datasets on GitHub and Hugging Face—combining B-Rep geometry, verified kinematics, and material science for AI and robotics.
                </p>
              </div>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
};

export default LeadershipCommunication;
