import "../vendor/gsap.min.js";
import "../vendor/ScrollTrigger.min.js";
import "../vendor/lenis.min.js";

const LENIS_DURATION_S = 0.82;

const noopMotion = {
  pause() {},
  resume() {},
  destroy() {},
};

export function initializeMotion() {
  const gsap = window.gsap;
  const ScrollTrigger = window.ScrollTrigger;
  const Lenis = window.Lenis;
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (prefersReducedMotion || !gsap || !ScrollTrigger || !Lenis) {
    return noopMotion;
  }

  gsap.registerPlugin(ScrollTrigger);

  const lenis = new Lenis({
    duration: LENIS_DURATION_S,
    smoothWheel: true,
    anchors: true,
  });

  function syncLenis(timeSeconds) {
    // O ticker do GSAP entrega segundos, enquanto o Lenis espera milissegundos.
    lenis.raf(timeSeconds * 1000);
  }

  lenis.on("scroll", ScrollTrigger.update);
  gsap.ticker.add(syncLenis);
  gsap.ticker.lagSmoothing(0);

  const motionMedia = gsap.matchMedia();
  motionMedia.add(
    {
      desktop: "(min-width: 821px)",
      mobile: "(max-width: 820px)",
    },
    ({ conditions }) => {
      const desktop = conditions.desktop;
      const header = document.querySelector("[data-site-header]");
      const hero = document.querySelector(".hero");
      const heroPortrait = document.querySelector("[data-hero-image]");
      const heroImage = heroPortrait?.querySelector("img");
      const about = document.querySelector(".about");
      const aboutVisual = document.querySelector(".about__visual");
      const heroWatermarkTrack = document.querySelector(".hero__watermark-track");
      const aboutWatermarkLetters = gsap.utils.toArray(".about__watermark-glyph");
      const aboutPortrait = about?.querySelector(".about__portrait:not(.about__portrait--secondary)");
      const aboutWatermark = about?.querySelector(".about__watermark");
      const aboutHeading = about?.querySelector(".about__copy h2");
      const aboutCopyTargets = gsap.utils.toArray(
        ".about__copy > p:not(.eyebrow), .about__copy > .text-link",
      );
      const textTargets = gsap.utils.toArray(
        "[data-hero-copy] > .eyebrow, [data-hero-copy] h1, [data-hero-copy] .hero__actions, .hero__aside-copy, .hero__link",
      );
      const revealSections = gsap.utils.toArray(
        [
          ".styles-section",
          ".gallery-section",
          ".pricing-section",
          ".booking-section",
          ".location-section",
          ".faq-section",
          ".closing-cta",
          ".site-footer",
        ].join(", "),
      );
      const revealTimelines = [];

      if (aboutCopyTargets.length) {
        gsap.set(aboutCopyTargets, { autoAlpha: 0, y: desktop ? 14 : 8 });
      }

      const entrance = gsap.timeline({ defaults: { ease: "power3.out" } });
      entrance
        .from(header, {
          autoAlpha: 0,
          y: desktop ? -28 : -14,
          duration: desktop ? 0.82 : 0.62,
          clearProps: "transform,opacity,visibility",
        })
        .from(
          textTargets,
          {
            autoAlpha: 0,
            y: desktop ? 16 : 10,
            duration: desktop ? 0.62 : 0.48,
            stagger: desktop ? 0.11 : 0.075,
            clearProps: "transform,opacity,visibility",
          },
          "-=0.2",
        );

      if (heroImage) {
        entrance.fromTo(
          heroImage,
          {
            "--hero-enter-y": desktop ? "80px" : "32px",
            "--hero-enter-blur": desktop ? "18px" : "4px",
          },
          {
            "--hero-enter-y": "0px",
            "--hero-enter-blur": "0px",
            duration: desktop ? 1.4 : 1,
            ease: "power3.out",
          },
          0.12,
        );
      }

      const braidsMarquee = heroWatermarkTrack
        ? gsap.to(heroWatermarkTrack, {
            xPercent: -33.3333,
            duration: desktop ? 36 : 28,
            ease: "none",
            repeat: -1,
          })
        : null;

      const heroScroll = gsap.to(heroImage, {
        "--hero-scroll-y": desktop ? "84px" : "24px",
        "--hero-scroll-blur": desktop ? "12px" : "4px",
        ease: "none",
        scrollTrigger: desktop
          ? {
              trigger: hero,
              start: "top top",
              end: "bottom top",
              scrub: 0.8,
              pin: hero,
              // O fluxo natural de Rebeca cobre o hero sem criar espaço extra ou salto.
              pinSpacing: false,
              anticipatePin: 1,
              invalidateOnRefresh: true,
            }
          : {
              trigger: hero,
              start: "top top",
              end: "bottom top",
              scrub: 0.65,
              invalidateOnRefresh: true,
            },
      });

      const rebecaParallax = gsap.fromTo(
        aboutVisual,
        { "--about-parallax-y": desktop ? "24px" : "18px" },
        {
          "--about-parallax-y": desktop ? "-24px" : "-18px",
          ease: "none",
          scrollTrigger: {
            trigger: desktop ? about : aboutVisual,
            start: "top bottom",
            end: "bottom top",
            scrub: 0.65,
              invalidateOnRefresh: true,
            },
          },
        );

      if (aboutWatermarkLetters.length) {
        gsap.set(aboutWatermarkLetters, { yPercent: 112 });
      }

      const trancistaRoll = aboutWatermarkLetters.length
        ? gsap.to(
            aboutWatermarkLetters,
            {
              yPercent: 0,
              ease: "none",
              stagger: { each: desktop ? 0.055 : 0.035, from: "start" },
              scrollTrigger: {
                trigger: about,
                start: desktop ? "top bottom" : "top 45%",
                end: "top top",
                scrub: desktop ? 0.8 : 0.55,
                invalidateOnRefresh: true,
              },
            },
          )
        : null;

      const aboutEntrance = gsap.timeline({
        scrollTrigger: {
          trigger: about,
          start: "top bottom",
          end: "top top",
          scrub: desktop ? 0.75 : 0.55,
          invalidateOnRefresh: true,
        },
      });

      if (aboutPortrait) {
        aboutEntrance.fromTo(
          aboutPortrait,
          {
            clipPath: "inset(0% 0% 100% 0%)",
            opacity: 0,
            y: desktop ? 24 : 14,
            filter: `blur(${desktop ? 5 : 3}px)`,
          },
          {
            clipPath: "inset(0% 0% 0% 0%)",
            opacity: 1,
            y: 0,
            filter: "blur(0px)",
            duration: 0.82,
            ease: "none",
          },
          0,
        );
      }

      if (aboutWatermark) {
        aboutEntrance.fromTo(
          aboutWatermark,
          { y: desktop ? 32 : 24 },
          { y: 0, duration: 0.55, ease: "none" },
          0.24,
        );
      }

      if (aboutHeading) {
        aboutEntrance.fromTo(
          aboutHeading,
          { autoAlpha: 0, x: desktop ? -Math.max(240, window.innerWidth * 0.8 - 852) : -22 },
          { autoAlpha: 1, x: 0, duration: 0.64, ease: "none" },
          0.36,
        );
      }

      if (aboutCopyTargets.length) {
        aboutEntrance.to(
          aboutCopyTargets,
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.18,
            stagger: desktop ? 0.08 : 0.06,
            ease: "none",
          },
          0.78,
        );
      }

      // Controles com foco (links, botões e summaries da FAQ) ficam visíveis durante as entradas.
      revealSections.forEach((section) => {
        // Se a página abrir já nesta seção (por âncora ou histórico), mantenha o conteúdo imediatamente visível.
        if (section.getBoundingClientRect().top <= window.innerHeight * 0.84) return;

        const titleTargets = gsap.utils.toArray(
          [
            ".section-heading .eyebrow",
            ".section-heading h2",
            ".section-heading .section-summary",
            ".pricing-intro > .eyebrow",
            ".pricing-intro > h2",
            ".additional-services .eyebrow",
            ".additional-services h3",
            ".location-panel .eyebrow",
            ".location-panel h2",
            ".faq-heading > .eyebrow",
            ".faq-heading > h2",
            ".closing-cta__copy > .eyebrow",
            ".closing-cta__copy > h2",
          ].join(", "),
          section,
        );
        const copyTargets = gsap.utils.toArray(
          [
            ".service-card h3",
            ".service-card ul",
            ".style-cta > span",
            ".gallery-count",
            ".work-card__caption > div",
            ".gallery-note",
            ".pricing-intro > p:not(.eyebrow)",
            ".price-table",
            ".additional-services > ul",
            ".booking-card",
            ".location-details > p",
            ".faq-heading > p:not(.eyebrow)",
            ".closing-cta__copy > p:not(.eyebrow)",
            ".site-footer__bottom > p",
          ].join(", "),
          section,
        );
        if (!titleTargets.length && !copyTargets.length) return;

        const reveal = gsap.timeline({
          scrollTrigger: {
            trigger: section,
            start: "top 84%",
            once: true,
            invalidateOnRefresh: true,
          },
        });

        if (titleTargets.length) {
          reveal.fromTo(
            titleTargets,
            {
              opacity: 0,
              y: desktop ? 26 : 14,
              clipPath: "inset(0% 0% 100% 0%)",
              immediateRender: false,
            },
            {
              opacity: 1,
              y: 0,
              clipPath: "inset(0% 0% 0% 0%)",
              duration: desktop ? 0.68 : 0.56,
              stagger: desktop ? 0.09 : 0.065,
              clearProps: "opacity,visibility,transform,clipPath",
              ease: "power3.out",
            },
            0,
          );
        }

        if (copyTargets.length) {
          reveal.fromTo(
            copyTargets,
            { opacity: 0, y: desktop ? 18 : 11, immediateRender: false },
            {
              opacity: 1,
              y: 0,
              duration: desktop ? 0.58 : 0.46,
              stagger: desktop ? 0.055 : 0.045,
              clearProps: "opacity,visibility,transform",
              ease: "power2.out",
            },
            titleTargets.length ? 0.16 : 0,
          );
        }
        revealTimelines.push(reveal);
      });

      return () => {
        entrance.kill();
        braidsMarquee?.kill();
        heroScroll.scrollTrigger?.kill();
        heroScroll.kill();
        rebecaParallax.scrollTrigger?.kill();
        rebecaParallax.kill();
        trancistaRoll?.scrollTrigger?.kill();
        trancistaRoll?.kill();
        aboutEntrance.scrollTrigger?.kill();
        aboutEntrance.kill();
        revealTimelines.forEach((timeline) => {
          timeline.scrollTrigger?.kill();
          timeline.kill();
        });
      };
    },
  );

  return {
    pause() {
      lenis.stop();
    },
    resume() {
      lenis.start();
    },
    destroy() {
      motionMedia.revert();
      gsap.ticker.remove(syncLenis);
      lenis.off("scroll", ScrollTrigger.update);
      lenis.destroy();
    },
  };
}
