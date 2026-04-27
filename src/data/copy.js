const COPY = {
  es: {
    nav: {
      howItWorks: "Cómo funciona",
      forBusiness: "Para empresas",
      forCarriers: "Transportistas",
      pricing: "Comisiones",
      roadmap: "Próximamente",
      login: "Iniciar sesión",
      register: "Crear cuenta",
      primaryCta: "Publicar mi primera carga"
    },

    hero: {
      eyebrow: "Lanzamiento 2026 · Santiago, Chile",
      h1a: "Tus cargas,",
      h1b: "adjudicadas en minutos.",
      lede: "CargaYa es la nueva plataforma chilena que conecta empresas cargadoras con transportistas verificados mediante subastas inteligentes. Publica una carga, recibe ofertas en tiempo real y elige al transportista con mejor reputación.",
      ctaPrimary: "Publicar mi primera carga",
      ctaSecondary: "Ver cómo funciona",
      proof1: "16",       proof1Label: "regiones de Chile cubiertas",
      proof2: "< 5 min",  proof2Label: "para publicar tu primera carga",
      proof3: "0%",       proof3Label: "comisión de inscripción"
    },

    pillars: {
      eyebrow: "Por qué CargaYa",
      h2: "Una plataforma diseñada para que ambos lados del flete ganen.",
      lede: "Sin intermediarios telefónicos, sin cotizaciones a ciegas, sin pagos en riesgo. Subasta abierta, reputación pública, dinero protegido.",
      items: [
        { icon: "gavel",  title: "Subasta abierta",
          desc: "Publica tu carga con precio referencial y recibe ofertas competitivas de transportistas verificados." },
        { icon: "shield", title: "Pagos protegidos",
          desc: "Mercado Pago retiene el dinero hasta que la carga llegue a destino. Cero exposición, cero fraudes." },
        { icon: "star",   title: "Reputación bidireccional",
          desc: "Cada viaje genera calificación en ambas direcciones. Los buenos actores suben de nivel y bajan su comisión." }
      ]
    },

    how: {
      eyebrow: "Cómo funciona",
      h2: "Del despacho al destino, sin llamadas ni cotizaciones manuales.",
      lede: "Un flujo simple, automatizado y trazable — pensado para operadores logísticos que mueven volumen.",
      steps: [
        { num: "01", title: "Publicas la carga",
          desc: "Origen, destino, tipo de carga, peso y precio referencial. En menos de 90 segundos tu subasta está activa." },
        { num: "02", title: "Transportistas ofertan",
          desc: "Los transportistas filtran cargas según su origen, destino o ambos, y compiten con ofertas en tiempo real." },
        { num: "03", title: "Adjudicas y despachas",
          desc: "Eliges la mejor oferta combinando precio y reputación, pagas por Mercado Pago y sigues el viaje hasta la entrega." }
      ]
    },

    split: {
      eyebrow: "Una plataforma, dos audiencias",
      h2: "Construida para los dos lados del flete.",
      lede: "Las decisiones de producto priorizan la confianza mutua: reputación bidireccional, pagos garantizados y disputas mediadas.",
      shipper: {
        tag: "Para empresas cargadoras",
        h3: "Cotiza tus fletes en minutos, no en horas.",
        lede: "Subasta abierta con precio referencial, transportistas calificados y pagos centralizados — todo bajo un solo flujo digital.",
        feats: [
          "Subasta automática con precio referencial",
          "Reputación verificable de cada transportista",
          "Facturación electrónica SII integrada",
          "Visibilidad completa de cada viaje"
        ],
        cta: "Publicar mi primera carga"
      },
      carrier: {
        tag: "Para transportistas",
        h3: "Filtra cargas por tu ruta. Trabaja organizado.",
        lede: "Encuentra cargas filtradas por origen, destino o ambos. Organiza tus viajes con anticipación y construye reputación que paga.",
        feats: [
          "Filtros por origen, destino o ambos",
          "Calendario de cargas adjudicadas",
          "Sin comisión de inscripción",
          "Comisión que baja con tu reputación"
        ],
        cta: "Regístrate como transportista"
      }
    },

    pricing: {
      eyebrow: "Comisiones",
      h2: "Tu reputación baja tu comisión. Así de simple.",
      lede: "CargaYa cobra una comisión por carga adjudicada que se reduce a medida que el transportista completa más operaciones y mantiene buena calificación. No hay cuotas fijas ni inscripción.",
      tableHeader: ["Nivel", "Operaciones", "Calificación mínima", "Comisión"],
      tiers: [
        { level: "Nuevo / Bronce", levelTag: "BRONCE",   ops: "1 – 10",   rating: "sin mínimo", rate: "10%", desc: "Punto de partida para todo transportista verificado." },
        { level: "Plata",          levelTag: "PLATA",    ops: "11 – 30",  rating: "8.0 mín.",   rate: "8%",  desc: "Reputación inicial consolidada con calificaciones positivas." },
        { level: "Oro",            levelTag: "ORO",      ops: "31 – 100", rating: "8.5 mín.",   rate: "6%",  desc: "Operador frecuente con historial verificable y rutas activas." },
        { level: "Diamante",       levelTag: "DIAMANTE", ops: "100+",     rating: "9.0 mín.",   rate: "4%",  desc: "Élite del marketplace. Comisión mínima y prioridad en notificaciones." }
      ],
      foot: "* Calificaciones del 1 al 10. Si un transportista cae bajo la calificación mínima de su nivel, regresa al nivel anterior. Las malas calificaciones penalizan; las buenas suben de nivel y reducen comisión."
    },

    roadmap: {
      eyebrow: "Próximamente",
      h2: "Estamos construyendo algo más grande que una subasta.",
      lede: "CargaYa nace como marketplace de subasta, pero la hoja de ruta apunta a una plataforma logística completa para Chile y la región.",
      items: [
        { icon: "messageCircle", tag: "Q2 2026", title: "Chat en vivo",        desc: "Conversación directa entre cargador y transportista, con historial respaldado para mediación." },
        { icon: "mapPin",        tag: "Q3 2026", title: "Seguimiento GPS",      desc: "Localización en tiempo real durante todo el viaje, con alertas de desvío y ETA dinámico." },
        { icon: "creditCard",    tag: "Q3 2026", title: "Más medios de pago",   desc: "Transferencia electrónica, tarjetas internacionales y pagos en cuotas para operadores PYME." },
        { icon: "trendingUp",    tag: "Q4 2026", title: "Factoring integrado",  desc: "Adelantos de pago para transportistas con buen historial. Liquidez sin perder margen." },
        { icon: "globe",         tag: "2027",    title: "Expansión regional",   desc: "Cobertura en Perú y Argentina, comenzando por rutas internacionales activas." },
        { icon: "fileText",      tag: "2027",    title: "API empresarial",      desc: "Integración con TMS y ERP corporativos. Subastas automáticas desde tu sistema." }
      ]
    },

    cta: {
      h2: "Tu próxima carga no necesita llamadas.",
      p: "Publica en menos de 5 minutos y recibe ofertas reales antes de terminar tu café.",
      primary: "Publicar mi primera carga",
      secondary: "Hablar con el equipo",
      foot: "Sin contrato · Sin cuota de inscripción · Cancelas cuando quieras",
      noAccount: "¿Todavía no tienes tu cuenta?",
      register: "Regístrate gratis"
    },

    footer: {
      tagline: "TotalCarga SpA opera CargaYa, la plataforma chilena de subasta de carga que conectará empresas con transportistas verificados a partir de 2026.",
      product: "Producto",
      company: "Compañía",
      legal: "Legal",
      links: {
        product: ["Cómo funciona", "Para empresas", "Para transportistas", "Comisiones", "Próximamente"],
        company: ["Nosotros", "Contacto"],
        legal: ["Términos", "Privacidad", "Política de pagos", "Seguridad"]
      },
      copy: "© 2026 TotalCarga SpA · Santiago, Chile · RUT 77.XXX.XXX-X"
    }
  },

  en: {
    nav: {
      howItWorks: "How it works",
      forBusiness: "For business",
      forCarriers: "Carriers",
      pricing: "Commissions",
      roadmap: "Coming soon",
      login: "Sign in",
      register: "Sign up",
      primaryCta: "Post your first load"
    },

    hero: {
      eyebrow: "Launching 2026 · Santiago, Chile",
      h1a: "Your freight,",
      h1b: "matched in minutes.",
      lede: "CargaYa is the new Chilean platform connecting shippers with verified carriers through smart auctions. Post a load, receive real-time bids, and award the carrier with the best reputation.",
      ctaPrimary: "Post your first load",
      ctaSecondary: "See how it works",
      proof1: "16",       proof1Label: "Chilean regions covered",
      proof2: "< 5 min",  proof2Label: "to post your first load",
      proof3: "0%",       proof3Label: "signup fee"
    },

    pillars: {
      eyebrow: "Why CargaYa",
      h2: "A platform built so both sides of the freight win.",
      lede: "No phone-call middlemen, no blind quotes, no payments at risk. Open auction, public reputation, escrowed money.",
      items: [
        { icon: "gavel",  title: "Open auction",
          desc: "Post your load with a reference price and receive competitive bids from verified carriers." },
        { icon: "shield", title: "Protected payments",
          desc: "Mercado Pago holds the money until the load reaches its destination. Zero exposure, zero fraud." },
        { icon: "star",   title: "Two-way reputation",
          desc: "Every trip generates ratings on both sides. Good actors level up — and pay less commission." }
      ]
    },

    how: {
      eyebrow: "How it works",
      h2: "From dispatch to delivery — no calls, no manual quotes.",
      lede: "A simple, automated, traceable flow — built for logistics operators moving serious volume.",
      steps: [
        { num: "01", title: "Post the load",
          desc: "Origin, destination, cargo type, weight, and reference price. Your auction is live in under 90 seconds." },
        { num: "02", title: "Carriers bid",
          desc: "Carriers filter loads by origin, destination, or both, and compete with real-time bids." },
        { num: "03", title: "Award & ship",
          desc: "Pick the best offer balancing price and reputation, pay via Mercado Pago, and track the trip until delivery." }
      ]
    },

    split: {
      eyebrow: "One platform, two audiences",
      h2: "Built for both sides of the freight.",
      lede: "Product decisions prioritize mutual trust: two-way reputation, guaranteed payments, and mediated disputes.",
      shipper: {
        tag: "For shippers",
        h3: "Quote your freight in minutes, not hours.",
        lede: "Open auction with a reference price, rated carriers, and centralized payments — all in one digital flow.",
        feats: [
          "Automated auction with reference pricing",
          "Verifiable carrier reputation",
          "Integrated SII electronic invoicing",
          "Full per-trip visibility"
        ],
        cta: "Post your first load"
      },
      carrier: {
        tag: "For carriers",
        h3: "Filter loads by route. Stay organized.",
        lede: "Find loads filtered by origin, destination, or both. Plan trips ahead and build reputation that pays off.",
        feats: [
          "Filter by origin, destination, or both",
          "Calendar view of awarded loads",
          "No registration fee",
          "Commission that drops as your reputation grows"
        ],
        cta: "Sign up as a carrier"
      }
    },

    pricing: {
      eyebrow: "Commissions",
      h2: "Your reputation lowers your commission. Simple as that.",
      lede: "CargaYa charges a per-load commission that drops as the carrier completes more operations and keeps a strong rating. No fixed fees, no signup costs.",
      tableHeader: ["Tier", "Operations", "Min. rating", "Commission"],
      tiers: [
        { level: "New / Bronze", levelTag: "BRONZE",  ops: "1 – 10",   rating: "no minimum", rate: "10%", desc: "Starting point for every verified carrier." },
        { level: "Silver",       levelTag: "SILVER",  ops: "11 – 30",  rating: "8.0 min",    rate: "8%",  desc: "Initial reputation built on positive ratings." },
        { level: "Gold",         levelTag: "GOLD",    ops: "31 – 100", rating: "8.5 min",    rate: "6%",  desc: "Frequent operators with verifiable history and active routes." },
        { level: "Diamond",      levelTag: "DIAMOND", ops: "100+",     rating: "9.0 min",    rate: "4%",  desc: "Marketplace elite. Lowest commission and notification priority." }
      ],
      foot: "* Ratings on a 1–10 scale. If a carrier drops below their tier's minimum rating, they return to the prior level. Bad ratings penalize; good ratings level up and lower commission."
    },

    roadmap: {
      eyebrow: "Coming soon",
      h2: "We are building more than an auction.",
      lede: "CargaYa launches as an auction marketplace, but the roadmap points to a full logistics platform for Chile and the region.",
      items: [
        { icon: "messageCircle", tag: "Q2 2026", title: "Live chat",            desc: "Direct conversation between shipper and carrier, with backed history for mediation." },
        { icon: "mapPin",        tag: "Q3 2026", title: "GPS tracking",         desc: "Real-time location during the trip, with deviation alerts and dynamic ETA." },
        { icon: "creditCard",    tag: "Q3 2026", title: "More payment methods", desc: "Bank transfer, international cards, and installments for SMB operators." },
        { icon: "trendingUp",    tag: "Q4 2026", title: "Built-in factoring",   desc: "Payment advances for carriers with strong history. Liquidity without margin loss." },
        { icon: "globe",         tag: "2027",    title: "Regional expansion",   desc: "Coverage in Peru and Argentina, starting with active international routes." },
        { icon: "fileText",      tag: "2027",    title: "Enterprise API",       desc: "Integration with corporate TMS and ERP systems. Auctions launched from your stack." }
      ]
    },

    cta: {
      h2: "Your next load doesn't need a phone call.",
      p: "Post in under 5 minutes and receive real bids before your coffee goes cold.",
      primary: "Post your first load",
      secondary: "Talk to the team",
      foot: "No contract · No signup fee · Cancel anytime",
      noAccount: "Don't have an account yet?",
      register: "Sign up free"
    },

    footer: {
      tagline: "TotalCarga SpA operates CargaYa, the Chilean freight-auction platform that will connect businesses with verified carriers starting in 2026.",
      product: "Product",
      company: "Company",
      legal: "Legal",
      links: {
        product: ["How it works", "For business", "For carriers", "Commissions", "Coming soon"],
        company: ["About", "Contact"],
        legal: ["Terms", "Privacy", "Payment policy", "Security"]
      },
      copy: "© 2026 TotalCarga SpA · Santiago, Chile · RUT 77.XXX.XXX-X"
    }
  }
};

export default COPY;
