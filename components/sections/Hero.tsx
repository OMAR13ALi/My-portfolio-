import { ArrowDown, Terminal } from "lucide-react";

import { HeroBoot } from "@/components/motion/HeroBoot";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { TerminalDialogTrigger } from "@/components/terminal/TerminalDialog";
import { profile } from "@/content/profile";

export function Hero() {
  return (
    <HeroBoot>
      <div className="hero-shell">
        <div className="hero-meta">
          <p className="eyebrow">Engineering system / 00</p>
          <Badge variant="status">System ready</Badge>
        </div>

        <div className="hero-lockup">
          <div className="hero-index" aria-hidden="true">
            00
          </div>
          <div className="hero-copy">
            <h1 id="home-heading" className="hero-heading">
              {profile.hero.name}
            </h1>
            <p className="hero-positioning">{profile.hero.positioning}</p>
          </div>
        </div>

        <div className="hero-lower">
          <div className="hero-domains" aria-label="Engineering domains">
            <Badge variant="software">Software</Badge>
            <Badge variant="network">Networks</Badge>
            <Badge variant="ai">AI</Badge>
          </div>
          <p className="hero-statement">{profile.hero.valueStatement}</p>
          <div className="hero-actions">
            <Button href="#work">
              Explore selected work
              <ArrowDown aria-hidden="true" size={16} strokeWidth={1.75} />
            </Button>
            <TerminalDialogTrigger>
              <Terminal aria-hidden="true" size={16} strokeWidth={1.75} />
              Open terminal
            </TerminalDialogTrigger>
          </div>
        </div>

        <div className="hero-system-origin" aria-hidden="true">
          <span>Omar</span>
          <i />
          <small>signal routes to 03 domains</small>
        </div>

        <p className="hero-coordinate" aria-hidden="true">
          Tunis / TN
        </p>
      </div>
    </HeroBoot>
  );
}
