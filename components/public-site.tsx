"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { useDemoContent } from "@/components/use-demo-content";
import { DemoMusic, DemoPhoto, PLATFORM_OPTIONS } from "@/lib/demo-content";

const YOUTUBE_URL = "https://www.youtube.com/watch?v=6OmqKhErVWc&list=RD6OmqKhErVWc&start_radio=1";
const YOUTUBE_THUMB = "https://img.youtube.com/vi/6OmqKhErVWc/hqdefault.jpg";

function Arrow({ diagonal = false }: { diagonal?: boolean }) { return <span aria-hidden="true">{diagonal ? "↗" : "→"}</span>; }

function Logo() { return <span className="artist-logo">LULINHA<span>•</span></span>; }

function Header() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  const left = <><a href="#inicio" onClick={close}>HOME</a><a href="#biografia" onClick={close}>BIOGRAFIA</a><a href="#musicas" onClick={close}>MÚSICAS</a><a href="#agenda" onClick={close}>AGENDA</a></>;
  const right = <><a href="#fotos" onClick={close}>FOTOS</a><a href="#fãs" onClick={close}>FÃS</a><a href="#contato" onClick={close}>CONTATO</a></>;
  return <header className="artist-header">
    <nav className="desktop-nav nav-left" aria-label="Navegação principal">{left}</nav>
    <a className="logo-center" href="#inicio" aria-label="Lulinha — início"><Logo /></a>
    <nav className="desktop-nav nav-right" aria-label="Navegação complementar">{right}<a className="header-book" href="#contratacao">CONTRATE <Arrow diagonal /></a></nav>
    <button className="mobile-menu-button" type="button" aria-expanded={open} aria-controls="mobile-drawer" onClick={() => setOpen(!open)}>{open ? "FECHAR ×" : "MENU ☰"}</button>
    <nav id="mobile-drawer" className={`mobile-drawer ${open ? "open" : ""}`} aria-label="Menu mobile">{left}{right}<a href="#contratacao" onClick={close}>CONTRATE O SHOW <Arrow diagonal /></a><div><a href="https://www.instagram.com/lulinhacantor/" target="_blank" rel="noopener noreferrer" onClick={close}>INSTAGRAM ↗</a><a href={YOUTUBE_URL} target="_blank" rel="noopener noreferrer" onClick={close}>YOUTUBE ↗</a></div></nav>
  </header>;
}

function SectionTitle({ index, title, subtitle }: { index: string; title: string; subtitle?: string }) {
  return <div className="section-title"><div><span className="section-index">{index}</span><h2>{title}</h2></div>{subtitle && <p>{subtitle}</p>}</div>;
}

function youtubeId(url: string) {
  try {
    const parsed = new URL(url);
    if (parsed.hostname.includes("youtu.be")) return parsed.pathname.slice(1);
    return parsed.searchParams.get("v") || (parsed.pathname.startsWith("/embed/") ? parsed.pathname.split("/")[2] : "");
  } catch {
    return "";
  }
}

