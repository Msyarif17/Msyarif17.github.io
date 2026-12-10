import { Cake, CircleCheck, Mail, MapPin, Phone } from "lucide-react"
import { BlurFade } from "@/components/ui/blur-fade"
import { dataIcons } from "@/lib/icons"
import type { PortfolioJSON } from "@/types/portfolio"

interface AboutProps {
  data: PortfolioJSON
}

export default function About({ data }: AboutProps) {
  const { about, personal_info } = data
  const birthday = new Date(personal_info.contact.birthday)
  const today = new Date()
  const birthdayPassed =
    today.getMonth() > birthday.getMonth() ||
    (today.getMonth() === birthday.getMonth() && today.getDate() >= birthday.getDate())
  const age = today.getFullYear() - birthday.getFullYear() - (birthdayPassed ? 0 : 1)

  const personalDetails = [
    { label: "Lokasi", icon: MapPin, value: personal_info.contact.location },
    { label: "Email", icon: Mail, value: personal_info.contact.email, href: `mailto:${personal_info.contact.email}` },
    { label: "Telepon", icon: Phone, value: personal_info.contact.phone, href: `tel:${personal_info.contact.phone}` },
    { label: "Usia", icon: Cake, value: `${age} tahun` },
  ]

  return (
    <section id="about" className="section-block">
      <div className="site-container">
        <div className="grid gap-10 lg:grid-cols-[0.72fr_1.28fr] lg:gap-20">
          <div className="lg:sticky lg:top-24 lg:self-start">
            <BlurFade inView>
              <p className="eyebrow mb-4">Tentang</p>
              <h2 className="section-title">Lebih dari lima tahun membangun aplikasi bisnis.</h2>
              <p className="mt-8 inline-flex items-center gap-2 text-sm font-medium text-success">
                <CircleCheck className="size-4 shrink-0" aria-hidden="true" />
                {about.freelance_status}
              </p>
            </BlurFade>
          </div>

          <BlurFade inView delay={0.08} className="lg:pt-3">
            <div className="section-copy space-y-4">
              {about.text.split("\n\n").map((paragraph) => (
                <p key={paragraph} className="indent-8">
                  {paragraph}
                </p>
              ))}
            </div>

            <h3 className="mt-10 text-sm font-semibold">Data Diri</h3>
            <dl className="mt-4 border-t border-border">
              {personalDetails.map(({ label, icon: Icon, value, href }) => (
                <div key={label} className="grid gap-1 border-b border-border py-4 sm:grid-cols-[8rem_1fr] sm:gap-8">
                  <dt className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Icon className="size-4 shrink-0" aria-hidden="true" />
                    {label}
                  </dt>
                  <dd className="min-w-0 break-words text-sm font-medium">
                    {href ? (
                      <a href={href} className="focus-ring rounded-sm underline-offset-4 hover:underline">
                        {value}
                      </a>
                    ) : (
                      value
                    )}
                  </dd>
                </div>
              ))}
            </dl>

            <h3 className="mt-10 text-sm font-semibold">Cara Saya Bekerja</h3>
            <ul className="mt-4 grid border-t border-border sm:grid-cols-2 sm:gap-x-8">
              {about.what_i_love.map((item) => {
                const Icon = dataIcons[item.icon]
                return (
                  <li key={item.label} className="flex items-center gap-3 border-b border-border py-4 text-sm font-medium">
                    {Icon ? <Icon className="size-4 shrink-0 text-primary" aria-hidden="true" /> : null}
                    {item.label}
                  </li>
                )
              })}
            </ul>
          </BlurFade>
        </div>
      </div>
    </section>
  )
}
