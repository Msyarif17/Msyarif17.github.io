import Image from "next/image"
import { GithubIcon, LinkedinIcon, WhatsappIcon } from "@/components/ui/social-icons"
import { dataIcons } from "@/lib/icons"
import type { PortfolioJSON } from "@/types/portfolio"

const socialIcons: Record<string, React.ComponentType<{ className?: string }>> = {
  linkedin: LinkedinIcon,
  github: GithubIcon,
  whatsapp: WhatsappIcon,
}

const enter = "animate-in fade-in slide-in-from-bottom-3 duration-700 ease-out fill-mode-both motion-reduce:animate-none"

function assetPath(path: string) {
  return path.replace(/^\.\//, "/")
}

interface HeroProps {
  data: PortfolioJSON
}

export default function Hero({ data }: HeroProps) {
  const { personal_info, hero } = data
  const PrimaryIcon = dataIcons[hero.cta_primary.icon]
  const SecondaryIcon = dataIcons[hero.cta_secondary.icon]

  return (
    <section id="home" className="hero-sky hero-sky-bg relative isolate overflow-hidden pt-18">
      <div className="hero-photo absolute inset-0 -z-10 lg:left-1/2">
        <Image
          src={assetPath(personal_info.avatar)}
          alt={`Potret ${personal_info.name}`}
          fill
          priority
          sizes="(min-width: 1024px) 50vw, 100vw"
          className="object-cover object-[50%_40%]"
        />
        <div className="hero-photo-scrim absolute inset-0" aria-hidden="true" />
      </div>
      <div className="hero-haze pointer-events-none absolute inset-0" aria-hidden="true" />
      <div className="site-container relative z-10 grid min-h-[calc(100svh-4.5rem)] items-center pt-12 pb-28 sm:pb-36 lg:pt-16">
        <div className="max-w-xl xl:max-w-2xl">
          <h1 className={`${enter} font-heading text-[clamp(3.6rem,9vw,8.5rem)] leading-[0.86] tracking-[-0.055em] text-balance`}>
            Muhammad
            <br />
            Syarif
          </h1>
          <p className={`${enter} mt-7 max-w-2xl text-lg font-medium leading-relaxed text-foreground delay-100 sm:text-xl`}>
            {personal_info.title}
          </p>
          <p className={`${enter} section-copy mt-4 delay-150`}>{hero.description}</p>

          <div className={`${enter} mt-8 flex flex-wrap gap-3 delay-200`}>
            <a
              href={hero.cta_primary.href}
              className="focus-ring inline-flex min-h-12 items-center gap-2 rounded-lg bg-highlight px-6 text-sm font-semibold text-highlight-foreground transition duration-200 hover:bg-highlight/90 active:scale-[0.97]"
            >
              {PrimaryIcon ? <PrimaryIcon className="size-4" aria-hidden="true" /> : null}
              {hero.cta_primary.label}
            </a>
            <a
              href={hero.cta_secondary.href}
              className="focus-ring inline-flex min-h-12 items-center gap-2 rounded-lg border border-border bg-card px-6 text-sm font-semibold transition duration-200 hover:bg-secondary active:scale-[0.97]"
            >
              {SecondaryIcon ? <SecondaryIcon className="size-4" aria-hidden="true" /> : null}
              {hero.cta_secondary.label}
            </a>
          </div>

          <div className={`${enter} mt-8 flex flex-wrap items-center gap-x-6 border-t border-border pt-2 delay-300`}>
            <span className="text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">
              Terhubung
            </span>
            <ul className="flex flex-wrap gap-x-6" aria-label="Media sosial">
            {personal_info.social.map((social) => {
              const Icon = socialIcons[social.platform.toLowerCase()] ?? GithubIcon
              return (
                <li key={social.platform}>
                  <a
                    href={social.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="focus-ring inline-flex min-h-11 items-center gap-2 rounded-md text-sm font-medium text-muted-foreground transition-colors duration-200 hover:text-foreground"
                  >
                    <span aria-hidden="true">
                      <Icon className="size-4" />
                    </span>
                    <span className="capitalize">{social.platform}</span>
                  </a>
                </li>
              )
            })}
            </ul>
          </div>
        </div>
      </div>
      <div className="hero-fade pointer-events-none absolute inset-x-0 bottom-0 h-28 sm:h-36" aria-hidden="true" />
    </section>
  )
}
