import { contact } from "@content/contact.ts";
import { contributionGroups } from "@content/contributions.ts";
import { contributions } from "@content/index.ts";
import type { Contribution } from "@content/schema.ts";
import { ArrowUpRight } from "lucide-react";
import { Img } from "@/components/Img";
import { Block, TitleBlock } from "@/components/Sheet";
import { ContactStrip } from "./Home";

/** Apps Fahad has built, in two groups. Each card shows the app itself, what it does and where to open it. */
export function Contributions() {
  return (
    <>
      <TitleBlock
        code="G-06"
        eyebrow="Contributions"
        title="Apps I've built"
        lead={<p>Planning tools and everyday apps I created, each with a link to open it, download it or read the code.</p>}
        meta={[{ label: "Apps", value: String(contributions.length) }]}
      >
        <p className="btn-row">
          <a className="btn btn--primary" href={contact.github} target="_blank" rel="noopener">
            See my GitHub <ArrowUpRight size={16} strokeWidth={1.5} aria-hidden="true" />
            <span className="visually-hidden"> (opens in new tab)</span>
          </a>
        </p>
      </TitleBlock>

      {contributionGroups.map((g) => (
        <Block key={g.id} id={g.id} title={g.title} caption={g.caption} track={"track" in g ? g.track : undefined}>
          <ul className="apps">
            {contributions
              .filter((c) => c.group === g.id)
              .map((c) => (
                <AppCard key={c.slug} c={c} />
              ))}
          </ul>
        </Block>
      ))}

      <ContactStrip />
    </>
  );
}

function AppCard({ c }: { c: Contribution }) {
  return (
    <li className="app-card">
      <div className="app-card__media">
        <Img id={c.image} alt={c.imageAlt} />
      </div>
      <div className="app-card__body">
        <h3 className="app-card__title">{c.title}</h3>
        <p className="app-card__text">{c.summary}</p>
        {c.credit && <p className="meta">{c.credit}</p>}
        <p className="meta">{[c.platforms, ...c.tech].join(" · ")}</p>
        <p className="app-card__links">
          {c.links.map((l) => (
            <a key={l.url} className="text-link" href={l.url} target="_blank" rel="noopener">
              {l.kind !== "live" && <span className="visually-hidden">{c.title}: </span>}
              {l.label} <ArrowUpRight size={14} strokeWidth={1.5} aria-hidden="true" />
              <span className="visually-hidden"> (opens in new tab)</span>
            </a>
          ))}
        </p>
      </div>
    </li>
  );
}
