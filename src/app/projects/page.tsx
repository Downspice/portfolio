"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Figma, Github, LayoutGrid, List, Search, X } from "lucide-react";
import { TechIcon } from "@/components/TechIcon";
import { categories, projects, type GalleryProject } from "@/lib/projectGallery";
import { cn } from "@/lib/utils";

const filters = ["All", ...categories] as const;
const views = [{ name: "Grid", Icon: LayoutGrid }, { name: "List", Icon: List }] as const;

function Cover({ project, compact }: { project: GalleryProject; compact: boolean }) {
  const { cover, mat, format } = project;
  return (
    <div
      className={cn(
        "relative grid aspect-video place-items-center overflow-hidden",
        compact ? "w-20 shrink-0 rounded-md sm:w-36" : "w-full",
        mat && "bg-linear-to-br from-white/35 via-transparent to-black/15",
      )}
      style={{ backgroundColor: mat }}
    >
      <div
        className={cn(
          "relative size-full motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-105",
          mat && "overflow-hidden shadow-[0_12px_35px_#0004]",
          mat && !format && "w-[86%] h-auto aspect-[8/5] translate-y-[12%] -rotate-3 rounded-[3%]",
          format === "phone" && "w-auto h-[90%] aspect-[4/7] rotate-6 rounded-[10%] ring-4 ring-black",
          format === "logo" && "h-[70%] w-[65%] rounded-[6%] bg-white -rotate-6",
        )}
      >
        <Image
          src={cover}
          alt=""
          fill
          sizes={compact ? "144px" : "(min-width: 1280px) 390px, (min-width: 1024px) 33vw, (min-width: 680px) 50vw, 100vw"}
          className={format === "logo" ? "object-contain p-[8%]" : "object-cover"}
        />
      </div>
    </div>
  );
}

function Stack({ stack, full = false }: { stack: string[]; full?: boolean }) {
  return (
    <ul className="flex flex-wrap items-center gap-1.5 text-xs text-foreground/80" aria-label="Tech stack">
      {(full ? stack : stack.slice(0, 3)).map((tech) => (
        <li key={tech} className="flex items-center gap-1.5 rounded-md bg-white/[.06] px-2 py-1.5">
          <TechIcon name={tech} className="size-3.5" />
          {tech}
        </li>
      ))}
      {!full && stack.length > 3 && <li className="text-foreground/60">+{stack.length - 3}</li>}
    </ul>
  );
}

function ProjectLinks({ project, full = false }: { project: GalleryProject; full?: boolean }) {
  return project.links?.map(({ type, href, label, previewOnly }) => {
    if (previewOnly && !full) return null;
    const Icon = type === "github" ? Github : type === "figma" ? Figma : ArrowUpRight;
    return (
      <a
        key={href}
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`${project.title} — ${label}`}
        className="relative inline-flex min-h-10 items-center gap-1.5 text-sm font-medium text-foreground/80 hover:text-primary focus-visible:outline-2"
      >
        {label} <Icon className="size-4" />
      </a>
    );
  });
}

function ProjectCard({ project, compact, onPreview }: {
  project: GalleryProject;
  compact: boolean;
  onPreview: () => void;
}) {
  return (
    <article
      className={cn(
        "group relative flex min-w-0 transition-colors has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-primary hover:border-white/35",
        compact
          ? "items-center gap-4 border-b border-white/15 py-5 sm:gap-7"
          : "flex-col overflow-hidden rounded-xl border border-white/15 bg-[#101010]",
      )}
    >
      <Cover project={project} compact={compact} />
      <div className={cn("flex min-w-0 flex-1 flex-col", !compact && "p-5 xl:px-6")}>
        <span className="flex items-center gap-2 font-mono-label text-[10px] uppercase tracking-[.18em] text-primary">
          <span className="size-1.5 bg-current" /> {project.category}
        </span>
        <h2 className={cn("mt-2 font-sans leading-tight font-semibold tracking-tight normal-case", compact ? "text-lg sm:text-2xl" : "text-2xl xl:text-[26px]")}>
          {project.title}
        </h2>
        {!compact && (
          <>
            <p className="mt-1.5 mb-4 flex-1 text-[15px] leading-relaxed text-foreground/70">{project.summary}</p>
            <Stack stack={project.stack} />
          </>
        )}
      </div>
      {compact && <div className="hidden md:block"><Stack stack={project.stack} /></div>}
      <div className={cn("flex flex-wrap items-center justify-between gap-x-3", !compact && "mx-5 border-t border-white/10 py-1.5 xl:mx-6")}>
        <button
          type="button"
          aria-label={`View details for ${project.title}`}
          aria-haspopup="dialog"
          onClick={onPreview}
          className="flex min-h-10 cursor-pointer items-center gap-1.5 text-sm font-medium after:absolute after:inset-0 focus-visible:outline-none group-hover:text-primary"
        >
          {!compact && "Details"} <ArrowUpRight className="size-[18px]" />
        </button>
        {!compact && project.links && (
          <div className="flex flex-wrap gap-x-4"><ProjectLinks project={project} /></div>
        )}
      </div>
    </article>
  );
}

