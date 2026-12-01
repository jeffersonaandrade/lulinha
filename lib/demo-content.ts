export type DemoShow = {
  id: string;
  title: string;
  venue: string;
  city: string;
  date: string;
  ticketUrl: string;
  published: boolean;
  sample?: boolean;
};

export type DemoPhoto = {
  id: string;
  src: string;
  alt: string;
  caption: string;
};

export type DemoMusic = {
  id: string;
  title: string;
  url: string;
};

export const PLATFORM_OPTIONS = [
  { key: "instagram", label: "Instagram" },
  { key: "youtube", label: "YouTube" },
  { key: "spotify", label: "Spotify" },
  { key: "deezer", label: "Deezer" },
  { key: "appleMusic", label: "Apple Music" },
  { key: "amazonMusic", label: "Amazon Music" },
  { key: "soundcloud", label: "SoundCloud" },
  { key: "tiktok", label: "TikTok" },
  { key: "facebook", label: "Facebook" },
] as const;

export type PlatformKey = (typeof PLATFORM_OPTIONS)[number]["key"];

export type DemoContent = {
  tagline: string;
  bio: string;
  whatsapp: string;
  platformLinks: Partial<Record<PlatformKey, string>>;
  audioUrl: string;
  shows: DemoShow[];
  demoShowsSeeded: boolean;
  tracks: DemoMusic[];
  demoTracksSeeded: boolean;
  photos: DemoPhoto[];
  demoPhotosSeeded: boolean;
};

export const STORAGE_KEY = "lulinha-site-demo-v1";
export const ADMIN_SESSION_KEY = "lulinha-site-demo-admin";

