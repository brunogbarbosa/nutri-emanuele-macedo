export const site = {
  name: "Emanuele Macedo",
  profession: "Nutricionista",
  // CRN conforme a bio do Instagram (@nutriemanuelemacedo).
  crn: "CRN-7 20396",
  title: "Emanuele Macedo | Nutricionista em Manaus — dieta que cabe na rotina, sem culpa",
  // WhatsApp confirmado no link da bio do Instagram (@nutriemanuelemacedo):
  // wa.me/5592991523686 (online e presencial em Manaus).
  phone: "5592991523686",
  displayPhone: "+55 92 99152-3686",
  contactUrl: "https://wa.me/5592991523686",
  instagram: "https://www.instagram.com/nutriemanuelemacedo/",
  instagramHandle: "@nutriemanuelemacedo",
  description:
    "Emanuele Macedo, nutricionista em Manaus (AM), com atendimento online e presencial. Emagrecimento com leveza, sem culpa e sem terrorismo nutricional: a dieta que cabe na rotina, no prato e na vida real.",
};

export function bookingLink(kind?: "presencial" | "online") {
  const message = encodeURIComponent(
    kind === "presencial"
      ? "Oi, Emanuele! Vim pelo seu site e gostaria de agendar uma consulta presencial em Manaus."
      : kind === "online"
        ? "Oi, Emanuele! Vim pelo seu site e gostaria de agendar uma consulta online."
        : "Oi, Emanuele! Vim pelo seu site e gostaria de informações para agendar uma consulta.",
  );
  return `https://wa.me/${site.phone}?text=${message}`;
}
