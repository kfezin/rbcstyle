import { readFile, writeFile } from "node:fs/promises";
import { resolve } from "node:path";
import { fileURLToPath } from "node:url";
import {
  site,
  createWhatsAppUrl,
  createServiceWhatsAppUrl,
  createGalleryWhatsAppUrl,
} from "../src/data/site.js";
import {
  serviceGroups,
  servicePrices,
  additionalServices,
  bookingCards,
  faqItems,
} from "../src/data/services.js";
import { galleryItems } from "../src/data/gallery.js";

const root = resolve(fileURLToPath(new URL("..", import.meta.url)));
const templatePath = resolve(root, "templates/index.html");
const outputPath = resolve(root, "index.html");

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function safeJson(value) {
  return JSON.stringify(value).replaceAll("<", "\\u003c");
}

function buildServiceCards() {
  return serviceGroups
    .map((group, index) => {
      const number = String(index + 1).padStart(2, "0");
      const styles = group.styles.map((style) => `<li>${escapeHtml(style)}</li>`).join("\n");
      const message = createServiceWhatsAppUrl(group);
      return `
        <article class="service-card">
          <div class="service-card__top"><span>${number}</span><span class="service-card__rule" aria-hidden="true"></span></div>
          <h3>${escapeHtml(group.title)}</h3>
          <ul>${styles}</ul>
          <a href="${escapeHtml(message)}" target="_blank" rel="noopener noreferrer">Consultar este grupo <span aria-hidden="true">↗</span></a>
        </article>`;
    })
    .join("\n");
}

function buildPriceRows() {
  return servicePrices
    .map(
      ({ name, price, duration }) =>
        `<tr><th scope="row">${escapeHtml(name)}</th><td>${escapeHtml(price)}</td><td>${escapeHtml(duration)}</td></tr>`,
    )
    .join("\n");
}

function buildAdditionalServices() {
  return additionalServices
    .map(({ name, price }) => `<li><span>${escapeHtml(name)}</span><strong>${escapeHtml(price)}</strong></li>`)
    .join("\n");
}

function buildBookingCards() {
  return bookingCards
    .map((card, index) => {
      const number = String(index + 1).padStart(2, "0");
      return `
            <article class="booking-card">
              <span class="booking-card__index">${number}</span>
              <h3>${escapeHtml(card.title)}</h3>
              <p>${escapeHtml(card.lead)} <strong>${escapeHtml(card.value)}</strong></p>
            </article>`;
    })
    .join("\n");
}

function buildGalleryCards() {
  return galleryItems
    .map((item, index) => {
      const number = String(index + 1).padStart(2, "0");
      const message = createGalleryWhatsAppUrl(item);
      return `
        <article class="work-card" data-category="${escapeHtml(item.category)}">
          <button class="work-card__open" type="button" data-gallery-open="${index}" aria-label="Ampliar foto: ${escapeHtml(item.title)}">
            <img src="${escapeHtml(item.src)}" alt="${escapeHtml(item.alt)}" width="1368" height="2048" loading="lazy" decoding="async" />
            <span class="work-card__number" aria-hidden="true">${number}</span>
            <span class="work-card__open-label">Ampliar foto</span>
          </button>
          <div class="work-card__caption">
            <div><span>${escapeHtml(item.categoryLabel)}</span><h3>${escapeHtml(item.title)}</h3><p>${escapeHtml(item.description)}</p></div>
            <a href="${escapeHtml(message)}" target="_blank" rel="noopener noreferrer" aria-label="Conversar com Rebeca sobre ${escapeHtml(item.title)} pelo WhatsApp">↗</a>
          </div>
        </article>`;
    })
    .join("\n");
}

function buildFaq() {
  return faqItems
    .map(
      (item, index) => `
        <details class="faq-item">
          <summary><span>${String(index + 1).padStart(2, "0")}</span><strong>${escapeHtml(item.question)}</strong><b aria-hidden="true">+</b></summary>
          <div class="faq-item__answer"><p>${escapeHtml(item.answer)}</p></div>
        </details>`,
    )
    .join("\n");
}

const schema = {
  "@context": "https://schema.org",
  "@type": "HairSalon",
  name: site.brand,
  email: site.email,
  address: {
    "@type": "PostalAddress",
    addressLocality: site.location.city,
    addressRegion: site.location.state,
    addressCountry: "BR",
  },
  areaServed: {
    "@type": "City",
    name: site.location.city,
    containedInPlace: {
      "@type": "State",
      name: site.location.state,
      containedInPlace: {
        "@type": "Country",
        name: site.location.country,
      },
    },
  },
  sameAs: [site.instagram.url],
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Estilos e serviços",
    itemListElement: serviceGroups.map((group) => ({
      "@type": "OfferCatalog",
      name: group.title,
      itemListElement: group.styles.map((style) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: style,
        },
      })),
    })),
  },
  knowsAbout: [
    ...serviceGroups.flatMap((group) => group.styles),
    ...additionalServices.map((service) => service.name),
  ],
};

