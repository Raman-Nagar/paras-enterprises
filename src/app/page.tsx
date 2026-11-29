"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Boxes,
  Building2,
  CheckCircle2,
  ChevronDown,
  Layers3,
  MapPin,
  Menu,
  MessageCircle,
  PackageCheck,
  ShieldCheck,
  Truck,
  X
} from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { productCategories, servicePillars, siteConfig } from "@/data/site";

const quoteSchema = z.object({
  name: z.string().min(2, "Please enter your name."),
  phone: z.string().min(10, "Enter a valid contact number.").max(15, "Enter a valid contact number."),
  requirement: z.string().min(1, "Please select a material requirement."),
  quantity: z.string().optional(),
  message: z.string().optional()
});

type QuoteValues = z.infer<typeof quoteSchema>;

const reveal = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] } }
};

function BrandMark({ inverse = false }: { inverse?: boolean }) {
  return (
    <a className={`brand ${inverse ? "brand-inverse" : ""}`} href="#top" aria-label="Paras Enterprises home">
      <span className="brand-symbol" aria-hidden="true"><span /><span /><span /><span /></span>
      <span className="brand-wordmark">
        <strong>PARAS</strong>
        <small>ENTERPRISES</small>
      </span>
    </a>
  );
}

function Header() {
  const [open, setOpen] = useState(false);
  const links = [
    ["About", "#about"],
    ["Materials", "#materials"],
    ["Our approach", "#approach"],
    ["Contact", "#contact"]
  ];

  return (
    <header className="site-header" id="top">
      <div className="header-inner container-wide">
        <BrandMark />
        <nav className="desktop-nav" aria-label="Main navigation">
          {links.map(([label, href]) => <a key={href} href={href}>{label}</a>)}
        </nav>
        <a className="header-cta" href="#contact">Request a quote <ArrowUpRight size={15} /></a>
        <button className="mobile-menu-button" type="button" aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen(!open)}>
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>
      <AnimatePresence>
        {open && (
          <motion.nav className="mobile-nav" initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} aria-label="Mobile navigation">
            {links.map(([label, href]) => <a key={href} href={href} onClick={() => setOpen(false)}>{label}<ArrowUpRight size={15} /></a>)}
            <a className="mobile-nav-cta" href="#contact" onClick={() => setOpen(false)}>Request a quote <ArrowUpRight size={15} /></a>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}

function QuoteForm() {
  const [sent, setSent] = useState(false);
  const [submittedValues, setSubmittedValues] = useState<QuoteValues | null>(null);
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<QuoteValues>({
    resolver: zodResolver(quoteSchema),
    defaultValues: { name: "", phone: "", requirement: "", quantity: "", message: "" }
  });

  const onSubmit = (values: QuoteValues) => {
    setSubmittedValues(values);
    const number = siteConfig.whatsappNumber.replace(/\D/g, "");
    const message = [
      `Hello ${siteConfig.name},`,
      `My name is ${values.name}.`,
      `Contact: ${values.phone}`,
      `Requirement: ${values.requirement}`,
      values.quantity ? `Quantity / project size: ${values.quantity}` : "",
      values.message ? `Details: ${values.message}` : ""
    ].filter(Boolean).join("\n");

    if (number) {
      window.open(`https://wa.me/${number}?text=${encodeURIComponent(message)}`, "_blank", "noopener,noreferrer");
    }
    setSent(true);
  };

  return (
    <div className="quote-form-wrap">
      {sent ? (
        <motion.div className="form-success" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
          <span className="success-icon"><CheckCircle2 size={27} /></span>
          <h3>Enquiry preview prepared.</h3>
          <p>Thanks, {submittedValues?.name}. {siteConfig.whatsappNumber ? "Your WhatsApp enquiry window should be open." : "This preview is ready to connect to the verified Paras Enterprises WhatsApp number after confirmation."}</p>
          <button type="button" className="text-button" onClick={() => setSent(false)}>Send another enquiry <ArrowRight size={16} /></button>
        </motion.div>
      ) : (
        <form className="quote-form" onSubmit={handleSubmit(onSubmit)} noValidate>
          <div className="form-row">
            <label>Your name<input {...register("name")} placeholder="Enter your name" autoComplete="name" />{errors.name && <small className="field-error">{errors.name.message}</small>}</label>
            <label>Mobile number<input {...register("phone")} placeholder="10-digit number" inputMode="tel" autoComplete="tel" />{errors.phone && <small className="field-error">{errors.phone.message}</small>}</label>
          </div>
          <div className="form-row">
            <label>Material requirement
              <span className="select-wrap"><select {...register("requirement")} defaultValue=""><option value="" disabled>Select a category</option><option>Cement & concrete</option><option>Steel & reinforcement</option><option>Bricks & blocks</option><option>Sand & aggregates</option><option>Plumbing & electrical</option><option>Finishes & hardware</option><option>Multiple materials / full project</option></select><ChevronDown size={16} /></span>
              {errors.requirement && <small className="field-error">{errors.requirement.message}</small>}
            </label>
            <label>Approx. quantity <span className="optional">Optional</span><input {...register("quantity")} placeholder="e.g. 100 bags / 2,000 sq. ft." /></label>
          </div>
          <label>Tell us a little about your project <span className="optional">Optional</span><textarea {...register("message")} rows={3} placeholder="Location, timeline or any specific material details..." /></label>
          <button className="button button-primary form-submit" type="submit" disabled={isSubmitting}>Prepare my enquiry <ArrowUpRight size={17} /></button>
          <p className="form-note"><ShieldCheck size={14} /> Your details are used only to prepare this enquiry.</p>
        </form>
      )}
    </div>
  );
}

export default function HomePage() {
  const [activeCategory, setActiveCategory] = useState("All materials");
  const categories = ["All materials", "Structure", "Utilities", "Finishing"];
  const filteredCategories = productCategories.filter((item) => {
    if (activeCategory === "All materials") return true;
    if (activeCategory === "Structure") return ["Cement & Concrete", "Steel & Reinforcement", "Bricks & Blocks", "Sand & Aggregates"].includes(item.title);
    if (activeCategory === "Utilities") return item.title === "Plumbing & Electrical";
    return item.title === "Finishes & Hardware";
  });

  return (
    <main>
      <div className="topline"><span className="topline-dot" /> BUILD WITH CLARITY. SOURCE WITH CONFIDENCE. <span className="topline-location">INDORE, MADHYA PRADESH <ArrowUpRight size={12} /></span></div>
      <Header />

      <section className="hero-section">
        <div className="hero-image" aria-hidden="true" />
        <div className="hero-shade" aria-hidden="true" />
        <div className="container-wide hero-content">
          <motion.div className="hero-copy" initial="hidden" animate="visible" variants={reveal}>
            <span className="eyebrow eyebrow-light"><span /> COMPLETE BUILDING MATERIAL SOLUTIONS</span>
            <h1>A stronger start<br />to <em>every build.</em></h1>
            <p className="hero-description">The materials behind every great space. Discover a more considered way to source the essentials for your next project.</p>
            <div className="hero-actions">
              <a className="button button-primary" href="#materials">Explore materials <ArrowUpRight size={17} /></a>
              <a className="hero-text-link" href="#contact">Talk about your project <ArrowRight size={16} /></a>
            </div>
          </motion.div>
          <motion.div className="hero-side-note" initial={{ opacity: 0, x: 22 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.45, duration: 0.7 }}>
            <div className="hero-side-rule" />
            <span>ONE DEPENDABLE<br />SUPPLY PARTNER</span>
            <p>From the foundation<br />to the finishing details.</p>
          </motion.div>
          <a className="hero-scroll" href="#intro"><span>SCROLL TO EXPLORE</span><ArrowDown size={15} /></a>
        </div>
        <div className="hero-index"><span>01</span><i /><span>04</span></div>
      </section>

      <section className="intro-strip" id="intro">
        <div className="container-wide intro-strip-inner">
          <p>BUILT AROUND WHAT<br />YOUR PROJECT NEEDS.</p>
          <div className="intro-strip-statement">One destination for the materials that help bring your plans to life.</div>
          <a href="#about" className="round-link" aria-label="Discover Paras Enterprises"><ArrowDown size={19} /></a>
        </div>
      </section>

      <section className="about-section section-pad" id="about">
        <div className="container-wide about-grid">
          <motion.div className="about-visual" initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }} variants={reveal}>
            <div className="about-photo" />
            <div className="about-photo-caption"><span>THE RIGHT MATERIALS.</span><span>THE RIGHT DIRECTION.</span></div>
            <div className="about-stamp"><Layers3 size={23} /><span>BUILT FOR<br />WHAT'S NEXT</span></div>
          </motion.div>
          <motion.div className="about-copy" initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }} variants={reveal}>
            <span className="eyebrow"><span /> ABOUT PARAS ENTERPRISES</span>
            <h2>Good projects<br />begin with <em>good choices.</em></h2>
            <p className="lead-copy">Every project has a moving parts list. The right materials, a clear requirement and a dependable supply conversation can make the process feel a whole lot simpler.</p>
            <p className="body-copy">Paras Enterprises is presented here as a building material solutions destination in Indore. This digital experience is designed to help customers explore material categories, communicate their requirements and take the next step with confidence.</p>
            <a href="#approach" className="underlined-link">Discover our approach <ArrowUpRight size={16} /></a>
          </motion.div>
        </div>
      </section>

      <section className="materials-section section-pad" id="materials">
        <div className="container-wide">
          <div className="section-heading materials-heading">
            <div><span className="eyebrow"><span /> EXPLORE THE RANGE</span><h2>Materials for every<br /><em>stage of the build.</em></h2></div>
            <div className="heading-aside"><p>From essential structural materials to the details that finish a space, find a clear starting point for your requirement.</p><span className="catalogue-note">ILLUSTRATIVE CATEGORIES · FINAL RANGE TO BE CONFIRMED</span></div>
          </div>
          <div className="filter-row" role="group" aria-label="Filter material categories">
            {categories.map((category) => <button key={category} className={activeCategory === category ? "filter-pill active" : "filter-pill"} onClick={() => setActiveCategory(category)} type="button">{category}</button>)}
            <span className="filter-count">0{filteredCategories.length} CATEGORIES</span>
          </div>
          <motion.div layout className="product-grid">
            <AnimatePresence mode="popLayout">
              {filteredCategories.map((item) => (
                <motion.article layout key={item.title} className="product-card" initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 12 }} transition={{ duration: 0.3 }}>
                  <a href="#contact" className="product-image-link" aria-label={`Enquire about ${item.title}`}>
                    <div className="product-image" style={{ backgroundImage: `url("${item.image}")` }} role="img" aria-label={item.imageAlt} />
                    <span className="product-number">{item.number}</span><span className="product-arrow"><ArrowUpRight size={18} /></span>
                  </a>
                  <div className="product-card-copy"><h3>{item.title}</h3><p>{item.description}</p><div className="tag-row">{item.tags.map((tag) => <span key={tag}>{tag}</span>)}</div></div>
                </motion.article>
              ))}
            </AnimatePresence>
          </motion.div>
          <div className="materials-bottom"><span>Looking for something specific?</span><a href="#contact" className="underlined-link">Share your requirement <ArrowUpRight size={16} /></a></div>
        </div>
      </section>

      <section className="statement-section">
        <div className="statement-backdrop" />
        <div className="container-wide statement-inner">
          <span className="eyebrow eyebrow-light"><span /> THE PARAS APPROACH</span>
          <h2>Less running around.<br /><em>More moving forward.</em></h2>
          <p>A better material-sourcing experience starts with a clear conversation. Tell us what you're building and what you need.</p>
          <a href="#contact" className="button button-light">Start a conversation <ArrowUpRight size={17} /></a>
        </div>
        <div className="statement-side-label">THOUGHTFUL SOURCING / BETTER PROJECT FLOW</div>
      </section>

      <section className="approach-section section-pad" id="approach">
        <div className="container-wide">
          <div className="section-heading approach-heading">
            <div><span className="eyebrow"><span /> A MORE USEFUL EXPERIENCE</span><h2>Simple steps.<br /><em>Clearer decisions.</em></h2></div>
            <p>We want every customer to move from a material requirement to a useful conversation without unnecessary friction.</p>
          </div>
          <div className="approach-grid">
            {servicePillars.map((item, index) => (
              <motion.article className="approach-card" key={item.number} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.25 }} variants={reveal} transition={{ delay: index * 0.08 }}>
                <span className="approach-number">{item.number}</span>
                <div className="approach-icon">{index === 0 ? <PackageCheck size={23} /> : index === 1 ? <Boxes size={23} /> : <MessageCircle size={23} />}</div>
                <h3>{item.title}</h3><p>{item.body}</p>
                <span className="approach-line" />
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <section className="audience-section">
        <div className="container-wide audience-inner">
          <div className="audience-title"><span className="eyebrow eyebrow-light"><span /> MADE FOR THE PEOPLE WHO BUILD</span><h2>One project.<br /><em>Many moving parts.</em></h2></div>
          <div className="audience-list">
            <div><Building2 size={21} /><span><strong>Home builders</strong><small>Plan your material needs with a clearer starting point.</small></span><ArrowUpRight size={17} /></div>
            <div><Layers3 size={21} /><span><strong>Contractors & teams</strong><small>Share specifications and project requirements efficiently.</small></span><ArrowUpRight size={17} /></div>
            <div><Truck size={21} /><span><strong>Project buyers</strong><small>Start a conversation around quantities and supply needs.</small></span><ArrowUpRight size={17} /></div>
          </div>
        </div>
      </section>

      <section className="quote-section section-pad" id="contact">
        <div className="container-wide quote-grid">
          <div className="quote-copy">
            <span className="eyebrow"><span /> LET'S BUILD SOMETHING</span>
            <h2>Tell us what<br />you're <em>building.</em></h2>
            <p>Share a few details about your material requirement. We'll make it easier to take the next step.</p>
            <div className="contact-facts">
              <div><MapPin size={18} /><span><small>LOCATION</small><strong>{siteConfig.city}, {siteConfig.state}</strong></span></div>
              <div><MessageCircle size={18} /><span><small>ENQUIRIES</small><strong>Project & material requirements</strong></span></div>
              <a href={siteConfig.mapsUrl} target="_blank" rel="noreferrer"><ArrowUpRight size={17} /><span><small>FIND US</small><strong>Search Paras Enterprises on Maps</strong></span></a>
            </div>
          </div>
          <div className="quote-form-card"><div className="form-card-heading"><div><span className="form-kicker">PROJECT ENQUIRY</span><h3>Let's get started.</h3></div><span className="form-card-icon"><ArrowUpRight size={20} /></span></div><QuoteForm /></div>
        </div>
      </section>

      <section className="closing-band"><div className="container-wide closing-inner"><BrandMark inverse /><p>Building confidence, one material decision at a time.</p><a href="#top" className="back-top">BACK TO TOP <ArrowUpRight size={15} /></a></div></section>

      <footer className="site-footer"><div className="container-wide footer-inner"><span>© {new Date().getFullYear()} Paras Enterprises. All rights reserved.</span><span>Indore, Madhya Pradesh</span><span className="preview-disclaimer">Digital preview concept · Product range and contact details to be verified.</span></div></footer>
    </main>
  );
}