function MusicCarousel({ tracks, audioUrl }: { tracks: DemoMusic[]; audioUrl: string }) {
  return <>
    <div className="carousel-hint">DESLIZE PARA NAVEGAR <span>← →</span></div>
    <div className="music-carousel" aria-label="Músicas de Lulinha">
      {tracks.map((track, index) => {
        const videoId = youtubeId(track.url);
        return <article className={"music-tile " + (index === 0 ? "featured-tile" : "")} key={track.id}>
          <a className={videoId ? "music-cover video-cover" : "music-cover audio-cover"} href={track.url} target="_blank" rel="noopener noreferrer" aria-label={"Abrir " + track.title}>
            {videoId ? <img src={"https://img.youtube.com/vi/" + videoId + "/hqdefault.jpg"} alt={"Capa do vídeo " + track.title} /> : <span className="audio-disc">L<span>♪</span></span>}
            <span className="cover-overlay"/><span className="play-control">▶</span><small>{videoId ? "ASSISTA NO YOUTUBE" : "OUÇA / ASSISTA"}</small>
          </a>
          <div className="music-meta"><div><span className="micro-label">FAIXA {String(index + 1).padStart(2, "0")}</span><h3>{track.title}</h3><p>Ouça ou assista ao registro musical.</p></div><a className="tile-link" href={track.url} target="_blank" rel="noopener noreferrer" aria-label={"Abrir " + track.title}><Arrow diagonal /></a></div>
        </article>;
      })}
      {!tracks.length && <div className="empty-gallery"><div><small>REPERTÓRIO</small><h3>Novas músicas em breve.</h3><p>A produção poderá incluir links pelo painel da demonstração.</p></div></div>}
      {audioUrl && <article className="music-tile audio-tile"><div className="audio-cover"><span className="audio-disc">L<span>♪</span></span><small>ÁUDIO DA PRODUÇÃO</small></div><div className="music-meta"><div><span className="micro-label">OUÇA AGORA</span><h3>Repertório do Lulinha</h3><p>Áudio enviado pela produção.</p></div></div><audio controls preload="none" src={audioUrl}>Seu navegador não conseguiu reproduzir este áudio.</audio></article>}
    </div>
  </>;
}

function Platforms({ links }: { links: ReturnType<typeof useDemoContent>["platformLinks"] }) {
  const available = PLATFORM_OPTIONS.filter(({ key }) => links[key]?.trim());
  if (!available.length) return null;
  return <div className="platforms-row"><span>OUÇA E ACOMPANHE TAMBÉM</span>{available.map(({ key, label }) => <a key={key} href={links[key]} target="_blank" rel="noopener noreferrer">{label}<Arrow diagonal /></a>)}</div>;
}

function FeaturedVideoPlayer() {
  const [playing, setPlaying] = useState(false);
  return <div className="watch-video">
    {playing ? <iframe src="https://www.youtube-nocookie.com/embed/6OmqKhErVWc?autoplay=1&rel=0" title="Lulinha com Só na Marosidade — vídeo no YouTube" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen /> : <button className="watch-poster" type="button" onClick={() => setPlaying(true)} aria-label="Reproduzir o vídeo de Lulinha no YouTube"><img src={YOUTUBE_THUMB} alt="Prévia do vídeo de Lulinha com Só na Marosidade"/><span className="play-control">▶</span><span className="watch-poster-label">ASSISTA NO YOUTUBE</span></button>}
  </div>;
}

function PhotoCarousel({ photos }: { photos: DemoPhoto[] }) {
  const trackRef = useRef<HTMLDivElement>(null);
  const move = (direction: number) => {
    const track = trackRef.current;
    if (!track) return;
    track.scrollBy({ left: direction * Math.max(track.clientWidth * 0.78, 280), behavior: "smooth" });
  };
  return <div className="photo-carousel-shell">
    <div className="photo-carousel-controls"><span>DESLIZE PARA NAVEGAR</span><div><button type="button" onClick={() => move(-1)} aria-label="Fotos anteriores">←</button><button type="button" onClick={() => move(1)} aria-label="Próximas fotos">→</button></div></div>
    <div className="photo-carousel" ref={trackRef} aria-label="Galeria de fotos do Lulinha">
      {photos.map((photo, index) => <figure key={photo.id}><img src={photo.src} alt={photo.alt} loading={index < 3 ? "eager" : "lazy"}/></figure>)}
    </div>
  </div>;
}

