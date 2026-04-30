import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowUpRight,
  CheckCircle2,
  ChevronRight,
  ClipboardList,
  Hammer,
  MapPin,
  Paintbrush,
  Phone,
  ShieldCheck,
  Wrench,
} from 'lucide-react';

const resolvePublicAsset = (assetPath) => `${import.meta.env.BASE_URL}${assetPath}`;

const heroPoster = resolvePublicAsset('media/hero.png');
const scrollAnimationMp4 = resolvePublicAsset('media/scroll_animation_v2.mp4');
const scrollAnimationMobileMp4 = resolvePublicAsset('media/scroll_animation_mobile.mp4');

const navLinks = [
  { href: '#services', label: 'Services' },
  { href: '#about', label: 'Why Us' },
];

const trustItems = [
  'Fully Licensed & Insured',
  'Free Detailed Estimates',
  'Serving Brooklyn & Beyond',
  'All Work Guaranteed',
];

const serviceCards = [
  {
    category: 'Exterior & Structural',
    title: 'Roofing Systems',
    description:
      'Leak repairs, full replacements, flashing details, and roofline work built to protect the structure first.',
    items: ['Repairs and replacements', 'Flashing and roof edge work'],
    linkLabel: 'Get an estimate for roofing',
    span: 'xl:col-span-3',
    icon: Hammer,
  },
  {
    category: 'Exterior & Structural',
    title: 'Waterproofing Foundations',
    description:
      'Keep moisture out at the base of the home with practical waterproofing and long-term protection.',
    items: ['Foundation sealing', 'Moisture defense planning'],
    linkLabel: 'Get an estimate for waterproofing',
    span: 'xl:col-span-3',
    icon: ShieldCheck,
  },
  {
    category: 'Exterior & Structural',
    title: 'Brickwork & Cement',
    description:
      'Masonry repair, pointing, and cement work handled with a clean, durable finish and structural care.',
    items: ['Brick repair and pointing', 'Concrete and cement work'],
    linkLabel: 'Get an estimate for masonry',
    span: 'xl:col-span-2',
    icon: Wrench,
  },
  {
    category: 'Exterior & Structural',
    title: 'Siding & Gutters',
    description:
      'Siding, leaders, and gutter systems aligned to move water correctly and sharpen curb appeal.',
    items: ['Siding updates', 'Gutters and leaders'],
    linkLabel: 'Get an estimate for exterior work',
    span: 'xl:col-span-2',
    icon: Hammer,
  },
  {
    category: 'Interior & Finishes',
    title: 'Interior / Exterior Painting',
    description:
      'Crisp paint work, color refreshes, and detail-driven finishes for rooms, facades, trim, and touch-ups.',
    items: ['Interior and exterior painting', 'Trim and touch-up work'],
    linkLabel: 'Get an estimate for painting',
    span: 'xl:col-span-2',
    icon: Paintbrush,
  },
  {
    category: 'Interior & Finishes',
    title: 'Venetian Plaster',
    description:
      'Decorative plaster surfaces with depth, polish, and a tailored finish that elevates the room.',
    items: ['Venetian plaster walls', 'Refined finish work'],
    linkLabel: 'Get an estimate for plaster',
    span: 'xl:col-span-3',
    icon: Paintbrush,
  },
  {
    category: 'Interior & Finishes',
    title: 'Stylish Touch-Ups',
    description:
      'Smaller repairs and finish corrections that make the entire home feel complete and cared for.',
    items: ['Patch and repair details', 'Finish corrections'],
    linkLabel: 'Get an estimate for touch-ups',
    span: 'xl:col-span-3',
    icon: Wrench,
  },
];

