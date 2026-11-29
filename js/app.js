const { useState, useEffect, useRef } = React;

// Clean SVGs
const Icons = {
  github: React.createElement("svg", { className: "w-4 h-4 fill-current", viewBox: "0 0 24 24" },
    React.createElement("path", { d: "M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" })
  ),
  linkedin: React.createElement("svg", { className: "w-4 h-4 fill-current", viewBox: "0 0 24 24" },
    React.createElement("path", { d: "M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" })
  ),
  mail: React.createElement("svg", { className: "w-4 h-4 fill-none stroke-current stroke-2", viewBox: "0 0 24 24" },
    React.createElement("path", { strokeLinecap: "round", strokeLinejoin: "round", d: "M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" })
  ),
  terminal: React.createElement("svg", { className: "w-4 h-4 fill-none stroke-current stroke-2", viewBox: "0 0 24 24" },
    React.createElement("path", { strokeLinecap: "round", strokeLinejoin: "round", d: "M4 17l6-6-6-6m8 14h8" })
  ),
  arrowUpRight: React.createElement("svg", { className: "w-3.5 h-3.5 fill-none stroke-current stroke-2", viewBox: "0 0 24 24" },
    React.createElement("path", { strokeLinecap: "round", strokeLinejoin: "round", d: "M7 17L17 7m0 0H7m10 0v10" })
  ),
  swords: React.createElement("svg", { className: "w-4 h-4 fill-none stroke-current stroke-2", viewBox: "0 0 24 24" },
    React.createElement("path", { strokeLinecap: "round", strokeLinejoin: "round", d: "M14.5 4.5l5 5m-15 15l4-4m0 0l-2-2 2-2 2 2 4-4 2 2-2 2 2 2-4 4m-4-4l-4 4M4.5 4.5l15 15" })
  ),
  folder: React.createElement("svg", { className: "w-4 h-4 fill-none stroke-current stroke-2", viewBox: "0 0 24 24" },
    React.createElement("path", { strokeLinecap: "round", strokeLinejoin: "round", d: "M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-6l-2-2H5a2 2 0 00-2 2z" })
  ),
  scroll: React.createElement("svg", { className: "w-4 h-4 fill-none stroke-current stroke-2", viewBox: "0 0 24 24" },
    React.createElement("path", { strokeLinecap: "round", strokeLinejoin: "round", d: "M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" })
  ),
  activity: React.createElement("svg", { className: "w-4 h-4 fill-none stroke-current stroke-2", viewBox: "0 0 24 24" },
    React.createElement("path", { strokeLinecap: "round", strokeLinejoin: "round", d: "M13 10V3L4 14h7v7l9-11h-7z" })
  ),
  user: React.createElement("svg", { className: "w-4 h-4 fill-none stroke-current stroke-2", viewBox: "0 0 24 24" },
    React.createElement("path", { strokeLinecap: "round", strokeLinejoin: "round", d: "M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" })
  ),
  speaker: React.createElement("svg", { className: "w-4 h-4 fill-none stroke-current stroke-2", viewBox: "0 0 24 24" },
    React.createElement("path", { strokeLinecap: "round", strokeLinejoin: "round", d: "M15.536 8.464a5 5 0 010 7.072m2.828-9.9a9 9 0 010 12.728M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z" })
  ),
  speakerMute: React.createElement("svg", { className: "w-4 h-4 fill-none stroke-current stroke-2", viewBox: "0 0 24 24" },
    React.createElement("path", { strokeLinecap: "round", strokeLinejoin: "round", d: "M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15zm11.414-4l4 4m0-4l-4 4" })
  ),
  spark: React.createElement("svg", { className: "w-3.5 h-3.5 fill-current", viewBox: "0 0 24 24" },
    React.createElement("path", { d: "M12 0l2.5 9.5L24 12l-9.5 2.5L12 24l-2.5-9.5L0 12l9.5-2.5z" })
  ),
  star: React.createElement("svg", { className: "w-3.5 h-3.5 fill-current", viewBox: "0 0 24 24" },
    React.createElement("path", { d: "M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" })
  ),
  close: React.createElement("svg", { className: "w-3.5 h-3.5 fill-none stroke-current stroke-2", viewBox: "0 0 24 24" },
    React.createElement("path", { strokeLinecap: "round", strokeLinejoin: "round", d: "M6 18L18 6M6 6l12 12" })
  ),
  check: React.createElement("svg", { className: "w-3.5 h-3.5 fill-none stroke-current stroke-2", viewBox: "0 0 24 24" },
    React.createElement("path", { strokeLinecap: "round", strokeLinejoin: "round", d: "M5 13l4 4L19 7" })
  )
};

// Minimalist Top Pill Navigation
function Navbar() {
  const [activeHash, setActiveHash] = useState('#hero');
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNavClick = (e, href) => {
    e.preventDefault();
    setActiveHash(href);
    setMobileOpen(false);
    if (typeof triggerInkTransition === 'function') {
      triggerInkTransition(href, e.clientX, e.clientY);
    } else {
      const el = document.querySelector(href);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const navItems = [
    { href: "#terminal", label: "Ghost OS" },
    { href: "#duel-section", label: "Duel", isDuel: true },
    { href: "#skills", label: "Arsenal" },
    { href: "#projects", label: "Projects" },
    { href: "#opensource", label: "Open Source" },
    { href: "#leetcode", label: "LeetCode" }
  ];

  return React.createElement("header", {
    className: "fixed top-3 sm:top-4 left-1/2 -translate-x-1/2 z-50 w-[94%] max-w-6xl mx-auto"
  },
    // Sumi-e Washi Scroll Header Bar
    React.createElement("div", {
      className: "relative flex items-center justify-between gap-3 bg-[#F3EFE4]/95 backdrop-blur-md border border-[#1E1D1B]/20 border-b-2 border-b-[#1E1D1B]/35 px-4 sm:px-6 py-2.5 rounded-2xl shadow-[0_10px_30px_rgba(30,29,27,0.12)]"
    },
      // Subtle top Sumi-e ink brush accent line
      React.createElement("div", {
        className: "pointer-events-none absolute inset-x-4 top-0 h-[2px] bg-gradient-to-r from-transparent via-[#A52A2A]/45 to-transparent"
      }),

      // Brand Identity + Vermilion Seal (Always single-line)
      React.createElement("a", {
        href: "#hero",
        onClick: (e) => handleNavClick(e, '#hero'),
        className: "flex items-center gap-2.5 font-display font-bold text-sm sm:text-base tracking-wide text-[#1E1D1B] whitespace-nowrap shrink-0 cursor-pointer"
      },
        React.createElement("span", { className: "hanko-seal w-6 h-6 rounded-sm text-[11px] shrink-0" }, "印"),
        React.createElement("span", null, "Kaushal Dahal")
      ),

      // Desktop Navigation Links (Hidden on < lg so zero overflow; all whitespace-nowrap)
      React.createElement("nav", {
        className: "hidden lg:flex items-center gap-5 text-xs font-medium text-[#5C5850]"
      },
        navItems.map((item) =>
          React.createElement("a", {
            key: item.href,
            href: item.href,
            onClick: (e) => handleNavClick(e, item.href),
            className: `nav-brush-link whitespace-nowrap hover:text-[#1E1D1B] transition-colors flex items-center gap-1.5 ${
              item.isDuel ? 'font-semibold text-[#1E1D1B] hover:text-[#A52A2A]' : ''
            } ${activeHash === item.href ? 'is-active text-[#1E1D1B]' : ''}`
          },
            item.isDuel && Icons.swords,
            React.createElement("span", null, item.label)
          )
        )
      ),

      // Right Actions + Mobile Menu Button
      React.createElement("div", { className: "flex items-center gap-2 sm:gap-2.5 shrink-0" },
        React.createElement("button", {
          onClick: triggerVisualSlash,
          className: "sumie-btn bg-[#1E1D1B]/5 hover:bg-[#1E1D1B] border border-[#1E1D1B]/20 text-[#1E1D1B] hover:text-[#F3EFE4] px-3 py-1.5 rounded-xl text-xs transition-colors flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
        },
          React.createElement("span", { className: "flex items-center" }, Icons.swords),
          React.createElement("span", { className: "font-mono font-medium hidden sm:inline" }, "Strike")
        ),
        React.createElement("a", {
          href: "mailto:kaushaldahal1122@gmail.com",
          className: "sumie-btn hidden md:inline-flex items-center bg-[#A52A2A] hover:bg-[#872020] text-[#F3EFE4] font-medium px-4 py-1.5 rounded-xl text-xs transition-colors whitespace-nowrap border border-[#1E1D1B]/15 shadow-sm"
        }, "Get in Touch"),
        // Mobile Hamburger Toggle (< lg)
        React.createElement("button", {
          onClick: () => setMobileOpen(prev => !prev),
          className: "lg:hidden w-8 h-8 rounded-xl bg-[#1E1D1B]/5 hover:bg-[#1E1D1B]/10 border border-[#1E1D1B]/20 text-[#1E1D1B] flex items-center justify-center cursor-pointer",
          "aria-label": "Toggle Navigation Menu"
        },
          mobileOpen
            ? Icons.close
            : React.createElement("svg", { className: "w-4 h-4 stroke-current fill-none", viewBox: "0 0 24 24", strokeWidth: 2, strokeLinecap: "round" },
                React.createElement("path", { d: "M4 7h16M4 12h16M4 17h16" })
              )
        )
      )
    ),

    // Mobile / Tablet Washi Dropdown Drawer
    mobileOpen && React.createElement("div", {
      className: "lg:hidden mt-2 bg-[#F3EFE4]/95 backdrop-blur-md border border-[#1E1D1B]/20 rounded-2xl p-4 shadow-2xl flex flex-col gap-2"
    },
      navItems.map((item) =>
        React.createElement("a", {
          key: item.href,
          href: item.href,
          onClick: (e) => handleNavClick(e, item.href),
          className: `px-3 py-2 rounded-xl text-sm font-medium flex items-center justify-between transition-colors ${
            activeHash === item.href
              ? 'bg-[#A52A2A]/12 text-[#A52A2A] font-semibold'
              : 'text-[#1E1D1B] hover:bg-[#1E1D1B]/5'
          }`
        },
          React.createElement("span", { className: "flex items-center gap-2" },
            item.isDuel && Icons.swords,
            item.label
          ),
          activeHash === item.href && React.createElement("span", { className: "hanko-seal w-4 h-4 rounded-sm text-[9px]" }, "印")
        )
      ),
      React.createElement("a", {
        href: "mailto:kaushaldahal1122@gmail.com",
        onClick: () => setMobileOpen(false),
        className: "mt-1 sumie-btn w-full text-center bg-[#A52A2A] hover:bg-[#872020] text-[#F3EFE4] font-medium py-2.5 rounded-xl text-xs transition-colors"
      }, "Get in Touch")
    )
  );
}

// Main Hero & Two-Column Profile Dock Section
function HeroSection() {
  const [bgIndex, setBgIndex] = useState(0);

  const heroScenes = [
    {
      id: "torii_moon",
      title: "Torii Moon Samurai",
      src: "assets/pixel/torii_moon_samurai.jpg"
    },
    {
      id: "torii_mist",
      title: "Misty Torii Ronin",
      src: "assets/pixel/torii_mist_ronin.jpg"
    },
    {
      id: "crimson_moon",
      title: "Crimson Moon Pagoda",
      src: "assets/pixel/crimson_moon_pagoda.jpg"
    },
    {
      id: "turquoise_peaks",
      title: "Turquoise Temple Peaks",
      src: "assets/pixel/turquoise_temple_peaks.jpg"
    },
    {
      id: "twilight_citadel",
      title: "Twilit Citadel Panorama",
      src: "assets/pixel/samurai_reveal_footer_pano.png"
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setBgIndex(prev => (prev + 1) % heroScenes.length);
    }, 2500);
    return () => clearInterval(timer);
  }, []);

  return React.createElement("section", {
    id: "hero",
    className: "pt-28 pb-20 px-6 relative z-20 overflow-hidden border-b border-[#1E1D1B]/10"
  },
    // AUTO-CHANGING FULL-HEADER PIXEL ART SAMURAI BACKDROP
    React.createElement("div", { className: "absolute inset-0 z-0 pointer-events-none select-none overflow-hidden" },
      heroScenes.map((scene, idx) =>
        React.createElement("img", {
          key: scene.id,
          src: scene.src,
          alt: scene.title,
          style: { imageRendering: "pixelated" },
          className: `absolute inset-0 w-full h-full object-cover transition-opacity duration-500 ease-in-out ${
            bgIndex === idx ? 'opacity-40 scale-105' : 'opacity-0 scale-100'
          }`
        })
      ),
      // Gradient Scrim for Crisp Typography Legibility
      React.createElement("div", {
        className: "absolute inset-0 bg-gradient-to-b from-[#F3EFE4]/82 via-[#F3EFE4]/68 to-[#F3EFE4]"
      }),
      React.createElement("div", {
        className: "absolute inset-0 bg-gradient-to-r from-[#F3EFE4]/85 via-transparent to-[#F3EFE4]/80"
      })
    ),

    React.createElement("div", { className: "max-w-6xl mx-auto relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start" },

      // LEFT COLUMN: Sticky Profile Identity Card with Auto-Changing Backdrop
      React.createElement("div", {
        className: "lg:col-span-5 sumie-card backdrop-blur-md border border-[#cbbda5]/15 rounded-3xl p-6 sm:p-7 shadow-2xl relative overflow-hidden"
      },
        // Profile Image / Avatar Frame with Auto-Changing Pixel Art Landscape Behind
        React.createElement("div", {
          className: "relative w-full aspect-[4/3] rounded-2xl bg-[#181b26] border border-[#1E1D1B]/15 p-4 flex flex-col items-center justify-center overflow-hidden mb-6 group cursor-pointer"
        },
          // Auto-changing mini backdrop inside card header
          heroScenes.map((scene, idx) =>
            React.createElement("img", {
              key: "card-" + scene.id,
              src: scene.src,
              alt: scene.title,
              style: { imageRendering: "pixelated" },
              className: `absolute inset-0 w-full h-full object-cover transition-opacity duration-500 ${
                bgIndex === idx ? 'opacity-55' : 'opacity-0'
              }`
            })
          ),
          React.createElement("div", { className: "absolute inset-0 bg-gradient-to-t from-[#F3EFE4]/90 via-[#232220]/35 to-black/30 pointer-events-none" }),

          React.createElement("div", {
            className: "relative z-10 w-28 h-28 sm:w-32 sm:h-32 rounded-2xl bg-gradient-to-tr from-[#A52A2A] via-[#872020] to-[#d49a74] p-[2px] shadow-2xl mb-3 overflow-hidden"
          },
            React.createElement("img", {
              src: "assets/jin_ghost_mask.jpg",
              alt: "Kaushal Dahal // The Ghost",
              className: "w-full h-full object-cover rounded-2xl group-hover:scale-110 transition-transform duration-300"
            })
          ),
          React.createElement("div", {
            className: "relative z-10 inline-flex items-center gap-1.5 bg-[#F3EFE4]/90 backdrop-blur-md border border-[#1E1D1B]/20 px-3 py-1 rounded-full text-[11px] font-mono text-[#2B2926]"
          },
            React.createElement("span", { className: "w-2 h-2 rounded-full bg-emerald-400 animate-pulse" }),
            React.createElement("span", null, "Available for Software Roles")
          )
        ),

        // Bio & Identity Details
        React.createElement("div", { className: "text-center mb-6" },
          React.createElement("h2", { className: "font-display text-2xl font-bold text-[#1E1D1B] mb-1 tracking-tight" },
            "Kaushal Dahal"
          ),
          React.createElement("div", { className: "inline-flex items-center gap-1.5 text-xs font-medium text-[#A52A2A] mb-3" },
            React.createElement("span", { className: "flex items-center text-[#A52A2A]" }, Icons.swords),
            React.createElement("span", null, "Software & Systems Engineer • Katana Precision")
          ),
          React.createElement("p", { className: "text-[#5C5850] text-xs sm:text-sm leading-relaxed" },
            "B.Tech Computer Science student at GITAM University (CGPA 8.21). Building reliable backend systems, algorithmic tools, and open-source contributions in Rust, TypeScript, and Python."
          )
        ),

        // Social Icons Dock
        React.createElement("div", { className: "flex items-center justify-center gap-3 pt-5 border-t border-[#1E1D1B]/15" },
          [
            { name: "GitHub", href: "https://github.com/kdahal7", icon: Icons.github },
            { name: "LinkedIn", href: "https://linkedin.com/in/kaushal-dahal-921371293/", icon: Icons.linkedin },
            { name: "LeetCode", href: "https://leetcode.com/u/GV2023006226/", icon: Icons.terminal },
            { name: "Email", href: "mailto:kaushaldahal1122@gmail.com", icon: Icons.mail }
          ].map((item, idx) =>
            React.createElement("a", {
              key: idx,
              href: item.href,
              target: "_blank",
              rel: "noreferrer",
              className: "w-10 h-10 rounded-xl bg-[#1E1D1B]/[0.05] border border-[#1E1D1B]/15 hover:border-[#A52A2A] hover:text-[#A52A2A] text-[#5C5850] flex items-center justify-center transition-colors",
              title: item.name
            }, item.icon)
          )
        )
      ),

      // RIGHT COLUMN: Bold Editorial Typography + Metrics
      React.createElement("div", { className: "lg:col-span-7 flex flex-col justify-between pt-2" },
        React.createElement("div", null,
          React.createElement("div", { className: "flex flex-wrap items-center justify-between gap-3 mb-6" },
            React.createElement("div", { className: "inline-flex items-center gap-2 bg-black/50 backdrop-blur-md border border-[#1E1D1B]/15 px-3.5 py-1.5 rounded-full text-xs font-mono text-[#2B2926]" },
              React.createElement("span", { className: "text-[#A52A2A] flex items-center" }, Icons.star),
              React.createElement("span", null, "15.8k stars Open Source Contributor (Rust & TypeScript)")
            ),
            // Live Auto-Changing Scene Pill
            React.createElement("div", { className: "inline-flex items-center gap-2 bg-black/50 backdrop-blur-md border border-[#1E1D1B]/15 px-3 py-1.5 rounded-full text-[11px] font-mono text-[#d49a74]" },
              React.createElement("span", { className: "w-1.5 h-1.5 rounded-full bg-[#A52A2A] animate-ping" }),
              React.createElement("span", null, heroScenes[bgIndex].title),
              React.createElement("div", { className: "flex gap-1 ml-1" },
                heroScenes.map((_, i) =>
                  React.createElement("button", {
                    key: i,
                    onClick: () => setBgIndex(i),
                    className: `h-1.5 rounded-full transition-all cursor-pointer ${
                      bgIndex === i ? 'w-4 bg-[#A52A2A]' : 'w-1.5 bg-white/30 hover:bg-white/60'
                    }`,
                    title: heroScenes[i].title
                  })
                )
              )
            )
          ),

          // Main Headline with Subtle Background Watermark
          React.createElement("div", { className: "relative mb-6" },
            React.createElement("div", {
              className: "absolute -top-8 left-0 text-7xl sm:text-8xl font-display font-extrabold text-[#1E1D1B]/[0.04] select-none pointer-events-none uppercase tracking-tighter"
            }, "SYSTEMS"),
            React.createElement("h1", {
              className: "font-display text-4xl sm:text-6xl font-black text-[#1E1D1B] tracking-tight leading-[1.1] relative z-10 drop-shadow-lg"
            },
              "SOFTWARE ",
              React.createElement("br"),
              React.createElement("span", { className: "text-[#A52A2A]" }, "ENGINEER"),
              React.createElement("br"),
              "& SYSTEMS."
            )
          ),

          React.createElement("p", { className: "text-[#2B2926] text-sm sm:text-base leading-relaxed mb-8 max-w-xl drop-shadow" },
            "Focused on writing clean code for distributed architectures, low-latency AI retrieval systems, and foundational tools. From solving hook collisions in Rust's ai-memory to deep-sea oceanographic telemetry for the Ministry of Earth Sciences."
          ),

          // Verified Metrics Grid (Clean high-contrast cards)
          React.createElement("div", {
            className: "grid grid-cols-2 sm:grid-cols-4 gap-4 p-5 rounded-2xl sumie-card backdrop-blur-md border border-[#cbbda5]/15 mb-8 shadow-xl"
          },
            [
              { label: "LeetCode Solved", val: "+416" },
              { label: "Repo Stars", val: "15.8k" },
              { label: "Featured Projects", val: "4" },
              { label: "GITAM CGPA", val: "8.21" }
            ].map((stat, idx) =>
              React.createElement("div", { key: idx, className: "flex flex-col" },
                React.createElement("span", { className: "font-display font-bold text-2xl sm:text-3xl text-[#1E1D1B] tracking-tight" },
                  stat.val
                ),
                React.createElement("span", { className: "font-mono text-[11px] text-[#5C5850] uppercase tracking-wider mt-1" },
                  stat.label
                )
              )
            )
          ),

          // Action Buttons
          React.createElement("div", { className: "flex flex-wrap items-center gap-4" },
            React.createElement("a", {
              href: "#projects",
              className: "sumie-btn bg-[#A52A2A] hover:bg-[#872020] text-[#F3EFE4] font-display font-bold text-xs tracking-wider px-6 py-3.5 rounded-xl transition-all shadow-lg flex items-center gap-2"
            },
              React.createElement("span", null, "VIEW PROJECTS"),
              Icons.arrowUpRight
            ),
            React.createElement("a", {
              href: "#terminal",
              className: "sumie-btn bg-[#EAE3D2]/90 backdrop-blur-md hover:bg-[#1E1D1B] border border-[#1E1D1B]/20 text-[#1E1D1B] hover:text-[#F3EFE4] font-mono text-xs px-6 py-3.5 rounded-xl transition-all flex items-center gap-2"
            },
              React.createElement("span", { className: "flex items-center text-[#A52A2A]" }, Icons.swords),
              React.createElement("span", null, "LAUNCH GHOST_OS")
            )
          )
        )
      )
    )
  );
}

