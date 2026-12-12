import { Link } from "@tanstack/react-router";
import { ArrowDown, ArrowRight, ArrowUpRight, Check } from "lucide-react";
import type { ReactNode } from "react";

import componentsImage from "@/assets/m1-precision-components.jpg";
import factoryImage from "@/assets/m1-manufacturing-floor.jpg";
import inspectionImage from "@/assets/m1-quality-inspection.jpg";
import { Button } from "@/components/ui/button";
import {
  allIndustries,
  company,
  featuredIndustries,
  pageCopy,
  processSteps,
  services,
  siteCopy,
} from "@/data/m1-content";
import { Eyebrow, SectionHeading, TextLink } from "@/components/m1-site";

export function HomePage() {
  const copy = pageCopy.home;

  return (
    <>
      <section className="m1-home-hero">
        <img
          className="m1-home-hero__image"
          src={factoryImage}
          width={1600}
          height={1008}
          alt="CNC machining centres on a bright manufacturing floor"
          fetchPriority="high"
        />
        <div className="m1-home-hero__shade" />
        <div className="m1-home-hero__content">
          <Eyebrow>{copy.eyebrow}</Eyebrow>
          <h1>{copy.title}</h1>
          <p>{copy.description}</p>
          <div className="m1-home-hero__actions">
            <Button asChild>
              <Link to="/contact">
                Request a Quote <ArrowRight aria-hidden="true" />
              </Link>
            </Button>
            <Link to="/capabilities" className="m1-hero-secondary">
              Explore capabilities <ArrowUpRight aria-hidden="true" />
            </Link>
          </div>
          <a className="m1-home-hero__scroll" href="#capabilities" aria-label="Scroll to capabilities">
            <ArrowDown aria-hidden="true" />
          </a>
        </div>
        <div className="m1-home-hero__index" aria-hidden="true">
          <span>01</span>
          <span>—</span>
          <span>05</span>
        </div>
      </section>

      <section className="m1-intro section-frame">
        <div className="m1-intro__image-wrap">
          <img
            src={componentsImage}
            width={1200}
            height={912}
            alt="Precision turned shafts and custom machined metal components"
            loading="lazy"
          />
          <span className="m1-image-caption">M1 Precisions · {company.location}</span>
        </div>
        <div className="m1-intro__copy">
          <Eyebrow>About M1 Precisions</Eyebrow>
          <h2>{copy.introTitle}</h2>
          <p>{copy.intro}</p>
          <TextLink to="/about">About Us</TextLink>
        </div>
      </section>

      <section id="capabilities" className="m1-capabilities section-frame section-light">
        <div className="m1-section-topline">
          <SectionHeading
            eyebrow="What we do"
            title={copy.capabilitiesTitle}
            description="CNC machining and component manufacturing for your next industrial requirement."
          />
          <TextLink to="/capabilities">All capabilities</TextLink>
        </div>
        <div className="m1-service-grid">
          {services.map((service) => (
            <article key={service.number} className="m1-service-item">
              <span className="m1-service-item__number">{service.number}</span>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
              <Link to="/capabilities" aria-label={`Explore ${service.title}`}>
                <ArrowUpRight aria-hidden="true" />
              </Link>
            </article>
          ))}
        </div>
      </section>

      <section className="m1-industries section-frame">
        <div className="m1-section-topline">
          <SectionHeading
            eyebrow="Industries & applications"
            title={copy.industriesTitle}
            description={copy.industriesDescription}
          />
          <TextLink to="/industries-applications">View industries</TextLink>
        </div>
        <div className="m1-industries__grid">
          {featuredIndustries.map((industry) => (
            <Link
              className="m1-industry-card"
              key={industry.number}
              to="/industries-applications"
            >
              <span className="m1-industry-card__image">
                <img
                  src={industry.image}
                  width={1472}
                  height={1104}
                  alt=""
                  loading="lazy"
                />
              </span>
              <span className="m1-industry-card__content">
                <span className="m1-industry-card__number">{industry.number}</span>
                <span className="m1-industry-card__title">{industry.title}</span>
                <ArrowUpRight aria-hidden="true" />
              </span>
            </Link>
          ))}
        </div>
      </section>

      <section className="m1-quality-band">
        <div className="m1-quality-band__copy">
          <Eyebrow>Machinery & quality</Eyebrow>
          <h2>{copy.machineryTitle}</h2>
          <p>{copy.machineryDescription}</p>
          <TextLink to="/machinery-quality">Machinery & Quality</TextLink>
        </div>
        <div className="m1-quality-band__image">
          <img
            src={inspectionImage}
            width={1200}
            height={912}
            alt="A precision component being checked with a coordinate measuring probe"
            loading="lazy"
          />
        </div>
      </section>

      <section className="m1-process section-frame">
        <SectionHeading
          eyebrow="Working together"
          title={copy.processTitle}
          description="A clear sequence from first enquiry through production and dispatch."
        />
        <div className="m1-process__steps">
          {processSteps.map((step, index) => (
            <div className="m1-process-step" key={step}>
              <span className="m1-process-step__number">0{index + 1}</span>
              <h3>{step}</h3>
              {index < processSteps.length - 1 && <ArrowRight aria-hidden="true" />}
            </div>
          ))}
        </div>
      </section>

      <section className="m1-certification-strip" aria-label="Quality and certifications">
        <Eyebrow>Quality & certifications</Eyebrow>
        <p>[PLACEHOLDER: verified quality standards and certifications to be supplied by M1 Precisions.]</p>
      </section>

      <section className="m1-cta-band">
        <div>
          <Eyebrow>M1 Precisions · Hyderabad</Eyebrow>
          <h2>{copy.ctaTitle}</h2>
          <p>{copy.ctaDescription}</p>
        </div>
        <Button asChild>
          <Link to="/contact">
            Request a Quote <ArrowRight aria-hidden="true" />
          </Link>
        </Button>
      </section>
    </>
  );
}

