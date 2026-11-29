import { api } from "../services/api";
import useApi from "../hooks/useApi";
import PageShell, { Section } from "../components/PageShell";
import Certificates from "../components/Certificates";
import { Reveal, Loading } from "../components/ui";

export default function CoachAchievements() {
  const ach = useApi(() => api.achievements.list(), []);
  const list = (ach.data || []).filter((item) => item.world === "coach");

  return (
    <PageShell
      world="coach"
      title="Achievements."
      lead="A record of verified milestones, leadership and qualifications connected to my coaching journey."
      desc="Coaching achievements and certificates."
    >
      {ach.loading ? (
        <Loading />
      ) : ach.error ? (
        <p role="alert" className="note">{ach.error}</p>
      ) : !list.length ? (
        <p className="note">
          No coaching achievements have been published yet. Verified entries
          added through the admin panel will appear here.
        </p>
      ) : (
        <div className="grid gap-0 border-t" style={{ borderColor: "var(--line)" }}>
          {list.map((item, index) => (
            <Reveal key={item._id} d={Math.min(index, 8) * 0.04}>
              <article
                className="border-b py-5"
                style={{ borderColor: "var(--line)" }}
              >
                <p
                  className="mb-2 text-xs font-bold uppercase tracking-[.18em]"
                  style={{ color: "var(--acc)" }}
                >
                  {String(index + 1).padStart(2, "0")}
                </p>
                <h2 className="text-xl font-black">{item.title}</h2>
                {item.detail && (
                  <p className="mt-2 max-w-[65ch]" style={{ color: "var(--mut)" }}>
                    {item.detail}
                  </p>
                )}
              </article>
            </Reveal>
          ))}
        </div>
      )}

      <Section title="Certificates">
        <Certificates world="coach" />
      </Section>
    </PageShell>
  );
}