// Main Body Auto-Changing Feudal Pixel Showcase (Right below Hero / in Main Body)
function FeudalPixelShowcaseSection() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const scenes = [
    {
      id: "torii_moon",
      title: "Torii Moon Samurai",
      tag: "Feudal Silhouette // Full Moon",
      desc: "Lone samurai standing beneath a sacred Torii gate framed by pine forests, snowy peaks, and a glowing full moon.",
      src: "assets/pixel/torii_moon_samurai.jpg"
    },
    {
      id: "torii_mist",
      title: "Misty Torii Ronin",
      tag: "Monochrome Ink // Forest Gate",
      desc: "Kasa-hat ronin with katana beneath an ancient Torii gate in a misty forest.",
      src: "assets/pixel/torii_mist_ronin.jpg"
    },
    {
      id: "crimson_moon",
      title: "Crimson Moon Pagoda",
      tag: "16-Bit Pixel Art // Feudal Night",
      desc: "Moonlit pagoda village reflecting across tranquil waters beneath a giant crimson full moon.",
      src: "assets/pixel/crimson_moon_pagoda.jpg"
    },
    {
      id: "turquoise_peaks",
      title: "Turquoise Temple Peaks",
      tag: "16-Bit Retro // Alpine Sanctuary",
      desc: "Traditional multi-tiered Japanese sanctuary framed by sakura blossoms and towering snow-capped peaks.",
      src: "assets/pixel/turquoise_temple_peaks.jpg"
    },
    {
      id: "twilight_citadel",
      title: "Twilit Citadel Panorama",
      tag: "Ghost of Tsushima 16-Bit",
      desc: "Kasa-hat ronin overlooking a cliffside pagoda castle across misty twilight waters.",
      src: "assets/pixel/samurai_reveal_footer_pano.png"
    }
  ];

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      setActiveIdx(prev => (prev + 1) % scenes.length);
    }, 2500);
    return () => clearInterval(timer);
  }, [isPaused]);

  const current = scenes[activeIdx];
  const prevSlide = () => setActiveIdx(prev => (prev - 1 + scenes.length) % scenes.length);
  const nextSlide = () => setActiveIdx(prev => (prev + 1) % scenes.length);

  return React.createElement("section", {
    id: "pixel-chronicles",
    className: "py-14 px-4 sm:px-6 max-w-6xl mx-auto relative z-20 select-none"
  },
    React.createElement("div", { className: "flex items-end justify-between gap-4 mb-6" },
      React.createElement("div", null,
        React.createElement("span", { className: "font-mono text-xs text-[#A52A2A] tracking-widest uppercase block mb-1" },
          "FEUDAL CHRONICLES // VISUALS"
        ),
        React.createElement("h2", { className: "font-display text-2xl sm:text-3xl font-extrabold text-[#1E1D1B] tracking-tight" },
          "Feudal Samurai Vistas"
        )
      ),
      React.createElement("div", { className: "flex items-center gap-2" },
        React.createElement("button", {
          onClick: prevSlide,
          className: "w-9 h-9 rounded-full sumie-card border border-[#cbbda5]/15 hover:border-[#A52A2A] text-[#3D3A35] hover:text-[#1E1D1B] flex items-center justify-center transition-colors cursor-pointer font-mono text-sm",
          title: "Previous"
        }, "<"),
        React.createElement("button", {
          onClick: nextSlide,
          className: "w-9 h-9 rounded-full sumie-card border border-[#cbbda5]/15 hover:border-[#A52A2A] text-[#3D3A35] hover:text-[#1E1D1B] flex items-center justify-center transition-colors cursor-pointer font-mono text-sm",
          title: "Next"
        }, ">")
      )
    ),

    // Split Editorial Gallery: Full Uncropped 16:9 Artwork Left + Clean Metadata & Selector Right
    React.createElement("div", {
      className: "grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch",
      onMouseEnter: () => setIsPaused(true),
      onMouseLeave: () => setIsPaused(false)
    },
      // Left 8 Columns: Full Uncropped Picture Frame (zero text overlay covering the art)
      React.createElement("div", {
        className: "lg:col-span-8 relative aspect-video w-full rounded-2xl overflow-hidden border border-[#1E1D1B]/20 bg-[#E2D9C5] shadow-2xl"
      },
        scenes.map((scene, idx) =>
          React.createElement("img", {
            key: scene.id,
            src: scene.src,
            alt: scene.title,
            className: `absolute inset-0 w-full h-full object-cover object-center transition-opacity duration-500 ease-in-out ${
              activeIdx === idx ? 'opacity-100' : 'opacity-0'
            }`
          })
        )
      ),

      // Right 4 Columns: Clean Editorial Details & Scene Selector
      React.createElement("div", {
        className: "lg:col-span-4 sumie-card border border-[#cbbda5]/15 rounded-2xl p-6 flex flex-col justify-between shadow-xl"
      },
        React.createElement("div", null,
          React.createElement("div", { className: "flex items-center justify-between gap-2 mb-4" },
            React.createElement("span", { className: "text-[10px] font-mono px-2.5 py-1 rounded-full bg-[#A52A2A]/12 border border-[#A52A2A]/30 text-[#A52A2A]" },
              current.tag
            ),
            React.createElement("span", { className: "font-mono text-xs text-[#5C5850]" },
              `0${activeIdx + 1} / 0${scenes.length}`
            )
          ),
          React.createElement("h3", { className: "font-display text-xl sm:text-2xl font-bold text-[#1E1D1B] leading-tight mb-2" },
            current.title
          ),
          React.createElement("p", { className: "text-xs sm:text-sm text-[#5C5850] leading-relaxed" },
            current.desc
          )
        ),

        // Scene List Selector
        React.createElement("div", { className: "flex flex-col gap-1.5 mt-6 pt-4 border-t border-[#1E1D1B]/15" },
          scenes.map((s, idx) =>
            React.createElement("button", {
              key: s.id,
              onClick: () => setActiveIdx(idx),
              className: `w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-mono transition-all cursor-pointer ${
                activeIdx === idx
                  ? 'bg-[#A52A2A]/20 text-[#1E1D1B] border border-[#A52A2A]/50'
                  : 'text-[#5C5850] hover:text-[#1E1D1B] hover:bg-[#1E1D1B]/[0.05] border border-transparent'
              }`
            },
              React.createElement("span", { className: "truncate" }, `0${idx + 1}. ${s.title}`),
              React.createElement("span", {
                className: `w-1.5 h-1.5 rounded-full ${activeIdx === idx ? 'bg-[#A52A2A]' : 'bg-white/15'}`
              })
            )
          )
        )
      )
    )
  );
}