export function AboutPage() {
  const copy = pageCopy.about;
  return (
    <InteriorPage eyebrow={copy.eyebrow} title={copy.title} description={copy.description}>
      <section className="m1-editorial-grid">
        <div className="m1-editorial-grid__copy">
          <h2>{copy.heading}</h2>
          <p>{copy.body}</p>
          <p className="m1-placeholder-note">{copy.detail}</p>
        </div>
        <img
          src={factoryImage}
          width={1600}
          height={1008}
          alt="CNC machining centres in a manufacturing facility"
          loading="lazy"
        />
      </section>
      <section className="m1-full-note">
        <Eyebrow>Company profile</Eyebrow>
        <SectionHeading title={copy.detailHeading} description={copy.detail} />
      </section>
    </InteriorPage>
  );
}

export function CapabilitiesPage() {
  const copy = pageCopy.capabilities;
  return (
    <InteriorPage eyebrow={copy.eyebrow} title={copy.heading} description={copy.body}>
      <section className="m1-capability-list">
        {services.map((service) => (
          <article className="m1-capability-row" key={service.number}>
            <span>{service.number}</span>
            <div>
              <h2>{service.title}</h2>
              <p>{service.description}</p>
            </div>
            <Check aria-hidden="true" />
          </article>
        ))}
      </section>
      <section className="m1-wide-image">
        <img
          src={componentsImage}
          width={1200}
          height={912}
          alt="A range of precision turned and milled metal components"
          loading="lazy"
        />
        <div>
          <Eyebrow>Custom components</Eyebrow>
          <h2>Built around your drawing and application.</h2>
          <TextLink to="/contact">Discuss a component</TextLink>
        </div>
      </section>
    </InteriorPage>
  );
}

export function MachineryQualityPage() {
  const copy = pageCopy.machinery;
  return (
    <InteriorPage eyebrow={copy.eyebrow} title={copy.heading} description={copy.body}>
      <section className="m1-editorial-grid m1-editorial-grid--reverse">
        <div className="m1-editorial-grid__copy">
          <Eyebrow>Machinery</Eyebrow>
          <h2>Equipment information for your requirement.</h2>
          <p>{copy.machinePlaceholder}</p>
        </div>
        <img
          src={factoryImage}
          width={1600}
          height={1008}
          alt="Manufacturing floor with CNC machining centres"
          loading="lazy"
        />
      </section>
      <section className="m1-editorial-grid">
        <img
          src={inspectionImage}
          width={1200}
          height={912}
          alt="A technician checks a machined component on an inspection table"
          loading="lazy"
        />
        <div className="m1-editorial-grid__copy">
          <Eyebrow>Quality</Eyebrow>
          <h2>Inspection details, stated clearly.</h2>
          <p>{copy.qualityPlaceholder}</p>
          <p className="m1-placeholder-note">No certification or tolerance claims are published without confirmation.</p>
        </div>
      </section>
    </InteriorPage>
  );
}

