import { Link } from "react-router-dom";
import { api } from "../services/api";
import useApi from "../hooks/useApi";
import PageShell, { Section } from "../components/PageShell";
import { Reveal, Magnetic, Marquee, Loading } from "../components/ui";
import Certificates from "../components/Certificates";
import Gallery from "../components/Gallery";

const PATHWAYS = [
  {
    title: "Coaching experience",
    description:
      "My coaching background, including my work with Master Calisthenics India and the Train With Zahid initiative.",
    href: "/coach/experience",
    label: "Explore experience",
  },
  {
    title: "Training disciplines",
    description:
      "Calisthenics, kickboxing, strength development, mobility and movement practice.",
    href: "/coach/disciplines",
    label: "Explore disciplines",
  },
  {
    title: "Achievements",
    description:
      "A record of athletic, coaching and leadership milestones supported by the available details.",
    href: "/coach/achievements",
    label: "View achievements",
  },
  {
    title: "Training gallery",
    description:
      "Photographs and videos from training, coaching and related activities.",
    href: "/gallery",
    label: "View gallery",
  },
];

const PRACTICE_AREAS = [
  "Calisthenics",
  "Kickboxing",
  "Strength training",
  "Bodyweight strength",
  "Mobility & flexibility",
  "Strength & conditioning",
  "Movement practice",
  "Athletic development",
];

export default function Coach() {
  const profile = useApi(() => api.profile.get(), []);
  const achievements = useApi(() => api.achievements.list(), []);

  const coachAchievements = (achievements.data || []).filter(
    (item) => item.world === "coach"
  );

  return (
    <PageShell
      world="coach"
      title="Built through discipline."
      lead={
        profile.data?.coachIntro ||
        "I work around calisthenics, kickboxing and strength-focused training. My approach centres on movement quality, consistency and helping people progress through structured practice."
      }
      desc="Mohd. Zahid Shaikh — coaching background, calisthenics, kickboxing, strength and movement practice."
    >
      <section className="sec grid gap-8 border-y py-8 md:grid-cols-[1.2fr_.8fr] md:items-end" style={{ borderColor: "var(--line)" }}>
        <div>
          <p className="mb-3 text-xs font-bold uppercase tracking-[.2em]" style={{ color: "var(--acc)" }}>
            Coach world
          </p>
          <h2 className="h-sec">Strength is built. Movement is learned.</h2>
          <p className="max-w-[65ch]" style={{ color: "var(--mut)" }}>
            My coaching interests bring together bodyweight strength, combat
            training, conditioning and mobility. I focus on clear progressions,
            sound technique and consistency rather than shortcuts.
          </p>
        </div>
        <div className="flex flex-wrap gap-3 md:justify-end">
          <Magnetic>
            <Link to="/coach/experience" className="btn">
              Coaching experience
            </Link>
          </Magnetic>
          <Link to="/contact?topic=Coaching" className="btn btn-ghost">
            Get in touch
          </Link>
        </div>
      </section>

      <Section title="Areas of practice">
        <div className="flex flex-wrap gap-2">
          {PRACTICE_AREAS.map((area, index) => (
            <Reveal key={area} d={index * 0.025}>
              <span className="tag">{area}</span>
            </Reveal>
          ))}
        </div>
        <p className="mt-5 max-w-[68ch]" style={{ color: "var(--mut)" }}>
          Advanced skills such as muscle-ups, handstands, lever variations,
          L-sits and planche progressions are part of my training interests.
          They are presented as areas of practice, not as claims of mastery.
        </p>
      </Section>

      <div className="-mx-5 mt-4 sm:-mx-8 lg:-mx-10">
        <Marquee
          items={[
            "Calisthenics",
            "Kickboxing",
            "Strength",
            "Mobility",
            "Technique",
            "Consistency",
          ]}
        />
      </div>

      <Section title="Explore the coaching world">
        <div className="grid gap-0 border-t sm:grid-cols-2" style={{ borderColor: "var(--line)" }}>
          {PATHWAYS.map((item, index) => (
            <Reveal key={item.href} d={index * 0.05}>
              <Link
                to={item.href}
                className="group block h-full border-b py-7 pr-6 transition-[padding] duration-300 hover:pl-3 sm:odd:border-r sm:odd:pr-8 sm:even:pl-8"
                style={{ borderColor: "var(--line)" }}
              >
                <p className="mb-2 text-xs font-bold uppercase tracking-widest" style={{ color: "var(--acc)" }}>
                  0{index + 1}
                </p>
                <h3 className="font-cond text-3xl font-black uppercase">
                  {item.title}
                </h3>
                <p className="mt-2 max-w-[48ch]" style={{ color: "var(--mut)" }}>
                  {item.description}
                </p>
                <span className="mt-5 inline-block text-sm font-bold underline underline-offset-4">
                  {item.label}
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section title="Selected achievements">
        {achievements.loading ? (
          <Loading />
        ) : coachAchievements.length ? (
          <div className="grid gap-0 border-t sm:grid-cols-2" style={{ borderColor: "var(--line)" }}>
            {coachAchievements.map((item, index) => (
              <Reveal key={item._id} d={index * 0.04}>
                <article className="border-b py-5 sm:pr-6" style={{ borderColor: "var(--line)" }}>
                  <h3 className="text-xl font-bold">{item.title}</h3>
                  {item.detail && (
                    <p className="mt-1" style={{ color: "var(--mut)" }}>
                      {item.detail}
                    </p>
                  )}
                </article>
              </Reveal>
            ))}
          </div>
        ) : (
          <p className="note">
            Coaching and athletic achievements will appear here when verified
            entries are published in the admin dashboard.
          </p>
        )}
        <Link to="/coach/achievements" className="mt-5 inline-block font-bold underline underline-offset-4">
          View all achievements
        </Link>
      </Section>

      <Section title="Certificates">
        <Certificates world="coach" />
      </Section>

      <Section title="Training gallery">
        <Gallery />
      </Section>

      <section className="sec border-t pt-8" style={{ borderColor: "var(--line)" }}>
        <p className="mb-3 text-xs font-bold uppercase tracking-[.2em]" style={{ color: "var(--acc)" }}>
          Start a conversation
        </p>
        <h2 className="h-sec">Interested in training or coaching?</h2>
        <p className="mb-6 max-w-[60ch]" style={{ color: "var(--mut)" }}>
          Get in touch to discuss coaching, training sessions or a possible
          collaboration.
        </p>
        <Magnetic>
          <Link to="/contact?topic=Coaching" className="btn">
            Contact me
          </Link>
        </Magnetic>
      </section>
    </PageShell>
  );
}