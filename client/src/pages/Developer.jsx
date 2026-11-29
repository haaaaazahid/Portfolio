import { Link } from "react-router-dom";
import { api } from "../services/api";
import useApi from "../hooks/useApi";
import ProjectCard from "../components/ProjectCard";
import PageShell, { Section } from "../components/PageShell";
import { Reveal, Magnetic, Marquee, Loading } from "../components/ui";

export default function Developer() {
  const projects = useApi(() => api.projects.list(), []);
  const education = useApi(() => api.education.list(), []);
  const profile = useApi(() => api.profile.get(), []);

  const selected = (projects.data || [])
    .filter((project) => project.category !== "Research")
    .slice(0, 4);

  return (
    <PageShell
      world="dev"
      title="I build digital products."
      lead={
        profile.data?.devIntro ||
        "A computer science graduate interested in full-stack development, practical problem-solving and building useful web applications."
      }
      desc="Software development, full-stack projects and technical work by Mohd. Zahid Shaikh."
    >
      <div className="-mx-5 sm:-mx-8 lg:-mx-10">
        <Marquee
          items={[
            "Computer Science",
            "Frontend Development",
            "Backend Development",
            "APIs",
            "Databases",
            "Product Building",
            "AI-assisted Development",
          ]}
        />
      </div>

      <Section title="Background">
        {education.loading ? (
          <Loading />
        ) : education.error ? (
          <p role="alert" className="note">{education.error}</p>
        ) : (education.data || []).length ? (
          <div className="grid gap-5">
            {education.data.map((item) => (
              <Reveal key={item._id}>
                <article
                  className="border-t pt-4"
                  style={{ borderColor: "var(--line)" }}
                >
                  <h3 className="text-xl font-black">{item.degree}</h3>
                  <p className="mt-1" style={{ color: "var(--mut)" }}>
                    {item.institution}
                  </p>
                  <p className="mt-1 text-sm" style={{ color: "var(--mut)" }}>
                    {[item.start, item.end, item.grade].filter(Boolean).join(" · ")}
                  </p>
                  {item.notes && <p className="mt-3 max-w-[65ch]">{item.notes}</p>}
                </article>
              </Reveal>
            ))}
          </div>
        ) : (
          <p className="note">
            Add your verified education details through Admin → Education.
          </p>
        )}
        <Link to="/about" className="mt-5 inline-block font-bold underline">
          More about me
        </Link>
      </Section>

      <Section title="Selected projects">
        {projects.loading ? (
          <Loading />
        ) : projects.error ? (
          <p role="alert" className="note">{projects.error}</p>
        ) : !selected.length ? (
          <p className="note">
            No published development projects are available yet. Add case
            studies in Admin → Projects and publish them when ready.
          </p>
        ) : (
          <div className="grid gap-6 md:grid-cols-2 2xl:gap-10">
            {selected.map((project, index) => (
              <ProjectCard key={project._id} p={project} i={index} />
            ))}
          </div>
        )}
        <div className="mt-8">
          <Magnetic>
            <Link to="/developer/projects" className="btn">
              Open the full project archive
            </Link>
          </Magnetic>
        </div>
      </Section>

      <Section title="Technical skills">
        <p className="mb-5 max-w-[60ch]" style={{ color: "var(--mut)" }}>
          Explore the technologies and skills recorded in the portfolio. Each
          skill can be connected to relevant projects through the project
          technology tags.
        </p>
        <Link to="/developer/skills" className="btn">
          View technical skills
        </Link>
      </Section>

      <Section title="Building beyond client work">
        <p className="mb-6 max-w-[60ch]">
          Zhub is a founder-led project in my developer portfolio. Its project
          page contains the details that have been added and verified.
        </p>
        <Magnetic>
          <Link to="/developer/zhub" className="btn">Explore Zhub</Link>
        </Magnetic>
      </Section>
    </PageShell>
  );
}
