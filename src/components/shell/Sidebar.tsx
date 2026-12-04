import { site } from "@content/site.ts";
import { Menu, X } from "lucide-react";
import { Logo } from "@/components/Brand";
import { MailCta } from "@/components/MailCta";
import { SearchWidget } from "./SearchWidget";
import { SideNav } from "./SideNav";
import { ThemeToggle } from "./ThemeToggle";

/**
 * The left rail, top to bottom in the order it gets used: who this is, find anything, the drawing set by
 * career, take a résumé, get in touch. On phones it collapses to a bar and the menu button opens it as a drawer.
 */
export function Sidebar() {
  return (
    <header className="side">
      <div className="side__bar">
        <button type="button" className="icon-btn side__toggle" data-nav-toggle aria-expanded="false" aria-controls="side-body" aria-label="Menu">
          <Menu size={20} strokeWidth={1.5} aria-hidden="true" />
        </button>
        <a href="/" className="brand" aria-label={`${site.name}, home`}>
          <Logo height={44} />
        </a>
      </div>

      {/* Phones: tapping outside the drawer closes it */}
      <div className="side__scrim" data-nav-close aria-hidden="true" />

      <div className="side__body" id="side-body">
        <div className="side__drawer-head">
          <a href="/" className="brand" aria-label={`${site.name}, home`}>
            <Logo height={40} />
          </a>
          <button type="button" className="icon-btn" data-nav-close aria-label="Close menu">
            <X size={18} strokeWidth={1.5} aria-hidden="true" />
          </button>
        </div>
        <SearchWidget />
        <nav aria-label="Main" className="side__nav">
          <SideNav />
        </nav>
        <p className="side__status">
          <span className="status-dot" aria-hidden="true" /> {site.availabilityShort}
        </p>
        <div className="side__foot">
          <div className="side__actions">
            <MailCta block />
            <ThemeToggle />
          </div>
        </div>
      </div>
    </header>
  );
}
