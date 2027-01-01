import React, { useState, useEffect, useRef } from "react";
import "../project-modal.css";

const TechnicalProwess = () => {
  const [selectedCert, setSelectedCert] = useState(null);
  const [selectedProject, setSelectedProject] = useState(null);
  const [isModalVideoMuted, setIsModalVideoMuted] = useState(false);
  const [hasModalVideoFinished, setHasModalVideoFinished] = useState(false);
  const [activeSlideIndex, setActiveSlideIndex] = useState(0);
  const [isDatasetsOpen, setIsDatasetsOpen] = useState(false);
  const [isHoveringSlider, setIsHoveringSlider] = useState(false);
  const sliderRef = useRef(null);

  // Reset modal video audio & slide state each time a project modal is opened
  useEffect(() => {
    if (selectedProject) {
      setIsModalVideoMuted(false);
      setHasModalVideoFinished(false);
      setActiveSlideIndex(0);
      setIsDatasetsOpen(false);
    }
  }, [selectedProject]);

  // Stop/mute video sound when user scrolls to an image slide
  useEffect(() => {
    if (!selectedProject || !sliderRef.current) return;
    const videos = sliderRef.current.querySelectorAll('video');
    const currentMedia = selectedProject.media[activeSlideIndex];

    if (currentMedia?.type !== 'video') {
      videos.forEach((v) => {
        v.muted = true;
        v.pause();
      });
    } else {
      videos.forEach((v) => {
        v.muted = isModalVideoMuted;
        v.play().catch(() => {});
      });
    }
  }, [activeSlideIndex, selectedProject, isModalVideoMuted]);

  // Lock body scroll when any modal is open
  useEffect(() => {
    if (selectedProject || selectedCert) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [selectedProject, selectedCert]);

  // Handle horizontal scrolling cleanly for the slider
  useEffect(() => {
    const slider = sliderRef.current;
    if (!slider) return;

    const handleWheel = (e) => {
      if (e.deltaY !== 0) {
        e.preventDefault();
        slider.scrollLeft += e.deltaY;
      }
    };

    slider.addEventListener('wheel', handleWheel, { passive: false });
    return () => slider.removeEventListener('wheel', handleWheel);
  }, [selectedProject]);

  const scrollSlider = (direction) => {
    if (sliderRef.current) {
      const slider = sliderRef.current;
      const scrollAmount = slider.clientWidth;

      if (direction === 1 && slider.scrollLeft + slider.clientWidth >= slider.scrollWidth - 10) {
        slider.scrollTo({ left: 0, behavior: 'smooth' });
      } else if (direction === -1 && slider.scrollLeft <= 10) {
        slider.scrollTo({ left: slider.scrollWidth, behavior: 'smooth' });
      } else {
        slider.scrollBy({ left: direction * scrollAmount, behavior: 'smooth' });
      }
    }
  };

  // Auto-scroll effect (paused on video slide until the video finishes playing)
  useEffect(() => {
    if (!selectedProject || selectedProject.media.length <= 1 || isHoveringSlider) return;

    const currentMedia = selectedProject.media[activeSlideIndex];
    if (currentMedia?.type === 'video' && !hasModalVideoFinished) return;

    const intervalId = setInterval(() => {
      scrollSlider(1);
    }, 3000);

    return () => clearInterval(intervalId);
  }, [selectedProject, isHoveringSlider, activeSlideIndex, hasModalVideoFinished]);

  const projects = [
    {
      id: 1,
      title: "Personal Portfolio Website",
      category: "Web Development",
      tech: ["React", "Tailwind CSS", "JavaScript"],
      description: "A responsive and dynamic portfolio showcasing diverse skills and projects.",
      github: "https://github.com/Prathvi321/Portfolio",
      demo: "https://polymathportfolio.netlify.app/",
      media: [
        { type: "image", url: "/assets/projects/portfolio/portfolio-preview.webp" },
        { type: "image", url: "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=800&q=80" }
      ],
      details: {
        whatIDid: "Designed and developed a complete personal portfolio using React and Tailwind CSS from scratch.",
        approach: "Focused on a clean, modern glassmorphism aesthetic with smooth scroll animations to create a premium feel.",
        vision: "To build a digital resume that not only lists my skills but actively demonstrates my front-end capabilities.",
        problemSolved: "Created a centralized hub for all my projects, certifications, and contact info, making it easy for recruiters to evaluate my profile."
      }
    },
    {
      id: 2,
      title: "CodeHub: A Learning Platform",
      category: "Web Development",
      tech: ["React", "Tailwind CSS", "JavaScript"],
      description: "A comprehensive learning platform designed to take coders from beginner to pro.",
      github: "https://github.com/Prathvi321/CodeHub",
      demo: "https://codehub321.netlify.app",
      media: [
        { type: "video", url: "/assets/projects/codehub/codehub-launch.webm" },
        { type: "image", url: "/assets/projects/codehub/codehub-01.webp" },
        { type: "image", url: "/assets/projects/codehub/codehub-02.webp" },
        { type: "image", url: "/assets/projects/codehub/codehub-03.webp" },
        { type: "image", url: "/assets/projects/codehub/codehub-04.webp" },
        { type: "image", url: "/assets/projects/codehub/codehub-05.webp" }
      ],
      details: {
        whatIDid: "Built a fully functional e-learning platform frontend with course catalog, video player, and user dashboard.",
        approach: "Utilized React Router for seamless navigation and a state management system to track user progress.",
        vision: "To democratize coding education by providing an accessible, intuitive platform for learners of all levels.",
        problemSolved: "Solved the problem of scattered learning resources by aggregating tutorials, exercises, and progress tracking in one place."
      }
    },
    {
      id: 3,
      title: "Git Bridge: Tool to use Git",
      category: "Python (DSA)",
      tech: ["Python", "tkinter", "Git", "Automation"],
      description: "This Application offers a visual, intuitive interface for GitHub, eliminating the need for complex Git commands.",
      github: "https://github.com/Prathvi321/Git-Bridge",
      demo: "https://gitbridge.netlify.app/",
      media: [
        { type: "video", url: "/assets/projects/git-bridge/git-bridge-demo.webm" },
        { type: "image", url: "https://images.unsplash.com/photo-1618401471353-b98afee0b2eb?auto=format&fit=crop&w=800&q=80" }
      ],
      details: {
        whatIDid: "Developed a desktop GUI application using Python and Tkinter that acts as a wrapper around Git CLI commands.",
        approach: "Automated the execution of shell commands through Python's subprocess module, parsing the output into a user-friendly interface.",
        vision: "To lower the barrier to entry for version control, helping beginners use Git without the steep command-line learning curve.",
        problemSolved: "Eliminated the friction of memorizing Git commands for simple tasks like committing, pushing, and pulling, reducing workflow errors."
      }
    },
    {
      id: 4,
      title: "HVEV - Client Production Website",
      category: "Web Development",
      tech: ["React", "Vercel", "Google Apps Script", "Resend", "Git"],
      description: "A real-world production website built and deployed for a client running at almost ₹0 cost using modern integrations.",
      github: "https://github.com/KISAAN-MITRA/KISAAN-MITRA-",
      demo: "https://www.hvev.in",
      media: [
        { type: "image", url: "/assets/projects/hvev/hvev-01.webp" },
        { type: "image", url: "/assets/projects/hvev/hvev-02.webp" },
        { type: "image", url: "/assets/projects/hvev/hvev-03.webp" },
        { type: "image", url: "/assets/projects/hvev/hvev-04.webp" },
        { type: "image", url: "/assets/projects/hvev/hvev-05.webp" },
        { type: "image", url: "/assets/projects/hvev/hvev-06.webp" },
        { type: "image", url: "/assets/projects/hvev/hvev-07.webp" }
      ],
      details: {
        whatIDid: "Collaborated on the frontend initially, then took full ownership of the backend logic, automated email responses, and deployment. Managed the complete GitHub workflow and connected the custom domain.",
        approach: "The interesting challenge was the client's constraint: they wanted everything to run at minimal to zero cost. I architected a system using free tiers of modern serverless tools instead of traditional paid hosting.",
        vision: "To deliver a highly functional, scalable, and professional website without the overhead of monthly database and hosting subscriptions, focusing on real-world constraints.",
        problemSolved: "Used Google Sheets + Apps Script as a lightweight, zero-cost database. Managed user form data efficiently and switched from Zapier to the Resend API for a more scalable, free email automation solution."
      }
    },
    {
      id: 5,
      title: "Utility Box: AI-Powered Multi-Tool",
      category: "Web Development",
      tech: ["React", "Gemini API", "remove.bg API", "JavaScript"],
      description: "A multi-utility AI-powered platform integrating multiple APIs — combining intelligent responses, background removal, and more in one place.",
      github: "https://github.com/Prathvi321/Utility-Box",
      demo: "https://utilityboxy.netlify.app",
      media: [
        { type: "video", url: "/assets/projects/utility-box/utility-box-launch.webm" },
        { type: "image", url: "/assets/projects/utility-box/utility-box-01.webp" },
        { type: "image", url: "/assets/projects/utility-box/utility-box-02.webp" },
        { type: "image", url: "/assets/projects/utility-box/utility-box-03.webp" },
        { type: "image", url: "/assets/projects/utility-box/utility-box-04.webp" },
        { type: "image", url: "/assets/projects/utility-box/utility-box-05.webp" },
        { type: "image", url: "/assets/projects/utility-box/utility-box-06.webp" }
      ],
      details: {
        whatIDid: "Built a multi-utility AI-powered tool by integrating Gemini API for intelligent responses and remove.bg API for background removal, combining different features into a single cohesive platform.",
        approach: "Started as an experiment with AI tools but evolved into a real engineering challenge. Debugged AI-generated errors, refactored and optimized code, handled API failures and edge cases, and made everything work together smoothly.",
        vision: "To move beyond just 'using AI' to actually engineering with AI — understanding how to build reliable systems that leverage AI capabilities while handling the real-world complexity AI alone can't solve.",
        problemSolved: "AI can generate code, but it doesn't always work correctly. This project tackled the gap between AI-generated output and production-ready software by debugging, refactoring, and building robust error handling around multiple API integrations."
      }
    },
    {
      id: 6,
      title: "DriftGuard",
      category: "Machine Learning (MLOps)",
      tech: ["Python", "Pandas", "SciPy", "MLOps", "Pytest"],
      description: "Automated data validation and drift detection framework for machine learning pipelines.",
      github: "https://github.com/Prathvi321/drift-guard",
      demo: "https://pypi.org/project/driftguard-prathvi/",
      media: [
        { type: "image", url: "/assets/projects/drift-guard/drift-guard-01.webp" },
        { type: "image", url: "/assets/projects/drift-guard/drift-guard-02.webp" },
        { type: "image", url: "/assets/projects/drift-guard/drift-guard-03.webp" },
        { type: "image", url: "/assets/projects/drift-guard/drift-guard-04.webp" }
      ],
      details: {
        whatIDid: "Built DriftGuard, an open-source Python library for automated data validation and drift detection in machine learning pipelines. The framework compares production datasets against reference training data and identifies schema inconsistencies, missing-value spikes, and statistical distribution shifts.",
        approach: "Designed a modular architecture using Python, Pandas, and SciPy to perform schema validation, null-value analysis, and drift detection through statistical tests such as Kolmogorov-Smirnov and Chi-Square. Implemented a simple developer-friendly API, comprehensive testing, and automated reporting to ensure easy integration into MLOps workflows.",
        vision: "To make production-grade data quality monitoring accessible to students, developers, and organizations by providing a lightweight, open-source alternative to complex and expensive data observability platforms. The goal is to help teams detect data issues before they negatively impact machine learning model performance.",
        problemSolved: "Solved the challenge of unnoticed data quality degradation in machine learning systems by automatically detecting schema changes, missing data anomalies, and distribution drift. DriftGuard enables proactive monitoring, reducing debugging effort and improving the reliability and trustworthiness of deployed ML models."
      }
    },
    {
      id: 7,
      title: "Sagar Sync",
      category: "Web Development",
      tech: ["React", "Tailwind CSS", "Vite", "Netlify Functions", "Gemini API"],
      description: "A premium digital agency platform offering full-stack web solutions and automation services.",
      github: "https://github.com/sagarsync/Sagarsync",
      demo: "https://sagarsync.netlify.app/",
      media: [
        { type: "video", url: "/assets/projects/sagar-sync/sagar-sync-launch.webm" },
        { type: "image", url: "/assets/projects/sagar-sync/sagar-sync-01.webp" },
        { type: "image", url: "/assets/projects/sagar-sync/sagar-sync-02.webp" },
        { type: "image", url: "/assets/projects/sagar-sync/sagar-sync-03.webp" },
        { type: "image", url: "/assets/projects/sagar-sync/sagar-sync-04.webp" },
        { type: "image", url: "/assets/projects/sagar-sync/sagar-sync-05.webp" }
      ],
      details: {
        whatIDid: "Built a fully functional, premium business landing page with service catalogs, multi-tiered pricing frameworks, and distinct interactive team portfolios.",
        approach: "Utilized a responsive, scannable tab-based navigation architecture combined with custom micro-card grid structures to present high-density business metrics cleanly.",
        vision: "To democratize digital transformation for regional enterprises by providing an aggressive, highly confident, and completely accessible 'ultimate fixer' tech agency model.",
        problemSolved: "Solved the problem of tech-execution paralysis for local coaching institutes, shops, and clinics by consolidating web development, media production, branding, and local map optimization under a single, reliable point of contact."
      }
    },
    {
      id: 8,
      title: "Byte & Build Blog",
      category: "Web Development",
      tech: ["Astro", "Tailwind CSS", "Anime.js", "JavaScript"],
      description: "A customizable editorial blogging platform featuring interactive reading tools and fluid animations.",
      github: "https://github.com/Prathvi321/Blog",
      demo: "https://blog-theta-smoky-20.vercel.app",
      media: [
        { type: "image", url: "/assets/projects/byte-and-build-blog/blog-01.webp" },
        { type: "image", url: "/assets/projects/byte-and-build-blog/blog-02.webp" },
        { type: "image", url: "/assets/projects/byte-and-build-blog/blog-03.webp" },
        { type: "image", url: "/assets/projects/byte-and-build-blog/blog-04.webp" },
        { type: "image", url: "/assets/projects/byte-and-build-blog/blog-05.webp" }
      ],
      details: {
        whatIDid: "Built a fully customizable, end-to-end blogging platform frontend featuring an interactive editorial reader, multi-author dashboard, and fluid page transitions.",
        approach: "Utilized Astro for a lightweight, content-focused architecture and integrated Anime.js to create robust, high-performance scroll animations and kinetic typography.",
        vision: "To transform traditional, text-heavy reading into an immersive, living digital magazine that makes community-driven storytelling visually captivating.",
        problemSolved: "Solved the problem of rigid, uninspired blog templates by combining zero-cost open-source hosting with a deeply expressive, motion-first user experience."
      }
    },
    {
      id: 9,
      title: "Raspberry Pi Distance Measurement System",
      category: "IoT & Embedded Systems",
      tech: ["Python", "Raspberry Pi 4", "GPIO", "I2C", "Hardware"],
      description: "A hardware-software integration project measuring physical distance using an ultrasonic sensor and laser alignment.",
      github: null,
      demo: null,
      media: [
        { type: "image", url: "/assets/projects/raspberry-pi-distance/rpi-01.webp" },
        { type: "image", url: "/assets/projects/raspberry-pi-distance/rpi-02.webp" },
        { type: "image", url: "/assets/projects/raspberry-pi-distance/rpi-03.webp" },
        { type: "image", url: "/assets/projects/raspberry-pi-distance/rpi-04.webp" }
      ],
      details: {
        whatIDid: "Built a physical distance measurement system integrating a Raspberry Pi 4 with an ultrasonic sensor, laser alignment module, and an LCD screen.",
        approach: "Utilized Python and GPIO control for low-level sensor communication, implemented timing-based algorithms for distance calculation, and used I2C for efficient display integration.",
        vision: "To bridge the gap between abstract software and the physical world, exploring how code interacts with hardware in real time to lay a foundation for advanced AI, automation, and robotics.",
        problemSolved: "Overcame real-world hardware challenges by implementing software-level filtering to stabilize noisy sensor readings and structured the codebase into reusable modules to handle multi-component debugging."
      }
    },
    {
      id: 10,
      title: "Mechanical Intelligence CAD Dataset",
      category: "AI & CAD Engineering",
      tech: ["Python", "STEP / B-Rep", "GLB / Three.js", "Hugging Face", "React", "SI Physics"],
      description: "A legally clean, multi-modal CAD & Mechanical Intelligence benchmark uniting exact B-Rep geometry, verified SI-unit kinematics, and material science across multi-part industrial assemblies and tools.",
      github: "https://github.com/Prathvi321/Dataset-Website",
      demo: "https://cad-dataset.netlify.app/",
      extraLinks: [
        { label: "Mechanical Dataset (GitHub)", url: "https://github.com/Prathvi321/Dataset" },
        { label: "Mechanical Dataset (Hugging Face)", url: "https://huggingface.co/datasets/Prathvi892/mechanical-cad-dataset" },
        { label: "Tools Dataset (GitHub)", url: "https://github.com/Prathvi321/Tools-Dataset" },
        { label: "Tools Dataset (Hugging Face)", url: "https://huggingface.co/datasets/Prathvi892/tools-cad-dataset" }
      ],
      media: [
        { type: "video", url: "/assets/projects/mechanical-intelligence-cad/cad-dataset-demo.webm" },
        { type: "image", url: "/assets/projects/mechanical-intelligence-cad/cad-dataset-landing.webp" },
        { type: "image", url: "/assets/projects/mechanical-intelligence-cad/cad-dataset-explorer.webp" }
      ],
      details: {
        whatIDid: "Built two original, legally clean CAD & engineering datasets (Mechanical Intelligence CAD Dataset & Tools CAD Dataset) published on GitHub and Hugging Face, alongside a web-based interactive 3D Dataset Explorer.",
        approach: "Structured every machine (10–15 sub-parts each) around the 'Engineering Triad': (1) 3D CAD Geometry (.STEP B-Rep solids, .GLB assemblies, exploded views, depth/segmentation masks), (2) Physics & Kinematics (DoF specs, interaction graphs, Python-verified SI-unit math, MP4 motion validations), and (3) Material Science (grades, Young's modulus, yield strength, density, failure modes, BOMs, and tolerances).",
        vision: "To supply Text-to-CAD AI, Robotics (Isaac Sim / MuJoCo), 3D World Models, and Manufacturing/DFM AI teams with production-grade mechanical intelligence instead of raw scraped meshes.",
        problemSolved: "Raw scraped 3D shapes lack engineering validity, part-to-part mates, and physical context. This project pairs watertight B-Rep assemblies with verified kinematics, material trade-offs, and a live browser GLB/file explorer."
      }
    }
  ];

  const certifications = [
    {
      id: 1,
      title: "C++ Course: Learn the Essentials",
      date: "17 Feb 2026",
      image: "/C++ Course: Learn the Essentials.png",
    },
    {
      id: 2,
      title: "Python and SQL for Data Science",
      date: "14 Feb 2026",
      image: "/assets/certificates/python-sql-data-science.webp",
    },
    {
      id: 3,
      title: "Python Course for Beginners With Certification: Mastering the Essentials",
      date: "11 Dec 2025",
      image: "/Python Course for Beginners With Certification: Mastering the Essentials.png",
    },
    {
      id: 4,
      title: "SQL for Beginners: Learn SQL using MySQL and Database Design Course",
      date: "6 Nov 2025",
      image: "/SQL for Beginners: Learn SQL using MySQL and Database Design Course.png",
    },
  ];

  const technologies = [
    { name: "Python", icon: "/icons/icons8-python.svg" },
    { name: "JavaScript", icon: "/icons/icons8-javascript.svg" },
    { name: "HTML5", icon: "/icons/icons8-html5.svg" },
    { name: "CSS3", icon: "/icons/icons8-css3.svg" },
    { name: "Tailwind", icon: "/icons/icons8-tailwind-css.svg" },
    { name: "React", icon: "/icons/react-2.svg" },
    { name: "Node.js", icon: "/icons/icons8-nodejs.svg" },
    { name: "Linux", icon: "/icons/linux-svgrepo-com.svg" },
    { name: "GitHub", icon: "/icons/icons8-github.svg" },
    { name: "Git", icon: "/icons/icons8-git.svg" },
    { name: "Docker", icon: "/icons/icons8-docker.svg" },
    { name: "Kubernetes", icon: "/icons/icons8-kubernetes.svg" },
    { name: "AWS", icon: "/icons/icons8-aws.svg" },
    { name: "Google Cloud", icon: "/icons/icons8-google-cloud.svg" },
    { name: "MySQL", icon: "/icons/mysql-icon.svg" },
    { name: "MongoDB", icon: "/icons/mongodb-icon.svg" },
    { name: "N8N", icon: "/icons/n8n-color.svg" },
    { name: "Zapier", icon: "/icons/zapier-icon-svgrepo-com.svg" },
    { name: "Blender", icon: "/icons/blender-svgrepo-com.svg" },
    { name: "Unreal", icon: "/icons/icons8-unreal-engine.svg" },
  ];

  return (
    <section
      id="technical-prowess"
      className="py-16 px-4 sm:px-8 lg:px-12 bg-transparent min-h-screen text-slate-100"
    >
      <div className="w-full max-w-[1700px] mx-auto">
        <h2 className="text-4xl font-extrabold text-white mb-12">
          Technical <span className="text-blue-400">Prowess</span>
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* PROJECTS */}
          <div className="lg:col-span-2">
            <div className="glass-panel p-6 rounded-2xl">
              <h3 className="text-xl font-bold text-white mb-6 border-l-4 border-blue-500 pl-3">
                Projects
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {projects.map((project) => (
                  <div
                    key={project.id}
                    onClick={() => setSelectedProject(project)}
                    className="bg-white/[0.04] hover:bg-white/[0.08] rounded-xl border border-white/10 hover:border-blue-400/40 overflow-hidden flex flex-col cursor-pointer hover:shadow-[0_12px_30px_rgba(37,99,235,0.2)] hover:-translate-y-1 transition-all group backdrop-blur-md"
                  >
                    <div className="h-48 bg-black/60 overflow-hidden relative">
                      {project.media[0].type === "video" ? (
                        <video
                          src={project.media[0].url}
                          className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500"
                          preload="metadata"
                          muted
                          loop
                          autoPlay
                          playsInline
                        />
                      ) : (
                        <img
                          src={project.media[0].url}
                          className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500"
                          loading="lazy"
                          decoding="async"
                          alt={project.title}
                        />
                      )}
                      <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors flex items-center justify-center">
                        <span className="opacity-0 group-hover:opacity-100 bg-white/15 backdrop-blur-md border border-white/25 text-white font-bold py-2 px-4 rounded-full transform translate-y-4 group-hover:translate-y-0 transition-all">
                          View Project
                        </span>
                      </div>
                    </div>

                    <div className="p-5">
                      <h4 className="font-bold text-lg text-white">{project.title}</h4>
                      <p className="text-sm text-slate-300 mt-2 line-clamp-2">
                        {project.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* SIDEBAR */}
          <div className="space-y-8">
            {/* TECH STACK */}
            <div className="glass-panel p-6 rounded-2xl">
              <h3 className="text-xl font-bold text-white mb-6 border-l-4 border-blue-500 pl-3">
                Tech Stack
              </h3>

              <div className="flex flex-wrap gap-3">
                {technologies.map((tech) => (
                  <div
                    key={tech.name}
                    className="px-3 py-2 bg-white/[0.06] hover:bg-white/[0.12] border border-white/10 rounded-lg flex items-center gap-2 text-slate-200 text-sm transition"
                  >
                    <img src={tech.icon} className="w-4 h-4" alt="" />
                    {tech.name}
                  </div>
                ))}
              </div>
            </div>

            {/* CERTIFICATIONS */}
            <div className="glass-panel p-6 rounded-2xl">
              <h3 className="text-xl font-bold text-white mb-6 border-l-4 border-blue-500 pl-3">
                Certifications
              </h3>

              {certifications.map((cert) => (
                <div key={cert.id} className="mb-6 flex items-start gap-4">

                  {/* Clickable certificate image → opens modal */}
                  <img
                    src={cert.image}
                    alt="certificate"
                    onClick={() => setSelectedCert(cert)}
                    className="w-12 h-12 object-contain p-1 bg-white/10 rounded-md border border-white/15 cursor-pointer hover:scale-105 transition"
                    onError={(e) => {
                      e.target.onerror = null;
                      e.target.src =
                        "https://placehold.co/50x50/1e293b/f8fafc?text=C";
                    }}
                  />

                  <div>
                    <div className="font-bold text-white">{cert.title}</div>

                    <div className="text-xs text-slate-400">
                      {cert.date}
                    </div>
                  </div>
                </div>
              ))}
            </div>

          </div>
        </div>
      </div>

      {/* ===== CERTIFICATE MODAL ===== */}
      {selectedCert && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md animate-fadeIn p-4"
          onClick={() => setSelectedCert(null)}
        >
          <div
            className="relative glass-panel rounded-xl p-4 max-w-3xl w-full animate-scaleIn"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setSelectedCert(null)}
              className="absolute -top-12 right-0 md:-right-12 md:top-0 w-10 h-10 rounded-full bg-white/15 text-white flex items-center justify-center hover:bg-white/25 transition-colors border border-white/20"
            >
              ✕
            </button>

            <img
              src={selectedCert.image}
              alt={selectedCert.title}
              className="w-full rounded-lg max-h-[80vh] object-contain"
            />

            <div className="mt-4">
              <div className="font-bold text-lg text-white">{selectedCert.title}</div>
              <div className="text-sm text-slate-400">
                {selectedCert.date}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ===== PROJECT MODAL (YouTube-style 2-column layout) ===== */}
      {selectedProject && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-3 md:p-6 animate-fadeIn"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="relative bg-[#070b14]/90 backdrop-blur-2xl border border-white/15 rounded-2xl shadow-[0_24px_80px_rgba(0,0,0,0.85)] max-w-6xl w-full max-h-[90vh] flex flex-col overflow-hidden animate-scaleIn text-slate-100"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              onClick={() => setSelectedProject(null)}
              aria-label="Close modal"
              className="absolute top-3 right-3 z-30 w-9 h-9 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center backdrop-blur-md transition-colors border border-white/20 shadow-md"
            >
              ✕
            </button>

            {/* Scrollable Body */}
            <div className="project-modal-body flex-1 overflow-y-auto p-5 md:p-7 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">

                {/* LEFT COLUMN: 16:9 Media + Headline + Details */}
                <div className="lg:col-span-8 space-y-5">
                  {/* 16:9 Media Slider */}
                  <div
                    className="relative group bg-black aspect-video w-full rounded-xl overflow-hidden shadow-md"
                    onMouseEnter={() => setIsHoveringSlider(true)}
                    onMouseLeave={() => setIsHoveringSlider(false)}
                  >
                    {selectedProject.media.length > 1 && (
                      <>
                        <button
                          onClick={(e) => { e.stopPropagation(); scrollSlider(-1); }}
                          aria-label="Previous media"
                          className="absolute left-3 top-1/2 -translate-y-1/2 z-10 w-9 h-9 bg-black/60 hover:bg-black/85 text-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity backdrop-blur"
                        >
                          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" /></svg>
                        </button>
                        <button
                          onClick={(e) => { e.stopPropagation(); scrollSlider(1); }}
                          aria-label="Next media"
                          className="absolute right-3 top-1/2 -translate-y-1/2 z-10 w-9 h-9 bg-black/60 hover:bg-black/85 text-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity backdrop-blur"
                        >
                          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" /></svg>
                        </button>
                      </>
                    )}
                    <div
                      ref={sliderRef}
                      onScroll={(e) => {
                        const el = e.currentTarget;
                        if (!el.clientWidth) return;
                        const newIndex = Math.round(el.scrollLeft / el.clientWidth);
                        if (newIndex !== activeSlideIndex) {
                          setActiveSlideIndex(newIndex);
                        }
                      }}
                      className="flex overflow-x-auto snap-x snap-mandatory h-full w-full [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]"
                      style={{ scrollBehavior: 'smooth' }}
                    >
                      {selectedProject.media.map((item, idx) => (
                        <div key={idx} className="w-full h-full flex-shrink-0 snap-center flex items-center justify-center bg-black">
                          {item.type === 'video' ? (
                            <video
                              key={`${selectedProject.id}-${idx}`}
                              src={item.url}
                              className="w-full h-full object-contain bg-black"
                              controls
                              autoPlay
                              muted={isModalVideoMuted}
                              playsInline
                              onEnded={(e) => {
                                setIsModalVideoMuted(true);
                                setHasModalVideoFinished(true);
                                e.currentTarget.muted = true;
                                e.currentTarget.currentTime = 0;
                                e.currentTarget.play().catch(() => {});
                              }}
                            />
                          ) : (
                            <img src={item.url} className="w-full h-full object-contain bg-black" alt={`${selectedProject.title} preview ${idx + 1}`} />
                          )}
                        </div>
                      ))}
                    </div>
                    {selectedProject.media.length > 1 && (
                      <div className="absolute bottom-3 left-0 right-0 flex justify-center gap-1.5 pointer-events-none">
                        {selectedProject.media.map((_, idx) => (
                          <div
                            key={idx}
                            className={`h-2 rounded-full transition-all backdrop-blur-sm ${
                              idx === activeSlideIndex ? 'bg-white w-4' : 'bg-white/50 w-2'
                            }`}
                          />
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Title & Short Headline */}
                  <div className="border-b border-gray-100 pb-4">
                    <h2 className="text-2xl md:text-3xl font-extrabold text-gray-900 leading-tight">
                      {selectedProject.title}
                    </h2>
                    <p className="text-gray-600 text-sm md:text-base mt-2 leading-relaxed">
                      {selectedProject.description}
                    </p>
                  </div>

                  {/* Project Details */}
                  {selectedProject.details && (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm text-gray-700 leading-relaxed">
                      <div className="bg-gray-50 p-4 rounded-xl border border-gray-100">
                        <h4 className="font-bold text-gray-900 mb-1.5 flex items-center gap-2">
                          <span className="w-2 h-2 rounded-full bg-blue-600"></span> What I Did
                        </h4>
                        <p>{selectedProject.details.whatIDid}</p>
                      </div>
                      <div className="bg-gray-50 p-4 rounded-xl border border-gray-100">
                        <h4 className="font-bold text-gray-900 mb-1.5 flex items-center gap-2">
                          <span className="w-2 h-2 rounded-full bg-purple-600"></span> My Approach
                        </h4>
                        <p>{selectedProject.details.approach}</p>
                      </div>
                      <div className="bg-gray-50 p-4 rounded-xl border border-gray-100">
                        <h4 className="font-bold text-gray-900 mb-1.5 flex items-center gap-2">
                          <span className="w-2 h-2 rounded-full bg-green-600"></span> Vision Behind It
                        </h4>
                        <p>{selectedProject.details.vision}</p>
                      </div>
                      <div className="bg-gray-50 p-4 rounded-xl border border-gray-100">
                        <h4 className="font-bold text-gray-900 mb-1.5 flex items-center gap-2">
                          <span className="w-2 h-2 rounded-full bg-red-600"></span> Problem Solved
                        </h4>
                        <p>{selectedProject.details.problemSolved}</p>
                      </div>
                    </div>
                  )}
                </div>

                {/* RIGHT SIDEBAR: Links with Platform Logos + Technologies Used */}
                <div className="lg:col-span-4 space-y-5 lg:sticky lg:top-0 pr-1">
                  {/* Project Links Card */}
                  <div className="bg-gray-50 p-4 rounded-xl border border-gray-200">
                    <h3 className="text-xs font-bold uppercase tracking-wider text-gray-500 mb-3">
                      Project Links
                    </h3>
                    <div className="space-y-2.5">
                      {selectedProject.demo && (
                        <a
                          href={selectedProject.demo}
                          target="_blank"
                          rel="noreferrer"
                          className="flex items-center gap-3 w-full px-4 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-semibold text-sm transition shadow-sm"
                        >
                          {selectedProject.demo.includes('pypi.org') ? (
                            <svg className="w-5 h-5 flex-shrink-0" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2L3 7v10l9 5 9-5V7l-9-5zm0 2.18L18.82 8 12 11.82 5.18 8 12 4.18zM5 9.68l6 3.33v6.81l-6-3.33V9.68zm8 10.14v-6.81l6-3.33v6.81l-6 3.33z"/></svg>
                          ) : (
                            <svg className="w-5 h-5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" /></svg>
                          )}
                          <span className="truncate flex-1">{selectedProject.demo.includes('pypi.org') ? 'PyPI Package' : 'Live Demo'}</span>
                          <svg className="w-4 h-4 opacity-80 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" /></svg>
                        </a>
                      )}

                      {selectedProject.github && (
                        <a
                          href={selectedProject.github}
                          target="_blank"
                          rel="noreferrer"
                          className="flex items-center gap-3 w-full px-4 py-2.5 bg-gray-900 hover:bg-gray-800 text-white rounded-xl font-semibold text-sm transition shadow-sm"
                        >
                          <svg className="w-5 h-5 flex-shrink-0" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd" /></svg>
                          <span className="truncate flex-1">GitHub</span>
                          <svg className="w-4 h-4 opacity-80 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" /></svg>
                        </a>
                      )}

                      {selectedProject.extraLinks && selectedProject.extraLinks.length > 0 && (
                        <div className="pm-dropdown-wrap">
                          <button
                            type="button"
                            onClick={() => setIsDatasetsOpen((prev) => !prev)}
                            className="pm-dropdown-btn"
                            aria-expanded={isDatasetsOpen}
                          >
                            <svg className="w-4 h-4 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4" /></svg>
                            <span>Datasets ({selectedProject.extraLinks.length})</span>
                            <svg className={`w-4 h-4 transition-transform duration-200 ${isDatasetsOpen ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" /></svg>
                          </button>

                          {isDatasetsOpen && (
                            <div className="pm-dropdown-menu">
                              {selectedProject.extraLinks.map((link) => {
                                const isGithub = link.url.includes('github.com');
                                const isHF = link.url.includes('huggingface.co');
                                return (
                                  <a
                                    key={link.url}
                                    href={link.url}
                                    target="_blank"
                                    rel="noreferrer"
                                    onClick={() => setIsDatasetsOpen(false)}
                                  >
                                    {isGithub ? (
                                      <svg className="w-4 h-4 flex-shrink-0 text-gray-900" fill="currentColor" viewBox="0 0 24 24"><path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd" /></svg>
                                    ) : isHF ? (
                                      <span className="text-base leading-none flex-shrink-0" aria-hidden="true">🤗</span>
                                    ) : (
                                      <svg className="w-4 h-4 flex-shrink-0 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" /></svg>
                                    )}
                                    <span className="truncate flex-1">{link.label}</span>
                                    <svg className="w-3.5 h-3.5 opacity-50 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" /></svg>
                                  </a>
                                );
                              })}
                            </div>
                          )}
                        </div>
                      )}

                      {!selectedProject.demo && !selectedProject.github && (!selectedProject.extraLinks || selectedProject.extraLinks.length === 0) && (
                        <p className="text-xs text-gray-500 italic">No external links available for this hardware project.</p>
                      )}
                    </div>
                  </div>

                  {/* Technologies Used Card */}
                  <div className="bg-gray-50 p-4 rounded-xl border border-gray-200">
                    <h3 className="text-xs font-bold uppercase tracking-wider text-gray-500 mb-3">
                      Technologies Used
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {selectedProject.tech.map(t => (
                        <span key={t} className="px-3 py-1 bg-white text-blue-700 text-xs font-bold rounded-full border border-blue-200 shadow-sm">
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default TechnicalProwess;