export const initialDemoContent: DemoContent = {
  tagline: "Pagode de Recife para o Brasil.",
  bio: "Cantor de pagode pernambucano, Lulinha fez parte da banda recifense Só na Marosidade. Esta página apresenta sua trajetória, um registro musical marcante, agenda e contato para shows.",
  whatsapp: "5581992885743",
  platformLinks: {
    instagram: "https://www.instagram.com/lulinhacantor/",
    youtube: "https://www.youtube.com/watch?v=6OmqKhErVWc&list=RD6OmqKhErVWc&start_radio=1",
  },
  audioUrl: "",
  shows: [
    { id: "demo-show-1", title: "Roda de Pagode", venue: "Espaço Várzea", city: "Recife · PE", date: "2026-12-05", ticketUrl: "", published: true, sample: true },
    { id: "demo-show-2", title: "Pagode no Quintal", venue: "Casa Amarela", city: "Recife · PE", date: "2026-12-12", ticketUrl: "", published: true, sample: true },
    { id: "demo-show-3", title: "Samba de Verão", venue: "Marco Zero", city: "Recife · PE", date: "2026-12-19", ticketUrl: "", published: true, sample: true },
    { id: "demo-show-4", title: "Encontro de Pagode", venue: "Praça do Carmo", city: "Olinda · PE", date: "2027-01-09", ticketUrl: "", published: true, sample: true },
    { id: "demo-show-5", title: "Pagode do Lulinha", venue: "Armazém 14", city: "Recife · PE", date: "2027-01-16", ticketUrl: "", published: true, sample: true },
  ],
  demoShowsSeeded: true,
  tracks: [
    { id: "lulinha-track-1", title: "Só na Marosidade", url: "https://www.youtube.com/watch?v=6OmqKhErVWc&list=RD6OmqKhErVWc&start_radio=1" },
  ],
  demoTracksSeeded: true,
  photos: [
    { id: "lulinha-photo-12191", src: "/assets/lulinha/HANGOUT12191-Edit.jpg.jpeg", alt: "Lulinha de camisa preta e óculos escuros, com os braços cruzados", caption: "Retrato de divulgação" },
    { id: "lulinha-photo-12237", src: "/assets/lulinha/HANGOUT12237-Edit.jpg.jpeg", alt: "Lulinha aponta para o lado usando óculos escuros", caption: "Apontando para a roda" },
    { id: "lulinha-photo-12176", src: "/assets/lulinha/HANGOUT12176-Edit.jpg.jpeg", alt: "Lulinha sentado em um banco, de camisa preta", caption: "Nos bastidores" },
    { id: "lulinha-photo-12185", src: "/assets/lulinha/HANGOUT12185-Edit.jpg.jpeg", alt: "Lulinha sentado em um banco, usando óculos escuros", caption: "Retrato de estúdio" },
    { id: "lulinha-photo-12186", src: "/assets/lulinha/HANGOUT12186-Edit.jpg.jpeg", alt: "Retrato de Lulinha de camisa preta", caption: "Retrato de divulgação" },
    { id: "lulinha-photo-12188", src: "/assets/lulinha/HANGOUT12188-Edit.jpg.jpeg", alt: "Lulinha aponta para a câmera", caption: "Com a galera" },
    { id: "lulinha-photo-12217", src: "/assets/lulinha/HANGOUT12217-Edit.jpg.jpeg", alt: "Lulinha de perfil e braços cruzados", caption: "Retrato de perfil" },
    { id: "lulinha-photo-12218", src: "/assets/lulinha/HANGOUT12218-Edit.jpg.jpeg", alt: "Lulinha de camisa preta e braços cruzados", caption: "Retrato de estúdio" },
    { id: "lulinha-photo-12222", src: "/assets/lulinha/HANGOUT12222-Edit.jpg.jpeg", alt: "Lulinha de camisa branca, olhando para o lado", caption: "Retrato de divulgação" },
    { id: "lulinha-photo-12234", src: "/assets/lulinha/HANGOUT12234-Edit.jpg.jpeg", alt: "Lulinha de camisa branca e braços cruzados", caption: "Retrato de estúdio" },
    { id: "lulinha-photo-12238", src: "/assets/lulinha/HANGOUT12238-Edit.jpg.jpeg", alt: "Lulinha aponta para cima", caption: "Na direção do pagode" },
    { id: "lulinha-photo-12252", src: "/assets/lulinha/HANGOUT12252-Edit.jpg.jpeg", alt: "Lulinha de camisa branca, olhando para a câmera", caption: "Retrato de divulgação" },
    { id: "lulinha-photo-12253", src: "/assets/lulinha/HANGOUT12253-Edit.jpg.jpeg", alt: "Lulinha de camisa branca, olhando para o lado", caption: "Retrato de perfil" },
  ],
  demoPhotosSeeded: true,
};

export function loadDemoContent(): DemoContent {
  if (typeof window === "undefined") return initialDemoContent;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return initialDemoContent;
    const parsed = JSON.parse(raw) as Partial<DemoContent>;
    const shows = parsed.demoShowsSeeded ? parsed.shows ?? [] : parsed.shows?.length ? parsed.shows : initialDemoContent.shows;
    const tracks = parsed.demoTracksSeeded ? parsed.tracks ?? [] : parsed.tracks?.length ? parsed.tracks : initialDemoContent.tracks;
    const seededPhotoUrls = new Set(initialDemoContent.photos.map((photo) => photo.src));
    const photos = parsed.demoPhotosSeeded
      ? parsed.photos ?? []
      : [...initialDemoContent.photos, ...(parsed.photos ?? []).filter((photo) => !seededPhotoUrls.has(photo.src))];
    return { ...initialDemoContent, ...parsed, platformLinks: { ...initialDemoContent.platformLinks, ...parsed.platformLinks }, shows, demoShowsSeeded: true, tracks, demoTracksSeeded: true, photos, demoPhotosSeeded: true };
  } catch {
    return initialDemoContent;
  }
}

export function saveDemoContent(content: DemoContent) {
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify({ ...content, demoShowsSeeded: true, demoTracksSeeded: true, demoPhotosSeeded: true }));
}