// Ghost of Tsushima Retro Workstation (SAKAI_OS v2.4 // 冥人)
function GhostOSWorkstation() {
  const [activeWindow, setActiveWindow] = useState('console'); // default opens console
  const [currentTime, setCurrentTime] = useState('');
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [musicPlaying, setMusicPlaying] = useState(false);
  const [musicMutedByUser, setMusicMutedByUser] = useState(false);

  // Terminal state inside the OS
  const [history, setHistory] = useState([
    { type: 'sys', text: "SAKAI_OS v2.4 (Ghost of Tsushima Workstation) initialized." },
    { type: 'telemetry', text: "Telemetry active: @GV2023006226 | 416 LeetCode Solved | 15.8k stars Repos" },
    { type: 'sys', text: "Calm Samurai ambient audio ready. Type 'help', 'neofetch', or 'music' to begin." }
  ]);
  const [cmdInput, setCmdInput] = useState('');
  const [cmdHistory, setCmdHistory] = useState([]);
  const [historyCursor, setHistoryCursor] = useState(-1);
  const logContainerRef = useRef(null);
  const gameFrameRef = useRef(null);

  // Clock timer
  useEffect(() => {
    const updateClock = () => {
      const now = new Date();
      setCurrentTime(now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }));
    };
    updateClock();
    const timer = setInterval(updateClock, 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    return () => {
      if (typeof stopSamuraiMusic === 'function') stopSamuraiMusic();
    };
  }, []);

  const ensureAmbientStarted = () => {
    if (soundEnabled && !musicMutedByUser && !musicPlaying && typeof startSamuraiMusic === 'function') {
      if (startSamuraiMusic()) setMusicPlaying(true);
    }
  };

  const toggleAmbientMusic = () => {
    if (musicPlaying) {
      if (typeof stopSamuraiMusic === 'function') stopSamuraiMusic();
      setMusicPlaying(false);
      setMusicMutedByUser(true);
    } else {
      if (typeof startSamuraiMusic === 'function' && startSamuraiMusic()) {
        setMusicPlaying(true);
        setMusicMutedByUser(false);
        setSoundEnabled(true);
      }
    }
  };

  const playClickAudio = () => {
    if (soundEnabled && typeof playBambooKeySound === 'function') {
      playBambooKeySound();
    }
    ensureAmbientStarted();
  };

  const openApp = (appId) => {
    playClickAudio();
    if (appId === 'duel') {
      triggerVisualSlash();
      const el = document.getElementById('duel-section');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
      return;
    }
    if (appId === 'game') {
      triggerVisualSlash();
      if (musicPlaying && typeof stopSamuraiMusic === 'function') {
        stopSamuraiMusic();
        setMusicPlaying(false);
      }
      setActiveWindow('game');
      setTimeout(() => {
        if (gameFrameRef.current) gameFrameRef.current.focus();
      }, 120);
      return;
    }
    setActiveWindow(appId);
  };

  const closeWindow = () => {
    playClickAudio();
    setActiveWindow(null);
  };

  const commandResponses = {
    help: [
      "SAKAI_OS v2.4 // Available Commands:",
      "  • neofetch  - Display Sakai OS system specs & crest",
      "  • music     - Toggle calm Samurai ambient koto & wind audio",
      "  • whoami    - Samurai engineer identity & status",
      "  • about     - University, CGPA, and engineering background",
      "  • skills    - Technical languages, tools, and platforms",
      "  • projects  - FloatChat, Insurance Q&A, Banking Analytics",
      "  • leetcode  - Verified telemetry for @GV2023006226",
      "  • strike    - Katana blade slash FX + sound chime",
      "  • game      - Launch Kage No Michi 2D Samurai Game inside CRT",
      "  • duel      - Scroll to Jin Sakai vs Atsu standoff",
      "  • contact   - Direct email and professional socials",
      "  • clear     - Clear terminal buffer (Tab autocompletes)"
    ],
    neofetch: [
      "      /\\\\          kaushal@sakai-os",
      "     /  \\\\         -------------------------",
      "    / /\\ \\        OS      : SAKAI_OS v2.4 (Tsushima)",
      "   / ____ \\       Kernel  : GHOST-60HZ // WebAudio",
      "  /_/    \\_\\      Shell   : katana-sh (Hirajoshi)",
      "   [ 冥  人 ]     CGPA    : 8.21 (GITAM CSE '27)",
      "                  Solved  : 416 LeetCode (@GV2023006226)",
      "                  OpenSrc : 15.8k stars (Rust PR #422)"
    ],
    whoami: [
      "kaushal_dahal // Ghost of Tsushima Systems Engineer",
      "Status: Ready for Software Engineering & Distributed Systems roles."
    ],
    about: [
      "Kaushal Dahal // Software & Systems Engineer",
      "• Education: B.Tech in CSE at GITAM University (2023 - Present)",
      "• Metric: CGPA 8.21 | Location: Visakhapatnam, India",
      "• Experience: AI-Assisted Web Developer Intern at Kshatriya Maunas Parivar (maunas.in)"
    ],
    skills: [
      "• Primary Languages : Rust, TypeScript, C++, Python, Java, JavaScript, SQL",
      "• Frameworks & Web  : React, Next.js, FastAPI, Streamlit, Tailwind CSS, Three.js",
      "• Tools & Systems   : SQLite, FAISS Vector Search, Docker, Git, Linux, Netlify"
    ],
    projects: [
      "1. FloatChat: Deep-Sea Oceanographic Data Platform (Hybrid RAG + FAISS + Leaflet.js)",
      "2. Bajaj HackRx Q&A Engine: Document Retrieval under 5s timeouts (FastAPI + Groq)",
      "3. Banking Customer & Transaction Analytics: SQLite + Streamlit + Plotly",
      "4. Custom Kanban Engine: Java Singly Linked List with Hash Map O(1) indexing"
    ],
    leetcode: [
      "LEETCODE PROFILE: https://leetcode.com/u/GV2023006226/",
      "• Total Solved : 416 / 4124",
      "• Easy         : 179 / 978",
      "• Medium       : 187 / 2152",
      "• Hard         : 50 / 994",
      "• Active State : 1 Attempting"
    ],
    strike: [
      "SLASH: Sakai Katana unsheathed. Precision telemetry online."
    ],
    duel: [
      "STANDOFF: Jin Sakai (Ghost of Tsushima) faces Atsu (Ghost of Yōtei) in a clash of precision."
    ],
    game: [
      "LAUNCHING: Kage No Michi (2D Sumi-e Samurai Action Platformer) inside Sakai OS CRT..."
    ],
    contact: [
      "• Email    : kaushaldahal1122@gmail.com",
      "• LinkedIn : https://linkedin.com/in/kaushal-dahal-921371293/",
      "• GitHub   : https://github.com/kdahal7"
    ]
  };

  const availableCmds = [...Object.keys(commandResponses), 'music', 'play', 'dojo', 'clear'];

  const executeCommand = (cmdText) => {
    const raw = cmdText.trim();
    const clean = raw.toLowerCase();
    if (!clean) return;

    playClickAudio();
    setCmdHistory(prev => [raw, ...prev].slice(0, 25));
    setHistoryCursor(-1);

    if (clean === 'clear') {
      setHistory([]);
      setCmdInput('');
      return;
    }

    if (clean === 'music') {
      const nextPlaying = !musicPlaying;
      toggleAmbientMusic();
      setHistory(prev => [
        ...prev,
        { type: 'input', text: `$ ${raw}` },
        { type: 'telemetry', text: nextPlaying ? "AUDIO: Calm Samurai Hirajoshi ambient music started." : "AUDIO: Ambient music paused." }
      ]);
      setCmdInput('');
      return;
    }

    if (clean === 'strike') {
      triggerVisualSlash();
    }

    if (clean === 'duel') {
      triggerVisualSlash();
      const el = document.getElementById('duel-section');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }

    if (clean === 'game' || clean === 'play' || clean === 'dojo') {
      setHistory(prev => [
        ...prev,
        { type: 'input', text: `$ ${raw}` },
        ...commandResponses.game.map(l => ({ type: 'output', text: l }))
      ]);
      setCmdInput('');
      openApp('game');
      return;
    }

    const lines = commandResponses[clean] || [
      `Command '${raw}' not found. Type 'help' for available commands.`
    ];

    setHistory(prev => [
      ...prev,
      { type: 'input', text: `$ ${raw}` },
      ...lines.map(l => ({ type: 'output', text: l }))
    ]);
    setCmdInput('');
  };

  useEffect(() => {
    if (logContainerRef.current) {
      logContainerRef.current.scrollTop = logContainerRef.current.scrollHeight;
    }
  }, [history, activeWindow]);

  const crtIcons = {
    // Lacquered Sakai Scroll Chest
    folder: React.createElement("svg", { className: "w-8 h-8 stroke-[#1E1D1B] fill-none", viewBox: "0 0 24 24", strokeWidth: 1.75, strokeLinecap: "round", strokeLinejoin: "round" },
      React.createElement("path", { d: "M3 7h18v12H3z" }),
      React.createElement("path", { d: "M2 7l2-3h16l2 3" }),
      React.createElement("path", { d: "M12 10l3 3-3 3-3-3z" })
    ),
    // Torii Gate & Full Moon Artwork Frame
    art: React.createElement("svg", { className: "w-8 h-8 stroke-[#1E1D1B] fill-none", viewBox: "0 0 24 24", strokeWidth: 1.75, strokeLinecap: "round" },
      React.createElement("path", { d: "M3 6c5 1.5 13 1.5 18 0" }),
      React.createElement("path", { d: "M5 10h14M7 7v13M17 7v13" }),
      React.createElement("circle", { cx: 12, cy: 14.5, r: 2.2 })
    ),
    // Unrolled Japanese Makimono Scroll
    scroll: React.createElement("svg", { className: "w-8 h-8 stroke-[#1E1D1B] fill-none", viewBox: "0 0 24 24", strokeWidth: 1.75, strokeLinecap: "round" },
      React.createElement("rect", { x: 4, y: 4, width: 14, height: 16, rx: 2 }),
      React.createElement("path", { d: "M18 6h2a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1h-2" }),
      React.createElement("path", { d: "M8 9h6M8 12h6M8 15h4" })
    ),
    // Sakai Clan Twin-Mountain Mon Crest
    activity: React.createElement("svg", { className: "w-8 h-8 stroke-[#1E1D1B] fill-none", viewBox: "0 0 24 24", strokeWidth: 1.75, strokeLinecap: "round", strokeLinejoin: "round" },
      React.createElement("circle", { cx: 12, cy: 12, r: 9 }),
      React.createElement("path", { d: "M6 15l4-6 2 3 2-3 4 6" }),
      React.createElement("path", { d: "M8 17h8" })
    ),
    // Katana Terminal Prompt
    terminal: React.createElement("svg", { className: "w-8 h-8 stroke-[#1E1D1B] fill-none", viewBox: "0 0 24 24", strokeWidth: 1.75, strokeLinecap: "round" },
      React.createElement("rect", { x: 3, y: 4, width: 18, height: 16, rx: 1.5 }),
      React.createElement("path", { d: "M7 9l4 3-4 3M13 15h4" })
    ),
    // Crossed Sakai Katanas
    swords: React.createElement("svg", { className: "w-8 h-8 stroke-[#1E1D1B] fill-none", viewBox: "0 0 24 24", strokeWidth: 1.75, strokeLinecap: "round" },
      React.createElement("path", { d: "M14.5 17.5L3 6V3h3l11.5 11.5M13 19l6-6M16 16l4 4" }),
      React.createElement("path", { d: "M9.5 17.5L21 6V3h-3L6.5 14.5M11 19l-6-6M8 16l-4 4" })
    ),
    // Samurai Kabuto Helmet
    user: React.createElement("svg", { className: "w-8 h-8 stroke-[#1E1D1B] fill-none", viewBox: "0 0 24 24", strokeWidth: 1.75, strokeLinecap: "round", strokeLinejoin: "round" },
      React.createElement("path", { d: "M7 4l5 4 5-4" }),
      React.createElement("path", { d: "M5 13a7 7 0 0 1 14 0" }),
      React.createElement("path", { d: "M3 16l3-3h12l3 3" }),
      React.createElement("path", { d: "M8 16v4h8v-4" })
    ),
    // Wax-Sealed Dispatch Scroll
    mail: React.createElement("svg", { className: "w-8 h-8 stroke-[#1E1D1B] fill-none", viewBox: "0 0 24 24", strokeWidth: 1.75, strokeLinecap: "round" },
      React.createElement("rect", { x: 3, y: 5, width: 18, height: 14, rx: 1.5 }),
      React.createElement("path", { d: "M3 6l9 7 9-7" }),
      React.createElement("circle", { cx: 12, cy: 13, r: 1.8 })
    ),
    // 2D Samurai Gamepad / Dojo Crest
    game: React.createElement("svg", { className: "w-8 h-8 stroke-[#A52A2A] fill-none", viewBox: "0 0 24 24", strokeWidth: 1.75, strokeLinecap: "round", strokeLinejoin: "round" },
      React.createElement("rect", { x: 2.5, y: 6, width: 19, height: 12, rx: 3 }),
      React.createElement("path", { d: "M6.5 12h4M8.5 10v4" }),
      React.createElement("circle", { cx: 15.5, cy: 10.5, r: 0.9, fill: "#A52A2A" }),
      React.createElement("circle", { cx: 17.5, cy: 13, r: 0.9, fill: "#A52A2A" })
    )
  };

  const desktopIcons = [
    { id: 'game', label: 'Samurai.exe', icon: 'game', tag: 'Kage No Michi' },
    { id: 'projects', label: 'Projects.exe', icon: 'folder', tag: 'Featured' },
    { id: 'visuals', label: 'PixelArt.bmp', icon: 'art', tag: '16-Bit' },
    { id: 'scrolls', label: 'Scrolls.doc', icon: 'scroll', tag: '15.8k stars' },
    { id: 'leetcode', label: 'Telemetry.log', icon: 'activity', tag: '416 Solved' },
    { id: 'console', label: 'Console.sh', icon: 'terminal', tag: 'CLI Bash' },
    { id: 'duel', label: 'Duel.bat', icon: 'swords', tag: 'Standoff' },
    { id: 'about', label: 'Identity.sys', icon: 'user', tag: 'GITAM 8.21' },
    { id: 'contact', label: 'Dispatch.msg', icon: 'mail', tag: 'Contact' }
  ];

  return React.createElement("section", { id: "terminal", className: "py-20 px-4 sm:px-6 max-w-5xl mx-auto z-20 relative" },
    React.createElement("div", { className: "text-center mb-8" },
      React.createElement("span", { className: "font-mono text-xs text-[#A52A2A] tracking-widest uppercase block mb-1" },
        "INTERACTIVE RETRO WORKSTATION // 冥人 OS"
      ),
      React.createElement("h2", { className: "font-display text-2xl sm:text-4xl font-extrabold text-[#1E1D1B] uppercase tracking-tight" },
        "Sakai Desktop OS v2.4"
      ),
      React.createElement("p", { className: "text-[#5C5850] text-xs sm:text-sm font-sans max-w-lg mx-auto mt-2" },
        "Click any desktop icon on the vintage CRT monitor to inspect files, execute terminal commands, or trigger telemetry."
      )
    ),

    // Physical CRT Monitor Assembly (Bezel + Recessed Glass + Stand)
    React.createElement("div", { className: "flex flex-col items-center" },
    React.createElement("div", {
      className: "crt-bezel w-full rounded-[28px] p-4 sm:p-7 pb-5 relative z-10"
    },
      // Top Speaker / Cooling Vent Grille + Webcam Sensor Dot
      React.createElement("div", { className: "flex items-center justify-between px-3 mb-3" },
        React.createElement("div", { className: "flex gap-1.5 opacity-55" },
          [1, 2, 3, 4, 5, 6].map(i =>
            React.createElement("span", { key: "l"+i, className: "w-5 h-1 bg-[#0b0c10] rounded-full shadow-[0_1px_0_rgba(255,255,255,0.12)]" })
          )
        ),
        React.createElement("div", { className: "w-2.5 h-2.5 rounded-full bg-[#0c0e13] border border-[#1E1D1B]/15 flex items-center justify-center" },
          React.createElement("span", { className: "w-1 h-1 rounded-full bg-[#2a3347]" })
        ),
        React.createElement("div", { className: "flex gap-1.5 opacity-55" },
          [1, 2, 3, 4, 5, 6].map(i =>
            React.createElement("span", { key: "r"+i, className: "w-5 h-1 bg-[#0b0c10] rounded-full shadow-[0_1px_0_rgba(255,255,255,0.12)]" })
          )
        )
      ),

      // Deeply Recessed Inner CRT Bezel Lip
      React.createElement("div", { className: "crt-screen-recess" },
      // Inner CRT Phosphor Screen with Sakai Sumi-e Wallpaper
      React.createElement("div", {
        className: "crt-screen-inner rounded-[16px] min-h-[500px] sm:min-h-[540px] p-4 sm:p-6 font-mono text-xs flex flex-col justify-between border border-[#C9BFA9]"
      },
        // Sakai Samurai Phosphor-Amber Wallpaper Layer
        React.createElement("img", {
          src: "assets/sumie/samurai_cliff_ink.jpg",
          alt: "Sakai OS Wallpaper",
          className: "absolute inset-0 w-full h-full object-cover object-center opacity-[0.22] pointer-events-none select-none z-0"
        }),
        React.createElement("div", {
          className: "absolute inset-0 bg-gradient-to-t from-[#EFE8D7]/80 via-[#F7F4EC]/40 to-[#EFE8D7]/75 pointer-events-none z-0"
        }),
        // Top Screen Header / Breadcrumb Bar
        React.createElement("div", { className: "flex justify-between items-center pb-3 border-b border-[#1E1D1B]/20 text-[11px] text-[#1E1D1B]/70 z-10" },
          React.createElement("div", { className: "flex items-center gap-2" },
            React.createElement("span", { className: "w-2 h-2 rounded-full bg-[#1E1D1B] animate-pulse" }),
            React.createElement("span", { className: "font-bold tracking-widest text-[#1E1D1B]" }, "SAKAI_OS"),
            React.createElement("span", { className: "hidden sm:inline text-[#6E695F]" }, ":: GHOST OF TSUSHIMA TERMINAL")
          ),
          React.createElement("span", { className: "font-mono text-[#5C5850]" },
            activeWindow ? `Desktop / ${activeWindow.toUpperCase()}` : "Desktop / Home"
          )
        ),

        // Main Screen Stage: Desktop or Active Window
        React.createElement("div", { className: "flex-1 py-4 relative z-10 flex flex-col justify-between" },
          
          // IF A WINDOW IS OPEN: Show Retro Window Frame
          activeWindow ? React.createElement("div", {
            className: "w-full h-full min-h-[380px] bg-[#FAF7F0] border border-[#1E1D1B]/40 rounded-xl overflow-hidden flex flex-col shadow-2xl amber-box-glow animate-fade-in"
          },
            // Retro Window Title Bar
            React.createElement("div", {
              className: "bg-[#1E1D1B] text-[#F3EFE4] px-4 py-2 font-bold flex justify-between items-center text-xs tracking-wider uppercase select-none"
            },
              React.createElement("span", { className: "flex items-center gap-2" },
                React.createElement("span", { className: "flex items-center text-[#F3EFE4]" }, Icons.swords),
                React.createElement("span", null, `Desktop / ${activeWindow}`)
              ),
              React.createElement("div", { className: "flex items-center gap-2 font-mono font-bold" },
                React.createElement("button", {
                  onClick: closeWindow,
                  className: "hover:bg-black/20 px-1.5 py-0.5 rounded transition-colors",
                  title: "Minimize"
                }, "—"),
                React.createElement("button", {
                  onClick: closeWindow,
                  className: "hover:bg-black/20 px-1.5 py-0.5 rounded transition-colors",
                  title: "Close"
                }, Icons.close)
              )
            ),

            // Window Content Router
            React.createElement("div", { className: "flex-1 p-4 overflow-y-auto text-[#1E1D1B] leading-relaxed font-mono" },

              // -1. Kage No Michi 2D Samurai Game Window
              activeWindow === 'game' && React.createElement("div", { className: "flex flex-col gap-2.5 h-full" },
                React.createElement("div", { className: "flex flex-wrap justify-between items-center gap-2 text-[11px] pb-2 border-b border-[#1E1D1B]/20" },
                  React.createElement("span", { className: "text-[#A52A2A] font-bold tracking-wider" },
                    "KAGE NO MICHI // 2D SUMI-E SAMURAI PLATFORMER"
                  ),
                  React.createElement("div", { className: "flex items-center gap-2" },
                    React.createElement("button", {
                      onClick: () => {
                        if (gameFrameRef.current && gameFrameRef.current.requestFullscreen) {
                          gameFrameRef.current.requestFullscreen();
                        }
                      },
                      className: "px-2.5 py-1 rounded bg-[#1E1D1B] text-[#F3EFE4] hover:bg-[#A52A2A] transition-colors text-[10px] font-bold uppercase cursor-pointer"
                    }, "Fullscreen"),
                    React.createElement("a", {
                      href: "Game/index.html",
                      target: "_blank",
                      rel: "noreferrer",
                      className: "px-2.5 py-1 rounded border border-[#1E1D1B]/30 bg-[#EDE6D4] text-[#1E1D1B] hover:border-[#A52A2A] hover:text-[#A52A2A] transition-colors text-[10px] font-bold uppercase"
                    }, "New Tab ↗")
                  )
                ),
                React.createElement("div", {
                  onClick: () => {
                    if (gameFrameRef.current && gameFrameRef.current.contentWindow) {
                      gameFrameRef.current.contentWindow.focus();
                    }
                  },
                  className: "w-full h-[360px] sm:h-[460px] rounded-lg overflow-hidden border border-[#1E1D1B]/35 bg-[#E8E0CE] shadow-inner relative"
                },
                  window.location.protocol === 'file:' ? React.createElement("div", {
                    className: "w-full h-full flex flex-col items-center justify-center p-6 text-center bg-[#F3EFE4]"
                  },
                    React.createElement("p", { className: "font-bold text-[#A52A2A] text-sm mb-2" }, "LOCAL SERVER REQUIRED FOR GAME ASSETS"),
                    React.createElement("p", { className: "text-xs text-[#5C5850] max-w-md mb-3" },
                      "Browsers block Phaser sprite loading on file:// URLs. Open the portfolio via http://localhost:4174 to play inside Sakai OS."
                    ),
                    React.createElement("code", { className: "px-3 py-1.5 rounded bg-[#1E1D1B] text-[#F3EFE4] text-[11px]" },
                      "python -m http.server 4174"
                    )
                  ) : React.createElement("iframe", {
                    ref: gameFrameRef,
                    src: "Game/index.html",
                    title: "Kage No Michi — 2D Samurai Game",
                    className: "w-full h-full border-0 block",
                    allow: "autoplay; fullscreen",
                    tabIndex: 0,
                    onLoad: () => {
                      if (gameFrameRef.current && gameFrameRef.current.contentWindow) {
                        gameFrameRef.current.contentWindow.focus();
                      }
                    }
                  })
                ),
                React.createElement("div", { className: "text-[10px] text-[#5C5850] flex flex-wrap justify-between gap-2 pt-0.5" },
                  React.createElement("span", null, "Click inside the arena to focus keyboard • Move: A/D or Arrows • Jump: Space/W"),
                  React.createElement("span", { className: "text-[#A52A2A] font-semibold" }, "Combo: J/Click • Parry: K/R-Click • Dash: Shift • Kunai: U")
                )
              ),

              // 0. Visuals Pixel Art Window
              activeWindow === 'visuals' && React.createElement("div", { className: "flex flex-col gap-4" },
                React.createElement("div", { className: "flex justify-between items-center text-xs text-[#A52A2A] pb-2 border-b border-[#1E1D1B]/20" },
                  React.createElement("span", null, "FEUDAL PIXEL GALLERY // 16-BIT SAMURAI EDITS"),
                  React.createElement("span", null, "2 IMAGES LOADED")
                ),
                React.createElement("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-4" },
                  [
                    {
                      title: "Crimson Moon Pagoda",
                      tag: "16-Bit Pixel Art // Feudal Night",
                      src: "assets/pixel/crimson_moon_pagoda.jpg",
                      desc: "Moonlit pagoda village reflecting across tranquil waters beneath a giant crimson full moon."
                    },
                    {
                      title: "Turquoise Temple Peaks",
                      tag: "16-Bit Retro // Alpine Sanctuary",
                      src: "assets/pixel/turquoise_temple_peaks.jpg",
                      desc: "Traditional multi-tiered Japanese sanctuary framed by sakura blossoms and towering snow-capped peaks."
                    }
                  ].map((pImg, idx) =>
                    React.createElement("div", {
                      key: idx,
                      className: "border border-[#1E1D1B]/40 rounded-xl overflow-hidden bg-[#E6DEC9]/90 p-2.5 flex flex-col justify-between group"
                    },
                      React.createElement("div", { className: "h-36 sm:h-40 w-full overflow-hidden rounded-lg mb-2 relative" },
                        React.createElement("img", {
                          src: pImg.src,
                          alt: pImg.title,
                          style: { imageRendering: "pixelated" },
                          className: "w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        }),
                        React.createElement("span", {
                          className: "absolute top-2 left-2 text-[9px] font-mono px-2 py-0.5 rounded bg-[#1E1D1B]/85 text-[#A52A2A] border border-[#1E1D1B]/30"
                        }, pImg.tag)
                      ),
                      React.createElement("h4", { className: "font-bold text-[#1E1D1B] text-xs mb-1" }, pImg.title),
                      React.createElement("p", { className: "text-[11px] text-[#5C5850] font-sans leading-relaxed" }, pImg.desc)
                    )
                  )
                )
              ),

              // 1. Projects Window
              activeWindow === 'projects' && React.createElement("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-4" },
                [
                  { title: "FloatChat: Deep-Sea Ocean AI", sub: "Ministry of Earth Sciences (INCOIS)", stack: "Hybrid RAG • FastAPI • FAISS", year: "2025" },
                  { title: "Insurance Q&A Engine", sub: "Bajaj HackRx Qualifier", stack: "FastAPI • Groq API • PyMuPDF", year: "2025" },
                  { title: "Banking Customer Analytics", sub: "Financial Dashboard", stack: "Python • SQLite • Streamlit", year: "2025" },
                  { title: "Custom Kanban Engine", sub: "Data Structures & Systems", stack: "Java • Singly Linked List • O(1)", year: "2026" }
                ].map((item, i) =>
                  React.createElement("div", {
                    key: i,
                    className: "border border-[#1E1D1B]/30 hover:border-[#1E1D1B] p-4 rounded-lg bg-[#EDE6D4]/80 transition-colors group cursor-pointer"
                  },
                    React.createElement("div", { className: "flex justify-between items-center mb-1 text-[10px] text-[#A52A2A]" },
                      React.createElement("span", null, item.sub),
                      React.createElement("span", null, item.year)
                    ),
                    React.createElement("h4", { className: "font-bold text-[#1E1D1B] text-sm mb-1 group-hover:text-[#A52A2A] transition-colors" }, item.title),
                    React.createElement("p", { className: "text-[11px] text-[#5C5850] mt-1 font-mono" }, item.stack)
                  )
                )
              ),

              // 2. Open Source PRs Window
              activeWindow === 'scrolls' && React.createElement("div", { className: "flex flex-col gap-3" },
                [
                  { repo: "akitaonrails/ai-memory", stars: "15.8k stars", lang: "Rust", desc: "Resolved Pi/OMP hook collision via agent-distinct filenames; implemented OMP profile routing." },
                  { repo: "HarnessMD/munder-difflin", stars: "9.5k stars", lang: "TypeScript", desc: "Patched cross-platform tilde-expansion in core statAbs API for Windows backslashes (~\\)." },
                  { repo: "domoticz/domoticz", stars: "3.8k stars", lang: "C++", desc: "Corrected invalid %q format specifiers in WebServer and fixed telemetry unclosed parenthesis." }
                ].map((pr, i) =>
                  React.createElement("div", { key: i, className: "border border-[#1E1D1B]/30 p-3.5 rounded-lg bg-[#EDE6D4]/80" },
                    React.createElement("div", { className: "flex justify-between items-center text-xs font-bold text-[#1E1D1B]" },
                      React.createElement("span", null, pr.repo),
                      React.createElement("span", { className: "text-[#A52A2A]" }, pr.stars, " • ", pr.lang)
                    ),
                    React.createElement("p", { className: "text-[11px] text-[#5C5850] mt-1" }, pr.desc)
                  )
                )
              ),

              // 3. LeetCode Telemetry Window
              activeWindow === 'leetcode' && React.createElement("div", { className: "p-2 flex flex-col gap-4" },
                React.createElement("div", { className: "flex justify-between items-center pb-2 border-b border-[#1E1D1B]/20" },
                  React.createElement("span", { className: "text-sm font-bold text-[#1E1D1B]" }, "LEETCODE TELEMETRY: @GV2023006226"),
                  React.createElement("span", { className: "text-xs text-emerald-400 font-mono flex items-center gap-1.5" }, Icons.check, "416 / 4124 Solved")
                ),
                React.createElement("div", { className: "grid grid-cols-3 gap-3 text-center" },
                  React.createElement("div", { className: "border border-emerald-500/30 p-3 rounded bg-emerald-950/20" },
                    React.createElement("span", { className: "text-xs text-emerald-400 block font-bold" }, "Easy"),
                    React.createElement("span", { className: "text-lg text-[#1E1D1B] font-bold" }, "179"),
                    React.createElement("span", { className: "text-[10px] text-[#5C5850] block" }, "/ 978")
                  ),
                  React.createElement("div", { className: "border border-amber-500/30 p-3 rounded bg-amber-950/20" },
                    React.createElement("span", { className: "text-xs text-[#1E1D1B] block font-bold" }, "Medium"),
                    React.createElement("span", { className: "text-lg text-[#1E1D1B] font-bold" }, "187"),
                    React.createElement("span", { className: "text-[10px] text-[#5C5850] block" }, "/ 2152")
                  ),
                  React.createElement("div", { className: "border border-rose-500/30 p-3 rounded bg-rose-950/20" },
                    React.createElement("span", { className: "text-xs text-rose-400 block font-bold" }, "Hard"),
                    React.createElement("span", { className: "text-lg text-[#1E1D1B] font-bold" }, "50"),
                    React.createElement("span", { className: "text-[10px] text-[#5C5850] block" }, "/ 994")
                  )
                ),
                React.createElement("div", { className: "text-[11px] text-[#5C5850] font-mono" },
                  "Active streak state: 1 Problem Attempting • Rank telemetry verified on live API."
                )
              ),

              // 4. Interactive Console Terminal Window
              activeWindow === 'console' && React.createElement("div", { className: "flex flex-col h-full justify-between" },
                React.createElement("div", {
                  ref: logContainerRef,
                  className: "flex-1 overflow-y-auto flex flex-col gap-1 pr-2 max-h-60"
                },
                  history.map((item, idx) => {
                    let color = "text-[#1E1D1B] whitespace-pre-wrap";
                    if (item.type === 'sys') color = "text-[#5C5850] whitespace-pre-wrap";
                    if (item.type === 'telemetry') color = "text-[#A52A2A] font-bold whitespace-pre-wrap";
                    if (item.type === 'input') color = "text-[#1E1D1B] font-bold whitespace-pre-wrap";
                    return React.createElement("div", { key: idx, className: color }, item.text);
                  })
                ),

                React.createElement("div", { className: "pt-3 border-t border-[#1E1D1B]/20 flex flex-col gap-2" },
                  React.createElement("div", { className: "flex flex-wrap gap-1.5 text-[10px]" },
                    ["neofetch", "music", "whoami", "about", "skills", "projects", "leetcode", "strike", "clear"].map((c, i) =>
                      React.createElement("button", {
                        key: i,
                        onClick: () => executeCommand(c),
                        className: "bg-[#1E1D1B]/10 hover:bg-[#1E1D1B] hover:text-black text-[#1E1D1B] px-2 py-0.5 rounded border border-[#1E1D1B]/30 transition-colors cursor-pointer"
                      }, c)
                    )
                  ),
                  React.createElement("form", {
                    onSubmit: (e) => { e.preventDefault(); executeCommand(cmdInput); },
                    className: "flex items-center gap-2 pt-1"
                  },
                    React.createElement("span", { className: "text-[#A52A2A] font-bold" }, "sakai:~$"),
                    React.createElement("input", {
                      type: "text",
                      value: cmdInput,
                      onChange: (e) => {
                        setCmdInput(e.target.value);
                        if (soundEnabled && typeof playBambooKeySound === 'function') playBambooKeySound();
                        ensureAmbientStarted();
                      },
                      onKeyDown: (e) => {
                        if (e.key === 'ArrowUp' && cmdHistory.length > 0) {
                          e.preventDefault();
                          const nextIdx = Math.min(historyCursor + 1, cmdHistory.length - 1);
                          setHistoryCursor(nextIdx);
                          setCmdInput(cmdHistory[nextIdx]);
                        } else if (e.key === 'ArrowDown') {
                          e.preventDefault();
                          if (historyCursor <= 0) {
                            setHistoryCursor(-1);
                            setCmdInput('');
                          } else {
                            const nextIdx = historyCursor - 1;
                            setHistoryCursor(nextIdx);
                            setCmdInput(cmdHistory[nextIdx]);
                          }
                        } else if (e.key === 'Tab') {
                          e.preventDefault();
                          const match = availableCmds.find(c => c.startsWith(cmdInput.trim().toLowerCase()));
                          if (match) setCmdInput(match);
                        }
                      },
                      placeholder: "Type 'neofetch', 'music', 'strike' (Tab autocompletes)...",
                      className: "flex-1 bg-transparent text-[#1E1D1B] font-mono text-xs focus:outline-none"
                    }),
                    React.createElement("button", {
                      type: "submit",
                      className: "bg-[#1E1D1B] hover:bg-[#A52A2A] text-[#F3EFE4] font-bold px-3 py-1 rounded text-xs transition-colors cursor-pointer"
                    }, "Execute")
                  )
                )
              ),

              // 5. Identity & About Window
              activeWindow === 'about' && React.createElement("div", { className: "flex flex-col gap-3 font-mono text-xs" },
                React.createElement("h3", { className: "text-sm font-bold text-[#1E1D1B] pb-2 border-b border-[#1E1D1B]/20" }, "KAUSHAL DAHAL // ENGINEER IDENTITY"),
                React.createElement("p", { className: "text-[#3D3A35] leading-relaxed" },
                  "B.Tech in Computer Science Engineering student at GITAM University (2023 - Present) with an 8.21 CGPA."
                ),
                React.createElement("p", { className: "text-[#3D3A35] leading-relaxed" },
                  "Experience: AI-Assisted Web Developer Intern at Kshatriya Maunas Parivar (maunas.in). Resolved mobile carrier timeouts, CORS preflight routing, and multi-cloud deployment."
                ),
                React.createElement("div", { className: "p-3 bg-[#EDE6D4]/80 border border-[#1E1D1B]/20 rounded text-[11px] text-[#5C5850]" },
                  "Primary Focus: Low-latency distributed systems, AI retrieval engines, and systems programming in Rust and TypeScript."
                )
              ),

              // 6. Contact & Dispatch Window
              activeWindow === 'contact' && React.createElement("div", { className: "flex flex-col gap-3" },
                React.createElement("p", { className: "text-xs text-[#5C5850]" }, "Direct transmission channel to Kaushal Dahal:"),
                React.createElement("div", { className: "flex flex-col gap-2 font-mono text-xs" },
                  React.createElement("a", {
                    href: "mailto:kaushaldahal1122@gmail.com",
                    className: "p-2.5 rounded bg-[#EDE6D4]/80 border border-[#1E1D1B]/30 hover:border-[#1E1D1B] text-[#1E1D1B] flex justify-between items-center transition-colors"
                  },
                    React.createElement("span", { className: "flex items-center gap-2" }, Icons.mail, "kaushaldahal1122@gmail.com"),
                    React.createElement("span", { className: "text-[#A52A2A]" }, "Send Email →")
                  ),
                  React.createElement("a", {
                    href: "https://linkedin.com/in/kaushal-dahal-921371293/",
                    target: "_blank",
                    rel: "noreferrer",
                    className: "p-2.5 rounded bg-[#EDE6D4]/80 border border-[#1E1D1B]/30 hover:border-[#1E1D1B] text-[#1E1D1B] flex justify-between items-center transition-colors"
                  },
                    React.createElement("span", { className: "flex items-center gap-2" }, Icons.linkedin, "LinkedIn Profile"),
                    React.createElement("span", { className: "text-[#A52A2A]" }, "Connect →")
                  ),
                  React.createElement("a", {
                    href: "https://github.com/kdahal7",
                    target: "_blank",
                    rel: "noreferrer",
                    className: "p-2.5 rounded bg-[#EDE6D4]/80 border border-[#1E1D1B]/30 hover:border-[#1E1D1B] text-[#1E1D1B] flex justify-between items-center transition-colors"
                  },
                    React.createElement("span", { className: "flex items-center gap-2" }, Icons.github, "GitHub @kdahal7"),
                    React.createElement("span", { className: "text-[#A52A2A]" }, "Follow →")
                  )
                )
              )
            )
          ) :

          // IF NO WINDOW IS OPEN: Show Desktop Icons & Wallpaper (Like Milo Varga CRT)
          React.createElement("div", { className: "w-full h-full flex flex-col justify-between py-2" },
            // Left Desktop Icons Grid
            React.createElement("div", { className: "grid grid-cols-3 sm:grid-cols-5 lg:grid-cols-9 gap-2.5 mb-6" },
              desktopIcons.map((icon) =>
                React.createElement("button", {
                  key: icon.id,
                  onClick: () => openApp(icon.id),
                  className: "flex flex-col items-center justify-center p-2.5 rounded-xl border border-transparent hover:border-[#1E1D1B]/40 hover:bg-[#1E1D1B]/10 transition-all group text-center cursor-pointer"
                },
                  React.createElement("div", { className: "mb-2 group-hover:scale-110 transition-transform filter drop-shadow-[0_0_8px_rgba(203,160,92,0.45)] flex items-center justify-center" }, crtIcons[icon.icon]),
                  React.createElement("span", { className: "font-mono font-bold text-[11px] text-[#1E1D1B] group-hover:text-[#A52A2A]" }, icon.label),
                  React.createElement("span", { className: "text-[9px] text-[#A52A2A] mt-0.5 opacity-80" }, icon.tag)
                )
              )
            ),

            // Center Wallpaper Typography
            React.createElement("div", { className: "text-center my-auto py-6" },
              React.createElement("div", {
                className: "font-display font-black text-3xl sm:text-5xl text-[#1E1D1B] tracking-wider uppercase amber-glow mb-2"
              }, "KAUSHAL DAHAL"),
              React.createElement("div", { className: "font-mono text-xs sm:text-sm text-[#A52A2A] tracking-widest uppercase mb-4" },
                "Software Engineer // 冥人 GHOST_OS"
              ),
              React.createElement("p", { className: "text-[#5C5850] text-xs font-mono max-w-md mx-auto leading-relaxed" },
                "Click any desktop icon above to launch files, open telemetry, or run bash console."
              )
            )
          )
        ),

        // Bottom Retro Taskbar
        React.createElement("div", {
          className: "pt-3 border-t border-[#1E1D1B]/20 flex justify-between items-center text-[11px] z-10"
        },
          // Left Start Menu / Active App Pill
          React.createElement("div", { className: "flex items-center gap-2" },
            React.createElement("button", {
              onClick: () => openApp('console'),
              className: "bg-[#A52A2A] text-[#F3EFE4] font-bold px-2.5 py-1 rounded text-[11px] flex items-center gap-1 hover:bg-[#1E1D1B] transition-colors"
            },
              React.createElement("span", { className: "flex items-center" }, Icons.swords),
              React.createElement("span", null, "GHOST_OS")
            ),
            activeWindow !== 'game' && React.createElement("button", {
              onClick: () => openApp('game'),
              className: "bg-[#1E1D1B] text-[#F3EFE4] font-bold px-2.5 py-1 rounded text-[11px] flex items-center gap-1 hover:bg-[#A52A2A] transition-colors cursor-pointer",
              title: "Play Kage No Michi 2D Samurai Game"
            },
              React.createElement("span", null, "▶ Samurai.exe")
            ),
            activeWindow && React.createElement("button", {
              onClick: closeWindow,
              className: "bg-[#1E1D1B]/[0.09] text-[#1E1D1B] font-mono px-2 py-1 rounded text-[10px] flex items-center gap-1 hover:bg-white/20"
            },
              React.createElement("span", null, `[ ${activeWindow} ]`),
              React.createElement("span", { className: "text-[#5C5850] text-xs flex items-center" }, Icons.close)
            )
          ),

          // Right Tray: Calm Samurai Ambient Music Toggle, SFX Toggle & Clock
          React.createElement("div", { className: "flex items-center gap-3 text-[#5C5850] font-mono" },
            React.createElement("button", {
              onClick: toggleAmbientMusic,
              className: `px-2 py-0.5 rounded border text-[10px] flex items-center gap-1.5 transition-all cursor-pointer ${
                musicPlaying
                  ? 'border-[#1E1D1B]/60 bg-[#1E1D1B]/15 text-[#1E1D1B]'
                  : 'border-[#1E1D1B]/15 bg-[#1E1D1B]/[0.05] text-[#5C5850] hover:text-[#A52A2A]'
              }`,
              title: "Toggle Calm Samurai Ambient Music"
            },
              React.createElement("span", { className: `w-1.5 h-1.5 rounded-full ${musicPlaying ? 'bg-[#1E1D1B] animate-ping' : 'bg-gray-500'}` }),
              React.createElement("span", null, musicPlaying ? "BGM: SAMURAI ON" : "BGM: PLAY")
            ),
            React.createElement("button", {
              onClick: () => {
                const next = !soundEnabled;
                setSoundEnabled(next);
                if (!next && musicPlaying && typeof stopSamuraiMusic === 'function') {
                  stopSamuraiMusic();
                  setMusicPlaying(false);
                }
              },
              className: "hover:text-[#A52A2A] transition-colors flex items-center gap-1 text-[11px] cursor-pointer"
            },
              React.createElement("span", { className: "flex items-center" }, soundEnabled ? Icons.speaker : Icons.speakerMute),
              React.createElement("span", { className: "hidden sm:inline" }, soundEnabled ? "SFX ON" : "Muted")
            ),
            React.createElement("span", { className: "text-[#1E1D1B] font-bold" }, currentTime || "10:48 AM")
          )
        )
      ),

      ), // end crt-screen-recess

      // Physical Monitor Bottom Chin: Engraved Badge + Hardware Dials + Power Switch
      React.createElement("div", { className: "flex flex-wrap justify-between items-center gap-3 pt-4 px-3 text-[10px] font-mono text-[#5C5850]" },
        React.createElement("div", { className: "flex items-center gap-2.5 bg-[#DFD5BE] px-3 py-1.5 rounded-lg border border-[#1E1D1B]/10 shadow-inner" },
          React.createElement("span", { className: "w-2 h-2 rounded-full bg-emerald-400 shadow-[0_0_10px_#34d399]" }),
          React.createElement("span", { className: "tracking-widest text-[#3D3A35] font-semibold" }, "SAKAI // SUMI-60")
        ),
        React.createElement("div", { className: "flex items-center gap-3" },
          // Hardware Brightness / Contrast Dials & Power Button
          React.createElement("div", { className: "flex items-center gap-2 bg-[#DFD5BE] px-2.5 py-1 rounded-full border border-[#1E1D1B]/10 shadow-inner" },
            React.createElement("span", { className: "w-3.5 h-3.5 rounded-full bg-[#C9BC9F] border border-[#1E1D1B]/20 shadow-md", title: "Contrast" }),
            React.createElement("span", { className: "w-3.5 h-3.5 rounded-full bg-[#C9BC9F] border border-[#1E1D1B]/20 shadow-md", title: "Brightness" }),
            React.createElement("span", { className: "w-1.5 h-3 bg-[#9E9176] rounded-full" }),
            React.createElement("button", {
              onClick: () => { setSoundEnabled(!soundEnabled); playClickAudio(); },
              className: "w-5 h-3.5 rounded bg-[#C9BC9F] border border-[#1E1D1B]/20 hover:border-[#1E1D1B]/60 flex items-center justify-center cursor-pointer",
              title: "Audio Toggle"
            },
              React.createElement("span", { className: `w-1.5 h-1.5 rounded-full ${soundEnabled ? 'bg-[#1E1D1B]' : 'bg-gray-600'}` })
            )
          ),
          React.createElement("span", { className: "hidden sm:inline tracking-wider text-[#6E695F]" }, "TSUSHIMA WORKSTATION")
        )
      )
    ),

    // Physical 3D Monitor Neck & Weighted Pedestal Stand
    React.createElement("div", { className: "flex flex-col items-center -mt-1 relative z-0 pointer-events-none select-none" },
      // Brushed Metallic Support Neck
      React.createElement("div", {
        className: "crt-stand-neck w-28 sm:w-36 h-12 sm:h-14 rounded-b-sm"
      }),
      // Weighted Desk Pedestal Base
      React.createElement("div", {
        className: "crt-stand-base w-60 sm:w-80 h-5 sm:h-6 rounded-t-2xl rounded-b-lg"
      }),
      // Soft Desk Cast Shadow
      React.createElement("div", {
        className: "w-72 sm:w-96 h-3 bg-black/70 blur-md rounded-full -mt-1"
      })
    )
    )
  );
}

