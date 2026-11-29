import { Helmet } from "react-helmet-async";
import { NavLink } from "react-router-dom";
import { Words, Reveal } from "./ui";
import { COACH_LINKS, DEV_LINKS } from "./links";

export default function PageShell({ world, title, kicker, lead, desc, children, heroAside, leadAction }) {
  const links = world === "coach" ? COACH_LINKS : world === "dev" ? DEV_LINKS : null;
  return (
    <div className="wrap pb-20 pt-28 sm:pt-32 lg:pt-36">
      <Helmet><title>{title}</title>{(desc || lead) && <meta name="description" content={(desc || lead).slice(0, 160)} />}</Helmet>
      {links && <nav aria-label={world === "coach" ? "Coach sections" : "Developer sections"} className="-mx-1 mb-8 flex gap-1 overflow-x-auto pb-2">
        {links.map(([to, label, end]) => <NavLink key={to} to={to} end={end}
          className={({ isActive }) => `shrink-0 whitespace-nowrap rounded-full border px-4 py-2 text-sm font-bold transition-colors ${isActive ? "" : "opacity-70 hover:opacity-100"}`}
          style={({ isActive }) => ({ borderColor: isActive ? "var(--acc)" : "var(--line)", background: isActive ? "var(--acc)" : "transparent", color: isActive ? "var(--on-acc)" : "inherit" })}>{label}</NavLink>)}
      </nav>}
      {heroAside ? (
        <section className="about-hero grid items-center gap-9 md:grid-cols-[minmax(0,1.25fr)_minmax(260px,.75fr)] lg:gap-16 xl:gap-24">
          <div className="min-w-0">
            {kicker && <p className="mb-3 text-xs font-bold uppercase tracking-[.2em] sm:text-sm" style={{ color: "var(--acc)" }}>{kicker}</p>}
            <Words text={title} className="h-hero" />
            {lead && <Reveal d={0.25}><div className="mt-5 max-w-[62ch] text-base leading-relaxed sm:mt-7 sm:text-lg lg:text-xl" style={{ color: "var(--mut)" }}>{lead}</div></Reveal>}
            {leadAction && <div className="mt-5 sm:mt-6">{leadAction}</div>}
          </div>
          <Reveal d={0.2}><div className="about-hero-media mx-auto w-full max-w-[250px] sm:max-w-[300px] md:max-w-none">{heroAside}</div></Reveal>
        </section>
      ) : (
        <>
          {kicker && <p className="mb-3 text-sm font-bold uppercase tracking-[.2em]" style={{ color: "var(--acc)" }}>{kicker}</p>}
          <Words text={title} className="h-hero" />
          {lead && <Reveal d={0.4}><p className="lead mt-6">{lead}</p></Reveal>}
        </>
      )}
      <div className={heroAside ? "mt-12 sm:mt-16 lg:mt-20" : "mt-10"}>{children}</div>
    </div>
  );
}
export const Section = ({ title, children }) => <section className="sec"><h2 className="h-sec">{title}</h2>{children}</section>;