const canonicalTag = site.seo.canonicalUrl
  ? `    <link rel="canonical" href="${escapeHtml(site.seo.canonicalUrl)}" />\n`
  : "";

const ogExtraLines = [];
if (site.seo.canonicalUrl) {
  ogExtraLines.push(`    <meta property="og:url" content="${escapeHtml(site.seo.canonicalUrl)}" />`);
}
if (site.seo.socialImage) {
  ogExtraLines.push(`    <meta property="og:image" content="${escapeHtml(site.seo.socialImage)}" />`);
  if (site.seo.socialImageAlt) {
    ogExtraLines.push(`    <meta property="og:image:alt" content="${escapeHtml(site.seo.socialImageAlt)}" />`);
  }
}
const ogExtraTags = ogExtraLines.length ? `${ogExtraLines.join("\n")}\n` : "";

const twitterCard = site.seo.socialImage ? "summary_large_image" : "summary";
const twitterImageTag = site.seo.socialImage
  ? `    <meta name="twitter:image" content="${escapeHtml(site.seo.socialImage)}" />\n`
  : "";

const replacements = {
  "{{TITLE}}": escapeHtml(site.seo.title),
  "{{ROBOTS}}": escapeHtml(site.seo.robots),
  "{{DESCRIPTION}}": escapeHtml(site.seo.description),
  "{{KEYWORDS}}": escapeHtml(site.seo.keywords.join(", ")),
  "{{CANONICAL_TAG}}": canonicalTag,
  "{{OG_EXTRA_TAGS}}": ogExtraTags,
  "{{TWITTER_CARD}}": twitterCard,
  "{{TWITTER_IMAGE_TAG}}": twitterImageTag,
  "{{HERO_IMAGE}}": escapeHtml(site.heroImage.src),
  "{{HERO_ALT}}": escapeHtml(site.heroImage.alt),
  "{{ABOUT_IMAGE}}": escapeHtml(site.aboutImage.src),
  "{{ABOUT_ALT}}": escapeHtml(site.aboutImage.alt),
  "{{ABOUT_SECOND_IMAGE}}": escapeHtml(site.aboutImageSecondary.src),
  "{{ABOUT_SECOND_ALT}}": escapeHtml(site.aboutImageSecondary.alt),
  "{{CONTACT_IMAGE}}": escapeHtml(site.contactImage.src),
  "{{CONTACT_ALT}}": escapeHtml(site.contactImage.alt),
  "{{BIO_PHRASE}}": escapeHtml(site.bioPhrase),
  "{{CITY}}": escapeHtml(site.location.city),
  "{{STATE}}": escapeHtml(site.location.state),
  "{{ADDRESS}}": escapeHtml(site.location.address),
  "{{EMAIL}}": escapeHtml(site.email),
  "{{INSTAGRAM_URL}}": escapeHtml(site.instagram.url),
  "{{WHATSAPP_GENERAL}}": escapeHtml(createWhatsAppUrl()),
  "{{PRIVACY_PROFESSIONAL_ID}}": escapeHtml(site.privacy.professionalId),
  "{{PRIVACY_RETENTION}}": escapeHtml(site.privacy.legalBasisAndRetention),
  "{{SERVICES_HTML}}": buildServiceCards(),
  "{{PRICES_HTML}}": buildPriceRows(),
  "{{EXTRAS_HTML}}": buildAdditionalServices(),
  "{{BOOKING_HTML}}": buildBookingCards(),
  "{{GALLERY_HTML}}": buildGalleryCards(),
  "{{FAQ_HTML}}": buildFaq(),
  "{{JSON_LD}}": safeJson(schema),
};

let html = await readFile(templatePath, "utf8");
for (const [token, replacement] of Object.entries(replacements)) {
  if (!html.includes(token)) {
    throw new Error(`Template token ausente: ${token}`);
  }
  html = html.replaceAll(token, replacement);
}
html = html.replace(/[ \t]+$/gm, "");
if (html.includes("{{")) {
  throw new Error("Há tokens sem substituição no template HTML.");
}
await writeFile(outputPath, html, "utf8");
console.log(`HTML estático gerado a partir dos módulos de conteúdo: ${outputPath}`);
