import {
  ArrowRight,
  BriefcaseBusiness,
  CodeXml,
  Mail,
  MapPin,
} from "lucide-react";

import { ExternalLink } from "@/components/ui/ExternalLink";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { profile } from "@/content/profile";

export function Contact() {
  return (
    <>
      <SectionHeading
        id="contact-heading"
        number="08"
        title="Start a conversation"
        description="For engineering roles, product collaboration, or a focused technical conversation, use any verified channel below."
      />

      <div className="contact-panel">
        <div className="contact-panel__intro">
          <p className="eyebrow">Direct channels / no form</p>
          <h3>Let&apos;s connect the next system.</h3>
          <p>
            A direct message is the clearest route. Email or connect through one
            of the verified profiles below.
          </p>
          <p className="contact-location">
            <MapPin aria-hidden="true" size={18} strokeWidth={1.75} />
            {profile.location}
          </p>
        </div>

        <address className="contact-links">
          <a className="contact-link" href={profile.contact.email.href}>
            <span className="contact-link__icon">
              <Mail aria-hidden="true" size={20} strokeWidth={1.6} />
            </span>
            <span>
              <small>Email</small>
              <strong>{profile.contact.email.label}</strong>
            </span>
            <ArrowRight aria-hidden="true" size={19} strokeWidth={1.6} />
          </a>

          <ExternalLink
            className="contact-link"
            href={profile.contact.github.href}
          >
            <span className="contact-link__icon">
              <CodeXml aria-hidden="true" size={20} strokeWidth={1.6} />
            </span>
            <span>
              <small>Code</small>
              <strong>{profile.contact.github.label}</strong>
            </span>
          </ExternalLink>

          <ExternalLink
            className="contact-link"
            href={profile.contact.linkedin.href}
          >
            <span className="contact-link__icon">
              <BriefcaseBusiness
                aria-hidden="true"
                size={20}
                strokeWidth={1.6}
              />
            </span>
            <span>
              <small>Professional profile</small>
              <strong>{profile.contact.linkedin.label}</strong>
            </span>
          </ExternalLink>
        </address>
      </div>
    </>
  );
}
