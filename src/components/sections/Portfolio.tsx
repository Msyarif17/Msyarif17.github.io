"use client"

import { useEffect, useRef, useState } from "react"
import Image from "next/image"
import { ArrowRight, ArrowUpRight, Check, FolderKanban, X } from "lucide-react"
import { TechBadge, techLogos } from "@/components/ui/tech-badge"
import { BlurFade } from "@/components/ui/blur-fade"
import { GithubIcon } from "@/components/ui/social-icons"
import { dataIcons } from "@/lib/icons"
import type { PortfolioJSON, Project } from "@/types/portfolio"

const navbarHeight = 72

function assetPath(path: string) {
  return path.replace(/^\.\//, "/")
}

function ProjectVisual({ project, className = "" }: { project: Project; className?: string }) {
  if (project.image) {
    return (
      <Image
        src={assetPath(project.image)}
        alt={`Tampilan proyek ${project.title}`}
        width={960}
        height={540}
        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        className={className}
      />
    )
  }

  return (
    <div className={`flex h-full w-full flex-col items-center justify-center gap-3 bg-secondary p-6 text-center ${className}`}>
      <FolderKanban className="size-8 text-primary" aria-hidden="true" />
      <span className="text-sm text-muted-foreground">Pratinjau belum tersedia</span>
    </div>
  )
}

interface PortfolioProps {
  data: PortfolioJSON
}

export default function Portfolio({ data }: PortfolioProps) {
  const { portfolio } = data
  const logoOf = techLogos(data.skills)
  const [active, setActive] = useState("all")
  const [visibleCount, setVisibleCount] = useState(9)
  const [selected, setSelected] = useState<Project | null>(null)
  const dialogRef = useRef<HTMLDivElement>(null)
  const closeButtonRef = useRef<HTMLButtonElement>(null)
  const filterSentinelRef = useRef<HTMLDivElement>(null)
  const loadMoreRef = useRef<HTMLDivElement>(null)
  const [filterStuck, setFilterStuck] = useState(false)

  const filtered =
    active === "all"
      ? portfolio.projects
      : portfolio.projects.filter((project) => project.category === active)
  const visibleProjects = filtered.slice(0, visibleCount)
  const remaining = filtered.length - visibleProjects.length

  const categoryLabel = (category: string) =>
    portfolio.categories.find((item) => item.filter === category)?.label ?? category

  useEffect(() => {
    const sentinel = filterSentinelRef.current
    if (!sentinel) return
    const observer = new IntersectionObserver(
      ([entry]) => setFilterStuck(!entry.isIntersecting && entry.boundingClientRect.top < navbarHeight),
      { rootMargin: `-${navbarHeight}px 0px 0px 0px` },
    )
    observer.observe(sentinel)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const sentinel = loadMoreRef.current
    if (!sentinel) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setVisibleCount((count) => count + 9)
      },
      { rootMargin: "0px 0px 600px 0px" },
    )
    observer.observe(sentinel)
    return () => observer.disconnect()
  }, [visibleCount, active])

  useEffect(() => {
    const syncCategory = () => {
      const category = new URLSearchParams(window.location.search).get("category")
      const validCategory = category !== null && portfolio.categories.some((item) => item.filter === category)
      setActive(validCategory ? category : "all")
      setVisibleCount(9)
    }

    const frame = window.requestAnimationFrame(syncCategory)
    window.addEventListener("popstate", syncCategory)

    return () => {
      window.cancelAnimationFrame(frame)
      window.removeEventListener("popstate", syncCategory)
    }
  }, [portfolio.categories])

  useEffect(() => {
    if (!selected) return

    const previousFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null
    const previousOverflow = document.body.style.overflow
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setSelected(null)
        return
      }

      if (event.key !== "Tab") return

      const focusable = dialogRef.current?.querySelectorAll<HTMLElement>('button:not([disabled]), a[href], [tabindex="0"]')
      if (!focusable?.length) return

      const first = focusable[0]
      const last = focusable[focusable.length - 1]
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }

    document.body.style.overflow = "hidden"
    window.addEventListener("keydown", onKeyDown)
    closeButtonRef.current?.focus()

    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener("keydown", onKeyDown)
      previousFocus?.focus()
    }
  }, [selected])

  return (
    <>
      <section id="portfolio" className="section-block">
        <div className="site-container">
          <BlurFade inView className="grid gap-8 lg:grid-cols-[1fr_0.8fr] lg:items-end">
            <div>
              <p className="eyebrow mb-4">Portofolio</p>
              <h2 className="section-title">Proyek yang pernah saya kerjakan.</h2>
            </div>
            <div>
              <p className="section-copy">
                Aplikasi bisnis, e-commerce, SaaS, integrasi API, dan infrastruktur server.
              </p>
              {portfolio.github_url ? (
                <a
                  href={portfolio.github_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="focus-ring group mt-5 inline-flex items-center gap-2 rounded-sm text-sm font-semibold text-highlight-ink hover:underline"
                >
                  <GithubIcon className="size-4" aria-hidden="true" />
                  Lihat GitHub
                  <ArrowUpRight className="size-4 transition-[translate] duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                </a>
              ) : null}
            </div>
          </BlurFade>
        </div>

        <div ref={filterSentinelRef} className="mt-12 h-px" aria-hidden="true" />
        <div
          className={`border-y border-border py-2 transition-[padding,background-color,border-color] duration-200 ease-out lg:sticky lg:top-18 lg:z-30 ${
            filterStuck ? "lg:border-t-transparent lg:bg-background lg:py-1" : ""
          }`}
          aria-label="Filter proyek"
        >
          <div className="site-container overflow-x-auto">
            <div className="flex min-w-max gap-1">
              {portfolio.categories.map((category) => {
                const selectedCategory = active === category.filter
                const Icon = dataIcons[category.icon]
                return (
                  <button
                    key={category.filter}
                    type="button"
                    onClick={() => {
                      const sentinel = filterSentinelRef.current
                      if (sentinel) window.scrollTo({ top: sentinel.getBoundingClientRect().bottom + window.scrollY - navbarHeight })
                      if (selectedCategory) return
                      const url = new URL(window.location.href)
                      if (category.filter === "all") url.searchParams.delete("category")
                      else url.searchParams.set("category", category.filter)
                      window.history.pushState(null, "", url)
                      setActive(category.filter)
                      setVisibleCount(9)
                    }}
                    aria-pressed={selectedCategory}
                    className={`focus-ring inline-flex min-h-11 items-center gap-2 rounded-md px-3 text-sm font-medium transition-[color,background-color,min-height,font-size,scale] duration-200 ease-out active:scale-[0.97] ${filterStuck ? "lg:min-h-9 lg:text-[0.8125rem]" : ""} ${
                      selectedCategory
                        ? "bg-foreground text-background"
                        : "text-muted-foreground hover:bg-secondary hover:text-foreground"
                    }`}
                  >
                    {Icon ? <Icon className="size-4 shrink-0" aria-hidden="true" /> : null}
                    {category.label}
                  </button>
                )
              })}
            </div>
          </div>
        </div>

        <div className={`site-container transition-[padding] duration-200 ease-out ${filterStuck ? "lg:pt-4" : ""}`}>
          <div className="mt-10 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {visibleProjects.map((project, index) => (
              <BlurFade key={project.title} inView delay={(index % 3) * 0.08} className="min-w-0">
                <article className="group h-full min-w-0">
                  <button
                    type="button"
                    onClick={() => setSelected(project)}
                    aria-haspopup="dialog"
                    className="focus-ring flex h-full w-full flex-col rounded-lg text-left"
                  >
                    <div className="w-full overflow-hidden rounded-lg border border-border bg-card shadow-sm transition-shadow duration-200 group-hover:shadow-md">
                      <ProjectVisual
                        project={project}
                        className="aspect-video w-full object-cover object-top transition-[opacity,scale] duration-300 ease-out group-hover:scale-[1.03] group-hover:opacity-90"
                      />
                    </div>
                    <div className="flex w-full flex-1 flex-col pt-4">
                      <p className="text-sm font-medium text-highlight-ink">
                        {categoryLabel(project.category)}
                      </p>
                      <h3 className="mt-2 text-lg font-semibold leading-snug text-balance">{project.title}</h3>
                      {project.role ? (
                        <p className="mt-1 text-sm font-medium text-muted-foreground">{project.role}</p>
                      ) : null}
                      <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-muted-foreground">
                        {project.description}
                      </p>
                      <div className="mt-4 flex flex-wrap items-center gap-1.5">
                        {project.technologies.slice(0, 4).map((technology) => (
                          <TechBadge key={technology} name={technology} logo={logoOf(technology)} />
                        ))}
                        {project.technologies.length > 4 ? (
                          <span className="px-1 text-xs text-muted-foreground">
                            +{project.technologies.length - 4} lainnya
                          </span>
                        ) : null}
                      </div>
                      <span className="mt-auto inline-flex items-center gap-1.5 pt-4 text-sm font-semibold text-highlight-ink">
                        Lihat detail
                        <ArrowRight className="size-4 transition-[translate] duration-200 group-hover:translate-x-0.5" aria-hidden="true" />
                      </span>
                    </div>
                  </button>
                </article>
              </BlurFade>
            ))}
          </div>
          {remaining > 0 ? <div ref={loadMoreRef} className="h-px" aria-hidden="true" /> : null}
          <p aria-live="polite" className="sr-only">
            {visibleProjects.length} dari {filtered.length} proyek
          </p>
        </div>
      </section>

      {selected ? (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-3 sm:p-6">
          <button
            type="button"
            onClick={() => setSelected(null)}
            aria-hidden="true"
            tabIndex={-1}
            className="absolute inset-0 bg-black/75 transition-opacity duration-200 starting:opacity-0"
          />
          <div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-dialog-title"
            aria-describedby="project-dialog-description"
            className="portfolio-dialog relative flex max-h-[calc(100svh-1.5rem)] w-full max-w-3xl flex-col overflow-hidden rounded-xl transition-[opacity,translate,scale] duration-250 ease-out starting:translate-y-3 starting:scale-[0.98] starting:opacity-0 sm:max-h-[calc(100svh-3rem)]"
          >
            <div className="flex shrink-0 items-center justify-between border-b border-border px-5 py-3 sm:px-7">
              <p className="text-sm font-medium text-highlight-ink">
                {categoryLabel(selected.category)}
              </p>
              <button
                ref={closeButtonRef}
                type="button"
                onClick={() => setSelected(null)}
                aria-label="Tutup detail proyek"
                className="focus-ring flex size-10 shrink-0 items-center justify-center rounded-lg border border-border bg-card text-muted-foreground transition duration-200 hover:text-foreground active:scale-[0.97]"
              >
                <X className="size-4" aria-hidden="true" />
              </button>
            </div>

            <div tabIndex={0} className="focus-ring min-h-0 overflow-y-auto overscroll-contain">
              <div className="p-5 sm:p-7">
                <h3 id="project-dialog-title" className="font-heading text-2xl leading-tight text-balance sm:text-3xl">
                  {selected.title}
                </h3>
                {selected.role ? (
                  <p className="mt-2 text-sm font-medium text-muted-foreground">{selected.role}</p>
                ) : null}
                <p id="project-dialog-description" className="mt-5 text-sm leading-relaxed text-muted-foreground text-pretty">
                  {selected.description}
                </p>

                {selected.responsibilities?.length ? (
                  <div className="mt-6">
                    <h4 className="text-sm font-semibold">Kontribusi Utama</h4>
                    <ul className="mt-2 divide-y divide-border border-y border-border">
                      {selected.responsibilities.map((responsibility) => (
                        <li key={responsibility} className="flex gap-3 py-2.5 text-sm leading-relaxed text-muted-foreground">
                          <Check className="mt-1 size-4 shrink-0 text-primary" aria-hidden="true" />
                          {responsibility}
                        </li>
                      ))}
                    </ul>
                  </div>
                ) : null}

                <div className="mt-6">
                  <h4 className="text-sm font-semibold">Teknologi</h4>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {selected.technologies.map((technology) => (
                      <TechBadge key={technology} name={technology} logo={logoOf(technology)} />
                    ))}
                  </div>
                </div>

                {selected.link && selected.link !== "#" ? (
                  <a
                    href={selected.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="focus-ring group mt-6 inline-flex min-h-11 items-center gap-2 rounded-lg bg-highlight px-4 py-3 text-sm font-semibold text-highlight-foreground transition duration-200 hover:bg-highlight/90 active:scale-[0.97]"
                  >
                    Buka Proyek
                    <ArrowUpRight className="size-4 transition-[translate] duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                  </a>
                ) : null}
              </div>

              {selected.image ? (
                <div className="border-t border-border bg-secondary p-3 sm:p-5">
                  <div className="overflow-hidden rounded-md border border-border bg-card">
                    <ProjectVisual project={selected} className="block h-auto w-full" />
                  </div>
                </div>
              ) : null}
            </div>
          </div>
        </div>
      ) : null}
    </>
  )
}
