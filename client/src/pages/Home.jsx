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

export default function Home() {
  const { data: profile } = useApi(() => api.profile.get(), []);
  const projects = useApi(() => api.projects.list(), []);
  const milestones = useApi(() => api.milestones.list(), []);
  const [hover, setHover] = useState(0);
  const reducedMotion = useReducedMotion();
  const wide = useMedia("(min-width: 768px)");

  const featured = (projects.data || [])
    .filter((project) => project.featured && project.category !== "Research")
    .slice(0, 2);

  const grow = (index) =>
    reducedMotion || !wide || !hover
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
      intro:
        profile?.coachIntro ||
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
      intro:
        profile?.devIntro ||
        "Computer science, software development and building practical digital products.",
      action: "Explore development",
      heading: "font-serif italic",
    },
  ];

  return (
    <div>
      <Helmet>
        <meta
          name="description"
          content="Mohd. Zahid Shaikh — coaching, software development and personal projects."
        />
      </Helmet>

      <section className="relative flex min-vh flex-col md:flex-row">
        <div
          className="pointer-events-none z-[5] w-full px-[22px] pt-[90px] md:absolute md:left-1/2 md:top-[104px] md:w-[90%] md:-translate-x-1/2 md:!bg-transparent md:p-0 md:text-center md:!text-white md:mix-blend-difference"
          style={{ background: "var(--da-bg)", color: "var(--da-fg)" }}
        >
          <b className="block font-cond text-[clamp(28px,5vw,64px)] font-black leading-[.95]">
            {profile?.name || "MOHD ZAHID SHAIKH"}
          </b>
          {profile?.tagline || "Two worlds. One identity."}
        </div>

        {doors.map((door) => (
          <motion.div
            key={door.i}
            animate={{ flexGrow: grow(door.i) }}
            transition={{ duration: 0.7, ease }}
            style={{ flexBasis: 0, ...door.style }}
            className="min-w-0 flex-none md:flex-auto"
            onMouseEnter={() => setHover(door.i)}
            onMouseLeave={() => setHover(0)}
            onFocus={() => setHover(door.i)}
            onBlur={() => setHover(0)}
          >
            <Link
              to={door.to}
              className="flex min-vh-half h-full flex-col justify-end px-5 pb-9 pt-24 sm:px-8 md:pb-12 2xl:px-14 2xl:pb-16"
            >
              <h2 className={`${door.heading} text-[clamp(54px,9vw,190px)] leading-[.85]`}>
                {door.title[0]}
                <br />
                {door.title[1]}
              </h2>
              <p className="mt-4 max-w-[34ch]">{door.intro}</p>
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

      <section className="wrap sec">
        {profile?.bio && (
          <Reveal>
            <p className="max-w-[28ch] font-serif text-[clamp(28px,4vw,48px)] leading-[1.15]">
              {profile.bio}
            </p>
          </Reveal>
        )}
        <div className="mt-6 flex flex-wrap gap-3">
          <Magnetic>
            <Link to="/about" className="btn">About me</Link>
          </Magnetic>
          <Link to="/contact" className="btn">Get in touch</Link>
        </div>
      </section>

      {(milestones.data || []).length > 0 && (
        <section className="wrap sec">
          <h2 className="h-sec">The journey so far</h2>
          <ol
            className="m-0 grid list-none gap-0 border-t p-0 sm:grid-cols-2"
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
