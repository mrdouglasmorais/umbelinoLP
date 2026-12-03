export const site = {
  name: "Umbelino Imóveis",
  pixelId: "1696510695346043",
  phoneDisplay: "(47) 9651-9979",
  phoneE164: "554796519979",
  email: "umbelino@icloud.com",
  creci: "10292-J",
  broker: "Anderson Umbelino",
  addressLines: ["Rua 238, 165, Sala 04", "Meia Praia", "Itapema — SC"],
  instagram: "https://www.instagram.com/umbelinoimoveis",
  facebook: "https://www.facebook.com/umbelinoimoveisitapema",
  official: "https://www.umbelinoimoveis.com.br/",
  listings:
    "https://www.umbelinoimoveis.com.br/comprar-imoveis/todos/?operacao=venda",
  launches:
    "https://www.umbelinoimoveis.com.br/comprar-imoveis/lancamentos?operacao=venda&submenu=1&perfil=Pr%C3%A9-Lan%C3%A7amento,Lan%C3%A7amento,Em%20Constru%C3%A7%C3%A3o",
  apartments: "https://www.umbelinoimoveis.com.br/comprar-imoveis/apartamentos/",
  houses: "https://www.umbelinoimoveis.com.br/comprar-imoveis/casas/",
  commercial: "https://www.umbelinoimoveis.com.br/comprar-imoveis/comercial/",
  land: "https://www.umbelinoimoveis.com.br/comprar-imoveis/terrenos/",
};

export const places = [
  {
    index: "01",
    name: "Itapema",
    text: "O endereço do alto padrão na região.",
    image: "/media/shore.jpg",
  },
  {
    index: "02",
    name: "Meia Praia",
    text: "A praia onde fica o escritório.",
    image: "/media/promenade.jpg",
  },
  {
    index: "03",
    name: "Porto Belo",
    text: "Baía, marina e um ritmo mais calmo.",
    image: "/media/yachts.jpg",
  },
  {
    index: "04",
    name: "Bombinhas",
    text: "Natureza preservada e procura qualificada.",
    image: "/media/cove.jpg",
  },
  {
    index: "05",
    name: "Balneário Camboriú",
    text: "A escala que puxa o mercado da região.",
    image: "/media/curve.jpg",
  },
] as const;

export const portfolio = [
  { href: site.launches, label: "Lançamentos" },
  { href: site.apartments, label: "Apartamentos" },
  { href: site.houses, label: "Casas" },
  { href: site.commercial, label: "Comercial" },
  { href: site.land, label: "Terrenos" },
] as const;

export function whatsappHref(message: string) {
  return `https://wa.me/${site.phoneE164}?text=${encodeURIComponent(message)}`;
}

export const chapters = [
  { id: "inicio", label: "Início", progress: 0 },
  { id: "orla", label: "Orla", progress: 0.24 },
  { id: "san-diego", label: "San Diego", progress: 0.46 },
  { id: "umbelino", label: "Umbelino", progress: 0.66 },
  { id: "regiao", label: "Região", progress: 0.84 },
  { id: "contato", label: "Contato", progress: 0.97 },
] as const;

export function scrollToChapter(progress: number, behavior: ScrollBehavior = "smooth") {
  const story = document.querySelector<HTMLElement>(".story");
  if (!story) return false;
  const total = story.offsetHeight - window.innerHeight;
  if (total <= 0) return false;
  window.scrollTo({ top: total * progress, behavior });
  return true;
}

export const defaultWhatsappMessage =
  "Oi, vi a oportunidade San Diego Itapema na Umbelino Imóveis e quero saber mais.";

export const pageOrigin = "https://umbelino-lp.vercel.app";

export function campaignPageUrl(name: string) {
  const slug = name.trim().toLocaleLowerCase("pt-BR").replace(/\s+/g, "-");
  return `${pageOrigin}/#${slug}`;
}

export function campaignWhatsappMessage(name: string, format: string, url: string) {
  const info = `${name} | ${format}`.toLocaleUpperCase("pt-BR");
  return `${info}\n${url}`;
}

export function titleCase(value: string) {
  return value
    .trim()
    .replace(/[-_]+/g, " ")
    .replace(/\s+/g, " ")
    .split(" ")
    .filter(Boolean)
    .map((word) => word.charAt(0).toLocaleUpperCase("pt-BR") + word.slice(1))
    .join(" ");
}

const formatLabels: Record<string, string> = {
  video: "Vídeo",
  vídeo: "Vídeo",
  imagem: "Imagem",
  image: "Imagem",
  foto: "Foto",
  carrossel: "Carrossel",
  carousel: "Carrossel",
  stories: "Stories",
  story: "Stories",
  reels: "Reels",
  reel: "Reels",
  estatico: "Estático",
  estático: "Estático",
  static: "Estático",
  colecao: "Coleção",
  coleção: "Coleção",
};

export function formatLabel(value: string) {
  const key = value.trim().toLowerCase();
  return formatLabels[key] ?? titleCase(key);
}

export function nameLabel(value: string) {
  return titleCase(value);
}

export function campaignFromParams(name: string, format: string) {
  return {
    name,
    format,
    nameLabel: nameLabel(name),
    formatLabel: formatLabel(format),
  };
}

export type Campaign = ReturnType<typeof campaignFromParams>;
