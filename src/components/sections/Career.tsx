import { contact } from "@content/contact.ts";
import { businessMetrics, certificationsFor, engagements, homeHighlights, projects, research, rolesFor } from "@content/index.ts";
import { careerPages } from "@content/pages.ts";
import type { Track } from "@content/schema.ts";
import { site } from "@content/site.ts";
import { businessSkills, planningSkills } from "@content/skills.ts";
import { ArrowRight, Download, Mail, Plus } from "lucide-react";
import { Block, noDot, TitleBlock } from "@/components/Sheet";
import { NavIcon } from "@/components/shell/NavIcon";
import { sheetFor, type NavIcon as IconName } from "@/components/shell/nav";
import { ContactStrip } from "./Home";
import { Experience } from "./Experience";
import { Recognition } from "./Recognition";

type Evidence = { href: string; code: string; label: string; note: string; icon: IconName };

/**
 * One career, top to bottom in the order a recruiter reads: what he does and the résumé, the numbers,
 * what he is good at, where he did it, the evidence, how to reach him. Nothing from the other career.
 */
export function Career({ track }: { track: Track }) {
  const t = site.tracks[track];
  const page = careerPages[track];
  const resume = contact.resumes.find((r) => r.track === track)!;
  const roles = rolesFor(track);
  const latest = [...roles].sort((a, b) => (a.end === "present" ? -1 : b.end === "present" ? 1 : 0))[0];
  const skills = track === "planning" ? planningSkills : businessSkills;
  const business = track === "business" ? careerPages.business : null;
  const code = sheetFor(track === "planning" ? "/planning" : "/business").code;

  const numbers: { value: string; label: string; note: string; short?: { label: string; note: string } }[] =
    track === "planning"
      ? [
          ...homeHighlights.filter((m) => m.track === "planning").map((m) => ({ value: m.value, label: m.label, note: m.qualifier })),
          { value: String(projects.length), label: "Projects in the portfolio", note: "Master plans, urban design, GIS and CAD" },
          { value: String(roles.length), label: "Planning and GIS roles", note: "Public sector, consultants and a developer" },
        ]
      : businessMetrics.map((m) => ({ value: m.value, label: m.label, note: m.qualifier, short: careerPages.business.phoneFigures[m.slug as keyof typeof careerPages.business.phoneFigures] }));

  const evidence: Evidence[] =
    track === "planning"
      ? [
          { href: "/portfolio", code: "P-02", label: "Portfolio", note: `${projects.length} projects, every drawing sheet`, icon: "map" },
          { href: "/research", code: "P-03", label: "Research", note: `${research.length} coursework reports, UET Lahore`, icon: "book" },
          { href: "/certificates", code: "P-04", label: "Certificates", note: `${certificationsFor("planning").length} certificates, letters and awards`, icon: "award" },
        ]
      : [
          { href: "/results", code: "B-02", label: "Results", note: "Locked revenue against monthly targets", icon: "chart" },
          { href: "/engagements", code: "B-03", label: "Engagements", note: `${engagements.length} wins, client names withheld`, icon: "handshake" },
          { href: "#awards", code: "B-01", label: "Awards", note: `${certificationsFor("business").length} recognitions, further down this page`, icon: "award" },
        ];

  return (
    <>
      <TitleBlock
        code={code}
        track={track}
        eyebrow={
          business ? (
            <>
              {business.label}
              <span className="phone-only"> · {site.availabilityShort}</span>
            </>
          ) : undefined
        }
        title={noDot(t.headline)}
        lead={
          <>
            <p className={business ? "hero__role wide-only" : "hero__role"}>{t.title}</p>
            <p className={business ? "wide-only" : undefined}>{t.summary.split(". ")[0]}.</p>
            {business && <p className="phone-only">{business.phoneSummary}</p>}
          </>
        }
        meta={latest ? [{ label: latest.end === "present" ? "Now" : "Latest", value: `${latest.title}, ${latest.orgName.split(" — ")[0]}` }] : []}
      >
        <p className="btn-row">
          <a className="btn btn--primary" href={resume.file} download={resume.download}>
            <Download size={16} strokeWidth={1.5} aria-hidden="true" /> Download résumé
            <span className="btn__meta">PDF</span>
          </a>
          <a className="btn btn--secondary" href={page.proof.href}>
            {page.proof.label}
          </a>
        </p>
      </TitleBlock>

      <section className="figures" aria-label={page.numbersTitle} data-track={track}>
        {numbers.map((n) => (
          <div key={n.label} className="figure">
            <p className="figure__label">
              {n.short ? (
                <>
                  <span className="wide-only">{n.label}</span>
                  <span className="phone-only">{n.short.label}</span>
                </>
              ) : (
                n.label
              )}
            </p>
            <p className="figure__value">{n.value}</p>
            <p className="figure__note">
              {n.short ? (
                <>
                  <span className="wide-only">{n.note}</span>
                  <span className="phone-only">{n.short.note}</span>
                </>
              ) : (
                n.note
              )}
            </p>
          </div>
        ))}
      </section>

      {business && latest && (
        <div className="phone-next phone-only">
          <p className="phone-next__row">
            <span className="phone-next__label">{latest.end === "present" ? "Now" : "Latest"}</span>
            <span>
              {latest.title}, {latest.orgName.replace(/ — .*/, "").replace(" Engineering Services", "")}
            </span>
          </p>
          <a className="phone-next__row phone-next__link" href={page.proof.href}>
            {page.proof.label}
            <ArrowRight size={18} strokeWidth={2} aria-hidden="true" />
          </a>
        </div>
      )}

      <Block id="expertise" title={page.expertiseTitle} track={track}>
        {business && (
          <p className="phone-summary phone-only">
            <strong>{t.title}.</strong> {t.summary}
          </p>
        )}
        <ol className="expertise">
          {skills.expertise.map((e, i) => (
            <li key={e.title}>
              <span className="expertise__num">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="expertise__title">{e.title}</h3>
              <p>{e.detail}</p>
            </li>
          ))}
        </ol>
        <div className="folds folds--inset" data-accordion>
          <details className="fold">
            <summary>
              Skills
              <Plus size={16} strokeWidth={1.5} aria-hidden="true" className="fold__icon" />
            </summary>
            <div className="fold__body">
              {"groups" in skills ? (
                skills.groups.map((g) => (
                  <div key={g.name} className="chip-group">
                    <p className="meta">{g.name}</p>
                    <ul className="chips">
                      {g.items.map((s) => (
                        <li key={s}>{s}</li>
                      ))}
                    </ul>
                  </div>
                ))
              ) : (
                <ul className="chips">
                  {skills.skills.map((s) => (
                    <li key={s}>{s}</li>
                  ))}
                </ul>
              )}
            </div>
          </details>
          <details className="fold">
            <summary>
              Software and tools
              <Plus size={16} strokeWidth={1.5} aria-hidden="true" className="fold__icon" />
            </summary>
            <div className="fold__body">
              <ul className="chips">
                {skills.tools.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ul>
            </div>
          </details>
          {"achievements" in skills && (
            <details className="fold">
              <summary>
                Awards
                <Plus size={16} strokeWidth={1.5} aria-hidden="true" className="fold__icon" />
              </summary>
              <div className="fold__body">
                <ul className="bullets">
                  {skills.achievements.map((a) => (
                    <li key={a}>{a}</li>
                  ))}
                </ul>
              </div>
            </details>
          )}
        </div>
      </Block>

      <Experience track={track} title={page.experienceTitle} caption="Open a role for the detail" />

      <Block id="evidence" title={page.deeperTitle} track={track}>
        <ul className="index">
          {evidence.map((d) => (
            <li key={d.href}>
              <a href={d.href} className="index__row">
                <NavIcon name={d.icon} />
                <span className="index__label">{d.label}</span>
                <span className="index__note">{d.note}</span>
                <ArrowRight size={16} strokeWidth={1.5} aria-hidden="true" className="index__arrow" />
              </a>
            </li>
          ))}
        </ul>
      </Block>

      {track === "business" && <Recognition track="business" id="awards" />}

      <ContactStrip title={t.closing} />

      {business && (
        <div className="actionbar phone-only">
          <a className="btn btn--primary" href={resume.file} download={resume.download}>
            <Download size={17} strokeWidth={2} aria-hidden="true" /> Download résumé (PDF)
          </a>
          <a className="icon-btn" href={`mailto:${contact.email}`} aria-label="Email Fahad">
            <Mail size={19} strokeWidth={1.5} aria-hidden="true" />
          </a>
        </div>
      )}
    </>
  );
}
