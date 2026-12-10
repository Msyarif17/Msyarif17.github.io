"use client"

import { useEffect, useState } from "react"
import { Briefcase, CodeXml, FolderKanban, House, Layers, Mail, Menu, MessagesSquare, Moon, Sun, UserRound, X } from "lucide-react"

const navItems = [
  { label: "Beranda", href: "#home", icon: House },
  { label: "Tentang", href: "#about", icon: UserRound },
  { label: "Layanan", href: "#services", icon: Layers },
  { label: "Pengalaman", href: "#resume", icon: Briefcase },
  { label: "Teknologi", href: "#skills", icon: CodeXml },
  { label: "Proyek", href: "#portfolio", icon: FolderKanban },
  { label: "Kontak", href: "#contact", icon: Mail },
]

const sectionIds = ["home", "about", "services", "clients", "resume", "skills", "portfolio", "contact"]
const navbarHeight = 72

const heroSkyStops: [number, string][] = [
  [0, "--sky-0"],
  [0.11, "--sky-1"],
  [0.22, "--sky-2"],
  [0.42, "--sky-3"],
  [0.63, "--sky-4"],
  [0.84, "--sky-5"],
  [1, "--sky-6"],
]

const heroFadeStops: [number, number][] = [
  [0, 0],
  [0.5, 0],
  [0.63, 0.12],
  [0.79, 0.45],
  [0.92, 0.82],
  [1, 1],
]

function segmentAt<T>(stops: [number, T][], position: number) {
  const x = Math.min(1, Math.max(0, position))
  const end = Math.max(1, stops.findIndex(([stop]) => stop >= x))
  const [startStop, from] = stops[end - 1]
  const [endStop, to] = stops[end]
  return { from, to, t: (x - startStop) / (endStop - startStop) }
}