export function PublicSite() {
  const content = useDemoContent();
  const heroPhoto = content.photos.find(photo => photo.src.includes("HANGOUT12253-Edit.jpg.jpeg")) ?? content.photos[0];
  const contactPhoto = content.photos.find(photo => photo.src.includes("HANGOUT12238-Edit.jpg.jpeg")) ?? content.photos[2] ?? content.photos[0];
  const shows = content.shows.filter(show => show.published).sort((a, b) => a.date.localeCompare(b.date));
  const whatsapp = content.whatsapp.replace(/\D/g, "");
  const bookingUrl = whatsapp ? `https://wa.me/${whatsapp}?text=${encodeURIComponent("Olá! Gostaria de informações sobre a apresentação do Lulinha.")}` : "";

  return <>
    <a className="skip-link" href="#conteudo">Pular para o conteúdo</a>
    <div className="demo-ribbon">PRÉVIA DEMONSTRATIVA <span>•</span> CONTEÚDO SALVO NESTE NAVEGADOR</div>
    <Header />
    <main id="conteudo">
      <section className="immersive-hero" id="inicio" aria-labelledby="hero-title">
        <div className="hero-backdrop"><img src={heroPhoto?.src || YOUTUBE_THUMB} alt="" /><div /></div>
        <div className="hero-content"><p className="hero-kicker"><i /> PAGODE DE RECIFE PARA O BRASIL</p><h1 id="hero-title">LULINHA</h1><p className="hero-subtitle">{content.tagline}</p><div className="hero-ctas"><a className="action-pill" href="#musicas">OUÇA AGORA <Arrow /></a><a className="hero-text-link" href="#contratacao">LEVE PARA SEU EVENTO</a></div></div>
        <div className="hero-footer"><span>RECIFE · PERNAMBUCO</span><a href="#musicas">ROLE PARA CONHECER <b>↓</b></a><span>ARTISTA · PAGODE</span></div>
        
      </section>

      <section className="watch-feature" aria-label="Vídeo em destaque">
        <img className="watch-subject" src="/assets/lulinha/cadeira.jpeg" alt="" />
        <div className="watch-overlay" />
        <div className="marquee watch-marquee" aria-hidden="true"><div className="marquee-track"><span>ASSISTA AGORA</span><b>✳</b><span>ASSISTA AGORA</span><b>✳</b><span>ASSISTA AGORA</span><b>✳</b><span>ASSISTA AGORA</span><b>✳</b><span>ASSISTA AGORA</span><b>✳</b></div></div>
        <FeaturedVideoPlayer />
        
      </section>

      <section className="dark-section music-section" id="musicas"><div className="content-width"><SectionTitle index="01" title="MÚSICAS" subtitle="Conheça as faixas e os registros musicais do Lulinha."/><MusicCarousel tracks={content.tracks} audioUrl={content.audioUrl}/><Platforms links={content.platformLinks}/></div></section>

      <section className="dark-section schedule-section" id="agenda"><div className="content-width"><SectionTitle index="02" title="AGENDA" subtitle="Próximas datas e informações para você encontrar o Lulinha ao vivo."/>
        {shows.length ? <><p className="sample-shows-note">DATAS FICTÍCIAS PARA DEMONSTRAÇÃO · EDITE OU EXCLUA NO PAINEL</p><div className="shows-carousel">{shows.map((show, index) => { const date = new Date(`${show.date}T12:00:00`); return <article className={`show-card agenda-tone-${index % 3}`} key={show.id}><span className="show-month">{date.toLocaleDateString("pt-BR", { month: "long" })}</span><h3>{show.title}</h3><strong className="show-day">{date.toLocaleDateString("pt-BR", { day: "2-digit" })}</strong><p><b>{show.city.split("·")[1]?.trim() || "PE"}</b><br/>{show.city.split("·")[0]?.trim() || show.city}</p>{show.sample && <small className="sample-tag">EXEMPLO FICTÍCIO</small>}{show.ticketUrl && <a href={show.ticketUrl} target="_blank" rel="noopener noreferrer">INGRESSOS / INFO <Arrow diagonal /></a>}</article>; })}</div></> : <div className="empty-agenda"><div className="empty-agenda-mark">✳</div><div><small>AGENDA EM ATUALIZAÇÃO</small><h3>Novas datas em breve.</h3><p>Para consultar disponibilidade e condições do show, fale com a produção.</p></div><a className="outline-pill" href="#contratacao">CONSULTAR DATAS <Arrow /></a></div>}
      </div></section>

      <section className="fans-banner" id="fãs"><div className="fans-pattern"/><div className="fans-content"><span className="micro-label">A RODA CONTINUA FORA DO PALCO</span><h2>Faça parte<br />dessa marosidade.</h2><p>Acompanhe novidades, registros de shows e os próximos passos do Lulinha.</p><a className="action-pill" href={content.platformLinks.instagram || "https://www.instagram.com/lulinhacantor/"} target="_blank" rel="noopener noreferrer">SIGA NO INSTAGRAM <Arrow diagonal /></a></div><span className="fans-side">LULINHA · PAGODE · RECIFE</span></section>

      <section className="dark-section photos-section" id="fotos"><div className="content-width"><SectionTitle index="03" title="FOTOS" subtitle="Palco, bastidores e momentos com a galera."/>
        {content.photos.length ? <PhotoCarousel photos={content.photos}/> : <div className="empty-gallery"><span className="gallery-monogram">L<span>♪</span></span><div><small>GALERIA OFICIAL</small><h3>Esse espaço vai ser do Lulinha.</h3><p>As fotos enviadas pela produção vão aparecer aqui.</p></div><a href="https://www.instagram.com/lulinhacantor/" target="_blank" rel="noopener noreferrer">VER INSTAGRAM <Arrow diagonal /></a></div>}
      </div></section>

      <section className="bio-section" id="biografia"><div className="bio-background"><img src="/assets/lulinha/olhandoParaLado.jpeg" alt=""/><span/></div><div className="content-width bio-grid"><div className="bio-copy"><div className="section-label"><span>04</span> BIOGRAFIA</div><h2>Do Recife<br />para a <em>roda de samba.</em></h2><p>{content.bio}</p><p>Lulinha fez parte da banda recifense Só na Marosidade. A página reúne sua música, agenda e novidades para quem acompanha sua trajetória.</p><a className="outline-pill" href={content.platformLinks.instagram || "https://www.instagram.com/lulinhacantor/"} target="_blank" rel="noopener noreferrer">ACOMPANHE A TRAJETÓRIA <Arrow diagonal /></a></div></div></section>

      <section className="dark-section contact-section" id="contato"><div className="content-width"><h2 className="contact-heading">CONTATO</h2><div className="contact-layout"><div className="contact-photo"><img src={contactPhoto?.src || YOUTUBE_THUMB} alt="Lulinha aponta para o texto de contato"/><span>CONTATO OFICIAL</span></div><div className="contact-details" id="contratacao"><article className="contact-row"><span className="contact-category">SHOWS</span><div><strong>(81) 99288-5743</strong><a href={bookingUrl || "#"} target={bookingUrl ? "_blank" : undefined} rel={bookingUrl ? "noopener noreferrer" : undefined}>Falar com a produção <Arrow diagonal /></a></div></article><article className="contact-row"><span className="contact-category">IMPRENSA</span><div><strong>Contato em definição</strong><p>O canal oficial será informado pela produção.</p></div></article><article className="contact-row"><span className="contact-category">PARCERIAS</span><div><strong>Contato em definição</strong><p>O canal comercial será informado pela produção.</p></div></article><div className="contact-socials"><a href={content.platformLinks.instagram || "https://www.instagram.com/lulinhacantor/"} target="_blank" rel="noopener noreferrer">INSTAGRAM <Arrow diagonal /></a>{content.platformLinks.youtube && <a href={content.platformLinks.youtube} target="_blank" rel="noopener noreferrer">YOUTUBE <Arrow diagonal /></a>}</div></div></div></div></section>
    </main>
    <footer className="artist-footer"><div className="content-width footer-top"><a href="#inicio"><Logo/></a><div><a href="#musicas">MÚSICAS</a><a href="#agenda">AGENDA</a><a href="#fotos">FOTOS</a><a href="#contato">CONTATO</a></div><a className="footer-social" href="https://www.instagram.com/lulinhacantor/" target="_blank" rel="noopener noreferrer">INSTAGRAM <Arrow diagonal /></a></div><div className="content-width footer-bottom"><span>© {new Date().getFullYear()} Lulinha. Todos os direitos reservados.</span><span>Criado por <a href="https://www.instagram.com/jeffersonaandrade10/" target="_blank" rel="noopener noreferrer">Jefferson Andrade <Arrow diagonal /></a></span><Link href="/admin/login">Painel da demonstração</Link></div></footer>
  </>;
}
