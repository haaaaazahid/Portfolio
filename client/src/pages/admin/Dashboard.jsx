import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  FolderKanban,
  FileCheck2,
  FileClock,
  FlaskConical,
  Dumbbell,
  Trophy,
  Images,
  Inbox,
  Mail,
} from "lucide-react";
import { api } from "../../services/api";
import useApi from "../../hooks/useApi";
import { ease } from "../../components/ui";

const CARDS = [
  ["Projects", "projects", "/admin/projects", FolderKanban],
  ["Published", "published", "/admin/projects", FileCheck2],
  ["Drafts", "drafts", "/admin/projects", FileClock],
  ["Research projects", "research", "/admin/projects", FlaskConical],
  ["Coaching experiences", "coaching", "/admin/experience", Dumbbell],
  ["Achievements", "achievements", "/admin/achievements", Trophy],
  ["Gallery photos", "media", "/admin/gallery", Images],
  ["Enquiries", "enquiries", "/admin/messages", Inbox],
  ["Unread messages", "unread", "/admin/messages", Mail],
];

export default function Dashboard() {
  const { data, loading, error } = useApi(() => api.stats(), []);

  return (
    <div>
      <div className="mb-7 flex flex-wrap items-end justify-between gap-3">
        <div>
          <p
            className="mb-2 text-xs font-bold uppercase tracking-[.2em]"
            style={{ color: "var(--acc)" }}
          >
            Portfolio control centre
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl">Dashboard</h1>
        </div>
        <Link to="/" target="_blank" rel="noopener noreferrer" className="btn">
          View public website
        </Link>
      </div>

      {error && (
        <p role="alert" className="note mb-4">
          {error}
        </p>
      )}

      <div className="grid grid-cols-2 gap-3 md:grid-cols-3 xl:grid-cols-5">
        {CARDS.map(([label, key, to, Icon], index) => (
          <motion.div
            key={key}
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease, delay: index * 0.04 }}
          >
            <Link
              to={to}
              className="block h-full border p-4 transition-transform duration-300 hover:-translate-y-1 sm:p-5"
              style={{ borderColor: "var(--line)", background: "var(--card)" }}
            >
              <div className="mb-5 flex items-center justify-between gap-2">
                <Icon size={19} style={{ color: "var(--acc)" }} />
                <span className="text-xs" style={{ color: "var(--mut)" }}>
                  Open
                </span>
              </div>
              <b
                className="block font-cond text-5xl font-black leading-none sm:text-6xl"
                style={{ color: "var(--acc)" }}
              >
                {loading ? "–" : (data?.[key] ?? 0)}
              </b>
              <span className="mt-2 block text-sm">{label}</span>
            </Link>
          </motion.div>
        ))}
      </div>

      <section
        className="mt-9 max-w-3xl border p-5 sm:p-7"
        style={{ borderColor: "var(--line)", background: "var(--surface)" }}
      >
        <h2 className="text-xl font-black">Recommended publishing order</h2>
        <ol className="mt-4 grid list-decimal gap-2 pl-5 text-sm sm:text-base">
          <li>
            Update <Link className="font-bold underline" to="/admin/profile">Site content</Link>:
            bio, contact email, portrait and social links.
          </li>
          <li>
            Complete your <Link className="font-bold underline" to="/admin/projects">project case studies</Link> and
            publish only verified work.
          </li>
          <li>
            Add <Link className="font-bold underline" to="/admin/experience">coaching experience</Link>,
            certificates and achievements with accurate dates and details.
          </li>
          <li>
            Upload <Link className="font-bold underline" to="/admin/gallery">gallery photos</Link> with useful
            captions and alt text.
          </li>
          <li>
            Review <Link className="font-bold underline" to="/admin/messages">incoming enquiries</Link>.
          </li>
        </ol>
        <p className="mt-4 text-sm" style={{ color: "var(--mut)" }}>
          Changes are visible to visitors according to each section’s publish
          status. Drafts and unpublished pages remain hidden from public lists.
        </p>
      </section>
    </div>
  );
}
