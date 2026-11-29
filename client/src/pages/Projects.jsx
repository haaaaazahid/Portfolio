import { useMemo, useState } from "react";
import { api } from "../services/api";
import useApi from "../hooks/useApi";
import ProjectCard from "../components/ProjectCard";
import PageShell from "../components/PageShell";
import { Loading } from "../components/ui";

export default function Projects() {
  const { data, loading, error } = useApi(() => api.projects.list(), []);
  const [category, setCategory] = useState("All");

  const categories = useMemo(
    () => [
      "All",
      ...new Set(
        (data || [])
          .filter((project) => project.category !== "Research")
          .map((project) => project.category)
          .filter(Boolean)
      ),
    ],
    [data]
  );

  const list = useMemo(
    () =>
      (data || []).filter(
        (project) =>
          project.category !== "Research" &&
          (category === "All" || project.category === category)
      ),
    [data, category]
  );

  return (
    <PageShell
      world="dev"
      title="Project archive."
      lead="A record of websites, full-stack applications, e-commerce work, academic projects and products. Open a project for its case study."
      desc="Software development projects and case studies."
    >
      {!loading && !error && categories.length > 1 && (
        <div className="mb-6 flex flex-wrap gap-2" role="group" aria-label="Filter projects by category">
          {categories.map((item) => (
            <button
              key={item}
              type="button"
              className="tag"
              aria-pressed={category === item}
              onClick={() => setCategory(item)}
              style={
                category === item
                  ? {
                      background: "var(--acc)",
                      color: "var(--on-acc)",
                      borderColor: "var(--acc)",
                    }
                  : undefined
              }
            >
              {item}
            </button>
          ))}
        </div>
      )}

      {loading ? (
        <Loading />
      ) : error ? (
        <p role="alert" className="note">{error}</p>
      ) : !list.length ? (
        <p className="note">
          No published projects match this category yet.
        </p>
      ) : (
        <>
          <p className="mb-4 text-sm" style={{ color: "var(--mut)" }}>
            {list.length} {list.length === 1 ? "project" : "projects"}
          </p>
          <div className="grid gap-6 md:grid-cols-2 2xl:grid-cols-3">
            {list.map((project, index) => (
              <ProjectCard key={project._id} p={project} i={index} />
            ))}
          </div>
        </>
      )}
    </PageShell>
  );
}
