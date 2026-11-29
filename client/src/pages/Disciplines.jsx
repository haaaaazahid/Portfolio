import { useMemo } from "react";
import { Link } from "react-router-dom";
import { api } from "../services/api";
import useApi from "../hooks/useApi";
import PageShell, { Section } from "../components/PageShell";
import { Reveal, Loading } from "../components/ui";
import { STATUS_LABEL } from "../lib/text";

const PRINCIPLES = [
  {
    title: "Movement quality",
    detail: "Build control and sound technique before chasing harder variations.",
  },
  {
    title: "Progressive development",
    detail: "Use manageable progressions so training difficulty increases with ability.",
  },
  {
    title: "Consistency",
    detail: "Make repeatable practice the foundation of long-term improvement.",
  },
  {
    title: "Individual progression",
    detail: "Adapt exercises and progressions to the person's current level.",
  },
  {
    title: "Strength and conditioning",
    detail: "Develop useful strength, work capacity and physical preparation.",
  },
  {
    title: "Mobility and flexibility",
    detail: "Give movement range and control a place in the training process.",
  },
];

function DisciplineGroup({ category, items, index }) {
  return (
    <Reveal d={index * 0.04}>
      <article
        className="h-full rounded-3xl border p-5 sm:p-6"
        style={{
          borderColor: "var(--line)",
          background: "var(--surface)",
        }}
      >
        <div className="flex items-start justify-between gap-4">
          <h3 className="text-xl font-black">{category}</h3>
          <span
            className="shrink-0 rounded-full border px-3 py-1 text-xs font-bold"
            style={{ borderColor: "var(--line)", color: "var(--mut)" }}
          >
            {items.length} {items.length === 1 ? "item" : "items"}
          </span>
        </div>

        <div className="mt-5 flex flex-wrap gap-2">
          {items.map((item) => {
            const statusLabel = STATUS_LABEL[item.status];

            return (
              <span
                className="tag"
                key={item._id || item.name}
                title={statusLabel || ""}
                style={
                  item.status
                    ? { borderColor: "var(--acc)" }
                    : undefined
                }
              >
                {item.name}
              </span>
            );
          })}
        </div>
      </article>
    </Reveal>
  );
}

export default function Disciplines() {
  const movements = useApi(() => api.movements.list(), []);
  const skills = useApi(() => api.skills.list(), []);

  const groups = useMemo(() => {
    return (movements.data || []).reduce((result, movement) => {
      const category = movement.category || "Other";
      if (!result[category]) result[category] = [];
      result[category].push(movement);
      return result;
    }, {});
  }, [movements.data]);

  const programmingSkills = (skills.data || []).filter(
    (skill) =>
      skill.world === "coach" &&
      skill.category === "Coaching and programming"
  );

  const hasStatusNotes = (movements.data || []).some(
    (movement) => movement.status
  );

  const loading = movements.loading || skills.loading;
  const hasMovements = Object.keys(groups).length > 0;

  return (
    <PageShell
      world="coach"
      title="Training disciplines."
      lead="A structured overview of the movement practices, training areas and coaching principles that shape my work."
      desc="Calisthenics, kickboxing, strength training, movement practice and coaching principles."
    >
      {loading ? (
        <Loading />
      ) : (
        <>
          <section className="sec">
            <div
              className="rounded-3xl border p-6 sm:p-8"
              style={{
                borderColor: "var(--line)",
                background:
                  "linear-gradient(135deg, var(--surface), transparent)",
              }}
            >
              <p
                className="text-xs font-bold uppercase tracking-[.2em]"
                style={{ color: "var(--acc)" }}
              >
                Training framework
              </p>
              <h2 className="mt-3 max-w-[16ch] text-3xl font-black leading-tight sm:text-4xl">
                Different disciplines. One focus: better movement.
              </h2>
              <p className="mt-4 max-w-[65ch]" style={{ color: "var(--mut)" }}>
                The sections below are populated from the portfolio's movement
                and skills records. They describe the areas represented in my
                training and coaching profile; they are not a claim of mastery
                in every listed skill.
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <Link to="/coach/experience" className="btn">
                  View coaching experience
                </Link>
                <Link to="/contact?topic=Coaching" className="btn">
                  Coaching enquiry
                </Link>
              </div>
            </div>
          </section>

          <Section title="Areas of practice">
            {!hasMovements ? (
              <p className="note mt-5">
                No movement categories have been published yet. Add movement
                records in the admin panel and they will appear here.
              </p>
            ) : (
              <>
                <div className="mt-7 grid gap-4 md:grid-cols-2">
                  {Object.entries(groups).map(([category, items], index) => (
                    <DisciplineGroup
                      key={category}
                      category={category}
                      items={items}
                      index={index}
                    />
                  ))}
                </div>
                {hasStatusNotes && (
                  <p className="mt-4 text-sm" style={{ color: "var(--mut)" }}>
                    Items with an outlined border include a status note. Hover
                    over an item to read its available label.
                  </p>
                )}
              </>
            )}
          </Section>

          {programmingSkills.length > 0 && (
            <Section title="Coaching and programming">
              <p className="mb-5 max-w-[62ch]" style={{ color: "var(--mut)" }}>
                Related skills and topics recorded in the coaching profile.
              </p>
              <div className="flex flex-wrap gap-2">
                {programmingSkills.map((skill) => (
                  <span className="tag" key={skill._id || skill.name}>
                    {skill.name}
                  </span>
                ))}
              </div>
            </Section>
          )}

          <Section title="Coaching principles">
            <p className="mb-6 max-w-[62ch]" style={{ color: "var(--mut)" }}>
              These are the principles used to guide training decisions,
              exercise selection and progression.
            </p>
            <div
              className="grid gap-0 border-t sm:grid-cols-2 lg:grid-cols-3"
              style={{ borderColor: "var(--line)" }}
            >
              {PRINCIPLES.map((principle, index) => (
                <Reveal key={principle.title} d={index * 0.04}>
                  <article
                    className="h-full border-b py-5 pr-5 transition-[padding] duration-300 hover:pl-2"
                    style={{ borderColor: "var(--line)" }}
                  >
                    <p
                      className="font-cond text-sm font-bold"
                      style={{ color: "var(--acc)" }}
                    >
                      {String(index + 1).padStart(2, "0")}
                    </p>
                    <h3 className="mt-3 text-lg font-black">
                      {principle.title}
                    </h3>
                    <p className="mt-2 text-sm" style={{ color: "var(--mut)" }}>
                      {principle.detail}
                    </p>
                  </article>
                </Reveal>
              ))}
            </div>
          </Section>

          <section className="sec">
            <div
              className="rounded-3xl border p-6 sm:p-8"
              style={{ borderColor: "var(--line)" }}
            >
              <p
                className="text-xs font-bold uppercase tracking-[.2em]"
                style={{ color: "var(--acc)" }}
              >
                Continue exploring
              </p>
              <h2 className="mt-3 text-2xl font-black sm:text-3xl">
                See the work behind the training.
              </h2>
              <p className="mt-3 max-w-[58ch]" style={{ color: "var(--mut)" }}>
                Explore coaching roles, documented achievements and training
                photos for more context.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link to="/coach/experience" className="btn">
                  Experience
                </Link>
                <Link to="/coach/achievements" className="btn">
                  Achievements
                </Link>
                <Link to="/gallery" className="btn">
                  Gallery
                </Link>
              </div>
            </div>
          </section>
        </>
      )}
    </PageShell>
  );
}