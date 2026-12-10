import Image from "next/image"
import { Check } from "lucide-react"
import { TechBadge, techLogos } from "@/components/ui/tech-badge"
import { BlurFade } from "@/components/ui/blur-fade"
import type { PortfolioJSON } from "@/types/portfolio"

function assetPath(path: string) {
  return path.replace(/^\.\//, "/")
}

interface ServicesProps {
  data: PortfolioJSON
}

export default function Services({ data }: ServicesProps) {
  const services = data.what_i_am_doing
  const logoOf = techLogos(data.skills)

  return (
    <section id="services" className="section-block">
      <div className="site-container">
        <BlurFade inView className="grid gap-6 lg:grid-cols-[1fr_0.8fr] lg:items-end">
          <div>
            <p className="eyebrow mb-4">Layanan</p>
            <h2 className="section-title">Yang bisa saya kerjakan.</h2>
          </div>
          <p className="section-copy">
            Dari desain antarmuka sampai pengelolaan server.
          </p>
        </BlurFade>

        <div className="mt-12 grid gap-x-10 gap-y-12 md:grid-cols-2 lg:mt-16 lg:grid-cols-3">
          {services.map((service, index) => (
            <BlurFade key={service.title} inView delay={(index % 3) * 0.08} className="min-w-0">
              <article className="flex h-full min-w-0 flex-col border-t border-border pt-6">
                <div className="flex size-11 items-center justify-center rounded-lg border border-border bg-card">
                  <Image
                    src={assetPath(service.icon)}
                    alt=""
                    width={24}
                    height={24}
                    className="size-6 object-contain grayscale dark:invert"
                  />
                </div>
                <h3 className="mt-5 text-lg font-semibold text-balance">{service.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground text-pretty">{service.description}</p>
                {service.features ? (
                  <ul className="mt-5 space-y-2">
                    {service.features.map((feature) => (
                      <li key={feature} className="flex gap-3 text-sm">
                        <Check className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                ) : null}
                {service.tags ? (
                  <div className="mt-auto flex flex-wrap gap-1.5 pt-5">
                    {service.tags.map((tag) => (
                      <TechBadge key={tag} name={tag} logo={logoOf(tag)} />
                    ))}
                  </div>
                ) : null}
              </article>
            </BlurFade>
          ))}
        </div>
      </div>
    </section>
  )
}