function ProjectPreview({ project, onClose }: { project: GalleryProject; onClose: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const element = dialog.current!;
    const overflow = document.body.style.overflow;
    element.showModal();
    document.body.style.overflow = "hidden";
    return () => {
      element.close();
      document.body.style.overflow = overflow;
    };
  }, []);

  return (
    <dialog
      ref={dialog}
      aria-labelledby="preview-title"
      onClose={(event) => {
        if (!event.currentTarget.open) onClose();
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) event.currentTarget.close();
      }}
      className="fixed m-auto max-h-[90dvh] w-[92vw] max-w-3xl overflow-auto rounded-xl border border-white/20 bg-[#101010] text-foreground backdrop:bg-black/80 backdrop:backdrop-blur-sm"
    >
      <div className="relative">
        <button
          aria-label="Close preview"
          onClick={() => dialog.current?.close()}
          className="absolute top-3 right-3 z-10 grid size-11 cursor-pointer place-items-center rounded-full bg-black/85 text-white hover:text-primary"
        >
          <X className="size-5" />
        </button>
        <div className="relative aspect-video max-h-[46dvh] w-full" style={{ background: project.format === "logo" ? "white" : project.mat }}>
          <Image
            fill
            sizes="(min-width: 840px) 768px, 92vw"
            src={project.cover}
            alt={`${project.title} preview`}
            className={cn("object-contain", project.format === "logo" && "p-12")}
          />
        </div>
        <div className="p-5 sm:p-8">
          {project.logo && (
            <Image src={project.logo.src} alt={project.logo.alt} width={88} height={52} className="float-right ml-4 h-12 w-20 rounded bg-white object-contain p-1" />
          )}
          <span className="font-mono-label text-xs text-primary">{project.subtitle}</span>
          <h2 id="preview-title" className="mt-2 text-4xl sm:text-5xl">{project.title}</h2>
          <p className="mt-4 text-foreground/75">{project.summary} {project.details}</p>
          <Stack stack={project.stack} full />
          {project.links && (
            <div className="mt-5 flex flex-wrap gap-x-6 border-t border-white/15 pt-3">
              <ProjectLinks project={project} full />
            </div>
          )}
        </div>
      </div>
    </dialog>
  );
}

export default function ProjectsPage() {
  const [filter, setFilter] = useState<(typeof filters)[number]>("All");
  const [query, setQuery] = useState("");
  const [view, setView] = useState<(typeof views)[number]["name"]>("Grid");
  const [preview, setPreview] = useState<GalleryProject | null>(null);
  const search = query.trim().toLowerCase();
  const matches = projects.filter((project) =>
    [project.title, project.subtitle, project.category, project.summary, project.details, ...project.stack]
      .join(" ").toLowerCase().includes(search)
  );
  const visible = matches.filter((project) => filter === "All" || project.category === filter);

  return (
    <main className="mx-auto min-h-screen max-w-7xl px-4 pt-8 pb-24 md:px-8 md:pt-14">
      <div className="mb-6 grid grid-cols-[1fr_auto] items-center gap-x-3 gap-y-3 border-b border-white/15 md:mb-8 md:grid-cols-[1fr_auto_auto] md:gap-y-6">
        <h1 className="col-span-2 mb-2 text-[clamp(3.25rem,9vw,7.5rem)] tracking-normal md:col-span-1 md:mb-0">
          Selected <span className="text-primary">Work</span>
        </h1>
        <label className="flex min-w-0 items-center gap-3 rounded-lg border border-white/20 bg-white/5 px-4 text-foreground/60 focus-within:border-primary md:col-span-2 md:mb-2 md:w-64 md:self-end">
          <Search className="size-[18px] shrink-0" />
          <input
            type="search"
            aria-label="Search projects"
            placeholder="Search projects"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            className="h-11 min-w-0 flex-1 text-foreground outline-none placeholder:text-foreground/55 md:text-sm"
          />
        </label>
        <div role="group" aria-label="Filter projects" className="col-span-2 row-start-3 flex flex-wrap justify-between gap-x-2 sm:justify-start sm:gap-x-6 md:row-start-2">
          {filters.map((name) => (
            <button
              key={name}
              aria-pressed={filter === name}
              aria-label={name}
              onClick={() => setFilter(name)}
              className="-mb-px cursor-pointer border-b-2 border-transparent py-3 text-[13px] font-medium text-foreground/65 transition-colors hover:text-foreground aria-pressed:border-primary aria-pressed:text-primary min-[375px]:text-sm sm:py-4 lg:text-base"
            >
              <span className="sm:hidden">{name === "Ventos Suite" ? "Ventos" : name === "UI Mockups" ? "Mockups" : name}</span>
              <span className="hidden sm:inline">{name}</span>
              <sup className="ml-1 hidden font-mono-label text-[10px] sm:inline">{name === "All" ? matches.length : matches.filter((p) => p.category === name).length}</sup>
            </button>
          ))}
        </div>
        <div role="group" aria-label="Project layout" className="flex justify-self-end">
          {views.map(({ name, Icon }) => (
            <button
              key={name}
              aria-label={`${name} view`}
              aria-pressed={view === name}
              onClick={() => setView(name)}
              className="grid size-10 cursor-pointer place-items-center rounded-md text-foreground/60 hover:text-foreground aria-pressed:bg-white/10 aria-pressed:text-primary"
            >
              <Icon className="size-[19px]" />
            </button>
          ))}
        </div>
      </div>
      <span role="status" className="sr-only">{visible.length} {visible.length === 1 ? "project" : "projects"}</span>
      <div className={cn(view === "Grid" && "grid gap-6 min-[680px]:grid-cols-2 lg:grid-cols-3")}>
        {visible.map((project) => (
          <ProjectCard key={project.title} project={project} compact={view === "List"} onPreview={() => setPreview(project)} />
        ))}
      </div>
      {!visible.length && (
        <div className="py-20 text-center">
          <h2 className="text-4xl">No matching projects</h2>
          <button className="mt-5 cursor-pointer text-primary underline underline-offset-4" onClick={() => { setFilter("All"); setQuery(""); }}>
            Clear filters
          </button>
        </div>
      )}
      {preview && <ProjectPreview project={preview} onClose={() => setPreview(null)} />}
    </main>
  );
}
