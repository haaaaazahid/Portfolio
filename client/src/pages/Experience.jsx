import { useEffect, useRef } from "react";
import { motion, useReducedMotion, useScroll, useSpring } from "framer-motion";
import { Link, useLocation } from "react-router-dom";
import { api } from "../services/api";
import useApi from "../hooks/useApi";
import PageShell from "../components/PageShell";
import MediaGrid from "../components/MediaGrid";
import Video from "../components/Video";
import { Reveal, Loading } from "../components/ui";

function DetailBlock({ id, number, kicker, page }) {
  if (!page) return null;

  return (
    <section id={id} className="sec scroll-mt-28">
      <div className="mb-6 flex items-center gap-4">
        <span
          className="grid h-11 w-11 shrink-0 place-items-center rounded-full border text-sm font-bold"
          style={{ borderColor: "var(--line)", color: "var(--acc)" }}
        >
          {number}
        </span>
        <div>
          <p
            className="text-xs font-bold uppercase tracking-[.22em]"
            style={{ color: "var(--acc)" }}
          >
            {kicker}
          </p>
          <p className="mt-1 text-xs" style={{ color: "var(--mut)" }}>
            Coaching profile
          </p>
        </div>
      </div>

      <div
        className="rounded-3xl border p-6 sm:p-8"
        style={{ borderColor: "var(--line)", background: "var(--surface)" }}
      >
        <h2 className="h-sec">{page.title}</h2>

        {page.intro && (
          <Reveal>
            <p className="mt-4 max-w-[68ch] whitespace-pre-line">{page.intro}</p>
          </Reveal>
        )}

        {page.facts?.length > 0 && (
          <dl className="mt-8 grid gap-5 sm:grid-cols-2">
            {page.facts.map((fact, index) => (
              <Reveal key={`${fact.label}-${index}`} d={index * 0.04}>
                <div
                  className="h-full border-t pt-4"
                  style={{ borderColor: "var(--line)" }}
                >
                  <dt
                    className="text-xs font-bold uppercase tracking-[.16em]"
                    style={{ color: "var(--acc)" }}
                  >
                    {fact.label}
                  </dt>
                  <dd className="mt-2 text-lg font-semibold">{fact.value}</dd>
                </div>
              </Reveal>
            ))}
          </dl>
        )}

        {page.sections?.length > 0 && (
          <div className="mt-8 grid gap-7">
            {page.sections.map((section, index) => (
              <Reveal key={`${section.heading}-${index}`}>
                <div
                  className="border-l-2 pl-5"
                  style={{ borderColor: "var(--acc)" }}
                >
                  <h3 className="text-xl font-bold">{section.heading}</h3>
                  <p className="mt-2 max-w-[68ch] whitespace-pre-line">
                    {section.body}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        )}

        {page.media?.some((item) => item.url) && (
          <div className="mt-9">
            <p
              className="mb-4 text-xs font-bold uppercase tracking-[.18em]"
              style={{ color: "var(--mut)" }}
            >
              Photos
            </p>
            <MediaGrid items={page.media} />
          </div>
        )}

        {page.videos?.length > 0 && (
          <div className="mt-9">
            <p
              className="mb-4 text-xs font-bold uppercase tracking-[.18em]"
              style={{ color: "var(--mut)" }}
            >
              Videos
            </p>
            <div className="grid gap-6 md:grid-cols-2">
              {page.videos.map((video, index) => (
                <Video
                  key={`${video}-${index}`}
                  url={video}
                  title={`${page.title} video`}
                />
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

export default function Experience() {
  const experience = useApi(() => api.experience.list(), []);
  const mci = useApi(() => api.pages.get("mci"), []);
  const twz = useApi(() => api.pages.get("twz"), []);
  const timelineRef = useRef(null);
  const reducedMotion = useReducedMotion();
  const { hash } = useLocation();

  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start 80%", "end 60%"],
  });
  const progress = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 25,
  });

  const entries = (experience.data || []).filter(
    (entry) => entry.world === "coach"
  );
  const loading = experience.loading || mci.loading || twz.loading;

  useEffect(() => {
    if (!hash || loading) return;

    const timer = window.setTimeout(() => {
      document
        .getElementById(hash.slice(1))
        ?.scrollIntoView({
          behavior: reducedMotion ? "auto" : "smooth",
          block: "start",
        });
    }, 350);

    return () => window.clearTimeout(timer);
  }, [hash, loading, reducedMotion]);

  return (
    <PageShell
      world="coach"
      title="Coaching experience."
      lead="The roles, training environments and coaching work behind my practice."
      desc="Coaching experience, including Master Calisthenics India and Train With Zahid."
    >
      {loading ? (
        <Loading />
      ) : (
        <>
          <section className="sec">
            <div
              className="rounded-3xl border p-6 sm:p-9"
              style={{
                borderColor: "var(--line)",
                background:
                  "linear-gradient(135deg, var(--surface), transparent)",
              }}
            >
              <p
                className="text-xs font-bold uppercase tracking-[.22em]"
                style={{ color: "var(--acc)" }}
              >
                On the coaching floor
              </p>
              <h2 className="mt-4 max-w-[15ch] text-3xl font-black leading-tight sm:text-5xl">
                Coaching is more than demonstrating a movement.
              </h2>
              <p className="mt-5 max-w-[62ch]" style={{ color: "var(--mut)" }}>
                It takes clear instruction, attention to technique and
                consistent practice. This page brings together my coaching
                roles and the initiatives connected to them.
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                {mci.data && (
                  <a href="#mci" className="btn">
                    Explore MCI
                  </a>
                )}
                {twz.data && (
                  <a href="#twz" className="btn">
                    Explore TWZ
                  </a>
                )}
                <Link to="/contact?topic=Coaching" className="btn">
                  Contact about coaching
                </Link>
              </div>
            </div>
          </section>

          {entries.length > 0 && (
            <section className="sec">
              <div className="mb-8">
                <p
                  className="text-xs font-bold uppercase tracking-[.2em]"
                  style={{ color: "var(--acc)" }}
                >
                  The timeline
                </p>
                <h2 className="h-sec mt-2">Roles & experience</h2>
              </div>

              <div ref={timelineRef} className="relative ml-2 pl-8 sm:pl-10">
                <div
                  className="absolute bottom-0 left-[5px] top-0 w-px"
                  style={{ background: "var(--line)" }}
                />
                <motion.div
                  className="absolute left-[4px] top-0 w-[3px] origin-top"
                  style={{
                    background: "var(--acc)",
                    height: "100%",
                    scaleY: reducedMotion ? 1 : progress,
                  }}
                />

                <div className="grid gap-8">
                  {entries.map((entry, index) => (
                    <Reveal key={entry._id || `${entry.org}-${index}`} d={index * 0.04}>
                      <article className="relative">
                        <span
                          className="absolute -left-[37px] top-2 h-3 w-3 rounded-full border-2 sm:-left-[45px]"
                          style={{
                            background: "var(--bg)",
                            borderColor: "var(--acc)",
                          }}
                        />
                        <div
                          className="rounded-2xl border p-5 sm:p-6"
                          style={{
                            borderColor: "var(--line)",
                            background: "var(--surface)",
                          }}
                        >
                          <div className="flex flex-wrap items-start justify-between gap-2">
                            <div>
                              <h3 className="text-xl font-bold">{entry.role}</h3>
                              <p className="mt-1" style={{ color: "var(--mut)" }}>
                                {entry.org}
                              </p>
                            </div>
                            {(entry.start || entry.end) && (
                              <span
                                className="rounded-full border px-3 py-1 text-xs font-semibold"
                                style={{
                                  borderColor: "var(--line)",
                                  color: "var(--mut)",
                                }}
                              >
                                {[entry.start, entry.end]
                                  .filter(Boolean)
                                  .join(" – ")}
                              </span>
                            )}
                          </div>

                          {entry.summary && (
                            <p className="mt-4 max-w-[65ch]">{entry.summary}</p>
                          )}

                          {entry.highlights?.length > 0 && (
                            <ul className="mt-4 grid gap-2 sm:grid-cols-2">
                              {entry.highlights.map((highlight, itemIndex) => (
                                <li
                                  key={`${highlight}-${itemIndex}`}
                                  className="flex gap-2 text-sm"
                                >
                                  <span style={{ color: "var(--acc)" }}>↗</span>
                                  <span>{highlight}</span>
                                </li>
                              ))}
                            </ul>
                          )}

                          {mci.data && /master calisthenics|mci/i.test(entry.org) && (
                            <a
                              href="#mci"
                              className="mt-5 inline-block text-sm font-bold underline underline-offset-4"
                            >
                              View MCI details
                            </a>
                          )}
                          {twz.data && /train with zahid|twz/i.test(entry.org) && (
                            <a
                              href="#twz"
                              className="mt-5 inline-block text-sm font-bold underline underline-offset-4"
                            >
                              View TWZ details
                            </a>
                          )}
                        </div>
                      </article>
                    </Reveal>
                  ))}
                </div>
              </div>
            </section>
          )}

          {!entries.length && !mci.data && !twz.data && (
            <section className="sec">
              <p className="note">
                Coaching experience will appear here once the entries and
                coaching pages have been published in the admin panel.
              </p>
            </section>
          )}

          <DetailBlock
            id="mci"
            number="01"
            kicker="Coaching role"
            page={mci.data}
          />
          <DetailBlock
            id="twz"
            number="02"
            kicker="Coaching initiative"
            page={twz.data}
          />

          <section className="sec">
            <div
              className="rounded-3xl border p-6 sm:p-8"
              style={{ borderColor: "var(--line)" }}
            >
              <p
                className="text-xs font-bold uppercase tracking-[.2em]"
                style={{ color: "var(--acc)" }}
              >
                Work together
              </p>
              <h2 className="mt-3 text-2xl font-black sm:text-3xl">
                Looking for coaching or a training session?
              </h2>
              <p className="mt-3 max-w-[58ch]" style={{ color: "var(--mut)" }}>
                Send an enquiry with the type of training you have in mind.
              </p>
              <Link to="/contact?topic=Coaching" className="btn mt-6 inline-flex">
                Get in touch
              </Link>
            </div>
          </section>
        </>
      )}
    </PageShell>
  );
}