export function IndustriesPage() {
  const copy = pageCopy.industries;
  return (
    <InteriorPage eyebrow={copy.eyebrow} title={copy.heading} description={copy.body}>
      <section className="m1-industry-detail-grid">
        {allIndustries.map((industry) => (
          <article className="m1-industry-detail" key={industry.number}>
            <span>{industry.number}</span>
            <h2>{industry.title}</h2>
          </article>
        ))}
      </section>
      <section className="m1-cta-inline">
        <h2>Discuss your application with M1 Precisions.</h2>
        <TextLink to="/contact">Contact the team</TextLink>
      </section>
    </InteriorPage>
  );
}

export function ContactPage() {
  const copy = pageCopy.contact;
  return (
    <InteriorPage
      eyebrow={copy.eyebrow}
      title={copy.heading}
      description={copy.body}
      showCtaBand={false}
    >
      <section className="m1-contact-grid">
        <div className="m1-contact-details" id="phone">
          <Eyebrow>{copy.detailsLabel}</Eyebrow>
          <dl>
            <div>
              <dt>{copy.locationLabel}</dt>
              <dd>{company.address}</dd>
            </div>
            <div>
              <dt>{copy.phoneLabel}</dt>
              <dd>{company.phone}</dd>
            </div>
            <div>
              <dt>{copy.emailLabel}</dt>
              <dd>{company.email}</dd>
            </div>
            <div>
              <dt>{copy.hoursLabel}</dt>
              <dd>{company.hours}</dd>
            </div>
          </dl>
          <p className="m1-placeholder-note">{copy.contactPlaceholderNote}</p>
        </div>
        <div className="m1-rfq-preview" aria-label="Visual-only request for quote form">
          <Eyebrow>{copy.formEyebrow}</Eyebrow>
          <h2>{copy.formTitle}</h2>
          <p className="m1-form-notice">{siteCopy.visualOnlyNotice}</p>
          <form onSubmit={(event) => event.preventDefault()}>
            <label>
              {copy.nameLabel}
              <input type="text" name="name" autoComplete="name" placeholder={copy.namePlaceholder} required />
            </label>
            <label>
              {copy.businessLabel}
              <input
                type="text"
                name="company"
                autoComplete="organization"
                placeholder={copy.businessPlaceholder}
                required
              />
            </label>
            <label>
              {copy.emailLabel}
              <input type="email" name="email" autoComplete="email" placeholder={copy.emailPlaceholder} required />
            </label>
            <label>
              {copy.phoneLabel}
              <input
                type="tel"
                name="phone"
                autoComplete="tel"
                placeholder={copy.phonePlaceholder}
                required
              />
            </label>
            <label className="m1-rfq-preview__wide">
              {copy.drawingLabel}
              <input
                type="file"
                name="drawing"
                accept=".step,.stp,.iges,.igs,.dxf,.dwg,.pdf"
                aria-describedby="m1-drawing-guidance"
                required
              />
              <span className="m1-rfq-preview__helper" id="m1-drawing-guidance">
                {copy.drawingGuidance}
              </span>
            </label>
            <label>
              {copy.materialLabel}
              <input type="text" name="material" placeholder={copy.materialPlaceholder} required />
            </label>
            <label>
              {copy.quantityLabel}
              <input
                type="number"
                name="quantity"
                min="1"
                step="1"
                inputMode="numeric"
                placeholder={copy.quantityPlaceholder}
                required
              />
            </label>
            <Button className="m1-rfq-preview__button" type="button" disabled>
              {siteCopy.quoteCta} <ArrowRight aria-hidden="true" />
            </Button>
          </form>
        </div>
      </section>
    </InteriorPage>
  );
}

function InteriorPage({
  eyebrow,
  title,
  description,
  children,
  showCtaBand = true,
}: {
  eyebrow: string;
  title: string;
  description: string;
  children: ReactNode;
  showCtaBand?: boolean;
}) {
  return (
    <>
      <section className="m1-page-intro section-frame">
        <div className="m1-page-intro__top">
          <Eyebrow>{eyebrow}</Eyebrow>
          <span>{company.location}</span>
        </div>
        <h1>{title}</h1>
        <p>{description}</p>
        <Link className="m1-scroll-cue" to="/contact">
          Start an enquiry <ArrowDown aria-hidden="true" />
        </Link>
      </section>
      {children}
      {showCtaBand && (
        <section className="m1-cta-band">
          <div>
            <Eyebrow>M1 Precisions</Eyebrow>
            <h2>Have a part to manufacture?</h2>
            <p>Contact M1 Precisions to discuss your requirement.</p>
          </div>
          <Button asChild>
            <Link to="/contact">
              Request a Quote <ArrowRight aria-hidden="true" />
            </Link>
          </Button>
        </section>
      )}
    </>
  );
}