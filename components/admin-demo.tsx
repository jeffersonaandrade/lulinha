"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import type { FormEvent } from "react";
import { useRouter } from "next/navigation";
import { ADMIN_SESSION_KEY, DemoContent, DemoMusic, DemoPhoto, DemoShow, initialDemoContent, loadDemoContent, PLATFORM_OPTIONS, saveDemoContent } from "@/lib/demo-content";

const demoUser = "produtor";
const demoPassword = "lulinha-demo";

function DemoNotice() {
  return <div className="border-b border-amber/25 bg-amber/[.08] px-4 py-2.5 text-center text-[10px] leading-5 text-amber sm:text-xs">PAINEL FICTÍCIO · alterações ficam neste navegador · sem autenticação ou armazenamento seguro</div>;
}

export function DemoLogin() {
  const router = useRouter();
  const [user, setUser] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  function handleLogin(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (user.trim().toLowerCase() !== demoUser || password !== demoPassword) {
      setError("Confira os dados fictícios informados ao lado.");
      return;
    }
    sessionStorage.setItem(ADMIN_SESSION_KEY, "demo");
    router.replace("/admin");
  }

  return <><DemoNotice /><main className="grid min-h-[calc(100vh-39px)] bg-night lg:grid-cols-[1fr_.9fr]">
    <section className="flex flex-col justify-between px-6 py-7 sm:px-12 sm:py-10 lg:px-20"><Link href="/" className="inline-flex w-fit items-center gap-2.5 font-display text-sm font-bold tracking-[.1em]"><span className="grid size-8 place-items-center rounded-full bg-lime text-lg text-night">L</span>LULINHA<span className="text-lime">.</span></Link><div className="mx-auto w-full max-w-[440px] py-12 lg:py-20"><p className="mb-4 text-[10px] font-bold tracking-[.16em] text-lime">ÁREA DA PRODUÇÃO · DEMONSTRAÇÃO</p><h1 className="font-display text-5xl font-semibold leading-[.98] tracking-[-.065em] sm:text-6xl">Entre no<br /><span className="text-lime">painel.</span></h1><p className="mb-8 mt-5 text-sm leading-7 text-muted">Edite o conteúdo de apresentação, organize a agenda e teste a galeria de fotos.</p>
      <form className="grid gap-4" onSubmit={handleLogin}><label className="grid gap-2 text-xs font-semibold text-[#d5d6cc]">Usuário<input autoComplete="username" className="h-12 rounded-md border border-white/15 bg-surface px-4 outline-none transition focus:border-lime" value={user} onChange={(event) => setUser(event.target.value)} placeholder="produtor" required /></label><label className="grid gap-2 text-xs font-semibold text-[#d5d6cc]">Senha<input autoComplete="current-password" type="password" className="h-12 rounded-md border border-white/15 bg-surface px-4 outline-none transition focus:border-lime" value={password} onChange={(event) => setPassword(event.target.value)} placeholder="lulinha-demo" required /></label>{error && <p role="alert" className="text-xs text-red-300">{error}</p>}<button className="mt-2 min-h-12 rounded-full bg-lime px-6 text-xs font-bold text-night transition hover:bg-[#dcff7a]" type="submit">Acessar demonstração <span className="ml-2">↗</span></button></form>
      <p className="mt-6 text-[10px] leading-5 text-[#85877e]">Esta tela não valida usuários em servidor. As credenciais de exemplo são públicas e não devem ser reutilizadas em produção.</p>
    </div><footer className="text-[10px] text-[#85877e]">Lulinha · Pagode que aproxima</footer></section>
    <aside className="relative hidden overflow-hidden border-l border-white/10 bg-[radial-gradient(ellipse_at_50%_36%,#535322_0%,#282a1e_35%,#181a16_65%,#131411_100%)] p-10 lg:grid lg:place-items-center"><div className="art-grain absolute inset-0 opacity-20"/><div className="relative grid aspect-square w-full max-w-[410px] place-items-center rounded-full border border-lime/25"><div className="absolute inset-[12%] rounded-full border border-amber/40"/><div className="grid size-52 place-items-center rounded-full bg-[repeating-radial-gradient(circle,#1c2016_0_2px,#25271c_3px_4px,#1c2016_5px_7px)] shadow-2xl"><span className="grid size-20 place-items-center rounded-full bg-lime font-display text-5xl font-bold text-night">L</span></div><span className="absolute bottom-12 font-display text-xs font-bold tracking-[.2em] text-lime">MÚSICA · AGENDA · GALERIA</span></div></aside>
  </main></>;
}

