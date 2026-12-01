"use client";

import Image from "next/image";
import { AnimatePresence, motion, useMotionTemplate, useMotionValue, useReducedMotion, useSpring, useTransform } from "motion/react";
import { ArrowRight, ArrowUpRight, Instagram, MapPin, Menu, MessageCircle, X } from "lucide-react";
import { ReactNode, useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import ScrollMotion from "./ScrollMotion";

gsap.registerPlugin(ScrollTrigger);

const whatsapp = "https://wa.me/6282221604481";
const nav = [
  ["About", "about"],
  ["Classes", "classes"],
  ["Timetable", "timetable"],
  ["Training", "training"],
  ["Pricing", "pricing"],
  ["Teachers", "teachers"],
  ["Contact", "contact"],
];

const classes = [
  {
    name: "Mission Flow: Power",
    meta: "75 mins, Intermediate",
    description: "A powerful vinyasa practice to build strength, expand your limits and connect movement with breath.",
    image: "/images/flow-power.webp",
  },
  {
    name: "Mission Rocket",
    meta: "75 mins, Intermediate",
    description: "A playful, uplifting Rocket Yoga flow inspired by Ashtanga, with space to explore inversions.",
    image: "/images/rocket.webp",
  },
  {
    name: "Mission Flow: All Levels",
    meta: "75 mins, Open to all",
    description: "Our signature vinyasa class brings breath, movement, sweat and presence together. Come as you are.",
    image: "/images/flow-all.webp",
  },
  {
    name: "Mission Core: Pilates",
    meta: "60 mins, Open to all",
    description: "Build core awareness, tone muscles and move with control through Pilates-based strength and stability work.",
    image: "/images/membership.webp",
  },
  {
    name: "Mission Stillness: Yin",
    meta: "60 mins, Open to all",
    description: "Slow down and soften into long-held postures, with time for stillness, breath and deep release.",
    image: "/images/schedule.webp",
  },
];

const schedules = [
  {
    day: "Today",
    date: "Mon 30 Nov",
    items: [
      ["4:00 pm", "Mission Flow: Power", "Shein Alwi", "75 mins", "Dristhi"],
      ["5:30 pm", "Yin Flow", "Rini Raharjanti", "60 mins", "Yama"],
    ],
  },
  {
    day: "Tuesday",
    date: "Tue 1 Dec",
    items: [
      ["7:00 am", "Mission Ashtanga Mysore", "Aliki", "120 mins", "Yama"],
      ["7:15 am", "Mission Rise", "Rini Raharjanti", "60 mins", "Dristhi"],
      ["8:30 am", "Mission Flow: All Levels", "Bernd Windhofer", "75 mins", "Dristhi"],
      ["10:45 am", "Mission Rocket", "Zeenea Latifa", "75 mins", "Yama"],
      ["12:30 pm", "Mission Air: Inversions", "Indy Hunam", "75 mins", "Yama"],
      ["5:30 pm", "Yin and Sound", "Rini Raharjanti", "60 mins", "Yama"],
    ],
  },
  {
    day: "Wednesday",
    date: "Wed 2 Dec",
    items: [
      ["7:15 am", "Mission Rise", "Meli Cesar", "60 mins", "Dristhi"],
      ["8:30 am", "Mission Flow: Power", "Indy Hunam", "75 mins", "Dristhi"],
      ["12:30 pm", "Mission Core: Pilates", "Danielle Klein", "60 mins", "Yama"],
      ["5:30 pm", "Mission Stillness: Yin", "Rini Raharjanti", "60 mins", "Yama"],
    ],
  },
];

const prices = [
  { name: "Drop-in class", price: "Rp160,000", detail: "One class, shareable", features: ["Full access to your chosen yoga session", "Flexible, one-time payment"] },
  { name: "5 class pack", price: "Rp750,000", detail: "5 credits, valid for 2 months", features: ["Up to 3 class bookings per day", "One-time payment"] },
  { name: "10 class pack", price: "Rp1,350,000", detail: "10 credits, valid for 2 months", features: ["Up to 3 class bookings per day", "One-time payment"] },
  { name: "Monthly unlimited", price: "Rp2,700,000", detail: "Unlimited classes for 1 month", features: ["One class booking per day", "One-time payment"] },
];

const trainingOptions = [
  ["Course only", "From Rp39,090,909"],
  ["Course with shared room", "From Rp52,727,273"],
  ["Course with private room", "From Rp66,363,636"],
];

const teachers = ["Bernd Windhofer", "Andrei Novik", "Zeenea Latifa", "Meli Cesar", "Shein Alwi", "Astora", "Daria Plotnikova", "Luci Soemitra", "Laura McKnight", "Caterina Raneri", "Thai Garrido", "Indy Hunam", "Danielle Klein"];

function Reveal({ children, className = "" }: { children: ReactNode; className?: string }) {
  const reduced = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduced ? false : { opacity: 0, transform: "translateY(18px)" }}
      whileInView={{ opacity: 1, transform: "translateY(0px)" }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

function BreathSculpture() {
  const reduced = useReducedMotion();
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const rx = useSpring(useTransform(py, [-0.5, 0.5], [16, -16]), { stiffness: 120, damping: 20 });
  const ry = useSpring(useTransform(px, [-0.5, 0.5], [-20, 20]), { stiffness: 120, damping: 20 });
  const transform = useMotionTemplate`rotateX(${rx}deg) rotateY(${ry}deg)`;

  return (
    <div
      className="sculpture-wrap"
      onPointerMove={(event) => {
        if (reduced) return;
        const rect = event.currentTarget.getBoundingClientRect();
        px.set((event.clientX - rect.left) / rect.width - 0.5);
        py.set((event.clientY - rect.top) / rect.height - 0.5);
      }}
      onPointerLeave={() => { px.set(0); py.set(0); }}
      aria-hidden="true"
    >
      <motion.div className="sculpture" style={{ transform }}>
        <span className="orbit orbit-a" />
        <span className="orbit orbit-b" />
        <span className="orbit orbit-c" />
        <span className="orbit orbit-d" />
        <span className="sculpture-core">m</span>
      </motion.div>
    </div>
  );
}

function Logo({ dark = false }: { dark?: boolean }) {
  return (
    <a className={`logo ${dark ? "logo-dark" : ""}`} href="#home" aria-label="Mission Flow Studio home">
      <Image src="/images/mission-logo.png" alt="Mission" width={150} height={42} priority />
    </a>
  );
}

function Header() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("home");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((entry) => entry.isIntersecting && setActive(entry.target.id)),
      { rootMargin: "-42% 0px -42% 0px" },
    );
    document.querySelectorAll("main > section[id]").forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  return (
    <header className="site-header">
      <Logo />
      <nav className="desktop-nav" aria-label="Main navigation">
        {nav.map(([label, id]) => (
          <a key={id} href={`#${id}`} className={active === id ? "active" : ""}>{label}</a>
        ))}
      </nav>
      <a className="header-book" href={whatsapp} target="_blank" rel="noreferrer">
        Book a class <ArrowUpRight size={17} />
      </a>
      <button className="menu-toggle" onClick={() => setOpen(!open)} aria-expanded={open} aria-label={open ? "Close menu" : "Open menu"}>
        {open ? <X /> : <Menu />}
      </button>
      <AnimatePresence>
        {open && (
          <motion.nav
            className="mobile-nav"
            aria-label="Mobile navigation"
            initial={{ opacity: 0, transform: "translateY(-12px)" }}
            animate={{ opacity: 1, transform: "translateY(0px)" }}
            exit={{ opacity: 0, transform: "translateY(-8px)" }}
            transition={{ duration: 0.22 }}
          >
            {nav.map(([label, id]) => <a key={id} href={`#${id}`} onClick={() => setOpen(false)}>{label}<ArrowUpRight /></a>)}
            <a className="button button-light" href={whatsapp} target="_blank" rel="noreferrer">Book a class</a>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}

function Classes() {
  const [selected, setSelected] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);
  const triggerRef = useRef<ScrollTrigger | null>(null);
  const current = classes[selected];

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    const media = gsap.matchMedia();
    media.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
      const slides = gsap.utils.toArray<HTMLElement>(".class-image", section);
      gsap.set(slides, { autoAlpha: 0, xPercent: 100 });
      gsap.set(slides[0], { autoAlpha: 1, xPercent: 0 });
      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: () => `top top+=${document.querySelector("header")?.clientHeight ?? 76}`,
          end: () => `+=${window.innerHeight * 2.8}`,
          pin: true,
          pinSpacing: true,
          scrub: 0.8,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            const index = Math.round(self.progress * (classes.length - 1));
            setSelected((previous) => previous === index ? previous : index);
          },
        },
      });
      triggerRef.current = timeline.scrollTrigger ?? null;
      slides.forEach((slide, index) => {
        if (index === 0) return;
        timeline.to(slides[index - 1], { autoAlpha: 0, xPercent: -22, duration: 1, ease: "none" });
        timeline.fromTo(
          slide,
          { autoAlpha: 1, xPercent: 100 },
          { autoAlpha: 1, xPercent: 0, duration: 1, ease: "none", immediateRender: false },
          "<",
        );
      });
      requestAnimationFrame(() => ScrollTrigger.refresh());
      return () => { triggerRef.current = null; };
    });
    return () => media.revert();
  }, []);

  const selectClass = (index: number) => {
    const trigger = triggerRef.current;
    if (trigger) {
      window.scrollTo({
        top: trigger.start + (trigger.end - trigger.start) * index / (classes.length - 1),
        behavior: "smooth",
      });
    } else {
      setSelected(index);
    }
  };

  return (
    <section ref={sectionRef} id="classes" className="section classes-section">
      <div className="classes-copy">
        <Reveal>
          <h2>Find the practice<br />that meets you.</h2>
          <p className="section-intro">Build strength, explore movement or find stillness.</p>
        </Reveal>
        <div className="class-tabs" role="tablist" aria-label="Class styles" data-scroll-content>
          {classes.map((item, index) => (
            <button
              key={item.name}
              role="tab"
              aria-selected={selected === index}
              className={selected === index ? "selected" : ""}
              onClick={() => selectClass(index)}
            >
              <span>{item.name}</span><ArrowRight size={23} />
            </button>
          ))}
        </div>
        <AnimatePresence mode="wait">
          <motion.div
            className="class-detail"
            key={current.name}
            initial={{ opacity: 0, transform: "translateY(8px)" }}
            animate={{ opacity: 1, transform: "translateY(0px)" }}
            exit={{ opacity: 0, transform: "translateY(-5px)" }}
            transition={{ duration: 0.25 }}
          >
            <span>{current.meta}</span>
            <p>{current.description}</p>
          </motion.div>
        </AnimatePresence>
        <a className="text-link" href="#timetable">Explore the timetable <ArrowRight size={20} /></a>
      </div>
      <div className="class-visual">
        {classes.map((item, index) => (
          <div className={`class-image ${selected === index ? "selected" : ""}`} key={item.image} aria-hidden={selected !== index}>
            <Image src={item.image} alt={item.name} fill unoptimized sizes="(max-width: 900px) 100vw, 52vw" />
          </div>
        ))}
        <div className="class-thumbnails" aria-label="Choose a class by image">
          {classes.map((item, index) => (
            <button key={item.image} className={selected === index ? "selected" : ""} onClick={() => selectClass(index)} aria-label={`Show ${item.name}`}>
              <Image src={item.image} alt="" fill unoptimized sizes="120px" />
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

function Timetable() {
  const [day, setDay] = useState(1);
  const schedule = schedules[day];
  return (
    <section id="timetable" className="section timetable-section">
      <div className="section-topline">
        <Reveal><h2>Your week,<br />in motion.</h2></Reveal>
        <div className="day-tabs" role="tablist" aria-label="Class schedule days">
          {schedules.map((item, index) => (
            <button key={item.day} role="tab" aria-selected={day === index} className={day === index ? "selected" : ""} onClick={() => setDay(index)}>
              <strong>{item.day}</strong><span>{item.date}</span>
            </button>
          ))}
        </div>
      </div>
      <div className="schedule-content">
        <div className="schedule-board">
          <AnimatePresence mode="wait">
            <motion.div
              key={schedule.day}
              initial={{ opacity: 0, transform: "translateY(8px)" }}
              animate={{ opacity: 1, transform: "translateY(0px)" }}
              exit={{ opacity: 0, transform: "translateY(-5px)" }}
              transition={{ duration: 0.25 }}
            >
              {schedule.items.map(([time, name, teacher, duration, room]) => (
                <div className="schedule-row" key={`${time}-${name}`}>
                  <time>{time}</time>
                  <div><h3>{name}</h3><span>{teacher}</span></div>
                  <span>{duration}<small>{room} room</small></span>
                  <a href={`${whatsapp}?text=${encodeURIComponent(`Hi Mission Flow, I would like to book ${name} on ${schedule.date} at ${time}.`)}`} target="_blank" rel="noreferrer" aria-label={`Book ${name} at ${time}`}>
                    Book <ArrowUpRight size={18} />
                  </a>
                </div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
        <aside className="schedule-aside">
          <div className="schedule-image" data-scroll-image><Image src="/images/schedule.webp" alt="Mission Flow community class" fill unoptimized sizes="(max-width: 700px) 100vw, 28vw" /></div>
          <div className="schedule-facts" data-scroll-content>
            <div><strong>Dristhi and Yama</strong><span>Two dedicated practice rooms</span></div>
            <div><strong>60 to 120 minutes</strong><span>Choose the session that fits your day</span></div>
            <div><strong>Morning and evening</strong><span>Classes across the week</span></div>
            <div><strong>Open to all and intermediate</strong><span>Practices for different experience levels</span></div>
          </div>
        </aside>
      </div>
      <div className="schedule-note"><span>Mission Flow Studio Bali, Pererenan</span><a href={whatsapp} target="_blank" rel="noreferrer">See availability on WhatsApp <ArrowUpRight size={18} /></a></div>
    </section>
  );
}

export default function Experience() {
  return (
    <>
      <ScrollMotion />
      <Header />
      <main>
        <section id="home" className="section hero-section">
          <div className="hero-copy">
            <motion.h1 initial={{ opacity: 0, transform: "translateY(24px)" }} animate={{ opacity: 1, transform: "translateY(0px)" }} transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}>
              Find your<br /><em>flow</em>
            </motion.h1>
            <motion.div className="hero-feature" initial={{ opacity: 0, transform: "translateX(-20px)" }} animate={{ opacity: 1, transform: "translateX(0px)" }} transition={{ duration: 0.6, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}>
              <div className="hero-feature-image"><Image src="/images/schedule.webp" alt="A grounding yoga practice at Mission Flow" fill unoptimized sizes="(max-width: 700px) 38vw, 20vw" /></div>
              <div className="hero-feature-list">
                <div><strong>Dynamic</strong></div>
                <div><strong>Grounding</strong></div>
                <div><strong>Strength</strong></div>
              </div>
            </motion.div>
            <div className="hero-bottom">
              <div className="hero-actions">
                <p>A space to move, breathe and reconnect in Pererenan, Bali.</p>
                <div className="button-row">
                  <a className="button button-light" href="#classes">Explore classes <ArrowRight size={18} /></a>
                  <a className="button button-ghost" href={whatsapp} target="_blank" rel="noreferrer">Book now</a>
                </div>
              </div>
              <BreathSculpture />
            </div>
          </div>
          <motion.div className="hero-image" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8 }} data-scroll-image>
            <Image src="/images/hero.webp" alt="A mindful yoga class at Mission Flow Studio" fill priority unoptimized sizes="(max-width: 900px) 100vw, 48vw" />
          </motion.div>
        </section>

        <section id="about" className="section about-section">
          <div className="about-image" data-scroll-image><Image src="/images/story.webp" alt="Yoga practice inside Mission Flow Studio" fill unoptimized sizes="(max-width: 900px) 100vw, 48vw" /></div>
          <div className="about-copy">
            <Reveal>
              <h2>A place to return<br />to yourself.</h2>
              <p>Movement is more than what happens on the mat. Slow down, challenge yourself and reconnect with what matters.</p>
              <p>Experienced teachers and a welcoming community give you space to practise at your own pace.</p>
            </Reveal>
            <div className="about-details" data-scroll-content>
              <div><strong>Yoga</strong><span>Vinyasa, Ashtanga, Rocket and Yin.</span></div>
              <div><strong>Pilates</strong><span>Core strength, stability and control.</span></div>
              <div><strong>Movement</strong><span>Handstands, mobility and backbends.</span></div>
            </div>
            <a className="text-link" href="#teachers">Meet your teachers <ArrowRight size={20} /></a>
          </div>
        </section>

        <Classes />
        <Timetable />

        <section id="training" className="section training-section">
          <div className="training-copy">
            <Reveal>
              <h2>Go deeper.<br />Become a teacher.</h2>
              <p>Build a strong foundation, refine your practice and learn to guide others in Bali.</p>
            </Reveal>
            <div className="training-date"><strong>12 November – 3 December 2026</strong><span>Next Yoga Teacher Training</span></div>
            <div className="training-options" data-scroll-content>
              {trainingOptions.map(([name, price]) => <div key={name}><span>{name}</span><strong>{price}</strong></div>)}
            </div>
            <a className="button button-light" href="https://www.missionyogaschool.com/training" target="_blank" rel="noreferrer">Explore teacher training <ArrowUpRight size={18} /></a>
          </div>
          <div className="training-image" data-scroll-image><Image src="/images/training.webp" alt="Mission yoga teacher training practice" fill unoptimized sizes="(max-width: 900px) 100vw, 50vw" /></div>
        </section>

        <section id="pricing" className="section pricing-section">
          <div className="pricing-heading">
            <Reveal><h2>Your space.<br />Your pace.</h2></Reveal>
            <p>From a single class to a regular practice, choose what fits your rhythm.</p>
          </div>
          <div className="price-grid">
            <div className="price-visual">
              <div className="price-image" data-scroll-image><Image src="/images/membership.webp" alt="A Mission Flow class in Pererenan" fill unoptimized sizes="(max-width: 1023px) 100vw, 20vw" /></div>
              <div className="price-help"><h3>Not sure where to start?</h3><p>Drop in for a class or ask us what suits your practice.</p><a href={whatsapp} target="_blank" rel="noreferrer">Chat with us <ArrowUpRight size={17} /></a></div>
            </div>
            {prices.map((item) => (
              <article className="price-card" key={item.name}>
                <h3>{item.name}</h3>
                <strong>{item.price}</strong>
                <p>{item.detail}</p>
                <ul>{item.features.map((feature) => <li key={feature}>{feature}</li>)}</ul>
                <a href={`${whatsapp}?text=${encodeURIComponent(`Hi Mission Flow, I would like to know more about the ${item.name}.`)}`} target="_blank" rel="noreferrer">Choose this option <ArrowUpRight size={18} /></a>
              </article>
            ))}
          </div>
        </section>

        <section id="teachers" className="section teachers-section">
          <div className="teachers-image" data-scroll-image><Image src="/images/studio.webp" alt="Mission Flow Studio community practice" fill unoptimized sizes="(max-width: 900px) 100vw, 42vw" /></div>
          <div className="teachers-copy">
            <Reveal><h2>Guided by<br />experience.</h2><p>Meet the teachers who bring knowledge, care and their own perspective to every class.</p></Reveal>
            <div className="teacher-list" data-scroll-content>
              {teachers.map((teacher) => <div key={teacher}><span>{teacher}</span><span>Teacher</span></div>)}
            </div>
            <div className="teacher-practices"><span>Ashtanga</span><span>Vinyasa</span><span>Rocket</span><span>Yin</span><span>Pilates</span><span>Mobility</span></div>
          </div>
        </section>

        <section id="contact" className="section contact-section">
          <div className="contact-copy">
            <h2>Your space<br />in Pererenan.</h2>
            <p>Step away from the everyday and make time for yourself.</p>
            <div className="contact-actions">
              <a className="button button-dark" href={whatsapp} target="_blank" rel="noreferrer"><MessageCircle size={18} /> Chat with us</a>
              <a className="text-link" href="https://www.google.com/maps/search/?api=1&query=Mission+Flow+Studio+Bali" target="_blank" rel="noreferrer"><MapPin size={18} /> Open in Maps</a>
            </div>
          </div>
          <div className="contact-details">
            <address>Jl. Dalem Warung, Banjar Tiyingtutul,<br />Canggu, Bali 80351, Indonesia</address>
            <a href="tel:+6282221604481">+62 822 2160 4481</a>
            <a href="https://instagram.com/missionflowstudio" target="_blank" rel="noreferrer"><Instagram size={18} /> @missionflowstudio</a>
          </div>
          <div className="contact-image" data-scroll-image><Image src="/images/location.webp" alt="Mission Flow Studio in Pererenan, Bali" fill unoptimized sizes="(max-width: 900px) 100vw, 34vw" /></div>
        </section>
      </main>
      <footer className="site-footer">
        <div className="footer-top"><Logo dark /><p>A space to move, breathe and reconnect.</p><a href="#home" className="back-top">Back to top <ArrowUpRight size={18} /></a></div>
        <div className="footer-bottom">
          <nav aria-label="Footer navigation"><a href="#classes">Classes</a><a href="#timetable">Timetable</a><a href="#pricing">Pricing</a><a href="#contact">Contact</a></nav>
          <span>Copyright © 2026 PT. Misi Cipta Bahagia</span>
        </div>
      </footer>
    </>
  );
}
