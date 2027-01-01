import React from 'react';

const AboutMe = () => {
  return (
    <section
      id="about-me"
      className="py-24 px-4 sm:px-8 lg:px-12 bg-transparent text-slate-100 min-h-screen flex items-center"
    >
      <div className="w-full max-w-[1600px] mx-auto">

        {/* HEADING */}
        <h2 className="text-4xl md:text-5xl font-extrabold text-white text-center mb-10">
          Beyond the Code: <span className="text-blue-400">My Journey</span>
        </h2>

        {/* ===== MOBILE LAYOUT (below md): stacked, image on top ===== */}
        <div className="block md:hidden">
          <div className="flex justify-center mb-[-40px] relative z-20">
            <img
              src="/assets/profile/about-me.webp"
              alt="Prathvi Singh Thakur"
              className="w-[260px] object-contain drop-shadow-[0_10px_30px_rgba(0,0,0,0.8)]"
            />
          </div>
          <div
            className="
              glass-panel
              rounded-[2rem]
              relative
              z-10
              pt-12 pb-10 px-6
            "
          >
            <div className="text-base leading-relaxed text-slate-300">
              <p className="mb-5">
                As a B.Tech (Information Technology) graduate from{" "}
                <span className="font-semibold text-blue-400">RGPV Bhopal</span>,
                complemented by a DCA from{" "}
                <span className="font-semibold text-blue-400">Makhanlal Chaturvedi University</span>,
                and a foundational education from{" "}
                <span className="font-semibold text-blue-400">Kendriya Vidyalaya Sagar</span>,
                my journey has been defined by a relentless pursuit of knowledge.
              </p>
              <p className="mb-5">
                My core technical interests span across{" "}
                <span className="font-semibold text-blue-400">Python with deep DSA expertise</span>,
                robust <span className="font-semibold text-blue-400">Web Development</span>,
                efficient <span className="font-semibold text-blue-400">DevOps</span>,
                cutting-edge <span className="font-semibold text-blue-400">AI/ML</span>,
                and immersive <span className="font-semibold text-blue-400">Game Development</span>.
              </p>
              <p>
                My technical acumen is further amplified by strong{" "}
                <span className="font-semibold text-blue-400">communication skills</span>{" "}
                and proven{" "}
                <span className="font-semibold text-blue-400">leadership abilities</span>.
              </p>
            </div>
          </div>
        </div>

        {/* ===== DESKTOP LAYOUT (md+): overlay effect ===== */}
        <div className="hidden md:block">
          <div className="relative pt-36 lg:pt-44">

            {/* CARD */}
            <div
              className="
                glass-panel
                rounded-[2rem]
                relative
                z-10
              "
              style={{
                marginLeft: '150px',
                paddingTop: '56px',
                paddingBottom: '56px',
                paddingLeft: '48px',
                paddingRight: '48px',
              }}
            >
              <div className="text-lg leading-relaxed text-slate-300">
                <p className="mb-5">
                  As a B.Tech (Information Technology) graduate from{" "}
                  <span className="font-semibold text-blue-400">RGPV Bhopal</span>,
                  complemented by a DCA from{" "}
                  <span className="font-semibold text-blue-400">Makhanlal Chaturvedi University</span>,
                  and a foundational education from{" "}
                  <span className="font-semibold text-blue-400">Kendriya Vidyalaya Sagar</span>,
                  my journey has been defined by a relentless pursuit of knowledge.
                </p>
                <p className="mb-5">
                  My core technical interests span across{" "}
                  <span className="font-semibold text-blue-400">Python with deep DSA expertise</span>,
                  robust <span className="font-semibold text-blue-400">Web Development</span>,
                  efficient <span className="font-semibold text-blue-400">DevOps</span>,
                  cutting-edge <span className="font-semibold text-blue-400">AI/ML</span>,
                  and immersive <span className="font-semibold text-blue-400">Game Development</span>.
                </p>
                <p>
                  My technical acumen is further amplified by strong{" "}
                  <span className="font-semibold text-blue-400">communication skills</span>{" "}
                  and proven{" "}
                  <span className="font-semibold text-blue-400">leadership abilities</span>.
                </p>
              </div>
            </div>

            {/* IMAGE — overlay */}
            <div
              className="
                absolute
                bottom-0
                left-0
                z-20
                pointer-events-none
              "
              style={{ marginBottom: '20px' }}
            >
              <img
                src="/assets/profile/about-me.webp"
                alt="Prathvi Singh Thakur"
                className="
                  md:w-[380px]
                  lg:w-[440px]
                  object-contain
                "
              />
            </div>

          </div>
        </div>

      </div>
    </section>
  );
};

export default AboutMe;