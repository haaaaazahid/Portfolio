import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { api } from "../services/api";
import useApi from "../hooks/useApi";
import { Magnetic, Reveal } from "../components/ui";
import ProjectCard from "../components/ProjectCard";
import useMedia from "../hooks/useMedia";

const ease = [0.76, 0, 0.24, 1];
const BIO_TOGGLE_MIN_LENGTH = 280;

export default function Home() {
  const { data: profile } = useApi(() => api.profile.get(), []);
  const projects = useApi(() => api.projects.list(), []);
  const milestones = useApi(() => api.milestones.list(), []);
  const [hover, setHover] = useState(0);
  const [bioOpen, setBioOpen] = useState(false);
  const reducedMotion = useReducedMotion();
  // Hover-grow only on large screens that actually have a mouse (not iPad / phones)
  const canGrow = useMedia("(min-width: 1024px) and (hover: hover)");

  const featured = (projects.data || [])
    .filter((project) => project.featured && project.category !== "Research")
    .slice(0, 2);

  const grow = (index) =>
    reducedMotion || !canGrow || !hover
      ? 1
      : hover === index
        ? 1.45
        : 0.78;

  const doors = [
    {
      i: 1,
      to: "/coach",
      style: { background: "var(--da-bg)", color: "var(--da-fg)" },
      accent: "var(--da-acc)",
      title: ["The", "Coach"],
      intro: profile?.coachIntro ||
        "Calisthenics, kickboxing and strength-focused coaching built around movement quality and consistent practice.",
      action: "Explore coaching",
      heading: "font-cond font-black uppercase",
    },
    {
      i: 2,
      to: "/developer",
      style: { background: "var(--db-bg)", color: "var(--db-fg)" },
      accent: "var(--db-acc)",
      title: ["The", "Developer"],
      intro: profile?.devIntro ||
        "Computer science, software development and building practical digital products.",
      action: "Explore development",
      heading: "font-serif italic",
    },
  ];

  const bio = (profile?.bio || "").trim();
  const bioIsLong = bio.length > BIO_TOGGLE_MIN_LENGTH;
  const bioCollapsed = bioIsLong && !bioOpen;

  return (
    <div className="home-page">
      <Helmet>
        <meta
          name="description"
          content="Mohd. Zahid Shaikh — coaching, software development and personal projects."
        />
      </Helmet>

      <section className="home-hero relative flex flex-col md:flex-row">
        <div
          className="pointer-events-none z-[5] w-full px-[22px] pt-[90px] md:absolute md:left-1/2 md:top-[104px] md:w-[90%] md:-translate-x-1/2 md:!bg-transparent md:p-0 md:text-center md:!text-white md:mix-blend-difference"
          style={{ background: "var(--da-bg)", color: "var(--da-fg)" }}
        >
          <b className="block font-cond text-[clamp(28px,5vw,64px)] font-black leading-[.95]">
            {profile?.name || "MOHD ZAHID SHAIKH"}
          </b>
          <span className="block text-sm sm:text-base">
            {profile?.tagline || "Two worlds. One identity."}
          </span>
        </div>

        {doors.map((door) => (
          <motion.div
            key={door.i}
            animate={{ flexGrow: grow(door.i) }}
            transition={{ duration: 0.7, ease }}
            style={{ flexBasis: 0, ...door.style }}
            className="min-w-0 flex-none overflow-hidden md:flex-auto"
            onMouseEnter={() => setHover(door.i)}
            onMouseLeave={() => setHover(0)}
            onFocus={() => setHover(door.i)}
            onBlur={() => setHover(0)}
          >
            <Link
              to={door.to}
              className="home-door flex h-full flex-col justify-end px-5 pb-9 pt-24 sm:px-8 md:pb-12 md:pt-56 lg:px-10 2xl:px-14 2xl:pb-16"
            >
              <h2
                className={`${door.heading} text-[clamp(52px,14vw,96px)] leading-[.85] md:text-[clamp(46px,7.5vw,170px)] 2xl:text-[clamp(46px,9vw,190px)]`}
              >
                {door.title[0]}
                <br />
                {door.title[1]}
              </h2>
              <p className="mt-4 max-w-[34ch] text-base md:text-[clamp(15px,1.5vw,19px)]">
                {door.intro}
              </p>
              <span
                className="mt-5 self-start border-b-2 pb-[3px] font-bold"
                style={{ borderColor: door.accent }}
              >
                {door.action}
              </span>
            </Link>
          </motion.div>
        ))}
      </section>

      {bio && (
        <section className="wrap sec">
          <div className="home-bio-panel">
            <div className="home-bio-copy">
              <p className="home-eyebrow">A little about me</p>
              <h2 className="home-bio-heading">
                Two fields. One approach.
              </h2>
              <p
                id="home-bio-text"
                className="home-bio-preview"
                data-collapsed={bioCollapsed ? "true" : "false"}
              >
                {bio}
              </p>

              {bioIsLong && (
                <button
                  type="button"
                  className="home-readmore"
                  onClick={() => setBioOpen((open) => !open)}
                  aria-expanded={bioOpen}
                  aria-controls="home-bio-text"
                >
                  {bioOpen ? "Show less" : "Read more"}
                  <span className="home-readmore-icon" aria-hidden="true">↓</span>
                </button>
              )}

              <div className="home-bio-actions">
                <Magnetic>
                  <Link to="/about" className="btn">
                    About me <span aria-hidden="true">↗</span>
                  </Link>
                </Magnetic>
                <Link to="/contact" className="home-text-link">
                  Get in touch <span aria-hidden="true">↗</span>
                </Link>
              </div>
            </div>
            <div className="home-bio-aside" aria-hidden="true">
              <span>COACH</span>
              <span className="home-bio-plus">+</span>
              <span>DEVELOPER</span>
            </div>
          </div>
        </section>
      )}

      {(milestones.data || []).length > 0 && (
        <section className="wrap sec">
          <h2 className="h-sec">The journey so far</h2>
          <ol
            className="m-0 grid list-none gap-0 border-t p-0 sm:grid-cols-2 lg:grid-cols-3"
            style={{ borderColor: "var(--line)" }}
          >
            {milestones.data.slice(0, 6).map((item, index) => (
              <Reveal key={item._id} d={index * 0.05}>
                <li
                  className="border-b py-4 pr-4"
                  style={{ borderColor: "var(--line)" }}
                >
                  <span
                    className="text-xs font-bold uppercase tracking-widest"
                    style={{ color: "var(--acc)" }}
                  >
                    {[item.category, item.date].filter(Boolean).join(" · ")}
                  </span>
                  <p className="text-lg font-bold">{item.title}</p>
                </li>
              </Reveal>
            ))}
          </ol>
          <Link to="/about" className="mt-6 inline-block font-bold underline">
            Read my story
          </Link>
        </section>
      )}

      {featured.length > 0 && (
        <section className="wrap sec">
          <h2 className="h-sec">Featured work</h2>
          {projects.loading ? (
            <p className="note">Loading projects…</p>
          ) : projects.error ? (
            <p role="alert" className="note">{projects.error}</p>
          ) : (
            <div className="grid gap-6 md:grid-cols-2 2xl:gap-10">
              {featured.map((project, index) => (
                <ProjectCard key={project._id} p={project} i={index} />
              ))}
            </div>
          )}
          <Link to="/developer/projects" className="mt-6 inline-block font-bold underline">
            All projects
          </Link>
        </section>
      )}

      <section className="wrap sec">
        <h2 className="h-sec">Work with me</h2>
        <div
          className="grid gap-0 border-t sm:grid-cols-2 lg:grid-cols-4"
          style={{ borderColor: "var(--line)" }}
        >
          {[
            ["Software development", "Software roles"],
            ["Freelance development", "Freelance work"],
            ["Coaching", "Coaching"],
            ["Product collaboration", "Business and products"],
          ].map(([topic, label], index) => (
            <Reveal key={topic} d={index * 0.05}>
              <Link
                to={`/contact?topic=${encodeURIComponent(topic)}`}
                className="block h-full border-b py-6 pr-5 transition-[padding] duration-300 hover:pl-3"
                style={{ borderColor: "var(--line)" }}
              >
                <b className="text-lg">{label}</b>
                <span className="mt-1 block text-sm underline">Start an enquiry</span>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>
    </div>
  );
}