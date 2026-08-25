import { ExternalLink } from "@/components/ui/ExternalLink";
import { profile } from "@/content/profile";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div className="footer-copy">
          <p className="footer-kicker">End of transmission / 2026</p>
          <p className="footer-title">Omar Ali</p>
          <p className="footer-location">{profile.location}</p>
          <p className="footer-signoff">omar@portfolio:~$ system ready</p>
        </div>

        <nav aria-label="Footer navigation">
          <ul className="footer-links">
            <li>
              <a href="#home">Home</a>
            </li>
            <li>
              <a href="#work">Work</a>
            </li>
            <li>
              <a href={profile.contact.email.href}>Email</a>
            </li>
            <li>
              <ExternalLink href={profile.contact.github.href}>GitHub</ExternalLink>
            </li>
            <li>
              <ExternalLink href={profile.contact.linkedin.href}>
                LinkedIn
              </ExternalLink>
            </li>
          </ul>
        </nav>
      </div>
    </footer>
  );
}