function FadeInSection({ children, delay = 0, direction = 'up', className = '' }) {
  const [isVisible, setVisible] = useState(() => {
    if (typeof window === 'undefined') {
      return false;
    }

    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });
  const domRef = useRef(null);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setVisible(true);
          observer.unobserve(entries[0].target);
        }
      },
      { threshold: 0.16 }
    );

    if (domRef.current) {
      observer.observe(domRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const hiddenClasses = {
    up: 'opacity-0 translate-y-8',
    left: 'opacity-0 -translate-x-8',
    right: 'opacity-0 translate-x-8',
  };

  return (
    <div
      ref={domRef}
      className={`${className} transform-gpu transition duration-500 ease-out ${
        isVisible ? 'opacity-100 translate-x-0 translate-y-0' : hiddenClasses[direction] ?? hiddenClasses.up
      }`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}

function EstimateButton({ href, children, className = '' }) {
  return (
    <a href={href} className={`brutal-button ${className}`}>
      {children}
    </a>
  );
}

function SecondaryButton({ href, children, className = '' }) {
  return (
    <a href={href} className={`brutal-button-secondary ${className}`}>
      {children}
    </a>
  );
}

function HeroVideo({ videoSrc, mobileVideoSrc, posterSrc }) {
  const videoRef = useRef(null);
  const [resolvedVideoSrc, setResolvedVideoSrc] = useState(videoSrc);
  const [shouldLoadVideo, setShouldLoadVideo] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(max-width: 767px)');
    const connection =
      navigator.connection || navigator.mozConnection || navigator.webkitConnection;

    const pickSource = () => {
      const useMobileSource = mediaQuery.matches || Boolean(connection?.saveData);
      setResolvedVideoSrc(useMobileSource ? mobileVideoSrc : videoSrc);
    };

    pickSource();

    const handleSourceChange = () => pickSource();

    if (mediaQuery.addEventListener) {
      mediaQuery.addEventListener('change', handleSourceChange);
    } else {
      mediaQuery.addListener(handleSourceChange);
    }

    connection?.addEventListener?.('change', handleSourceChange);

    return () => {
      if (mediaQuery.removeEventListener) {
        mediaQuery.removeEventListener('change', handleSourceChange);
      } else {
        mediaQuery.removeListener(handleSourceChange);
      }

      connection?.removeEventListener?.('change', handleSourceChange);
    };
  }, [mobileVideoSrc, videoSrc]);

  useEffect(() => {
    let timeoutId;
    let idleId;

    const queueLoad = () => setShouldLoadVideo(true);

    if ('requestIdleCallback' in window) {
      idleId = window.requestIdleCallback(queueLoad, { timeout: 900 });
    } else {
      timeoutId = window.setTimeout(queueLoad, 250);
    }

    return () => {
      if (typeof idleId === 'number' && 'cancelIdleCallback' in window) {
        window.cancelIdleCallback(idleId);
      }

      if (typeof timeoutId === 'number') {
        window.clearTimeout(timeoutId);
      }
    };
  }, []);

  useEffect(() => {
    if (!shouldLoadVideo) {
      return undefined;
    }

    const video = videoRef.current;
    if (!video) {
      return undefined;
    }

    const ensurePlay = () => {
      video.muted = true;
      const attempt = video.play();
      if (attempt && typeof attempt.catch === 'function') {
        attempt.catch(() => {});
      }
    };

    ensurePlay();
    video.addEventListener('loadedmetadata', ensurePlay);
    video.addEventListener('canplay', ensurePlay);

    return () => {
      video.removeEventListener('loadedmetadata', ensurePlay);
      video.removeEventListener('canplay', ensurePlay);
    };
  }, [resolvedVideoSrc, shouldLoadVideo]);

  return (
    <div className="brutal-panel bg-[#fffdf8]">
      <div className="border-b-2 border-[#111111] px-4 py-3">
        <p className="section-tag">Watercolor Project Reel</p>
      </div>

      <div className="relative aspect-[4/5] bg-[#e5dfd4] sm:aspect-[16/12] lg:aspect-[5/6]">
        <img
          src={posterSrc}
          alt="Illustrated view of a home exterior project"
          className="h-full w-full object-cover"
        />

        {shouldLoadVideo && (
          <video
            ref={videoRef}
            className="absolute inset-0 h-full w-full object-cover"
            src={resolvedVideoSrc}
            poster={posterSrc}
            muted
            autoPlay
            loop
            playsInline
            preload="none"
            aria-hidden="true"
            tabIndex={-1}
          />
        )}
      </div>

      <div className="border-t-2 border-[#111111] px-4 py-4">
        <p className="text-sm font-medium uppercase tracking-[0.16em] text-[#111111]">
          Roofing / Masonry / Venetian Plaster
        </p>
      </div>
    </div>
  );
}

export default function App() {
  const contactInfo = {
    phoneLink: '7186006388',
    phoneDisplay: '718.600.6388',
    address: '1931 69th Street, Brooklyn, NY 11204',
    hours: 'Call for current availability',
  };

  return (
    <div className="min-h-screen bg-[#f4f1ea] text-[#111111]">
      <header className="sticky top-0 z-50 border-b-2 border-[#111111] bg-[#f4f1ea]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between gap-4 py-3 sm:py-4">
            <a href="#hero" className="min-w-0">
              <p className="text-[0.92rem] font-bold uppercase leading-none tracking-[0.1em] sm:text-[1rem]">
                Facciamo & Mario&apos;s
              </p>
              <p className="mt-1 text-[0.62rem] font-medium uppercase tracking-[0.24em] text-[#3b3b3b] sm:text-[0.68rem]">
                Master Contracting
              </p>
            </a>

            <div className="hidden items-center gap-6 lg:flex">
              <nav className="flex items-center gap-6 text-sm font-bold uppercase tracking-[0.12em]">
                {navLinks.map((link) => (
                  <a key={link.href} href={link.href} className="nav-link">
                    {link.label}
                  </a>
                ))}
              </nav>

              <a href={`tel:${contactInfo.phoneLink}`} className="nav-phone">
                {contactInfo.phoneDisplay}
              </a>

              <EstimateButton href="#estimate-form">
                Get Free Estimate
                <ChevronRight size={18} />
              </EstimateButton>
            </div>

            <div className="flex items-center gap-2 lg:hidden">
              <SecondaryButton
                href={`tel:${contactInfo.phoneLink}`}
                className="min-w-12 px-3"
              >
                <Phone size={18} />
                <span className="sr-only">Call {contactInfo.phoneDisplay}</span>
              </SecondaryButton>

              <EstimateButton href="#estimate-form" className="px-4 text-sm">
                Get Free Estimate
              </EstimateButton>
            </div>
          </div>
        </div>
      </header>

      <main>
        <section id="hero" className="border-b-2 border-[#111111]">
          <div className="mx-auto grid max-w-7xl gap-8 px-4 py-10 sm:px-6 sm:py-14 lg:grid-cols-[minmax(0,1.05fr)_minmax(320px,0.95fr)] lg:items-center lg:gap-12 lg:px-8 lg:py-16">
            <FadeInSection>
              <div className="max-w-2xl">
                <p className="section-tag">Brooklyn Drafted to Build</p>
                <h1 className="mt-5 text-5xl leading-[0.94] sm:text-6xl lg:text-7xl">
                  Expert Craftsmanship. From Foundation to Roof.
                </h1>
                <p className="mt-6 max-w-xl text-base leading-8 text-[#2b2b2b] sm:text-lg">
                  Brooklyn&apos;s licensed and fully insured specialists in roofing,
                  masonry, and Venetian plaster. Work guaranteed.
                </p>

                <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                  <EstimateButton href="#estimate-form" className="sm:min-w-[20rem]">
                    Request Your Free Estimate
                    <ChevronRight size={18} />
                  </EstimateButton>

                  <SecondaryButton
                    href={`tel:${contactInfo.phoneLink}`}
                    className="sm:min-w-[15rem]"
                  >
                    <Phone size={18} />
                    Call {contactInfo.phoneDisplay}
                  </SecondaryButton>
                </div>

                <div className="mt-8 brutal-panel bg-[#fffdf8] px-4 py-4 sm:px-5">
                  <p className="text-sm font-medium uppercase tracking-[0.14em] text-[#2b2b2b]">
                    Roofing, waterproofing, brickwork, painting, and finish work planned
                    as one complete scope.
                  </p>
                </div>
              </div>
            </FadeInSection>

            <FadeInSection delay={100} direction="left">
              <HeroVideo
                videoSrc={scrollAnimationMp4}
                mobileVideoSrc={scrollAnimationMobileMp4}
                posterSrc={heroPoster}
              />
            </FadeInSection>
          </div>
        </section>

        <section className="border-b-2 border-[#111111] bg-[#fffdf8]">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid gap-px bg-[#111111] sm:grid-cols-2 xl:grid-cols-4">
              {trustItems.map((item) => (
                <div
                  key={item}
                  className="bg-[#f4f1ea] px-4 py-4 text-sm font-bold uppercase tracking-[0.12em] text-[#111111] sm:px-5"
                >
                  <span className="mr-2">+</span>
                  {item}
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="services" className="border-b-2 border-[#111111]">
          <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:grid lg:grid-cols-[minmax(0,290px)_minmax(0,1fr)] lg:gap-10 lg:px-8 lg:py-16">
            <FadeInSection className="mb-8 lg:mb-0">
              <div className="lg:sticky lg:top-28">
                <p className="section-tag">Homeowner Scope / 01</p>
                <h2 className="mt-5 text-4xl sm:text-5xl">
                  The work is organized the way homeowners actually think about it.
                </h2>
                <p className="mt-5 max-w-sm text-base leading-8 text-[#2b2b2b]">
                  Exterior protection and interior finish work are separated clearly, so
                  the estimate feels structured from the first call.
                </p>
                <div className="mt-7">
                  <EstimateButton href="#estimate-form">
                    Get Free Estimate
                    <ChevronRight size={18} />
                  </EstimateButton>
                </div>
              </div>
            </FadeInSection>

            <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-6">
              {serviceCards.map((service, index) => {
                const Icon = service.icon;

                return (
                  <FadeInSection
                    key={service.title}
                    delay={index * 70}
                    className={service.span}
                  >
                    <article className="service-card h-full p-5 sm:p-6">
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <p className="section-tag text-[0.64rem]">{service.category}</p>
                          <h3 className="mt-4 text-2xl leading-tight">{service.title}</h3>
                        </div>
                        <div className="border-2 border-[#111111] bg-[#f4f1ea] p-2">
                          <Icon size={20} />
                        </div>
                      </div>

                      <p className="mt-4 text-base leading-7 text-[#2b2b2b]">
                        {service.description}
                      </p>

                      <ul className="mt-5 space-y-2 text-sm leading-6 text-[#111111]">
                        {service.items.map((item) => (
                          <li key={item} className="flex items-start gap-2">
                            <CheckCircle2 size={16} className="mt-1 shrink-0" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>

                      <a href="#estimate-form" className="service-link mt-6">
                        {service.linkLabel}
                        <ArrowUpRight size={16} />
                      </a>
                    </article>
                  </FadeInSection>
                );
              })}
            </div>
          </div>
        </section>

        <section id="about" className="border-b-2 border-[#111111]">
          <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:grid lg:grid-cols-[minmax(0,1.2fr)_minmax(280px,0.8fr)] lg:gap-10 lg:px-8 lg:py-16">
            <FadeInSection className="max-w-3xl">
              <p className="section-tag">Authority / 02</p>
              <h2 className="mt-5 text-4xl sm:text-5xl">
                Decades of Uncompromising Quality.
              </h2>
              <p className="mt-6 text-base leading-8 text-[#2b2b2b] sm:text-lg">
                The work stays grounded in practical craftsmanship: durable roofing,
                careful masonry, sharp painting, and finish work done with local
                accountability. A real Brooklyn address matters because permanence matters.
              </p>
            </FadeInSection>

            <FadeInSection delay={100} direction="left" className="mt-8 lg:mt-0">
              <div className="brutal-panel bg-[#111111] p-6 text-[#f4f1ea] sm:p-7">
                <div className="flex items-start gap-3">
                  <MapPin size={20} className="mt-1 shrink-0" />
                  <div>
                    <p className="section-tag text-[#f4f1ea]">Brooklyn Office</p>
                    <p className="mt-3 text-lg font-bold leading-8">
                      1931 69th Street
                      <br />
                      Brooklyn, NY 11204
                    </p>
                  </div>
                </div>

                <div className="mt-6 border-t-2 border-[#f4f1ea] pt-6">
                  <p className="text-sm font-bold uppercase tracking-[0.14em]">
                    Licensed, fully insured, and committed to guaranteed work.
                  </p>
                </div>
              </div>
            </FadeInSection>
          </div>
        </section>

        <section id="estimate-form" className="bg-[#111111] text-[#f4f1ea]">
          <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:grid lg:grid-cols-[minmax(0,300px)_minmax(0,1fr)] lg:gap-10 lg:px-8 lg:py-16">
            <FadeInSection className="max-w-md">
              <p className="section-tag text-[#f4f1ea]">Estimate Desk / 03</p>
              <h2 className="mt-5 text-4xl sm:text-5xl">
                Claim Your Free Estimate Today.
              </h2>
              <p className="mt-6 text-base leading-8 text-[#ece7df]">
                Send the basics and Mario can call or text you back about the estimate.
                The form stays intentionally short so it is easy to complete on a phone.
              </p>

              <div className="mt-8 brutal-panel bg-[#f4f1ea] p-4 text-[#111111]">
                <p className="section-tag">Direct Line</p>
                <a
                  href={`tel:${contactInfo.phoneLink}`}
                  className="mt-3 inline-flex items-center gap-2 text-xl font-bold"
                >
                  <Phone size={18} />
                  {contactInfo.phoneDisplay}
                </a>
              </div>
            </FadeInSection>

            <FadeInSection delay={100} direction="left" className="mt-10 lg:mt-0">
              <div className="work-order-panel bg-[#f4f1ea] p-5 text-[#111111] sm:p-8">
                <div className="work-order-clip">
                  <ClipboardList size={16} />
                  Work Order / Estimate Request
                </div>

                <form className="grid gap-5" onSubmit={(event) => event.preventDefault()}>
                  <div className="grid gap-5 md:grid-cols-2">
                    <div>
                      <label htmlFor="name" className="field-label">
                        Name
                      </label>
                      <input
                        id="name"
                        name="name"
                        type="text"
                        required
                        className="field"
                        placeholder="Your full name"
                      />
                    </div>

                    <div>
                      <label htmlFor="phone" className="field-label">
                        Phone Number
                      </label>
                      <input
                        id="phone"
                        name="phone"
                        type="tel"
                        required
                        className="field"
                        placeholder="For text or call updates"
                      />
                    </div>
                  </div>

                  <div className="grid gap-5 md:grid-cols-2">
                    <div>
                      <label htmlFor="address" className="field-label">
                        Address / Zip Code
                      </label>
                      <input
                        id="address"
                        name="address"
                        type="text"
                        required
                        className="field"
                        placeholder="Project location"
                      />
                    </div>

                    <div>
                      <label htmlFor="service" className="field-label">
                        Service Needed
                      </label>
                      <select id="service" name="service" required className="field">
                        <option value="">Select a service</option>
                        <option value="roofing">Roofing</option>
                        <option value="masonry">Masonry</option>
                        <option value="painting">Painting</option>
                        <option value="plaster">Plaster</option>
                        <option value="other">Other</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="description" className="field-label">
                      Brief Description
                    </label>
                    <textarea
                      id="description"
                      name="description"
                      rows="5"
                      required
                      className="field"
                      placeholder="Tell Mario what you need, where the issue is, and what kind of finish or repair you are looking for."
                    />
                  </div>

                  <EstimateButton href="#estimate-form" className="w-full text-lg sm:text-xl">
                    Send My Request to Mario
                    <ChevronRight size={20} />
                  </EstimateButton>

                  <p className="text-sm leading-6 text-[#2b2b2b]">
                    By sending this request, you agree to be contacted by phone or text
                    about your estimate.
                  </p>
                </form>
              </div>
            </FadeInSection>
          </div>
        </section>
      </main>

      <footer className="border-t-2 border-[#111111] bg-[#111111] text-[#f4f1ea]">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="grid gap-10 md:grid-cols-3">
            <div>
              <p className="text-lg font-bold uppercase tracking-[0.1em]">
                Facciamo & Mario&apos;s
              </p>
              <p className="mt-2 text-xs font-medium uppercase tracking-[0.22em] text-[#d7d0c5]">
                Master Contracting
              </p>
              <p className="mt-5 max-w-sm text-sm leading-7 text-[#ece7df]">
                Roofing, masonry, painting, waterproofing, and Venetian plaster delivered
                with a local Brooklyn presence and guaranteed workmanship.
              </p>
            </div>

            <div>
              <p className="section-tag text-[#f4f1ea]">Contact</p>
              <div className="mt-4 space-y-4 text-sm leading-7">
                <p className="flex items-start gap-3">
                  <Phone size={18} className="mt-1 shrink-0" />
                  <a href={`tel:${contactInfo.phoneLink}`} className="font-bold">
                    {contactInfo.phoneDisplay}
                  </a>
                </p>
                <p className="flex items-start gap-3">
                  <MapPin size={18} className="mt-1 shrink-0" />
                  <span>{contactInfo.address}</span>
                </p>
                <p className="flex items-start gap-3">
                  <ClipboardList size={18} className="mt-1 shrink-0" />
                  <span>Hours: {contactInfo.hours}</span>
                </p>
              </div>
            </div>

            <div>
              <p className="section-tag text-[#f4f1ea]">Business Standard</p>
              <p className="mt-4 max-w-sm text-sm leading-7 text-[#ece7df]">
                Fully licensed and insured. Estimates are free, detailed, and tailored to
                the scope of work at your property.
              </p>
            </div>
          </div>

          <div className="mt-10 border-t-2 border-[#f4f1ea] pt-6 text-sm text-[#d7d0c5]">
            &copy; {new Date().getFullYear()} Facciamo & Mario&apos;s Master Contracting.
            All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}