function compressImage(file: File) {
  return new Promise<string>((resolve, reject) => {
    if (!file.type.startsWith("image/")) return reject(new Error("Selecione um arquivo de imagem."));
    if (file.size > 12 * 1024 * 1024) return reject(new Error("A imagem precisa ter menos de 12 MB."));
    const reader = new FileReader();
    reader.onerror = () => reject(new Error("Não foi possível ler essa imagem."));
    reader.onload = () => {
      const image = new Image();
      image.onerror = () => reject(new Error("O arquivo não parece ser uma imagem válida."));
      image.onload = () => {
        const scale = Math.min(1, 1440 / image.width, 1440 / image.height);
        const canvas = document.createElement("canvas");
        canvas.width = Math.round(image.width * scale);
        canvas.height = Math.round(image.height * scale);
        const context = canvas.getContext("2d");
        if (!context) return reject(new Error("O navegador não conseguiu preparar a imagem."));
        context.drawImage(image, 0, 0, canvas.width, canvas.height);
        resolve(canvas.toDataURL("image/webp", 0.78));
      };
      image.src = String(reader.result);
    };
    reader.readAsDataURL(file);
  });
}

export function AdminDemo() {
  const [content, setContent] = useState<DemoContent>(initialDemoContent);
  const [ready, setReady] = useState(false);
  const [authenticated, setAuthenticated] = useState(false);
  const [notice, setNotice] = useState("");
  const [error, setError] = useState("");
  const [profileVersion, setProfileVersion] = useState(0);

  useEffect(() => {
    setAuthenticated(sessionStorage.getItem(ADMIN_SESSION_KEY) === "demo");
    setContent(loadDemoContent());
    setProfileVersion((version) => version + 1);
    setReady(true);
  }, []);

  function persist(next: DemoContent, successMessage: string) {
    try {
      saveDemoContent(next);
      setContent(next);
      window.dispatchEvent(new Event("lulinha-demo-content"));
      setNotice(successMessage);
      setError("");
    } catch {
      setError("O navegador ficou sem espaço para guardar essa alteração. Remova algumas fotos e tente novamente.");
      setNotice("");
    }
  }

  function saveProfile(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const platformLinks: DemoContent["platformLinks"] = {};
    for (const { key } of PLATFORM_OPTIONS) {
      const value = String(form.get(key) ?? "").trim();
      if (value) platformLinks[key] = value;
    }
    persist({ ...content, tagline: String(form.get("tagline") ?? ""), bio: String(form.get("bio") ?? ""), whatsapp: String(form.get("whatsapp") ?? "").replace(/\D/g, ""), platformLinks, audioUrl: String(form.get("audioUrl") ?? "") }, "Apresentação atualizada nesta demonstração.");
  }

  function addShow(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const show: DemoShow = { id: crypto.randomUUID(), title: String(form.get("title")), venue: String(form.get("venue")), city: String(form.get("city")), date: String(form.get("date")), ticketUrl: String(form.get("ticketUrl") ?? ""), published: form.get("published") === "on" };
    persist({ ...content, shows: [...content.shows, show].sort((a, b) => a.date.localeCompare(b.date)) }, "Show adicionado à agenda de demonstração.");
    event.currentTarget.reset();
  }

  function addTrack(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const track: DemoMusic = { id: crypto.randomUUID(), title: String(form.get("title") ?? "").trim(), url: String(form.get("url") ?? "").trim() };
    persist({ ...content, tracks: [...content.tracks, track] }, "Música adicionada à apresentação.");
    event.currentTarget.reset();
  }

  async function addPhotos(event: FormEvent<HTMLInputElement>) {
    const input = event.currentTarget;
    const files = Array.from(input.files ?? []);
    if (!files.length) return;
    setNotice("Preparando fotos para a demonstração...");
    setError("");
    try {
      const nextPhotos = await Promise.all(files.map(async (file): Promise<DemoPhoto> => ({ id: crypto.randomUUID(), src: await compressImage(file), alt: file.name.replace(/\.[^.]+$/, "").replace(/[-_]/g, " "), caption: file.name.replace(/\.[^.]+$/, "").replace(/[-_]/g, " ") })));
      persist({ ...content, photos: [...content.photos, ...nextPhotos] }, `${nextPhotos.length} foto(s) adicionada(s) à galeria desta demonstração.`);
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Não foi possível adicionar essas fotos.");
      setNotice("");
    } finally {
      input.value = "";
    }
  }

  function logout() {
    sessionStorage.removeItem(ADMIN_SESSION_KEY);
    setAuthenticated(false);
  }

  function resetDemo() {
    if (!window.confirm("Limpar as alterações locais e voltar ao conteúdo inicial da demonstração?")) return;
    window.localStorage.removeItem("lulinha-site-demo-v1");
    const fresh = loadDemoContent();
    setContent(fresh);
    setProfileVersion((version) => version + 1);
    window.dispatchEvent(new Event("lulinha-demo-content"));
    setNotice("Conteúdo inicial restaurado.");
    setError("");
  }

  if (!ready) return <div className="grid min-h-screen place-items-center bg-night text-sm text-muted">Carregando o painel de demonstração...</div>;
  if (!authenticated) return <main className="grid min-h-screen place-items-center bg-night px-5 text-center"><div><p className="font-display text-3xl font-semibold">Acesso de demonstração</p><p className="my-4 max-w-md text-sm leading-6 text-muted">Entre com o login fictício para visualizar o painel.</p><Link href="/admin/login" className="inline-flex rounded-full bg-lime px-5 py-3 text-xs font-bold text-night">Ir para o login ↗</Link></div></main>;

  return <div className="min-h-screen bg-[#10100f] text-ink"><DemoNotice /><header className="sticky top-0 z-20 flex h-[70px] items-center justify-between border-b border-white/10 bg-[#10100f]/95 px-4 backdrop-blur sm:px-8"><Link href="/" className="inline-flex items-center gap-2.5 font-display text-sm font-bold tracking-[.1em]"><span className="grid size-8 place-items-center rounded-full bg-lime text-lg text-night">L</span>LULINHA<span className="text-lime">.</span></Link><div className="flex items-center gap-3"><Link href="/" className="hidden text-xs text-muted underline underline-offset-4 hover:text-lime sm:inline">Ver página pública</Link><button onClick={logout} className="rounded-full border border-white/20 px-4 py-2 text-[10px] font-semibold hover:border-lime hover:text-lime">Sair da demo</button></div></header>
    <main className="mx-auto max-w-[1180px] px-4 py-8 sm:px-8 sm:py-12"><div className="mb-7 flex flex-col justify-between gap-5 sm:mb-10 sm:flex-row sm:items-end"><div><p className="mb-3 text-[10px] font-bold tracking-[.16em] text-lime">PAINEL DA PRODUÇÃO · LOCAL</p><h1 className="font-display text-4xl font-semibold tracking-[-.06em] sm:text-5xl">Conteúdo do site</h1><p className="mt-3 max-w-2xl text-sm leading-6 text-muted">Edite e visualize as informações da página pública. As alterações ficam no armazenamento deste navegador.</p></div><button onClick={resetDemo} className="w-fit rounded-full border border-white/20 px-4 py-2.5 text-[10px] font-semibold text-[#c7c8c0] hover:border-amber hover:text-amber">Restaurar demo inicial</button></div>
    {notice && <div role="status" className="mb-5 border border-lime/20 bg-lime/[.08] px-4 py-3 text-xs text-lime">{notice}</div>}{error && <div role="alert" className="mb-5 border border-red-400/25 bg-red-500/[.08] px-4 py-3 text-xs text-red-200">{error}</div>}
    <div className="grid gap-6 lg:grid-cols-[1.1fr_.9fr]">
      <section className="border border-white/10 bg-surface p-5 sm:p-7"><div className="mb-6 flex items-start justify-between gap-4"><div><p className="text-[9px] font-bold tracking-[.16em] text-lime">01 / IDENTIDADE</p><h2 className="mt-2 font-display text-xl font-semibold">Apresentação do artista</h2></div><span className="rounded-full bg-lime/10 px-3 py-1.5 text-[9px] font-bold text-lime">EDITÁVEL</span></div>
        <form key={profileVersion} className="grid gap-4" onSubmit={saveProfile}><label className="grid gap-2 text-[11px] font-semibold text-[#d5d6cc]">Frase de destaque<input name="tagline" defaultValue={content.tagline} maxLength={120} className="h-11 rounded-md border border-white/15 bg-night px-3 outline-none focus:border-lime" /></label><label className="grid gap-2 text-[11px] font-semibold text-[#d5d6cc]">Biografia<textarea name="bio" defaultValue={content.bio} rows={4} maxLength={700} className="resize-y rounded-md border border-white/15 bg-night px-3 py-3 leading-5 outline-none focus:border-lime" /></label><div className="grid gap-4 sm:grid-cols-2"><label className="grid gap-2 text-[11px] font-semibold text-[#d5d6cc]">WhatsApp de contratação<input name="whatsapp" inputMode="tel" defaultValue={content.whatsapp} placeholder="55 11 99999-9999" className="h-11 rounded-md border border-white/15 bg-night px-3 outline-none focus:border-lime" /></label>{PLATFORM_OPTIONS.map(({ key, label }) => <label key={key} className="grid gap-2 text-[11px] font-semibold text-[#d5d6cc]">{label}<input name={key} type="url" defaultValue={content.platformLinks[key] ?? ""} placeholder={`Link de ${label} (opcional)`} className="h-11 rounded-md border border-white/15 bg-night px-3 outline-none focus:border-lime" /></label>)}</div><label className="grid gap-2 text-[11px] font-semibold text-[#d5d6cc]">Link de um trecho de áudio (MP3/AAC)<input name="audioUrl" type="url" defaultValue={content.audioUrl} placeholder="URL pública do arquivo de áudio" className="h-11 rounded-md border border-white/15 bg-night px-3 outline-none focus:border-lime" /><span className="font-normal leading-5 text-muted">A página usa um player com play manual e sem pré-carregamento.</span></label><button className="mt-1 w-fit rounded-full bg-lime px-5 py-3 text-xs font-bold text-night hover:bg-[#dcff7a]" type="submit">Salvar apresentação</button></form>
      </section>

      <section className="border border-white/10 bg-surface p-5 sm:p-7"><div className="mb-6"><p className="text-[9px] font-bold tracking-[.16em] text-lime">02 / AGENDA</p><h2 className="mt-2 font-display text-xl font-semibold">Adicionar um show</h2></div>
        <form className="grid gap-3" onSubmit={addShow}><label className="grid gap-1.5 text-[10px] font-semibold text-[#d5d6cc]">Nome do evento<input name="title" required maxLength={100} className="h-10 rounded-md border border-white/15 bg-night px-3 outline-none focus:border-lime" placeholder="Ex.: Pagode na Praça" /></label><div className="grid grid-cols-2 gap-3"><label className="grid gap-1.5 text-[10px] font-semibold text-[#d5d6cc]">Data<input name="date" type="date" required className="h-10 min-w-0 rounded-md border border-white/15 bg-night px-2 text-xs outline-none focus:border-lime" /></label><label className="grid gap-1.5 text-[10px] font-semibold text-[#d5d6cc]">Cidade / UF<input name="city" required maxLength={80} className="h-10 min-w-0 rounded-md border border-white/15 bg-night px-3 outline-none focus:border-lime" placeholder="Recife / PE" /></label></div><label className="grid gap-1.5 text-[10px] font-semibold text-[#d5d6cc]">Local<input name="venue" required maxLength={100} className="h-10 rounded-md border border-white/15 bg-night px-3 outline-none focus:border-lime" placeholder="Nome do espaço" /></label><label className="grid gap-1.5 text-[10px] font-semibold text-[#d5d6cc]">Link de ingressos ou informações<input name="ticketUrl" type="url" className="h-10 rounded-md border border-white/15 bg-night px-3 outline-none focus:border-lime" placeholder="https://... (opcional)" /></label><label className="flex items-center gap-2 py-1 text-[10px] text-[#d5d6cc]"><input name="published" type="checkbox" defaultChecked className="accent-lime" /> Publicar na agenda do site</label><button type="submit" className="w-fit rounded-full border border-lime/50 px-5 py-2.5 text-xs font-bold text-lime hover:bg-lime hover:text-night">Adicionar show +</button></form>
        <div className="mt-7 border-t border-white/10 pt-5"><p className="mb-3 text-[9px] font-bold tracking-[.14em] text-muted">SHOWS CADASTRADOS ({content.shows.length})</p>{content.shows.length ? <ul className="grid gap-2">{content.shows.map((show) => <li key={show.id} className="flex items-center justify-between gap-3 border border-white/[.07] bg-night p-3"><span className="min-w-0"><span className="block truncate text-xs font-semibold">{show.title}{show.sample && <span className="ml-2 text-[8px] font-bold uppercase tracking-wide text-amber">Exemplo fictício</span>}</span><span className="mt-1 block text-[9px] text-muted">{show.date} · {show.city} · {show.published ? "Publicado" : "Rascunho"}</span></span><button type="button" aria-label={`Excluir ${show.title}`} onClick={() => persist({ ...content, shows: content.shows.filter((item) => item.id !== show.id) }, "Show removido da demo.")} className="shrink-0 rounded-full border border-white/15 px-3 py-2 text-[9px] hover:border-red-300/50 hover:text-red-200">Excluir</button></li>)}</ul> : <p className="text-xs text-muted">Nenhuma data adicionada.</p>}</div>
      </section>

      <section className="border border-white/10 bg-surface p-5 sm:p-7 lg:col-span-2"><div className="mb-6"><p className="text-[9px] font-bold tracking-[.16em] text-lime">03 / REPERTÓRIO</p><h2 className="mt-2 font-display text-xl font-semibold">Músicas e registros</h2><p className="mt-2 text-xs leading-5 text-muted">Adicione quantas faixas quiser nesta demonstração. Cada faixa precisa de um título e um link público.</p></div>
        <form className="grid gap-3 sm:grid-cols-[1fr_1.3fr_auto]" onSubmit={addTrack}><label className="grid gap-1.5 text-[10px] font-semibold text-[#d5d6cc]">Título<input name="title" required maxLength={100} className="h-10 rounded-md border border-white/15 bg-night px-3 outline-none focus:border-lime" placeholder="Ex.: Só na Marosidade" /></label><label className="grid gap-1.5 text-[10px] font-semibold text-[#d5d6cc]">Link da música<input name="url" type="url" required className="h-10 rounded-md border border-white/15 bg-night px-3 outline-none focus:border-lime" placeholder="https://youtube.com/..." /></label><button type="submit" className="w-fit self-end rounded-full border border-lime/50 px-5 py-2.5 text-xs font-bold text-lime hover:bg-lime hover:text-night">Adicionar música +</button></form>
        <div className="mt-7 border-t border-white/10 pt-5"><p className="mb-3 text-[9px] font-bold tracking-[.14em] text-muted">FAIXAS CADASTRADAS ({content.tracks.length})</p>{content.tracks.length ? <ul className="grid gap-2 sm:grid-cols-2">{content.tracks.map((track) => <li key={track.id} className="flex min-w-0 items-center justify-between gap-3 border border-white/[.07] bg-night p-3"><span className="min-w-0"><span className="block truncate text-xs font-semibold">{track.title}</span><a href={track.url} target="_blank" rel="noopener noreferrer" className="mt-1 block truncate text-[9px] text-muted underline underline-offset-4">{track.url}</a></span><button type="button" aria-label={`Excluir ${track.title}`} onClick={() => persist({ ...content, tracks: content.tracks.filter((item) => item.id !== track.id) }, "Música removida da demo.")} className="shrink-0 rounded-full border border-white/15 px-3 py-2 text-[9px] hover:border-red-300/50 hover:text-red-200">Excluir</button></li>)}</ul> : <p className="text-xs text-muted">Nenhuma música cadastrada. Adicione uma faixa para ela aparecer na página.</p>}</div>
      </section>

      <section className="border border-white/10 bg-surface p-5 sm:p-7 lg:col-span-2"><div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-end"><div><p className="text-[9px] font-bold tracking-[.16em] text-lime">04 / GALERIA</p><h2 className="mt-2 font-display text-xl font-semibold">Fotos do artista</h2><p className="mt-2 text-xs leading-5 text-muted">As fotos oficiais iniciais vêm dos arquivos do site. Novos uploads de teste são reduzidos e ficam apenas neste navegador.</p></div><label className="inline-flex w-fit cursor-pointer items-center rounded-full bg-lime px-5 py-3 text-xs font-bold text-night hover:bg-[#dcff7a]">Adicionar fotos +<input className="sr-only" type="file" accept="image/*" multiple onChange={addPhotos} /></label></div>
        {content.photos.length ? <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">{content.photos.map((photo) => <figure key={photo.id} className="group relative aspect-[4/3] overflow-hidden bg-night"><img src={photo.src} alt={photo.alt} className="h-full w-full object-cover" /><figcaption className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-2 bg-gradient-to-t from-black/90 to-transparent px-3 pb-3 pt-10"><span className="truncate text-[10px]">{photo.caption}</span><button type="button" onClick={() => persist({ ...content, photos: content.photos.filter((item) => item.id !== photo.id) }, "Foto removida da demo.")} aria-label={`Excluir foto ${photo.caption}`} className="shrink-0 rounded-full bg-black/70 px-2.5 py-1.5 text-[9px] hover:bg-red-500/80">Excluir</button></figcaption></figure>)}</div> : <div className="grid min-h-[130px] place-items-center border border-dashed border-white/15 bg-night px-5 text-center text-xs text-muted">A galeria ainda está vazia. Adicione fotos autorizadas para ver como ficam na página pública.</div>}
      </section>
    </div>
    <div className="mt-7 border border-amber/20 bg-amber/[.05] p-4 text-[10px] leading-5 text-[#c5a981]"><strong className="text-amber">Para a versão real:</strong> substituir este login por Supabase Auth, salvar agenda e textos no banco, armazenar fotos e áudio no Supabase Storage, e aplicar políticas de acesso. A demo usa credenciais públicas e dados locais; não serve para operação real.</div>
    </main>
  </div>;
}