// The Standoff: Ghost of Tsushima (Jin Sakai) vs Ghost of Yōtei (Atsu)
function SamuraiDuelSection() {
  const jinRef = useRef(null);
  const atsuRef = useRef(null);
  const containerRef = useRef(null);
  const [clashing, setClashing] = useState(false);
  const [clashCount, setClashCount] = useState(0);
  const [combatLog, setCombatLog] = useState("STANDOFF READY // BLADES DRAWN");
  const isAnimatingRef = useRef(false);

  const triggerDuelClash = () => {
    if (isAnimatingRef.current) return;
    isAnimatingRef.current = true;
    setClashing(true);
    setClashCount(prev => prev + 1);

    const jin = jinRef.current;
    const atsu = atsuRef.current;
    const box = containerRef.current;

    // Timeline for choreographed combat strike
    const tl = gsap.timeline({
      onComplete: () => {
        setClashing(false);
        isAnimatingRef.current = false;
      }
    });

    const isMobile = window.innerWidth < 768;
    const dashDistance = isMobile ? 65 : 175;

    // 1. Charge Forward (0s -> 0.22s)
    tl.to(jin, {
      x: dashDistance,
      rotation: 14,
      scale: 1.15,
      duration: 0.22,
      ease: "power2.in"
    }, 0);

    tl.to(atsu, {
      x: -dashDistance,
      rotation: -14,
      scale: 1.15,
      duration: 0.22,
      ease: "power2.in"
    }, 0);

    // 2. Impact & Shockwave (0.22s)
    tl.call(() => {
      playBladeSlashSound();
      triggerVisualSlash();
      setCombatLog("CLASH: Sakai Katana meets Yōtei Dual Blades");
    }, null, 0.22);

    // Impact screen tremor on the duel box
    tl.to(box, {
      x: 8,
      y: -6,
      duration: 0.04,
      repeat: 6,
      yoyo: true,
      ease: "power1.inOut"
    }, 0.22);

    // 3. Parry & Cross-Slash Recoil (0.32s -> 0.5s)
    tl.to(jin, {
      x: dashDistance * 0.75,
      rotation: -10,
      y: -15,
      duration: 0.16,
      ease: "power1.out"
    }, 0.32);

    tl.to(atsu, {
      x: -dashDistance * 0.75,
      rotation: 12,
      y: 12,
      duration: 0.16,
      ease: "power1.out"
    }, 0.32);

    tl.call(() => {
      setCombatLog("PARRY EXECUTED // BLADES CROSS // STANCE RECOVERED");
    }, null, 0.44);

    // 4. Elastic Spring Back to Stance (0.52s -> 1.05s)
    tl.to(jin, {
      x: 0,
      y: 0,
      rotation: 0,
      scale: 1,
      duration: 0.5,
      ease: "elastic.out(1, 0.45)"
    }, 0.52);

    tl.to(atsu, {
      x: 0,
      y: 0,
      rotation: 0,
      scale: 1,
      duration: 0.5,
      ease: "elastic.out(1, 0.45)"
    }, 0.52);

    tl.to(box, {
      x: 0,
      y: 0,
      duration: 0.08
    }, 0.52);
  };

  useEffect(() => {
    // Initial scroll trigger entrance
    gsap.fromTo(jinRef.current,
      { x: -50, opacity: 0.6 },
      {
        scrollTrigger: {
          trigger: "#duel-section",
          start: "top 80%",
          end: "center center",
          scrub: 1
        },
        x: 0,
        opacity: 1,
        ease: "power2.out"
      }
    );

    gsap.fromTo(atsuRef.current,
      { x: 50, opacity: 0.6 },
      {
        scrollTrigger: {
          trigger: "#duel-section",
          start: "top 80%",
          end: "center center",
          scrub: 1
        },
        x: 0,
        opacity: 1,
        ease: "power2.out"
      }
    );
  }, []);

  return React.createElement("section", {
    id: "duel-section",
    className: "py-20 px-6 max-w-6xl mx-auto z-20 relative overflow-hidden"
  },
    // Background Sumi-e Poster Blend
    React.createElement("div", {
      className: "absolute inset-0 pointer-events-none opacity-[0.035] bg-center bg-no-repeat bg-contain z-0",
      style: { backgroundImage: "url('assets/atsu_sumie.jpg')" }
    }),

    React.createElement("div", { className: "text-center mb-10 relative z-10" },
      React.createElement("span", { className: "font-mono text-xs text-[#A52A2A] tracking-widest uppercase block mb-1" },
        "THE BLADE STANDOFF // 対決"
      ),
      React.createElement("h2", { className: "font-display text-3xl sm:text-4xl font-black text-[#1E1D1B] uppercase tracking-tight" },
        "Ghost of Tsushima ",
        React.createElement("span", { className: "text-[#A52A2A]" }, "vs"),
        " Ghost of Yōtei"
      ),
      React.createElement("p", { className: "text-[#5C5850] text-xs sm:text-sm font-sans max-w-lg mx-auto mt-2" },
        "Click the button below or trigger a standoff to animate both warriors clashing their katanas."
      )
    ),

    React.createElement("div", {
      ref: containerRef,
      className: "sumie-card border border-[#cbbda5]/15 rounded-3xl p-6 sm:p-10 shadow-2xl relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-6 will-change-transform"
    },
      // Radial Sparks Burst on Impact
      clashing && React.createElement("div", {
        className: "absolute inset-0 flex items-center justify-center pointer-events-none z-30"
      },
        React.createElement("svg", {
          className: "w-48 h-48 duel-sparks-active",
          viewBox: "0 0 100 100"
        },
          React.createElement("circle", { cx: "50", cy: "50", r: "7", fill: "#ffffff" }),
          React.createElement("circle", { cx: "50", cy: "50", r: "22", fill: "none", stroke: "#A52A2A", strokeWidth: "3.5" }),
          [0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((deg, i) =>
            React.createElement("line", {
              key: i,
              x1: "50", y1: "50",
              x2: (50 + 44 * Math.cos(deg * Math.PI / 180)).toFixed(1),
              y2: (50 + 44 * Math.sin(deg * Math.PI / 180)).toFixed(1),
              stroke: i % 2 === 0 ? "#A52A2A" : "#ffca28",
              strokeWidth: "3",
              strokeLinecap: "round"
            })
          )
        )
      ),

      // Left Fighter: Jin Sakai (Ghost of Tsushima)
      React.createElement("div", {
        ref: jinRef,
        className: `flex flex-col items-center text-center will-change-transform z-10 flex-1 ${
          clashing ? "" : "samurai-breathing-jin"
        }`
      },
        React.createElement("div", { className: "relative w-48 sm:w-56 h-60 sm:h-72 flex items-center justify-center group" },
          React.createElement("img", {
            src: "assets/jin_sakai.png",
            alt: "Jin Sakai - Ghost of Tsushima",
            className: "max-h-full object-contain filter drop-shadow-[0_12px_28px_rgba(0,0,0,0.85)] group-hover:scale-105 transition-transform duration-300"
          })
        ),
        React.createElement("div", { className: "w-36 h-3 rounded-full bg-black/50 blur-sm mt-1" }),
        React.createElement("div", { className: "mt-3" },
          React.createElement("h3", { className: "font-display font-bold text-[#1E1D1B] text-base sm:text-lg" }, "Jin Sakai"),
          React.createElement("span", { className: "font-mono text-xs text-[#c98a62]" }, "Ghost of Tsushima • Sakai Katana")
        )
      ),

      // Center Clash Indicator & Trigger
      React.createElement("div", { className: "flex flex-col items-center justify-center gap-3 z-20 my-4 md:my-0" },
        React.createElement("div", {
          className: `w-14 h-14 rounded-full border border-[#A52A2A]/40 bg-[#1e212b] flex items-center justify-center text-2xl shadow-xl transition-all ${
            clashing ? "scale-125 border-[#A52A2A] shadow-[0_0_35px_#A52A2A]" : ""
          }`
        }, Icons.swords),

        React.createElement("button", {
          onClick: triggerDuelClash,
          disabled: clashing,
          className: `sumie-btn bg-[#A52A2A] hover:bg-[#872020] text-[#F3EFE4] font-display font-bold text-xs tracking-wider px-6 py-3 rounded-full shadow-xl transition-all flex items-center gap-2 ${
            clashing ? "scale-95 opacity-80" : "hover:scale-105"
          }`
        },
          React.createElement("span", null, clashing ? "CLASHING..." : "CLASH BLADES"),
          React.createElement("span", { className: "text-amber-300 flex items-center" }, Icons.spark)
        ),

        React.createElement("div", { className: "text-center font-mono" },
          React.createElement("span", { className: "text-[10px] text-[#5C5850] block tracking-wider" },
            clashCount > 0 ? `CLASHES: ${clashCount}` : "READY FOR STRIKE"
          ),
          React.createElement("span", { className: "text-[10px] text-[#d49a74] block mt-0.5 max-w-[200px] leading-tight" },
            combatLog
          )
        )
      ),

      // Right Fighter: Atsu (Ghost of Yōtei)
      React.createElement("div", {
        ref: atsuRef,
        className: `flex flex-col items-center text-center will-change-transform z-10 flex-1 ${
          clashing ? "" : "samurai-breathing-atsu"
        }`
      },
        React.createElement("div", { className: "relative w-48 sm:w-56 h-60 sm:h-72 flex items-center justify-center group" },
          React.createElement("img", {
            src: "assets/atsu_yotei.png",
            alt: "Atsu - Ghost of Yōtei",
            className: "max-h-full object-contain filter drop-shadow-[0_12px_28px_rgba(0,0,0,0.85)] group-hover:scale-105 transition-transform duration-300"
          })
        ),
        React.createElement("div", { className: "w-36 h-3 rounded-full bg-black/50 blur-sm mt-1" }),
        React.createElement("div", { className: "mt-3" },
          React.createElement("h3", { className: "font-display font-bold text-[#1E1D1B] text-base sm:text-lg" }, "Atsu of Yōtei"),
          React.createElement("span", { className: "font-mono text-xs text-[#c98a62]" }, "Ghost of Yōtei • Dual Katanas")
        )
      )
    )
  );
}

// 3D Curved Wrap-Around Carousel for Projects (Framer CurvedCarousel Engine)
function ProjectsSection() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [viewMode, setViewMode] = useState('curved'); // 'curved' | 'grid'
  const [autoplay, setAutoplay] = useState(true);
  const [isDragging, setIsDragging] = useState(false);
  const [dragStartX, setDragStartX] = useState(0);
  const [dragOffset, setDragOffset] = useState(0);
  const [activeModal, setActiveModal] = useState(null);
  const autoplayTimerRef = useRef(null);

  const projects = [
    {
      id: "floatchat",
      title: "FloatChat: Ocean AI",
      number: "01",
      category: "Ministry of Earth Sciences",
      date: "2025",
      image: "assets/projects/proj1.png",
      desc: "Conversational oceanographic platform querying deep-sea ARGO float telemetry using Hybrid RAG (Text-to-SQL + FAISS vector search), FastAPI backend, and Leaflet.js interactive maps.",
      stack: ["Hybrid RAG", "FastAPI", "FAISS", "Text-to-SQL", "Leaflet.js"],
      link: "#terminal"
    },
    {
      id: "hackrx",
      title: "Insurance Q&A Engine",
      number: "02",
      category: "Bajaj HackRx Qualifier",
      date: "2025",
      image: "assets/projects/proj2.png",
      desc: "High-throughput document intelligence service using PyMuPDF chunking, FAISS semantic search, multi-key Groq API rotation, and two-tier caching guaranteeing responses within 5-second SLA.",
      stack: ["FastAPI", "FAISS", "Groq API", "PyMuPDF", "Semantic Search"],
      link: "#terminal"
    },
    {
      id: "banking",
      title: "Banking Analytics",
      number: "03",
      category: "Financial Intelligence",
      date: "2025",
      image: "assets/projects/proj3.png",
      desc: "Interactive analytics suite analyzing 500+ customers and 5,000+ transactions with SQLite relational queries, KPI telemetry cards, cohort segmentation, and dynamic Plotly charts.",
      stack: ["Python", "Streamlit", "SQLite", "Plotly", "Pandas"],
      link: "#terminal"
    },
    {
      id: "kanban",
      title: "Linked-List Kanban",
      number: "04",
      category: "Data Structures & Systems",
      date: "2026",
      image: "assets/projects/proj4.png",
      desc: "Trello-like Kanban workflow engine in Java utilizing custom Singly Linked List with head/tail pointers and Hash Map stage indexing to achieve O(1) column retrieval and stage transitions.",
      stack: ["Java", "Singly Linked List", "Hash Map", "O(1) Stage Routing"],
      link: "#terminal"
    },
    {
      id: "sakai_os",
      title: "Sakai OS CRT Workstation",
      number: "05",
      category: "Interactive Retro Systems // 冥人",
      date: "2026",
      image: "assets/projects/proj5.png",
      desc: "Authentic vintage CRT terminal with phosphor amber display, scanlines, window manager, and interactive CLI console celebrating Ghost of Tsushima & Yōtei.",
      stack: ["React 18", "Retro CRT", "Audio FX", "CLI Bash", "Phosphor Amber"],
      link: "#terminal"
    },
    {
      id: "duel",
      title: "Samurai Duel Engine",
      number: "06",
      category: "High-Performance Motion // GSAP",
      date: "2026",
      image: "assets/projects/proj6.png",
      desc: "Choreographed combat standoff between Jin Sakai and Atsu featuring dynamic forward charge, blade clash, parry recoil, screen tremor, and spark particle systems.",
      stack: ["GSAP 3", "Interactive Duel", "Synthesized Web Audio", "State Machine"],
      link: "#duel-section"
    },
    {
      id: "aimemory",
      title: "ai-memory Systems PR",
      number: "07",
      category: "Upstream Rust Core (15.8k stars)",
      date: "2025",
      image: "assets/projects/proj7.png",
      desc: "Upstream PR #422: Resolved Pi/OMP hook collisions via agent-distinct filenames & routed OMP profiles in high-profile Rust AI memory architecture.",
      stack: ["Rust", "Hook Routing", "Systems Architecture", "Upstream PR"],
      link: "https://github.com/akitaonrails/ai-memory/pull/422"
    },
    {
      id: "crimson_moon_pixel",
      title: "Crimson Moon Pagoda",
      number: "08",
      category: "16-Bit Pixel Art // Feudal Night",
      date: "2026",
      image: "assets/pixel/crimson_moon_pagoda.jpg",
      desc: "Moonlit pagoda village reflecting across tranquil waters beneath a giant crimson full moon.",
      stack: ["16-Bit Pixel Art", "Crimson Moon", "Feudal Night", "Retro Art"],
      link: "#pixel-chronicles"
    },
    {
      id: "turquoise_peaks_pixel",
      title: "Turquoise Temple Peaks",
      number: "09",
      category: "16-Bit Retro // Alpine Sanctuary",
      date: "2026",
      image: "assets/pixel/turquoise_temple_peaks.jpg",
      desc: "Traditional multi-tiered Japanese sanctuary framed by sakura blossoms and towering snow-capped peaks.",
      stack: ["16-Bit Retro", "Alpine Temple", "Sakura Blossom", "Samurai Aesthetic"],
      link: "#pixel-chronicles"
    },
    {
      id: "torii_moon_slide",
      title: "Torii Moon Samurai",
      number: "10",
      category: "Feudal Silhouette // Full Moon",
      date: "2026",
      image: "assets/pixel/torii_moon_samurai.jpg",
      desc: "Lone samurai standing beneath a sacred Torii gate framed by pine forests, snowy peaks, and a glowing full moon.",
      stack: ["Torii Gate", "Full Moon", "Samurai Silhouette", "Vector Art"],
      link: "#pixel-chronicles"
    },
    {
      id: "torii_mist_slide",
      title: "Misty Torii Ronin",
      number: "11",
      category: "Monochrome Ink // Forest Gate",
      date: "2026",
      image: "assets/pixel/torii_mist_ronin.jpg",
      desc: "Kasa-hat ronin with katana beneath an ancient Torii gate in a misty forest.",
      stack: ["Monochrome Ink", "Torii Gate", "Ronin", "Atmospheric"],
      link: "#pixel-chronicles"
    },
    {
      id: "sumie",
      title: "Ghost of Tsushima & Yōtei",
      number: "12",
      category: "Sumi-e Motion Visuals",
      date: "2026",
      image: "assets/atsu_sumie.jpg",
      desc: "Cinematic traditional Japanese ink wash sumi-e poster art integrated with responsive canvas particle motion and authentic samurai choreography.",
      stack: ["Sumi-e Art", "Canvas 2D", "Interactive Motion", "Samurai Aesthetic"],
      link: "#duel-section"
    }
  ];

  const total = projects.length;

  const nextSlide = () => {
    setCurrentIndex(prev => (prev + 1) % total);
  };

  const prevSlide = () => {
    setCurrentIndex(prev => (prev - 1 + total) % total);
  };

  // Autoplay loop (pauses when user hovers, drags, or opens modal)
  useEffect(() => {
    if (!autoplay || isDragging || viewMode !== 'curved' || activeModal) return;
    autoplayTimerRef.current = setInterval(() => {
      nextSlide();
    }, 4500);
    return () => clearInterval(autoplayTimerRef.current);
  }, [autoplay, isDragging, viewMode, activeModal]);

  // Pointer drag gestures for 3D curved cylinder
  const handlePointerDown = (e) => {
    setIsDragging(true);
    setDragStartX(e.clientX || (e.touches && e.touches[0].clientX) || 0);
    setDragOffset(0);
  };

  const handlePointerMove = (e) => {
    if (!isDragging) return;
    const clientX = e.clientX || (e.touches && e.touches[0].clientX) || 0;
    const diff = clientX - dragStartX;
    setDragOffset(diff);
  };

  const handlePointerUp = () => {
    if (!isDragging) return;
    setIsDragging(false);
    if (dragOffset < -50) {
      nextSlide();
    } else if (dragOffset > 50) {
      prevSlide();
    }
    setDragOffset(0);
  };

  return React.createElement("section", { id: "projects", className: "py-20 px-4 sm:px-6 max-w-7xl mx-auto z-20 relative select-none" },
    // Section Header & View Mode Switcher
    React.createElement("div", { className: "flex flex-col sm:flex-row items-center justify-between gap-4 mb-10" },
      React.createElement("div", { className: "text-center sm:text-left" },
        React.createElement("span", { className: "font-mono text-xs text-[#A52A2A] tracking-widest uppercase block mb-1" },
          "3D CURVED CAROUSEL // FRAMER PANORAMIC ENGINE"
        ),
        React.createElement("h2", { className: "font-display text-2xl sm:text-4xl font-extrabold text-[#1E1D1B]" },
          "Featured Projects"
        ),
        React.createElement("p", { className: "text-[#5C5850] text-xs sm:text-sm mt-1" },
          "Panoramic 3D cylindrical wrap-around carousel. Drag to spin or click any poster card to inspect."
        )
      ),

      // View Switcher (3D Curved Cylinder vs Grid Matrix)
      React.createElement("div", { className: "flex items-center gap-1.5 sumie-card border border-[#cbbda5]/15 p-1 rounded-full text-xs font-mono" },
        React.createElement("button", {
          onClick: () => setViewMode('curved'),
          className: `px-3.5 py-1.5 rounded-full transition-all flex items-center gap-1.5 cursor-pointer ${
            viewMode === 'curved' ? 'bg-[#A52A2A] text-[#F3EFE4] font-semibold shadow-md' : 'text-[#5C5850] hover:text-[#1E1D1B]'
          }`
        },
          React.createElement("span", { className: "w-2 h-2 rounded-full bg-white animate-pulse" }),
          "3D Curved Carousel"
        ),
        React.createElement("button", {
          onClick: () => setViewMode('grid'),
          className: `px-3.5 py-1.5 rounded-full transition-all cursor-pointer ${
            viewMode === 'grid' ? 'bg-[#A52A2A] text-[#F3EFE4] font-semibold shadow-md' : 'text-[#5C5850] hover:text-[#1E1D1B]'
          }`
        }, "Grid Matrix")
      )
    ),

    // VIEW 1: 3D CURVED WRAP-AROUND PANORAMIC CAROUSEL (Framer CurvedCarousel)
    viewMode === 'curved' ? React.createElement("div", {
      className: "relative w-full min-h-[520px] sm:min-h-[580px] rounded-3xl bg-[#EAE3D2] border border-[#1E1D1B]/15 overflow-hidden flex flex-col justify-between py-6 px-2 sm:px-4 shadow-2xl",
      onMouseEnter: () => setAutoplay(false),
      onMouseLeave: () => setAutoplay(true),
      onPointerDown: handlePointerDown,
      onPointerMove: handlePointerMove,
      onPointerUp: handlePointerUp,
      style: { touchAction: "pan-y" }
    },
      // Ambient radial lighting behind 3D cards
      React.createElement("div", {
        className: "absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,rgba(200,121,72,0.1),transparent_70%)] pointer-events-none"
      }),

      // Panoramic Concave Curved Carousel Stage (Side-by-Side, Zero Overlap)
      React.createElement("div", {
        className: "relative w-full h-[350px] sm:h-[390px] flex items-center justify-center overflow-hidden",
        style: {
          perspective: "1400px",
          perspectiveOrigin: "50% 50%",
          transformStyle: "preserve-3d"
        }
      },
        projects.map((p, index) => {
          // Compute shortest cyclic distance (-3 to +3)
          let delta = index - currentIndex;
          if (delta > total / 2) delta -= total;
          if (delta < -total / 2) delta += total;

          const isVisible = Math.abs(delta) <= 3;
          if (!isVisible) return null;

          const isCenter = delta === 0;

          // Wide Concave Arc Projection: cards sit side-by-side with clear gaps
          const arcRadius = 920;
          const angle = delta * 16; // degrees along wide concave arc
          const angleRad = (angle * Math.PI) / 180;

          const x = Math.sin(angleRad) * arcRadius + (isDragging ? dragOffset * 0.55 : 0);
          const z = (1 - Math.cos(angleRad)) * 180;
          const rotateY = -angle * 0.85;
          const opacity = Math.abs(delta) === 3 ? 0.55 : 1;
          const zIndex = 20 - Math.abs(delta);

          return React.createElement("div", {
            key: p.id,
            onClick: () => {
              if (!isCenter) setCurrentIndex(index);
              else setActiveModal(p);
            },
            className: `absolute w-[195px] sm:w-[215px] h-[275px] sm:h-[310px] rounded-2xl overflow-hidden transition-all duration-300 select-none group cursor-pointer ${
              isCenter
                ? 'border-2 border-[#A52A2A] shadow-[0_18px_40px_rgba(0,0,0,0.85)]'
                : 'border border-[#1E1D1B]/15 hover:border-[#A52A2A]/70 shadow-lg'
            }`,
            style: {
              transform: `translateX(${x.toFixed(1)}px) translateZ(${z.toFixed(1)}px) rotateY(${rotateY.toFixed(1)}deg)`,
              transformOrigin: "50% 50%",
              opacity: opacity,
              zIndex: zIndex,
              backfaceVisibility: "hidden"
            }
          },
            // Full-Bleed Card Poster Image
            React.createElement("img", {
              src: p.image,
              alt: p.title,
              className: "w-full h-full object-cover pointer-events-none select-none group-hover:scale-105 transition-transform duration-500"
            }),

            // Clean Minimal Bottom Vignette (Title Left + Slide Number Right)
            React.createElement("div", {
              className: "absolute inset-0 bg-gradient-to-t from-black/90 via-black/15 to-transparent flex flex-col justify-end p-4 pointer-events-none"
            },
              React.createElement("div", { className: "flex justify-between items-end gap-2" },
                React.createElement("h3", { className: "font-display text-sm sm:text-base font-bold text-[#F3EFE4] leading-snug truncate" },
                  p.title
                ),
                React.createElement("span", { className: "font-mono text-[11px] text-[#F3EFE4]/60 tracking-wider shrink-0" },
                  p.number
                )
              )
            )
          );
        })
      ),

      // Bottom Navigation Toolbar: Prev / Next buttons & Pagination Dots
      React.createElement("div", { className: "flex items-center justify-between px-4 sm:px-8 pt-4 border-t border-[#1E1D1B]/10 relative z-30" },
        // Prev Arrow Button
        React.createElement("button", {
          onClick: prevSlide,
          className: "w-10 h-10 rounded-full bg-[#1E1D1B]/[0.05] hover:bg-[#A52A2A] hover:text-[#1E1D1B] border border-[#1E1D1B]/15 text-[#3D3A35] flex items-center justify-center transition-colors shadow-md cursor-pointer",
          title: "Previous Project"
        },
          React.createElement("svg", { className: "w-4 h-4 fill-none stroke-current stroke-2", viewBox: "0 0 24 24" },
            React.createElement("path", { strokeLinecap: "round", strokeLinejoin: "round", d: "M15 19l-7-7 7-7" })
          )
        ),

        // Carousel Pagination Indicators
        React.createElement("div", { className: "flex items-center gap-2" },
          projects.map((_, dotIdx) =>
            React.createElement("button", {
              key: dotIdx,
              onClick: () => setCurrentIndex(dotIdx),
              className: `transition-all rounded-full cursor-pointer ${
                currentIndex === dotIdx ? 'w-6 h-2 bg-[#A52A2A]' : 'w-2 h-2 bg-white/20 hover:bg-white/40'
              }`,
              title: `Go to project ${dotIdx + 1}`
            })
          )
        ),

        // Next Arrow Button
        React.createElement("button", {
          onClick: nextSlide,
          className: "w-10 h-10 rounded-full bg-[#1E1D1B]/[0.05] hover:bg-[#A52A2A] hover:text-[#1E1D1B] border border-[#1E1D1B]/15 text-[#3D3A35] flex items-center justify-center transition-colors shadow-md cursor-pointer",
          title: "Next Project"
        },
          React.createElement("svg", { className: "w-4 h-4 fill-none stroke-current stroke-2", viewBox: "0 0 24 24" },
            React.createElement("path", { strokeLinecap: "round", strokeLinejoin: "round", d: "M9 5l7 7-7 7" })
          )
        )
      )
    ) :
    // VIEW 2: CLASSIC GRID MATRIX (With Poster Imagery)
    React.createElement("div", { className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6" },
      projects.map((p, idx) =>
        React.createElement("div", {
          key: idx,
          onClick: () => setActiveModal(p),
          className: "sumie-card border border-[#cbbda5]/15 hover:border-[#A52A2A]/50 rounded-2xl overflow-hidden flex flex-col justify-between group transition-all duration-200 shadow-xl cursor-pointer"
        },
          React.createElement("div", { className: "w-full h-48 overflow-hidden relative" },
            React.createElement("img", {
              src: p.image,
              alt: p.title,
              className: "w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            }),
            React.createElement("div", { className: "absolute top-3 left-3 bg-black/60 backdrop-blur-md px-2.5 py-1 rounded text-[10px] font-mono text-[#d49a74] border border-[#1E1D1B]/15" },
              p.category
            ),
            React.createElement("div", { className: "absolute top-3 right-3 font-mono text-xs text-[#1E1D1B]/70 bg-black/60 px-2 py-0.5 rounded" },
              p.number
            )
          ),
          React.createElement("div", { className: "p-5 flex-1 flex flex-col justify-between" },
            React.createElement("div", null,
              React.createElement("h3", { className: "font-display text-base font-bold text-[#1E1D1B] mb-2 group-hover:text-[#A52A2A] transition-colors flex items-center justify-between" },
                React.createElement("span", null, p.title),
                Icons.arrowUpRight
              ),
              React.createElement("p", { className: "text-[#5C5850] text-xs leading-relaxed line-clamp-3 mb-4" }, p.desc)
            ),
            React.createElement("div", { className: "flex flex-wrap gap-1.5 pt-3 border-t border-[#1E1D1B]/10 font-mono text-[10px] text-[#5C5850]" },
              p.stack.slice(0, 3).map((t, i) =>
                React.createElement("span", { key: i, className: "bg-[#1E1D1B]/[0.05] px-2 py-0.5 rounded" }, t)
              )
            )
          )
        )
      )
    ),

    // Expanded Project Detail Modal
    activeModal && React.createElement("div", {
      className: "fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md",
      onClick: () => setActiveModal(null)
    },
      React.createElement("div", {
        className: "bg-[#181a24] border border-[#A52A2A]/50 rounded-3xl max-w-lg w-full overflow-hidden shadow-2xl relative",
        onClick: e => e.stopPropagation()
      },
        // Modal Header Image Banner
        React.createElement("div", { className: "w-full h-52 relative" },
          React.createElement("img", {
            src: activeModal.image,
            alt: activeModal.title,
            className: "w-full h-full object-cover"
          }),
          React.createElement("div", { className: "absolute inset-0 bg-gradient-to-t from-[#181a24] via-black/40 to-transparent" }),
          React.createElement("button", {
            onClick: () => setActiveModal(null),
            className: "absolute top-4 right-4 w-8 h-8 rounded-full bg-black/60 hover:bg-black/90 text-[#1E1D1B] flex items-center justify-center border border-white/20 transition-colors cursor-pointer"
          }, Icons.close),
          React.createElement("div", { className: "absolute bottom-3 left-5 font-mono text-xs text-[#d49a74] bg-black/60 px-3 py-1 rounded-full border border-[#1E1D1B]/15" },
            activeModal.category
          )
        ),

        // Modal Content
        React.createElement("div", { className: "p-6" },
          React.createElement("div", { className: "flex justify-between items-center mb-2" },
            React.createElement("h3", { className: "font-display text-xl font-bold text-[#1E1D1B]" }, activeModal.title),
            React.createElement("span", { className: "font-mono text-xs text-[#5C5850]" }, activeModal.date)
          ),
          React.createElement("p", { className: "text-[#3D3A35] text-xs sm:text-sm leading-relaxed mb-6 font-sans" },
            activeModal.desc
          ),

          // Tech stack tags
          React.createElement("div", { className: "mb-6" },
            React.createElement("span", { className: "text-[11px] font-mono text-[#cba05c] uppercase tracking-wider block mb-2" }, "Architectural Stack:"),
            React.createElement("div", { className: "flex flex-wrap gap-2" },
              activeModal.stack.map((st, sIdx) =>
                React.createElement("span", {
                  key: sIdx,
                  className: "text-xs font-mono bg-[#1E1D1B]/[0.05] border border-[#1E1D1B]/15 text-[#2B2926] px-2.5 py-1 rounded-lg"
                }, st)
              )
            )
          ),

          // Action link
          React.createElement("div", { className: "flex justify-end gap-3 pt-4 border-t border-[#1E1D1B]/15" },
            React.createElement("button", {
              onClick: () => setActiveModal(null),
              className: "px-4 py-2 rounded-xl border border-[#1E1D1B]/15 text-xs font-mono text-[#3D3A35] hover:bg-[#1E1D1B]/[0.05] transition-colors"
            }, "Close"),
            React.createElement("a", {
              href: activeModal.link,
              onClick: () => setActiveModal(null),
              className: "px-5 py-2 rounded-xl sumie-btn bg-[#A52A2A] hover:bg-[#872020] text-[#F3EFE4] text-xs font-display font-bold flex items-center gap-1.5 transition-colors shadow-lg"
            },
              React.createElement("span", null, "Launch Telemetry"),
              Icons.arrowUpRight
            )
          )
        )
      )
    )
  );
}

// Open Source Contributions & Verified LeetCode Metrics
function OpenSourceAndLeetCodeSection() {
  const prs = [
    {
      repo: "ai-memory",
      stars: "15.8k stars",
      lang: "Rust",
      desc: "Resolved Pi/OMP hook collision via agent-distinct filenames; implemented OMP profile routing (--profile) and automated stale hook cleanup.",
      pr: "https://github.com/akitaonrails/ai-memory/pull/422"
    },
    {
      repo: "munder-difflin",
      stars: "9.5k stars",
      lang: "TypeScript",
      desc: "Patched cross-platform tilde-expansion for Windows backslashes (~\\) and bare ~ in core statAbs API; added automated test suite.",
      pr: "https://github.com/HarnessMD/munder-difflin/pull/179"
    },
    {
      repo: "Domoticz",
      stars: "3.8k stars",
      lang: "C++",
      desc: "Corrected invalid %q format specifiers in WebServer and fixed unclosed parenthesis in BasePush telemetry logs to prevent format string errors.",
      pr: "https://github.com/domoticz/domoticz/pull/6969"
    }
  ];

  return React.createElement("section", { id: "opensource", className: "py-20 px-6 max-w-6xl mx-auto z-20 relative" },
    React.createElement("div", { className: "grid grid-cols-1 lg:grid-cols-2 gap-10 items-stretch" },
      
      // Left: Open Source PRs
      React.createElement("div", { className: "flex flex-col justify-between" },
        React.createElement("div", null,
          React.createElement("span", { className: "font-mono text-xs text-[#A52A2A] tracking-widest uppercase block mb-2" }, "UPSTREAM MERGES"),
          React.createElement("h2", { className: "font-display text-3xl font-bold text-[#1E1D1B] mb-6" }, "Open Source Contributions"),
          React.createElement("div", { className: "flex flex-col gap-4" },
            prs.map((p, idx) =>
              React.createElement("a", {
                key: idx,
                href: p.pr,
                target: "_blank",
                rel: "noreferrer",
                className: "sumie-card border border-[#cbbda5]/15 hover:border-[#A52A2A]/50 p-5 rounded-xl transition-all block group"
              },
                React.createElement("div", { className: "flex justify-between items-center mb-2" },
                  React.createElement("span", { className: "font-display font-bold text-[#1E1D1B] group-hover:text-[#A52A2A] transition-colors" }, p.repo),
                  React.createElement("span", { className: "font-mono text-xs text-[#c98a62]" }, p.stars, " • ", p.lang)
                ),
                React.createElement("p", { className: "text-xs text-[#5C5850] leading-relaxed mb-3" }, p.desc),
                React.createElement("span", { className: "text-xs font-mono text-[#6E695F] group-hover:text-[#1E1D1B] transition-colors flex items-center gap-1" },
                  React.createElement("span", null, "View Merged PR"),
                  Icons.arrowUpRight
                )
              )
            )
          )
        )
      ),

      // Right: Verified LeetCode Gauge (@GV2023006226)
      React.createElement("div", { id: "leetcode", className: "sumie-card border border-[#cbbda5]/15 p-8 rounded-2xl flex flex-col justify-between shadow-xl" },
        React.createElement("div", null,
          React.createElement("div", { className: "flex justify-between items-center mb-6" },
            React.createElement("span", { className: "font-mono text-xs text-[#A52A2A] tracking-widest uppercase" }, "LEETCODE PROFILE"),
            React.createElement("a", {
              href: "https://leetcode.com/u/GV2023006226/",
              target: "_blank",
              rel: "noreferrer",
              className: "font-mono text-xs text-[#5C5850] hover:text-[#1E1D1B] flex items-center gap-1"
            },
              React.createElement("span", null, "@GV2023006226"),
              Icons.arrowUpRight
            )
          ),

          React.createElement("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-8 items-center bg-[#F3EFE4] p-6 rounded-xl border border-[#1E1D1B]/10" },
            // Gauge
            React.createElement("div", { className: "relative flex flex-col items-center justify-center" },
              React.createElement("svg", { className: "w-40 h-40 -rotate-90", viewBox: "0 0 120 120" },
                React.createElement("circle", { cx: "60", cy: "60", r: "50", fill: "none", stroke: "#1c202d", strokeWidth: "8" }),
                React.createElement("circle", { cx: "60", cy: "60", r: "50", fill: "none", stroke: "#00b8a3", strokeWidth: "8", strokeDasharray: "314", strokeDashoffset: "175", strokeLinecap: "round" }),
                React.createElement("circle", { cx: "60", cy: "60", r: "50", fill: "none", stroke: "#ffc01e", strokeWidth: "8", strokeDasharray: "314", strokeDashoffset: "245", strokeLinecap: "round" }),
                React.createElement("circle", { cx: "60", cy: "60", r: "50", fill: "none", stroke: "#ff375f", strokeWidth: "8", strokeDasharray: "314", strokeDashoffset: "295", strokeLinecap: "round" })
              ),
              React.createElement("div", { className: "absolute inset-0 flex flex-col items-center justify-center text-center" },
                React.createElement("div", { className: "font-display font-black text-3xl text-[#1E1D1B]" }, "416", React.createElement("span", { className: "text-xs font-normal text-[#6E695F]" }, "/4124")),
                React.createElement("div", { className: "text-xs text-emerald-400 font-mono mt-1 flex items-center justify-center gap-1" }, Icons.check, "Solved"),
                React.createElement("div", { className: "text-[10px] text-[#6E695F] font-mono" }, "1 Attempting")
              )
            ),

            // Breakdown
            React.createElement("div", { className: "flex flex-col gap-3 font-mono" },
              React.createElement("div", { className: "bg-[#EAE3D2] p-3 rounded-lg border border-[#1E1D1B]/10 flex justify-between items-center" },
                React.createElement("span", { className: "text-[#00b8a3] text-xs font-bold" }, "Easy"),
                React.createElement("span", { className: "text-[#1E1D1B] text-sm font-bold" }, "179 ", React.createElement("span", { className: "text-xs text-[#6E695F]" }, "/ 978"))
              ),
              React.createElement("div", { className: "bg-[#EAE3D2] p-3 rounded-lg border border-[#1E1D1B]/10 flex justify-between items-center" },
                React.createElement("span", { className: "text-[#ffc01e] text-xs font-bold" }, "Med."),
                React.createElement("span", { className: "text-[#1E1D1B] text-sm font-bold" }, "187 ", React.createElement("span", { className: "text-xs text-[#6E695F]" }, "/ 2152"))
              ),
              React.createElement("div", { className: "bg-[#EAE3D2] p-3 rounded-lg border border-[#1E1D1B]/10 flex justify-between items-center" },
                React.createElement("span", { className: "text-[#ff375f] text-xs font-bold" }, "Hard"),
                React.createElement("span", { className: "text-[#1E1D1B] text-sm font-bold" }, "50 ", React.createElement("span", { className: "text-xs text-[#6E695F]" }, "/ 994"))
              )
            )
          )
        ),

        React.createElement("div", { className: "mt-6 pt-4 border-t border-[#1E1D1B]/15 flex justify-between items-center text-xs font-mono text-[#5C5850]" },
          React.createElement("span", null, "Handle: GV2023006226"),
          React.createElement("a", {
            href: "https://leetcode.com/u/GV2023006226/",
            target: "_blank",
            rel: "noreferrer",
            className: "text-[#A52A2A] hover:underline"
          }, "Open LeetCode →")
        )
      )
    )
  );
}

// Official Brand Tech Stack Icons from assets/icons/
const TechIcons = {
  rust: React.createElement("img", { src: "assets/icons/rust.svg", alt: "Rust", className: "w-full h-full object-contain pointer-events-none select-none filter drop-shadow" }),
  typescript: React.createElement("img", { src: "assets/icons/typescript.svg", alt: "TypeScript", className: "w-full h-full object-contain pointer-events-none select-none filter drop-shadow" }),
  cpp: React.createElement("img", { src: "assets/icons/cpp.svg", alt: "C++", className: "w-full h-full object-contain pointer-events-none select-none filter drop-shadow" }),
  python: React.createElement("img", { src: "assets/icons/python.svg", alt: "Python", className: "w-full h-full object-contain pointer-events-none select-none filter drop-shadow" }),
  fastapi: React.createElement("img", { src: "assets/icons/fastapi.svg", alt: "FastAPI", className: "w-full h-full object-contain pointer-events-none select-none filter drop-shadow" }),
  leetcode: React.createElement("img", { src: "assets/icons/leetcode.svg", alt: "LeetCode", className: "w-full h-full object-contain pointer-events-none select-none filter drop-shadow" }),
  react: React.createElement("img", { src: "assets/icons/react.svg", alt: "React", className: "w-full h-full object-contain pointer-events-none select-none filter drop-shadow" }),
  nextjs: React.createElement("img", { src: "assets/icons/nextjs.svg", alt: "Next.js", className: "w-full h-full object-contain pointer-events-none select-none filter drop-shadow" }),
  docker: React.createElement("img", { src: "assets/icons/docker.svg", alt: "Docker", className: "w-full h-full object-contain pointer-events-none select-none filter drop-shadow" }),
  tailwind: React.createElement("img", { src: "assets/icons/tailwind.svg", alt: "Tailwind CSS", className: "w-full h-full object-contain pointer-events-none select-none filter drop-shadow" }),
  git: React.createElement("img", { src: "assets/icons/git.svg", alt: "Git", className: "w-full h-full object-contain pointer-events-none select-none filter drop-shadow" }),
  linux: React.createElement("img", { src: "assets/icons/linux.svg", alt: "Linux", className: "w-full h-full object-contain pointer-events-none select-none filter drop-shadow" }),
  database: React.createElement("img", { src: "assets/icons/database.svg", alt: "SQLite", className: "w-full h-full object-contain pointer-events-none select-none filter drop-shadow" }),
  threejs: React.createElement("img", { src: "assets/icons/threejs.svg", alt: "Three.js", className: "w-full h-full object-contain pointer-events-none select-none filter drop-shadow" })
};

// Technical Arsenal with Framer FloatTiles Interactive Engine
const TechItems = [
  {
    id: "rust",
    name: "Rust",
    category: "Core Systems & Hooks",
    tag: "ai-memory (15.8k stars)",
    desc: "Upstream PR #422: Resolved Pi/OMP hook collisions via agent-distinct filenames & routed OMP profiles.",
    size: 82,
    rotation: -4,
    link: "https://github.com/akitaonrails/ai-memory/pull/422"
  },
  {
    id: "typescript",
    name: "TypeScript",
    category: "Fullstack Architecture",
    tag: "munder-difflin (9.5k stars)",
    desc: "Upstream PR #179: Patched cross-platform tilde-expansion in core statAbs API for Windows backslashes (~\\\\).",
    size: 84,
    rotation: 5,
    link: "https://github.com/HarnessMD/munder-difflin/pull/179"
  },
  {
    id: "cpp",
    name: "C++",
    category: "Telemetry & WebServer",
    tag: "Domoticz (3.8k stars)",
    desc: "Upstream PR #6969: Patched format string telemetry vulnerabilities in WebServer core engine.",
    size: 80,
    rotation: -3,
    link: "https://github.com/domoticz/domoticz/pull/6969"
  },
  {
    id: "python",
    name: "Python",
    category: "AI, RAG & FAISS",
    tag: "FloatChat / SIH AI",
    desc: "Built hybrid dense-sparse vector RAG retrieval with FastAPI, FAISS, and PyMuPDF document chunking pipeline.",
    size: 82,
    rotation: 4,
    link: "#projects"
  },
  {
    id: "fastapi",
    name: "FastAPI",
    category: "Async Microservices",
    tag: "INCOIS Deep-Sea AI",
    desc: "High-throughput asynchronous REST APIs handling chunked queries, embeddings, and real-time inference.",
    size: 78,
    rotation: -5,
    link: "#projects"
  },
  {
    id: "leetcode",
    name: "LeetCode DSA",
    category: "Algorithms & Systems",
    tag: "416 Solved (@GV2023006226)",
    desc: "179 Easy, 187 Medium, 50 Hard solved. Strong foundations in graph traversals, DP, and custom data structures.",
    size: 86,
    rotation: 2,
    link: "https://leetcode.com/u/GV2023006226/"
  },
  {
    id: "react",
    name: "React 18",
    category: "Component Systems",
    tag: "maunas.in & Portfolios",
    desc: "Engineered single-page interactive interfaces with custom Canvas layers, state machines, and physics hooks.",
    size: 82,
    rotation: -2,
    link: "https://maunas.in"
  },
  {
    id: "nextjs",
    name: "Next.js",
    category: "Server Components",
    tag: "Production SSR",
    desc: "Fullstack SSR and edge routing with optimized bundle hydration, SEO, and static generation.",
    size: 80,
    rotation: 6,
    link: "#projects"
  },
  {
    id: "docker",
    name: "Docker",
    category: "DevOps & Containers",
    tag: "Container Workflows",
    desc: "Multi-stage Docker builds, containerized FastAPI microservices, and reproducible production environments.",
    size: 78,
    rotation: -4,
    link: "#projects"
  },
  {
    id: "tailwind",
    name: "Tailwind CSS",
    category: "Design Systems",
    tag: "Tokenized Styling",
    desc: "Custom utility-first tokenized design systems with fluid typography scales and lightweight dark-mode palettes.",
    size: 76,
    rotation: 3,
    link: "#projects"
  },
  {
    id: "git",
    name: "Git & GitHub",
    category: "Version Control & PRs",
    tag: "15.8k stars Repos",
    desc: "Advanced git rebase, bisect, branching workflows, and upstream open-source PR collaboration.",
    size: 80,
    rotation: -6,
    link: "https://github.com/kdahal7"
  },
  {
    id: "linux",
    name: "Linux / POSIX",
    category: "POSIX Environment",
    tag: "Bash & System Calls",
    desc: "POSIX shell scripting, file descriptors, signals, process management, and remote SSH administration.",
    size: 78,
    rotation: 4,
    link: "#terminal"
  },
  {
    id: "database",
    name: "SQLite & SQL",
    category: "Relational Schemas",
    tag: "Banking Analytics",
    desc: "ACID transactions, indexed B-tree queries, and relational data modeling for analytics dashboards.",
    size: 76,
    rotation: -2,
    link: "#projects"
  },
  {
    id: "threejs",
    name: "Three.js & GSAP",
    category: "WebGL Motion",
    tag: "120 FPS Visuals",
    desc: "3D perspective cameras, procedural particle point clouds, and orchestrated combat timelines.",
    size: 80,
    rotation: 5,
    link: "#duel-section"
  }
];

const GOLDEN_CONSTANT = 1.324717957244746;

function ToolsSection() {
  const [open, setOpen] = useState(null);
  const [viewMode, setViewMode] = useState('float');
  const containerRef = useRef(null);
  const itemRefs = useRef([]);
  const tileRefs = useRef([]);
  const chipRefs = useRef([]);
  const calmRef = useRef([]);
  const timeRef = useRef(0);
  const openRef = useRef(null);
  openRef.current = open;

  const n = TechItems.length;

  // Guaranteed non-overlapping orbital coordinates for all 14 tech tiles (min distance > 133px)
  const fixedPositions = [
    // Top Row (4 tiles)
    { x: 12, y: 14 },
    { x: 37, y: 14 },
    { x: 63, y: 14 },
    { x: 88, y: 14 },
    // Bottom Row (4 tiles)
    { x: 12, y: 86 },
    { x: 37, y: 86 },
    { x: 63, y: 86 },
    { x: 88, y: 86 },
    // Left Wing (3 tiles)
    { x: 10, y: 38 },
    { x: 22, y: 52 },
    { x: 10, y: 66 },
    // Right Wing (3 tiles)
    { x: 90, y: 38 },
    { x: 78, y: 52 },
    { x: 90, y: 66 }
  ];
  const positions = TechItems.map((item, i) => fixedPositions[i] || { x: 50, y: 50 });

  // Floating drift physics animation loop
  useEffect(() => {
    if (viewMode !== 'float') return;
    const container = containerRef.current;
    if (!container) return;

    let raf = 0;
    let last = performance.now();
    let running = true;

    // Lively zero-gravity orbital drift (24px amplitude, 8deg sway, figure-8 harmonic wave)
    const floatAmount = 24;
    const sway = 8;
    const floatSpeed = 1.45;
    const mousePos = { x: 0, y: 0, active: false };

    const handleMouseMove = (e) => {
      const rect = container.getBoundingClientRect();
      mousePos.x = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      mousePos.y = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
      mousePos.active = true;
    };
    const handleMouseLeave = () => {
      mousePos.active = false;
    };
    container.addEventListener("mousemove", handleMouseMove);
    container.addEventListener("mouseleave", handleMouseLeave);

    const tick = (now) => {
      if (!running) return;
      const dt = Math.min(64, now - last) / 1000;
      last = now;
      timeRef.current += dt;
      const t = timeRef.current;
      const currentOpen = openRef.current;

      for (let i = 0; i < n; i++) {
        const el = itemRefs.current[i];
        if (!el) continue;

        // Exponential calm settling when clicked so chip remains steady and readable
        const targetCalm = currentOpen === i ? 0 : 1;
        const cur = calmRef.current[i] === undefined ? 1 : calmRef.current[i];
        calmRef.current[i] = cur + (targetCalm - cur) * (1 - Math.exp(-7 * dt));
        const c = calmRef.current[i];

        const amp = floatAmount * c;
        const sw = sway * c;
        const sp = floatSpeed * (0.75 + ((i * 37) % 6) / 10);
        const ph = i * 2.399963;

        // Figure-8 Lissajous floating trajectory + subtle mouse parallax
        const parallaxX = mousePos.active ? mousePos.x * (10 + (i % 4) * 4) * c : 0;
        const parallaxY = mousePos.active ? mousePos.y * (10 + (i % 3) * 4) * c : 0;

        const dx = amp * Math.sin(t * sp * 0.85 + ph) + (amp * 0.28) * Math.cos(t * sp * 1.6 + ph) + parallaxX;
        const dy = amp * Math.cos(t * sp * 0.95 + ph * 1.4) + (amp * 0.25) * Math.sin(t * sp * 1.4 + ph) + parallaxY;
        const rot = (TechItems[i].rotation || 0) + sw * Math.sin(t * sp * 0.9 + ph * 2.1);
        const pulse = 1 + 0.035 * Math.sin(t * sp * 1.1 + ph) * c;

        el.style.transform = `translate3d(${dx.toFixed(2)}px, ${dy.toFixed(2)}px, 0) rotate(${rot.toFixed(2)}deg) scale(${pulse.toFixed(4)})`;
      }

      raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => {
      running = false;
      cancelAnimationFrame(raf);
      container.removeEventListener("mousemove", handleMouseMove);
      container.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, [viewMode]);

  // Close chip on Escape key or outside click
  useEffect(() => {
    if (open === null) return;
    const handleKey = (e) => {
      if (e.key === "Escape") setOpen(null);
    };
    const handleDown = (e) => {
      const el = itemRefs.current[open];
      if (el && !el.contains(e.target)) {
        setOpen(null);
      }
    };
    document.addEventListener("keydown", handleKey);
    document.addEventListener("pointerdown", handleDown);
    return () => {
      document.removeEventListener("keydown", handleKey);
      document.removeEventListener("pointerdown", handleDown);
    };
  }, [open]);

  return React.createElement("section", { id: "skills", className: "py-20 px-4 sm:px-6 max-w-6xl mx-auto z-20 relative select-none" },
    // Header & View Toggle Controls
    React.createElement("div", { className: "flex flex-col sm:flex-row items-center justify-between gap-4 mb-8" },
      React.createElement("div", { className: "text-center sm:text-left" },
        React.createElement("span", { className: "font-mono text-xs text-[#A52A2A] tracking-widest uppercase block mb-1" },
          "INTERACTIVE FLOATING TILES // FRAMER ENGINE"
        ),
        React.createElement("h2", { className: "font-display text-2xl sm:text-4xl font-extrabold text-[#1E1D1B]" },
          "Technical Arsenal"
        ),
        React.createElement("p", { className: "text-[#5C5850] text-xs sm:text-sm mt-1" },
          "Click any drifting tile to pop out its upstream telemetry, PRs, and architectural mastery."
        )
      ),

      // View Mode Toggle (Floating Drift vs Grid Matrix)
      React.createElement("div", { className: "flex items-center gap-1.5 sumie-card border border-[#cbbda5]/15 p-1 rounded-full text-xs font-mono" },
        React.createElement("button", {
          onClick: () => { setViewMode('float'); setOpen(null); },
          className: `px-3.5 py-1.5 rounded-full transition-all flex items-center gap-1.5 ${
            viewMode === 'float' ? 'bg-[#A52A2A] text-[#F3EFE4] font-semibold shadow-md' : 'text-[#5C5850] hover:text-[#1E1D1B]'
          }`
        },
          React.createElement("span", { className: "w-2 h-2 rounded-full bg-white animate-pulse" }),
          "Floating Drift"
        ),
        React.createElement("button", {
          onClick: () => { setViewMode('grid'); setOpen(null); },
          className: `px-3.5 py-1.5 rounded-full transition-all ${
            viewMode === 'grid' ? 'bg-[#A52A2A] text-[#F3EFE4] font-semibold shadow-md' : 'text-[#5C5850] hover:text-[#1E1D1B]'
          }`
        }, "Grid Matrix")
      )
    ),

    // VIEW 1: FLOATING TILES CANVAS
    viewMode === 'float' ? React.createElement("div", {
      ref: containerRef,
      className: "w-full min-h-[580px] sm:min-h-[640px] relative rounded-3xl bg-[#151720] border border-[#1E1D1B]/15 overflow-hidden shadow-2xl relative"
    },
      // Subtle background ambient circular radial gradient & dot matrix
      React.createElement("div", {
        className: "absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(200,121,72,0.08),transparent_65%)] pointer-events-none"
      }),
      React.createElement("div", {
        className: "absolute inset-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none"
      }),

      // Center Title Card: tiles float harmoniously around it
      React.createElement("div", {
        className: "absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-center pointer-events-none z-10 max-w-xs sm:max-w-md px-4"
      },
        React.createElement("div", { className: "inline-flex items-center gap-2 bg-[#EAE3D2]/85 backdrop-blur-md border border-[#1E1D1B]/15 px-3.5 py-1.5 rounded-full text-[11px] font-mono text-[#d49a74] mb-3 shadow-lg" },
          React.createElement("span", { className: "w-1.5 h-1.5 rounded-full bg-[#A52A2A]" }),
          "14 Core Technologies"
        ),
        React.createElement("h3", { className: "font-display text-xl sm:text-2xl font-bold text-[#1E1D1B] tracking-tight" },
          "Float Tile Engine"
        ),
        React.createElement("p", { className: "text-[#5C5850] text-xs mt-1.5 leading-relaxed font-sans" },
          "Continuous organic drift physics with harmonic sway. Tap any tile to reveal upstream contributions."
        )
      ),

      // Floating Tiles Loop
      TechItems.map((item, i) => {
        const isOpen = open === i;
        const pos = positions[i];
        const size = item.size || 80;
        const side = pos.y < 50 ? "bottom" : "top";
        const dist = size / 2 + 14;

        const placement = {
          top: `translate(-50%, calc(-100% - ${dist}px))`,
          bottom: `translate(-50%, ${dist}px)`
        };

        return React.createElement("div", {
          key: item.id,
          ref: el => { itemRefs.current[i] = el; },
          style: {
            position: "absolute",
            left: `${pos.x}%`,
            top: `${pos.y}%`,
            width: 0,
            height: 0,
            zIndex: isOpen ? 30 : 10,
            willChange: "transform"
          }
        },
          // Drifting Rounded Squircle Tile Button with Original Brand Logo
          React.createElement("button", {
            type: "button",
            ref: el => { tileRefs.current[i] = el; },
            onClick: () => setOpen(isOpen ? null : i),
            className: `group flex items-center justify-center rounded-2xl transition-all duration-200 cursor-pointer shadow-xl ${
              isOpen 
                ? 'border-2 border-[#A52A2A] bg-[#222533] scale-110 shadow-[0_0_28px_rgba(200,121,72,0.4)]' 
                : 'border border-[#1E1D1B]/15 hover:border-[#A52A2A]/70 bg-[#181a24] hover:bg-[#1e2230] hover:scale-105'
            }`,
            style: {
              position: "absolute",
              left: -size / 2,
              top: -size / 2,
              width: size,
              height: size
            },
            title: `${item.name}: ${item.category}`
          },
            // Original Brand Tech Logo
            React.createElement("div", {
              className: "w-10 h-10 flex items-center justify-center p-0.5 group-hover:scale-110 transition-transform duration-200"
            }, TechIcons[item.id] || null)
          ),

          // Pop-Out Chip Label (Spring cubic-bezier on click)
          React.createElement("div", {
            ref: el => { chipRefs.current[i] = el; },
            style: {
              position: "absolute",
              left: 0,
              top: 0,
              transform: `${placement[side]} scale(${isOpen ? 1 : 0.6})`,
              transformOrigin: side === "top" ? "50% 100%" : "50% 0%",
              opacity: isOpen ? 1 : 0,
              visibility: isOpen ? "visible" : "hidden",
              transition: "transform 280ms cubic-bezier(0.34, 1.56, 0.64, 1), opacity 180ms ease, visibility 0s linear " + (isOpen ? "0s" : "280ms"),
              pointerEvents: isOpen ? "auto" : "none"
            },
            className: "w-[260px] sm:w-[280px] bg-[#181a24] border border-[#A52A2A]/50 rounded-2xl p-4 shadow-2xl backdrop-blur-xl text-left"
          },
            React.createElement("div", { className: "flex justify-between items-start mb-1" },
              React.createElement("h4", { className: "font-display font-bold text-[#1E1D1B] text-sm" }, item.name),
              React.createElement("span", { className: "text-[10px] font-mono text-[#d49a74] bg-[#A52A2A]/15 px-2 py-0.5 rounded border border-[#A52A2A]/30" },
                item.tag
              )
            ),
            React.createElement("div", { className: "text-[11px] font-mono text-[#cba05c] mb-1.5" }, item.category),
            React.createElement("p", { className: "text-[11px] text-[#3D3A35] font-sans leading-relaxed" }, item.desc),
            item.link && React.createElement("a", {
              href: item.link,
              target: item.link.startsWith("http") ? "_blank" : undefined,
              rel: "noreferrer",
              className: "inline-flex items-center gap-1 text-[11px] font-mono text-[#A52A2A] hover:text-[#d49a74] mt-2 pt-2 border-t border-[#1E1D1B]/15 w-full"
            },
              React.createElement("span", null, "Inspect Telemetry"),
              Icons.arrowUpRight
            )
          )
        );
      })
    ) :
    // VIEW 2: COMPACT GRID MATRIX
    React.createElement("div", { className: "grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4" },
      TechItems.map((item, idx) =>
        React.createElement("div", {
          key: idx,
          className: "sumie-card border border-[#cbbda5]/15 hover:border-[#A52A2A]/50 p-3.5 sm:p-5 rounded-2xl flex flex-col justify-between group transition-all duration-200 shadow-md min-w-0 overflow-hidden"
        },
          React.createElement("div", { className: "flex flex-col gap-2 mb-3 min-w-0" },
            React.createElement("div", { className: "flex items-center gap-2.5 min-w-0" },
              React.createElement("div", { className: "w-8 h-8 sm:w-9 sm:h-9 shrink-0 rounded-xl bg-[#1E1D1B]/[0.05] border border-[#1E1D1B]/15 flex items-center justify-center p-1.5 group-hover:border-[#A52A2A]/50 transition-colors" },
                TechIcons[item.id] || null
              ),
              React.createElement("span", { className: "font-display font-bold text-[#1E1D1B] text-sm sm:text-base leading-tight group-hover:text-[#A52A2A] transition-colors break-words" }, item.name)
            ),
            React.createElement("span", { className: "self-start text-[10px] font-mono text-[#A52A2A] bg-[#A52A2A]/10 px-2 py-0.5 rounded border border-[#A52A2A]/20 max-w-full break-words" }, item.tag)
          ),
          React.createElement("p", { className: "text-[11px] sm:text-xs text-[#5C5850] font-sans leading-relaxed" }, item.desc)
        )
      )
    )
  );
}

// Experience & Milestones Section
function ExperienceSection() {
  const experiences = [
    {
      company: "Kshatriya Maunas Parivar (maunas.in)",
      role: "AI-Assisted Web Developer Intern",
      period: "May 2026 – July 2026",
      desc: "Built community web platform interface and backend configurations. Troubleshot cross-device carrier timeouts on mobile networks (Jio/Airtel), successfully resolving CORS preflight, Netlify proxy routing, and production deployment across Netlify and Render."
    },
    {
      company: "Open Source Contributor (Rust, TypeScript, C++)",
      role: "Upstream Systems Contributor",
      period: "2024 – Present",
      desc: "Merged upstream fixes in Rust (ai-memory, 15.8k stars), TypeScript (munder-difflin, 9.5k stars), and C++ (Domoticz, 3.8k stars), resolving core hook collisions, Windows backslash path expansions, and format string telemetry errors."
    },
    {
      company: "GITAM University, Visakhapatnam",
      role: "B.Tech in Computer Science Engineering",
      period: "2023 – Present",
      desc: "Maintaining 8.21 CGPA with coursework across Data Structures, Algorithms, Object-Oriented Systems, Computer Architecture, and Relational Databases."
    }
  ];

  return React.createElement("section", { className: "py-20 px-6 max-w-4xl mx-auto z-20 relative" },
    React.createElement("div", { className: "text-center mb-14" },
      React.createElement("span", { className: "font-mono text-xs text-[#A52A2A] tracking-widest uppercase block mb-2" }, "TIMELINE"),
      React.createElement("h2", { className: "font-display text-3xl sm:text-4xl font-bold text-[#1E1D1B]" }, "Experience & Education")
    ),

    React.createElement("div", { className: "relative border-l border-[#1E1D1B]/15 pl-6 sm:pl-10 ml-4 sm:ml-8 flex flex-col gap-10" },
      experiences.map((exp, idx) =>
        React.createElement("div", { key: idx, className: "relative group" },
          React.createElement("span", {
            className: "absolute -left-[31px] sm:-left-[47px] top-1.5 w-4 h-4 rounded-full bg-[#EAE3D2] border-2 border-[#A52A2A] shadow-[0_0_8px_rgba(255,87,34,0.5)] group-hover:scale-125 transition-transform"
          }),
          React.createElement("div", { className: "flex flex-col sm:flex-row sm:items-center justify-between gap-1 mb-2" },
            React.createElement("h4", { className: "font-display font-bold text-lg text-[#1E1D1B] group-hover:text-[#A52A2A] transition-colors" }, exp.company),
            React.createElement("span", { className: "text-xs font-mono text-[#6E695F] bg-[#1E1D1B]/[0.05] px-2.5 py-0.5 rounded border border-[#1E1D1B]/10 w-fit" }, exp.period)
          ),
          React.createElement("div", { className: "text-sm text-[#c98a62] font-medium mb-2 font-mono" }, exp.role),
          React.createElement("p", { className: "text-xs sm:text-sm text-[#5C5850] leading-relaxed font-sans" }, exp.desc)
        )
      )
    )
  );
}

// Contact Section
function ContactSection() {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', role: 'Software Engineering Role', message: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return React.createElement("section", { id: "contact", className: "py-24 px-6 max-w-4xl mx-auto z-20 relative" },
    React.createElement("div", { className: "sumie-card border border-[#cbbda5]/15 rounded-3xl p-8 sm:p-12 shadow-2xl relative overflow-hidden" },
      React.createElement("div", { className: "text-center mb-10" },
        React.createElement("span", { className: "font-mono text-xs text-[#A52A2A] tracking-widest uppercase block mb-2" }, "GET IN TOUCH"),
        React.createElement("h2", { className: "font-display text-3xl sm:text-4xl font-bold text-[#1E1D1B]" }, "Let's Work Together")
      ),

      submitted
        ? React.createElement("div", { className: "text-center py-12 bg-[#1E1D1B]/[0.05] rounded-2xl border border-[#1E1D1B]/15" },
            React.createElement("h3", { className: "font-display font-bold text-xl text-[#1E1D1B] mb-2" }, "Message Sent"),
            React.createElement("p", { className: "text-[#5C5850] text-xs sm:text-sm max-w-md mx-auto" },
              "Thank you for reaching out. Kaushal will reply directly to your email shortly."
            )
          )
        : React.createElement("form", { onSubmit: handleSubmit, className: "flex flex-col gap-5" },
            React.createElement("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-5" },
              React.createElement("div", { className: "flex flex-col gap-1.5" },
                React.createElement("label", { className: "text-xs font-mono text-[#5C5850]" }, "Name"),
                React.createElement("input", {
                  type: "text",
                  required: true,
                  value: formData.name,
                  onChange: (e) => setFormData({ ...formData, name: e.target.value }),
                  placeholder: "Your Name",
                  className: "bg-[#F3EFE4] border border-[#1E1D1B]/15 rounded-xl px-4 py-3 text-sm text-[#1E1D1B] focus:outline-none focus:border-[#A52A2A]"
                })
              ),
              React.createElement("div", { className: "flex flex-col gap-1.5" },
                React.createElement("label", { className: "text-xs font-mono text-[#5C5850]" }, "Email"),
                React.createElement("input", {
                  type: "email",
                  required: true,
                  value: formData.email,
                  onChange: (e) => setFormData({ ...formData, email: e.target.value }),
                  placeholder: "your@email.com",
                  className: "bg-[#F3EFE4] border border-[#1E1D1B]/15 rounded-xl px-4 py-3 text-sm text-[#1E1D1B] focus:outline-none focus:border-[#A52A2A]"
                })
              )
            ),

            React.createElement("div", { className: "flex flex-col gap-1.5" },
              React.createElement("label", { className: "text-xs font-mono text-[#5C5850]" }, "Inquiry Type"),
              React.createElement("select", {
                value: formData.role,
                onChange: (e) => setFormData({ ...formData, role: e.target.value }),
                className: "bg-[#F3EFE4] border border-[#1E1D1B]/15 rounded-xl px-4 py-3 text-sm text-[#1E1D1B] focus:outline-none focus:border-[#A52A2A]"
              },
                React.createElement("option", { value: "Full-Time Role" }, "Full-Time Software Engineering Role"),
                React.createElement("option", { value: "Internship" }, "Internship Opportunity"),
                React.createElement("option", { value: "Systems Project" }, "Backend / Distributed Systems Project"),
                React.createElement("option", { value: "Open Source" }, "Open Source Collaboration")
              )
            ),

            React.createElement("div", { className: "flex flex-col gap-1.5" },
              React.createElement("label", { className: "text-xs font-mono text-[#5C5850]" }, "Message"),
              React.createElement("textarea", {
                rows: 4,
                required: true,
                value: formData.message,
                onChange: (e) => setFormData({ ...formData, message: e.target.value }),
                placeholder: "Tell me about your team, role, or project...",
                className: "bg-[#F3EFE4] border border-[#1E1D1B]/15 rounded-xl px-4 py-3 text-sm text-[#1E1D1B] focus:outline-none focus:border-[#A52A2A] resize-none"
              })
            ),

            React.createElement("button", {
              type: "submit",
              className: "w-full sumie-btn bg-[#A52A2A] hover:bg-[#872020] text-[#F3EFE4] font-display font-bold text-sm tracking-wide py-4 rounded-xl shadow-lg transition-all"
            }, "SEND MESSAGE")
          )
    )
  );
}

// Framer-Inspired Reveal Footer with Pixel-Art Samurai Panoramic Landscapes
function RevealFooter() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return React.createElement("footer", {
    id: "reveal-footer",
    className: "w-full relative z-20 bg-[#E6DEC9] border-t border-[#1E1D1B]/15 pt-12 sm:pt-16 overflow-hidden select-none"
  },
    // Top Content Area
    React.createElement("div", { className: "max-w-6xl mx-auto px-6 relative z-10" },
      // Header & Navigation Columns Grid
      React.createElement("div", { className: "grid grid-cols-1 lg:grid-cols-12 gap-8 pb-8 border-b border-[#1E1D1B]/15" },
        // Left Column: Big Headline & Bio
        React.createElement("div", { className: "lg:col-span-7 flex flex-col justify-between" },
          React.createElement("div", null,
            React.createElement("div", { className: "inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#1E1D1B]/[0.05] border border-[#1E1D1B]/15 text-xs font-mono text-[#d49a74] mb-4" },
              React.createElement("span", { className: "w-2 h-2 rounded-full bg-[#A52A2A] animate-pulse" }),
              "REVEAL FOOTER // 冥人 GHOST DISPATCH"
            ),
            React.createElement("h2", { className: "font-display text-3xl sm:text-5xl font-bold text-[#1E1D1B] tracking-tight leading-tight mb-3" },
              "Go beyond the last line of code."
            ),
            React.createElement("p", { className: "text-[#5C5850] text-sm font-sans max-w-xl leading-relaxed" },
              "A quiet space for what comes next. Built with precision, algorithms, samurai discipline, and modern engineering."
            )
          )
        ),

        // Right Column: Navigation Links
        React.createElement("div", { className: "lg:col-span-5 grid grid-cols-2 gap-8" },
          React.createElement("div", { className: "flex flex-col gap-2.5" },
            React.createElement("span", { className: "font-mono text-xs uppercase tracking-widest text-[#A52A2A] font-semibold" }, "EXPLORE"),
            [
              { name: "Home", href: "#hero" },
              { name: "Pixel Vistas", href: "#pixel-chronicles" },
              { name: "Sakai OS CRT", href: "#terminal" },
              { name: "Samurai Duel", href: "#duel-section" },
              { name: "3D Projects", href: "#projects" }
            ].map((link, idx) =>
              React.createElement("a", {
                key: idx,
                href: link.href,
                className: "text-sm text-[#5C5850] hover:text-[#1E1D1B] transition-colors font-sans"
              }, link.name)
            )
          ),
          React.createElement("div", { className: "flex flex-col gap-2.5" },
            React.createElement("span", { className: "font-mono text-xs uppercase tracking-widest text-[#A52A2A] font-semibold" }, "DISPATCH"),
            [
              { name: "GitHub ->", href: "https://github.com/kdahal7" },
              { name: "LinkedIn ->", href: "https://linkedin.com/in/kaushal-dahal-921371293/" },
              { name: "LeetCode Profile ->", href: "https://leetcode.com/u/GV2023006226/" },
              { name: "Email Direct ->", href: "mailto:kaushaldahal1122@gmail.com" },
              { name: "Upstream PR #422 ->", href: "https://github.com/akitaonrails/ai-memory/pull/422" }
            ].map((link, idx) =>
              React.createElement("a", {
                key: idx,
                href: link.href,
                target: link.href.startsWith("http") ? "_blank" : undefined,
                rel: "noreferrer",
                className: "text-sm text-[#5C5850] hover:text-[#d49a74] transition-colors font-sans flex items-center gap-1"
              }, link.name)
            )
          )
        )
      ),

      // Bottom Bar: Copyright & Back To Top
      React.createElement("div", { className: "flex flex-col sm:flex-row items-center justify-between gap-4 py-5 text-xs font-mono text-[#6E695F]" },
        React.createElement("div", { className: "flex items-center gap-2" },
          React.createElement("span", { className: "text-[#1E1D1B]/80 font-medium" }, "Kaushal Dahal"),
          React.createElement("span", null, "•"),
          React.createElement("span", null, "B.Tech CSE GITAM '27 (CGPA 8.21)"),
          React.createElement("span", null, "•"),
          React.createElement("span", { className: "text-[#A52A2A]" }, "Ghost of Tsushima Edition")
        ),
        React.createElement("button", {
          onClick: scrollToTop,
          className: "group inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#1E1D1B]/[0.05] hover:bg-[#A52A2A]/20 border border-[#1E1D1B]/15 hover:border-[#A52A2A]/50 text-[#3D3A35] hover:text-[#1E1D1B] transition-all cursor-pointer"
        },
          React.createElement("span", null, "BACK TO TOP"),
          React.createElement("span", { className: "text-[#A52A2A] group-hover:-translate-y-0.5 transition-transform" }, "^")
        )
      )
    ),

    // Crisp, Bright, Uncropped Panoramic Pixel Landscape (Framer Reveal Footer Style)
    React.createElement("div", {
      className: "relative w-full h-[260px] sm:h-[340px] md:h-[400px] overflow-hidden group"
    },
      React.createElement("div", {
        className: "absolute top-0 left-0 right-0 h-16 bg-gradient-to-b from-[#E6DEC9] to-transparent pointer-events-none z-10"
      }),
      React.createElement("img", {
        src: "assets/pixel/samurai_reveal_footer_pano.png",
        alt: "Twilit Feudal Samurai Pagoda Panorama",
        style: { imageRendering: "pixelated" },
        className: "w-full h-full object-cover object-center select-none transition-transform duration-700 ease-out group-hover:scale-[1.02]"
      })
    )
  );
}

// AI Assistant Floating Widget (Clean & Minimalist)
function AIAssistant() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([
    { sender: 'bot', text: "Hello! I can answer questions about Kaushal's LeetCode problems (416 solved), his merged PR in ai-memory (15.8k stars Rust), SIH FloatChat platform, or his background at GITAM University." }
  ]);
  const [input, setInput] = useState('');
  const chatEndRef = useRef(null);

  const knowledge = {
    leetcode: "Kaushal's verified handle is @GV2023006226 with 416 Solved: 179 Easy, 187 Medium, 50 Hard, and 1 Attempting.",
    opensource: "Kaushal has merged contributions in: 1) ai-memory (15.8k stars, Rust) PR #422, 2) munder-difflin (9.5k stars, TypeScript) PR #179, and 3) Domoticz (3.8k stars, C++) PR #6969.",
    projects: "Featured systems: FloatChat (Smart India Hackathon Deep-Sea Ocean AI), Bajaj HackRx Q&A Engine (FastAPI + Groq under 5-second timeouts), Banking Analytics, and Custom Linked-List Kanban.",
    education: "Kaushal is pursuing B.Tech in CSE at GITAM University, Visakhapatnam (2023-Present) with an 8.21 CGPA.",
    experience: "Web Developer Intern at Kshatriya Maunas Parivar (maunas.in, May-July 2026), solving CORS, proxy routing, and mobile upload latency across Jio/Airtel networks.",
    contact: "You can reach Kaushal directly at kaushaldahal1122@gmail.com or on LinkedIn: linkedin.com/in/kaushal-dahal-921371293/"
  };

  const handleSend = (text) => {
    const q = text.toLowerCase();
    const userMsg = { sender: 'user', text };
    let reply = "Kaushal Dahal is a Computer Science undergraduate at GITAM University (CGPA 8.21) focusing on software engineering, distributed systems, and open-source contributions.";

    if (q.includes('leetcode') || q.includes('dsa') || q.includes('algorithm')) reply = knowledge.leetcode;
    else if (q.includes('open source') || q.includes('pr') || q.includes('github') || q.includes('rust')) reply = knowledge.opensource;
    else if (q.includes('project') || q.includes('floatchat') || q.includes('hackrx')) reply = knowledge.projects;
    else if (q.includes('education') || q.includes('gitam') || q.includes('cgpa')) reply = knowledge.education;
    else if (q.includes('experience') || q.includes('intern') || q.includes('job')) reply = knowledge.experience;
    else if (q.includes('contact') || q.includes('email') || q.includes('hire')) reply = knowledge.contact;

    setMessages(prev => [...prev, userMsg, { sender: 'bot', text: reply }]);
    setInput('');
  };

  useEffect(() => {
    if (chatEndRef.current) chatEndRef.current.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  return React.createElement("div", { className: "fixed bottom-5 right-5 z-50 flex flex-col items-end" },
    open && React.createElement("div", {
      className: "w-[90vw] sm:w-[360px] h-[460px] sumie-card border border-[#cbbda5]/15 rounded-2xl shadow-2xl flex flex-col overflow-hidden mb-3"
    },
      React.createElement("div", { className: "bg-[#161924] p-3.5 border-b border-[#1E1D1B]/15 flex justify-between items-center" },
        React.createElement("div", { className: "flex items-center gap-2" },
          React.createElement("span", { className: "w-2 h-2 rounded-full bg-[#A52A2A]" }),
          React.createElement("span", { className: "font-display font-bold text-xs text-[#1E1D1B]" }, "Kaushal's AI Assistant")
        ),
        React.createElement("button", {
          onClick: () => setOpen(false),
          className: "text-[#5C5850] hover:text-[#1E1D1B] flex items-center justify-center p-1 rounded hover:bg-[#1E1D1B]/[0.05]"
        }, Icons.close)
      ),

      React.createElement("div", { className: "flex-1 p-4 overflow-y-auto flex flex-col gap-3 font-sans text-xs" },
        messages.map((m, i) =>
          React.createElement("div", {
            key: i,
            className: `p-3 rounded-xl max-w-[85%] leading-relaxed ${
              m.sender === 'user' 
                ? 'bg-[#A52A2A] text-[#F3EFE4] self-end font-medium' 
                : 'bg-[#1E1D1B]/[0.05] border border-[#1E1D1B]/15 text-[#2B2926] self-start'
            }`
          }, m.text)
        ),
        React.createElement("div", { ref: chatEndRef })
      ),

      React.createElement("div", { className: "px-3 py-2 border-t border-[#1E1D1B]/10 flex gap-1.5 overflow-x-auto text-[10px] font-mono text-[#5C5850]" },
        ["LeetCode", "Open Source", "Projects", "Contact"].map((p, idx) =>
          React.createElement("button", {
            key: idx,
            onClick: () => handleSend(p),
            className: "bg-[#1E1D1B]/[0.05] hover:bg-[#A52A2A] hover:text-[#1E1D1B] px-2.5 py-1 rounded-full whitespace-nowrap transition-colors"
          }, p)
        )
      ),

      React.createElement("form", {
        onSubmit: (e) => { e.preventDefault(); if (input.trim()) handleSend(input); },
        className: "p-3 border-t border-[#1E1D1B]/15 flex gap-2 bg-[#0d0f17]"
      },
        React.createElement("input", {
          type: "text",
          value: input,
          onChange: (e) => setInput(e.target.value),
          placeholder: "Ask about Kaushal's experience...",
          className: "flex-1 bg-transparent border border-[#1E1D1B]/15 rounded-lg px-3 py-2 text-xs text-[#1E1D1B] focus:outline-none focus:border-[#A52A2A]"
        }),
        React.createElement("button", {
          type: "submit",
          className: "sumie-btn bg-[#A52A2A] hover:bg-[#872020] text-[#F3EFE4] font-bold text-xs px-3.5 py-2 rounded-lg transition-colors"
        }, "Send")
      )
    ),

    React.createElement("button", {
      onClick: () => setOpen(!open),
      className: "sumie-btn bg-[#A52A2A] hover:bg-[#872020] text-[#F3EFE4] font-display font-bold text-xs px-4 py-2.5 rounded-full shadow-xl transition-all flex items-center gap-2"
    },
      React.createElement("span", { className: "flex items-center" }, Icons.spark),
      React.createElement("span", null, open ? "Close Assistant" : "Ask AI Assistant")
    )
  );
}

// Master App Component
// Cinematic Page-Entry Opener: Greeting Samurai Bow -> Dual Hands Pull Crimson Curtains -> Duel Spark Reveal
function SamuraiIntroOpener({ onComplete }) {
  const overlayRef = useRef(null);
  const topSplitRef = useRef(null);
  const bottomSplitRef = useRef(null);
  const greetingRef = useRef(null);
  const greetingTextRef = useRef(null);
  const leftCurtainRef = useRef(null);
  const rightCurtainRef = useRef(null);
  const leftHandPullRef = useRef(null);
  const handPullRef = useRef(null);
  const jinIntroRef = useRef(null);
  const atsuIntroRef = useRef(null);
  const slashBeamRef = useRef(null);
  const sparkRingRef = useRef(null);
  const sparksContainerRef = useRef(null);
  const seamGlowRef = useRef(null);
  const tlRef = useRef(null);

  const finishIntro = () => {
    if (tlRef.current) tlRef.current.kill();
    document.body.style.overflow = '';
    onComplete();
  };

  useEffect(() => {
    document.body.style.overflow = 'hidden';

    // Spawn 34 glowing ember spark particles from center sword clash
    const spawnSparks = () => {
      const container = sparksContainerRef.current;
      if (!container) return;
      container.innerHTML = '';
      for (let i = 0; i < 34; i++) {
        const spark = document.createElement('span');
        const angle = (Math.PI * 2 * i) / 34 + (Math.random() - 0.5) * 0.35;
        const dist = 100 + Math.random() * 260;
        const size = 2 + Math.random() * 4.5;
        spark.style.position = 'absolute';
        spark.style.left = '50%';
        spark.style.top = '50%';
        spark.style.width = `${size}px`;
        spark.style.height = `${size * 2.4}px`;
        spark.style.borderRadius = '999px';
        spark.style.background = i % 2 === 0 ? '#ffd79a' : '#ff7b3b';
        spark.style.boxShadow = '0 0 14px #ff914d, 0 0 28px #A52A2A';
        spark.style.transform = `translate(-50%, -50%) rotate(${(angle * 180) / Math.PI + 90}deg)`;
        spark.style.pointerEvents = 'none';
        container.appendChild(spark);

        gsap.to(spark, {
          x: Math.cos(angle) * dist,
          y: Math.sin(angle) * dist + 50,
          opacity: 0,
          scale: 0.2,
          duration: 1.15 + Math.random() * 0.55,
          ease: 'power3.out'
        });
      }
    };

    // Gentle floating / billowing fabric motion on the crimson curtains
    const floatLeft = gsap.to(leftCurtainRef.current, {
      y: -8,
      skewX: -1.8,
      scaleY: 1.015,
      duration: 1.05,
      repeat: -1,
      yoyo: true,
      ease: 'sine.inOut',
      transformOrigin: 'top left'
    });
    const floatRight = gsap.to(rightCurtainRef.current, {
      y: -8,
      skewX: 1.8,
      scaleY: 1.015,
      duration: 1.05,
      repeat: -1,
      yoyo: true,
      ease: 'sine.inOut',
      transformOrigin: 'top right'
    });

    const tl = gsap.timeline({
      onComplete: () => {
        floatLeft.kill();
        floatRight.kill();
        document.body.style.overflow = '';
        onComplete();
      }
    });
    tlRef.current = tl;

    // Initial positions (already opacity: 0 in DOM so zero pre-greeting flash!)
    gsap.set(greetingRef.current, { scale: 0.9, y: 20, opacity: 0 });
    gsap.set(greetingTextRef.current, { y: 12, opacity: 0 });
    gsap.set(leftHandPullRef.current, { xPercent: -115, scaleX: -1, opacity: 0 });
    gsap.set(handPullRef.current, { xPercent: 115, opacity: 0 });
    gsap.set(jinIntroRef.current, { x: -280, opacity: 0 });
    gsap.set(atsuIntroRef.current, { x: 280, opacity: 0 });
    gsap.set(slashBeamRef.current, { scaleX: 0, opacity: 0 });
    gsap.set(sparkRingRef.current, { scale: 0.1, opacity: 0 });
    gsap.set(seamGlowRef.current, { scaleX: 0, opacity: 0 });

    // ACT 1 (0.0s - 1.55s): Kneeling Samurai appears & bows in greeting (hands remain hidden)
    tl.to(greetingRef.current, {
      scale: 1,
      y: 0,
      opacity: 1,
      duration: 0.5,
      ease: 'power3.out'
    })
    .to(greetingTextRef.current, {
      y: 0,
      opacity: 1,
      duration: 0.4,
      ease: 'power2.out'
    }, '-=0.25')
    .to(greetingRef.current, {
      y: 12,
      scale: 0.97,
      duration: 0.45,
      ease: 'sine.inOut'
    })
    .to([greetingRef.current, greetingTextRef.current], {
      opacity: 0,
      scale: 1.05,
      duration: 0.35,
      ease: 'power2.in'
    }, '+=0.15')

    // ACT 2 (1.65s - 3.1s): BOTH left & right engraved hands reach in, pinch & sweep crimson curtains open
    .to(leftHandPullRef.current, {
      xPercent: 0,
      opacity: 1,
      duration: 0.45,
      ease: 'power3.out'
    }, '-=0.1')
    .to(handPullRef.current, {
      xPercent: 0,
      opacity: 1,
      duration: 0.45,
      ease: 'power3.out'
    }, '<')
    .to(leftHandPullRef.current, {
      x: -16,
      y: -14,
      rotation: 5,
      duration: 0.28,
      ease: 'power2.inOut'
    })
    .to(handPullRef.current, {
      x: 16,
      y: -14,
      rotation: -5,
      duration: 0.28,
      ease: 'power2.inOut'
    }, '<')
    .to(leftCurtainRef.current, {
      xPercent: -108,
      yPercent: -26,
      skewX: -9,
      rotation: 10,
      duration: 1.15,
      ease: 'power3.inOut'
    }, '-=0.05')
    .to(rightCurtainRef.current, {
      xPercent: 108,
      yPercent: -26,
      skewX: 9,
      rotation: -10,
      duration: 1.15,
      ease: 'power3.inOut'
    }, '<')
    .to(leftHandPullRef.current, {
      xPercent: -155,
      yPercent: -60,
      rotation: 14,
      opacity: 0,
      duration: 1.05,
      ease: 'power3.inOut'
    }, '<')
    .to(handPullRef.current, {
      xPercent: 155,
      yPercent: -60,
      rotation: -14,
      opacity: 0,
      duration: 1.05,
      ease: 'power3.inOut'
    }, '<')

    // ACT 3 (2.85s - 5.5s): Two Samurai enter, clash blades with spark burst & split open the website
    .to(jinIntroRef.current, {
      x: -120,
      opacity: 1,
      duration: 0.5,
      ease: 'power2.out'
    }, '-=0.4')
    .to(atsuIntroRef.current, {
      x: 120,
      opacity: 1,
      duration: 0.5,
      ease: 'power2.out'
    }, '<')
    .to([jinIntroRef.current, atsuIntroRef.current], {
      y: -4,
      duration: 0.3,
      ease: 'sine.inOut'
    })
    .to(jinIntroRef.current, {
      x: -22,
      y: 0,
      rotation: 7,
      duration: 0.25,
      ease: 'power4.in'
    })
    .to(atsuIntroRef.current, {
      x: 22,
      y: 0,
      rotation: -7,
      duration: 0.25,
      ease: 'power4.in'
    }, '<')

    // SWORD CLASH SPARK BURST
    .call(() => {
      spawnSparks();
      try { playBladeSlashSound(); } catch (e) {}
    })
    .to(slashBeamRef.current, {
      scaleX: 1,
      opacity: 1,
      duration: 0.15,
      ease: 'power4.out'
    })
    .to(sparkRingRef.current, {
      scale: 2.8,
      opacity: 0.95,
      duration: 0.26,
      ease: 'power2.out'
    }, '<')
    .to(overlayRef.current, {
      x: 7,
      y: -5,
      duration: 0.06,
      yoyo: true,
      repeat: 3
    }, '<')
    .to(jinIntroRef.current, {
      x: -85,
      rotation: -4,
      duration: 0.48,
      ease: 'power2.out'
    })
    .to(atsuIntroRef.current, {
      x: 85,
      rotation: 4,
      duration: 0.48,
      ease: 'power2.out'
    }, '<')
    .to([slashBeamRef.current, sparkRingRef.current], {
      opacity: 0,
      duration: 0.35
    }, '<+=0.18')

    // Sword spark splits screen open
    .to(seamGlowRef.current, {
      scaleX: 1,
      opacity: 1,
      duration: 0.3,
      ease: 'power3.out'
    })
    .to([jinIntroRef.current, atsuIntroRef.current], {
      opacity: 0,
      scale: 1.08,
      duration: 0.35
    }, '<')
    .to(topSplitRef.current, {
      yPercent: -102,
      duration: 0.7,
      ease: 'power3.inOut'
    })
    .to(bottomSplitRef.current, {
      yPercent: 102,
      duration: 0.7,
      ease: 'power3.inOut'
    }, '<')
    .to(seamGlowRef.current, {
      opacity: 0,
      duration: 0.4
    }, '<+=0.15')
    .to(overlayRef.current, {
      opacity: 0,
      duration: 0.25
    });

    tl.timeScale(0.72);

    return () => {
      floatLeft.kill();
      floatRight.kill();
      document.body.style.overflow = '';
      tl.kill();
    };
  }, []);

  return React.createElement("div", {
    ref: overlayRef,
    className: "fixed inset-0 z-[9999] overflow-hidden select-none pointer-events-auto"
  },
    // Top & Bottom Split Doors (Open from the sword spark seam at the end)
    React.createElement("div", {
      ref: topSplitRef,
      className: "absolute top-0 left-0 right-0 h-1/2 bg-[#07080c] border-b border-[#A52A2A]/30 overflow-hidden"
    },
      React.createElement("div", {
        className: "absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 w-80 h-80 rounded-full bg-[#A52A2A]/15 blur-3xl pointer-events-none"
      })
    ),
    React.createElement("div", {
      ref: bottomSplitRef,
      className: "absolute bottom-0 left-0 right-0 h-1/2 bg-[#07080c] border-t border-[#A52A2A]/30 overflow-hidden"
    },
      React.createElement("div", {
        className: "absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 rounded-full bg-[#A52A2A]/15 blur-3xl pointer-events-none"
      })
    ),

    // Duel Arena Center Layer (Visible once crimson curtains sweep away)
    React.createElement("div", {
      className: "absolute inset-0 flex items-center justify-center pointer-events-none z-10"
    },
      React.createElement("img", {
        ref: jinIntroRef,
        src: "assets/jin_sakai.png",
        alt: "Jin Sakai",
        style: { opacity: 0 },
        className: "w-36 sm:w-52 h-auto object-contain drop-shadow-[0_12px_30px_rgba(0,0,0,0.95)]"
      }),
      React.createElement("img", {
        ref: atsuIntroRef,
        src: "assets/atsu_yotei.png",
        alt: "Atsu of Yotei",
        style: { opacity: 0 },
        className: "w-36 sm:w-52 h-auto object-contain drop-shadow-[0_12px_30px_rgba(0,0,0,0.95)]"
      }),
      React.createElement("div", {
        ref: slashBeamRef,
        style: { opacity: 0 },
        className: "absolute w-[340px] sm:w-[560px] h-[5px] bg-gradient-to-r from-transparent via-white to-transparent shadow-[0_0_25px_#fff,0_0_50px_#A52A2A] -rotate-12"
      }),
      React.createElement("div", {
        ref: sparkRingRef,
        style: { opacity: 0 },
        className: "absolute w-24 h-24 rounded-full border-2 border-[#ffd79a] shadow-[0_0_30px_#A52A2A]"
      }),
      React.createElement("div", {
        ref: sparksContainerRef,
        className: "absolute inset-0 overflow-hidden"
      }),
      React.createElement("div", {
        ref: seamGlowRef,
        style: { opacity: 0 },
        className: "absolute left-0 right-0 top-1/2 -translate-y-1/2 h-[4px] bg-gradient-to-r from-transparent via-[#ffd79a] to-transparent shadow-[0_0_35px_#fff,0_0_70px_#A52A2A]"
      })
    ),

    // Left & Right Woodcut-Engraved Crimson Draped Theater Curtains (Exact 50/50 split)
    React.createElement("div", {
      ref: leftCurtainRef,
      className: "absolute -top-6 bottom-2 left-0 w-1/2 z-20 pointer-events-none"
    },
      React.createElement("img", {
        src: "assets/intro/crimson_curtain_left.png",
        alt: "Left Crimson Curtain",
        className: "w-full h-full object-fill drop-shadow-[0_24px_45px_rgba(0,0,0,0.95)]"
      })
    ),
    React.createElement("div", {
      ref: rightCurtainRef,
      className: "absolute -top-6 bottom-2 right-0 w-1/2 z-20 pointer-events-none"
    },
      React.createElement("img", {
        src: "assets/intro/crimson_curtain_right.png",
        alt: "Right Crimson Curtain",
        className: "w-full h-full object-fill drop-shadow-[0_24px_45px_rgba(0,0,0,0.95)]"
      })
    ),

    // ACT 1: Kneeling Samurai Greeting Centerpiece (Starts hidden until GSAP fades in)
    React.createElement("div", {
      className: "absolute inset-0 flex flex-col items-center justify-center z-30 pointer-events-none"
    },
      React.createElement("div", {
        ref: greetingRef,
        style: { opacity: 0 },
        className: "relative flex flex-col items-center"
      },
        React.createElement("div", {
          className: "absolute inset-0 bg-[radial-gradient(circle,rgba(255,215,154,0.28)_0%,transparent_70%)] blur-2xl scale-125 pointer-events-none"
        }),
        React.createElement("img", {
          src: "assets/intro/samurai_greeting.png",
          alt: "Samurai Greeting",
          className: "relative w-52 sm:w-72 h-auto object-contain drop-shadow-[0_18px_35px_rgba(0,0,0,0.95)]"
        })
      ),
      React.createElement("div", {
        ref: greetingTextRef,
        style: { opacity: 0 },
        className: "mt-3 px-4 py-1.5 rounded-full bg-black/75 border border-[#A52A2A]/50 backdrop-blur-md text-xs font-mono tracking-[0.25em] text-[#ffd79a] uppercase shadow-xl"
      }, "礼 // WELCOME TO THE SANCTUARY")
    ),

    // ACT 2: BOTH Left & Right Woodcut-Engraved Hands (opacity: 0 initially so NEVER shown before greeting!)
    React.createElement("div", {
      ref: leftHandPullRef,
      style: { opacity: 0, transform: "translateX(-115%) scaleX(-1)" },
      className: "absolute top-[22%] sm:top-[20%] -left-4 w-[50vw] sm:w-[38vw] max-w-[490px] z-30 pointer-events-none drop-shadow-[0_14px_28px_rgba(0,0,0,0.9)]"
    },
      React.createElement("img", {
        src: "assets/intro/samurai_hand_pull.png",
        alt: "Left Samurai Hand Pulling Curtain",
        className: "w-full h-auto object-contain"
      })
    ),
    React.createElement("div", {
      ref: handPullRef,
      style: { opacity: 0, transform: "translateX(115%)" },
      className: "absolute top-[22%] sm:top-[20%] -right-4 w-[50vw] sm:w-[38vw] max-w-[490px] z-30 pointer-events-none drop-shadow-[0_14px_28px_rgba(0,0,0,0.9)]"
    },
      React.createElement("img", {
        src: "assets/intro/samurai_hand_pull.png",
        alt: "Right Samurai Hand Pulling Curtain",
        className: "w-full h-auto object-contain"
      })
    ),

    // Skip Intro Button (Always accessible)
    React.createElement("button", {
      onClick: finishIntro,
      className: "absolute top-5 right-5 z-40 px-4 py-1.5 rounded-full bg-black/75 hover:bg-[#A52A2A] border border-[#1E1D1B]/20 text-xs font-mono text-[#F3EFE4] hover:text-[#1E1D1B] transition-all cursor-pointer backdrop-blur-md"
    }, "SKIP INTRO ->")
  );
}

function App() {
  const [showIntro, setShowIntro] = useState(true);

  useEffect(() => {
    if (typeof initSumieScrollReveals === 'function') {
      setTimeout(initSumieScrollReveals, 80);
    }
  }, []);

  return React.createElement("div", { className: "w-full min-h-screen relative" },
    typeof GlobalInkBackground === 'function' && React.createElement(GlobalInkBackground),
    typeof SamuraiAtmosphere === 'function' && React.createElement(SamuraiAtmosphere),
    showIntro && React.createElement(SamuraiIntroOpener, { onComplete: () => setShowIntro(false) }),
    React.createElement(Navbar),
    React.createElement("main", { className: "w-full relative z-10 bg-[#F3EFE4]" },
      React.createElement(HeroSection),
      typeof InkSectionDivider === 'function' && React.createElement(InkSectionDivider, { kanji: "心" }),
      React.createElement(FeudalPixelShowcaseSection),
      typeof InkSectionDivider === 'function' && React.createElement(InkSectionDivider, { kanji: "機" }),
      React.createElement(GhostOSWorkstation),
      typeof InkSectionDivider === 'function' && React.createElement(InkSectionDivider, { kanji: "武" }),
      React.createElement(SamuraiDuelSection),
      typeof InkSectionDivider === 'function' && React.createElement(InkSectionDivider, { kanji: "創" }),
      React.createElement(ProjectsSection),
      typeof InkSectionDivider === 'function' && React.createElement(InkSectionDivider, { kanji: "戦" }),
      React.createElement(OpenSourceAndLeetCodeSection),
      typeof InkSectionDivider === 'function' && React.createElement(InkSectionDivider, { kanji: "技" }),
      React.createElement(ToolsSection),
      typeof InkSectionDivider === 'function' && React.createElement(InkSectionDivider, { kanji: "道" }),
      React.createElement(ExperienceSection),
      typeof InkSectionDivider === 'function' && React.createElement(InkSectionDivider, { kanji: "縁" }),
      React.createElement(ContactSection)
    ),
    React.createElement(RevealFooter),
    React.createElement(AIAssistant)
  );
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(React.createElement(App));
