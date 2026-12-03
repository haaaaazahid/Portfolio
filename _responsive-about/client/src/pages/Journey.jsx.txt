import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import { motion, useReducedMotion, useScroll, useSpring } from "framer-motion";
import { api } from "../services/api";
import useApi from "../hooks/useApi";
import PageShell, { Section } from "../components/PageShell";
import Certificates from "../components/Certificates";
import { Reveal, Magnetic, Loading } from "../components/ui";
import { ZoomImg } from "../components/ZoomImg";

const FALLBACK_BIO = "I'm Mohd Zahid Shaikh — a Computer Science graduate, fitness coach and aspiring software developer. I bring together human performance and technology through disciplined practice, practical problem-solving and continuous improvement.";
function getExcerpt(value, max = 210) {
  const clean = String(value || "").replace(/\\s+/g, " ").trim();
  if (clean.length <= max) return clean;
  const cut = clean.slice(0, max);
  const boundary = cut.lastIndexOf(" ");
  return `${cut.slice(0, boundary > 120 ? boundary : max).trim()}…`;
}

export default function Journey() {
  const pr = useApi(() => api.profile.get(), []);
  const ms = useApi(() => api.milestones.list(), []);
  const ed = useApi(() => api.education.list(), []);
  const ac = useApi(() => api.achievements.list(), []);
  const rs = useApi(() => api.projects.list(), []);
  const [cat, setCat] = useState("All");
  const [bioExpanded, setBioExpanded] = useState(false);
  const ref = useRef(null);
  const rm = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 80%", "end 60%"] });
  const h = useSpring(scrollYProgress, { stiffness: 100, damping: 25 });
  const bio = (pr.data?.bio || FALLBACK_BIO).trim();
  const bioIsLong = bio.length > 210;
  const cats = ["All", ...new Set((ms.data || []).map((m) => m.category).filter(Boolean))];
  const items = (ms.data || []).filter((m) => cat === "All" || m.category === cat);
  const research = (rs.data || []).filter((p) => p.category === "Research");

  return (
    <PageShell world="dev" title="About me." kicker="The person behind the work"
      lead={getExcerpt(bio)}
      leadAction={<>
        {bioIsLong && <button type="button" className="about-readmore" aria-expanded={bioExpanded} aria-controls="about-full-bio" onClick={() => setBioExpanded(v => !v)}>{bioExpanded ? "Read less ↑" : "Read more ↓"}</button>}
        {bioExpanded && <div id="about-full-bio" className="about-bio-expanded mt-4" aria-live="polite">{bio.split(/\\n{2,}/).map((p, i) => <p key={i} className="mb-3 last:mb-0">{p}</p>)}</div>}
      </>}
      heroAside={pr.data?.avatar ? <div className="about-portrait-frame">
        <div className="about-portrait-outline" />
        <ZoomImg src={pr.data.avatar} alt="Portrait of Mohd Zahid Shaikh" className="about-portrait group aspect-[4/5] w-full overflow-hidden rounded-[48%_48%_42%_42%] border shadow-xl" />
        <p className="mt-4 text-center text-xs font-bold uppercase tracking-[.18em]" style={{ color: "var(--mut)" }}>Coach · Developer · Builder</p>
      </div> : <div className="about-portrait-placeholder flex aspect-[4/5] items-center justify-center rounded-3xl border text-sm" style={{ borderColor: "var(--line)", color: "var(--mut)" }}>Profile photo</div>}
      desc="About Mohd Zahid Shaikh: fitness coaching, computer science, leadership and software development.">
      <Section title="My journey">
        {ms.loading ? <Loading /> : !ms.data?.length ? <span className="note">Milestones will appear here once added.</span> : <>
          <div className="mb-8 flex flex-wrap gap-1" role="group" aria-label="Filter milestones">
            {cats.map(c => <button key={c} className="tag" aria-pressed={cat === c} onClick={() => setCat(c)} style={cat === c ? { background: "var(--acc)", color: "var(--on-acc)", borderColor: "var(--acc)" } : undefined}>{c}</button>)}
          </div>
          <div ref={ref} className="relative ml-1 max-w-4xl pl-8 sm:pl-10">
            <div className="absolute bottom-0 left-[7px] top-0 w-px sm:left-[9px]" style={{ background: "var(--line)" }} />
            <motion.div className="absolute left-[6px] top-0 w-[3px] origin-top sm:left-[8px]" style={{ background: "var(--acc)", height: "100%", scaleY: rm ? 1 : h }} />
            {items.map((m, i) => <Reveal key={m._id} d={Math.min(i, 5) * .04}>
              <article className="relative grid gap-4 pb-10 sm:grid-cols-[minmax(0,1fr)_minmax(180px,280px)] sm:gap-8">
                <span className="absolute -left-8 top-2 h-3.5 w-3.5 rounded-full border-2 sm:-left-10" style={{ background: "var(--bg)", borderColor: "var(--acc)" }} />
                <div><p className="mb-1 text-xs font-bold uppercase tracking-widest" style={{ color: "var(--acc)" }}>{[m.category, m.date].filter(Boolean).join(" · ")}</p>
                  <h3 className="text-xl font-bold sm:text-2xl">{m.title}</h3>{m.summary && <p className="mt-2 max-w-[65ch]" style={{ color: "var(--mut)" }}>{m.summary}</p>}</div>
                {m.image && <ZoomImg src={m.image} alt={m.title} className="aspect-[4/3] w-full max-w-[360px] overflow-hidden rounded-xl border" />}
              </article>
            </Reveal>)}
          </div>
        </>}
      </Section>
      <Section title="Education & background">
        {ed.loading ? <Loading /> : <div className="grid gap-4 sm:grid-cols-2">{(ed.data || []).map(e => <Reveal key={e._id}>
          <article className="h-full rounded-2xl border p-5 sm:p-6" style={{ borderColor: "var(--line)", background: "var(--card)" }}>
            <p className="text-lg font-bold">{e.degree}</p><p className="mt-1" style={{ color: "var(--mut)" }}>{e.institution}</p>
            {(e.end || e.grade) && <p className="mt-3 text-sm font-semibold" style={{ color: "var(--acc)" }}>{[e.end, e.grade].filter(Boolean).join(" · ")}</p>}
          </article>
        </Reveal>)}</div>}
      </Section>
      {research.length > 0 && <Section title="Research"><div className="grid gap-4 sm:grid-cols-2">{research.map(p => <Reveal key={p._id}>
        <Link to={`/journey/research/${p.slug}`} className="block h-full rounded-2xl border p-5 transition-colors hover:border-[var(--acc)] sm:p-6" style={{ borderColor: "var(--line)" }}>
          <p className="text-xl font-bold">{p.title}</p>{p.description && <p className="mt-2" style={{ color: "var(--mut)" }}>{p.description}</p>}<span className="mt-4 inline-block text-sm font-bold" style={{ color: "var(--acc)" }}>Explore research →</span>
        </Link>
      </Reveal>)}</div></Section>}
      <Section title="Achievements">
        {ac.loading ? <Loading /> : <div className="divide-y" style={{ borderColor: "var(--line)" }}>{(ac.data || []).map((a, i) => <Reveal key={a._id} d={i * .04}>
          <div className="grid gap-1 py-5 sm:grid-cols-[minmax(180px,.7fr)_minmax(0,1.3fr)] sm:gap-8"><p className="font-bold">{a.title}</p>{a.detail && <p style={{ color: "var(--mut)" }}>{a.detail}</p>}</div>
        </Reveal>)}</div>}
      </Section>
      <Section title="Certificates"><Certificates /></Section>
      <section className="sec"><div className="flex flex-wrap items-center gap-4">
        <Magnetic><Link to="/contact" className="btn">Get in touch</Link></Magnetic>
        {pr.data?.resumeUrl && <a className="rounded-full border px-6 py-3 font-bold transition-colors hover:border-[var(--acc)]" style={{ borderColor: "var(--line)" }} href={pr.data.resumeUrl} target="_blank" rel="noopener noreferrer">View résumé ↗</a>}
      </div></section>
    </PageShell>
  );
}
