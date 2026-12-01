export const site = {
  brand: "Rbc_tranças | Trancista",
  owner: "Rebeca",
  location: {
    city: "Lucas do Rio Verde",
    state: "MT",
    country: "Brasil",
    // Preencher quando a cliente confirmar o endereço definitivo.
    address: "[PREENCHER]",
  },
  instagram: {
    handle: "@rebeca.amrr",
    url: "https://www.instagram.com/rebeca.amrr/",
  },
  email: "borgesrebeca502@gmail.com",
  // Número mantido conforme o link wa.me do projeto; confirmar divergência com a cliente antes do lançamento.
  whatsappTarget: "5575987128028",
  defaultWhatsAppMessage: "Olá, Rebeca! Vi o catálogo da RBC e quero conversar sobre um estilo.",
  seo: {
    title: "Rbc_tranças | Trancista em Lucas do Rio Verde — MT",
    description:
      "Rebeca é trancista em Lucas do Rio Verde, MT. Veja tranças afro e penteados, explore o portfólio e consulte detalhes pelo WhatsApp.",
    keywords: [
      "trancista em Lucas do Rio Verde",
      "tranças afro",
      "Box Braids",
      "Knotless",
      "Nagô",
      "Ghana",
      "penteados afro",
    ],
    // Trocar para "index, follow" e preencher canonicalUrl/socialImage no lançamento.
    robots: "noindex, nofollow",
    canonicalUrl: "",
    socialImage: "",
    socialImageAlt: "",
  },
  privacy: {
    // Preencher identificação civil/CNPJ e base legal/retenção antes do lançamento.
    professionalId: "[PREENCHER: identificação profissional]",
    legalBasisAndRetention: "[PREENCHER]",
  },
  bioPhrase: "Onde Deus me plantar, minhas mãos florescerão.",
  heroImage: {
    src: "./images/header-braid-cutout.webp",
    alt: "Pessoa vista de perfil, com tranças longas escuras e casaco claro; recorte sem fundo.",
  },
  aboutImage: {
    src: "./images/rebeca-about.webp",
    alt: "Retrato de Rebeca sorrindo de frente, segurando um pente junto ao cabelo cacheado.",
  },
  aboutImageSecondary: {
    src: "./images/rbc-cover-rebeca.webp",
    alt: "Recorte de Rebeca sorrindo de perfil, com cabelo cacheado volumoso e mechas douradas.",
  },
  contactImage: {
    src: "./images/rebeca-contact.webp",
    alt: "Retrato quadrado de Rebeca com cabelo cacheado e pente.",
  },
};

export function createWhatsAppUrl(message = site.defaultWhatsAppMessage) {
  const url = new URL(`https://wa.me/${site.whatsappTarget}`);
  url.searchParams.set("text", message);
  return url.toString();
}

export function createServiceWhatsAppUrl(group) {
  return createWhatsAppUrl(`Olá, Rebeca! Quero conversar sobre ${group.title}: ${group.styles.join(", ")}.`);
}

export function createGalleryWhatsAppUrl(item) {
  return createWhatsAppUrl(`Olá, Rebeca! Gostaria de conversar sobre ${item.question}.`);
}