function heroColorAt(position: number, fadePosition: number) {
  const sky = segmentAt(heroSkyStops, position)
  const fade = segmentAt(heroFadeStops, fadePosition)
  const fadeAmount = fade.from + (fade.to - fade.from) * fade.t
  const skyColor = `color-mix(in srgb, var(${sky.from}), var(${sky.to}) ${(sky.t * 100).toFixed(1)}%)`
  return `color-mix(in oklab, ${skyColor}, var(--page-bg) ${(fadeAmount * 100).toFixed(1)}%)`
}

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [active, setActive] = useState("home")
  const [isDark, setIsDark] = useState(true)
  const [scrolled, setScrolled] = useState(false)
  const [overHero, setOverHero] = useState(true)
  const [heroColor, setHeroColor] = useState<string>()

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => {
      setIsDark(document.documentElement.classList.contains("dark"))
    })
    return () => window.cancelAnimationFrame(frame)
  }, [])

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 8)
      const hero = document.getElementById("home")
      const middle = window.scrollY + navbarHeight / 2
      if (hero && middle < hero.offsetTop + hero.offsetHeight) {
        const fadeHeight = hero.querySelector<HTMLElement>(".hero-fade")?.offsetHeight ?? 1
        const fadeStart = hero.offsetTop + hero.offsetHeight - fadeHeight
        setHeroColor(heroColorAt((middle - hero.offsetTop) / hero.offsetHeight, (middle - fadeStart) / fadeHeight))
      }
      setOverHero(Boolean(hero && middle < hero.offsetTop + hero.offsetHeight))
      for (const id of [...sectionIds].reverse()) {
        const element = document.getElementById(id)
        if (element && window.scrollY >= element.offsetTop - 120) {
          setActive(navItems.some((item) => item.href === `#${id}`) ? id : "")
          return
        }
      }
    }

    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  const toggleTheme = () => {
    const next = !isDark
    setIsDark(next)
    document.documentElement.classList.toggle("dark", next)
    localStorage.setItem("theme", next ? "dark" : "light")
  }

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 ${
        !(scrolled || mobileOpen)
          ? "hero-sky bg-transparent"
          : overHero
            ? "hero-sky"
            : "bg-background transition-colors duration-200"
      }`}
      style={(scrolled || mobileOpen) && overHero ? { backgroundColor: heroColor } : undefined}
    >
      <nav className="site-container" aria-label="Navigasi utama">
        <div className="flex h-18 items-center justify-between gap-6">
          <ul className="-ml-3 hidden items-center gap-1 lg:flex">
            {navItems.map((item) => {
              const isActive = active === item.href.slice(1)
              return (
                <li key={item.href}>
                  <a
                    href={item.href}
                    aria-current={isActive ? "location" : undefined}
                    className={`focus-ring flex items-center gap-1.5 rounded-md px-2 py-2 text-sm xl:gap-2 xl:px-3 font-medium transition-colors duration-200 ${
                      isActive
                        ? "bg-highlight text-highlight-foreground"
                        : "text-muted-foreground hover:bg-secondary hover:text-foreground"
                    }`}
                  >
                    <item.icon className="size-4 shrink-0" aria-hidden="true" />
                    {item.label}
                  </a>
                </li>
              )
            })}
          </ul>

          <div className="hidden items-center gap-2 lg:flex">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={isDark ? "Gunakan tema terang" : "Gunakan tema gelap"}
              className="focus-ring flex size-10 items-center justify-center rounded-lg border border-border text-muted-foreground transition duration-200 hover:bg-secondary hover:text-foreground active:scale-[0.97]"
            >
              {isDark ? <Sun className="size-4 animate-in fade-in spin-in-45 duration-300 motion-reduce:animate-none" aria-hidden="true" /> : <Moon className="size-4 animate-in fade-in spin-in-45 duration-300 motion-reduce:animate-none" aria-hidden="true" />}
            </button>
            <a
              href="#contact"
              className="focus-ring flex items-center gap-2 rounded-lg bg-highlight px-4 py-2.5 text-sm font-semibold text-highlight-foreground transition duration-200 hover:bg-highlight/90 active:scale-[0.97]"
            >
              <MessagesSquare className="size-4" aria-hidden="true" />
              Diskusi Proyek
            </a>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((open) => !open)}
            aria-label={mobileOpen ? "Tutup menu" : "Buka menu"}
            aria-expanded={mobileOpen}
            className="focus-ring ml-auto flex size-11 items-center justify-center rounded-lg border border-border transition duration-200 hover:bg-secondary active:scale-[0.97] lg:hidden"
          >
            {mobileOpen ? <X className="size-5 animate-in fade-in spin-in-90 duration-200 motion-reduce:animate-none" aria-hidden="true" /> : <Menu className="size-5 animate-in fade-in spin-in-90 duration-200 motion-reduce:animate-none" aria-hidden="true" />}
          </button>
        </div>

        {mobileOpen ? (
          <div className="py-4 transition-[opacity,translate] duration-200 ease-out starting:-translate-y-1 starting:opacity-0 lg:hidden">
            <ul className="grid gap-1">
              {navItems.map((item) => {
                const isActive = active === item.href.slice(1)
                return (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      aria-current={isActive ? "location" : undefined}
                      onClick={() => setMobileOpen(false)}
                      className={`focus-ring flex items-center gap-3 rounded-lg px-3 py-3 text-sm font-medium transition-colors duration-200 ${
                        isActive ? "bg-highlight text-highlight-foreground" : "text-muted-foreground hover:bg-secondary hover:text-foreground"
                      }`}
                    >
                      <item.icon className="size-4 shrink-0" aria-hidden="true" />
                      {item.label}
                    </a>
                  </li>
                )
              })}
            </ul>
            <div className="mt-3 flex gap-2 pt-3">
              <button
                type="button"
                onClick={toggleTheme}
                aria-label={isDark ? "Gunakan tema terang" : "Gunakan tema gelap"}
                className="focus-ring flex size-11 items-center justify-center rounded-lg border border-border transition duration-200 hover:bg-secondary active:scale-[0.97]"
              >
                {isDark ? <Sun className="size-4 animate-in fade-in spin-in-45 duration-300 motion-reduce:animate-none" aria-hidden="true" /> : <Moon className="size-4 animate-in fade-in spin-in-45 duration-300 motion-reduce:animate-none" aria-hidden="true" />}
              </button>
              <a
                href="#contact"
                onClick={() => setMobileOpen(false)}
                className="focus-ring flex flex-1 items-center justify-center gap-2 rounded-lg bg-highlight px-4 text-sm font-semibold text-highlight-foreground transition duration-200 hover:bg-highlight/90 active:scale-[0.97]"
              >
                <MessagesSquare className="size-4" aria-hidden="true" />
                Diskusi Proyek
              </a>
            </div>
          </div>
        ) : null}
      </nav>
    </header>
  )
}
