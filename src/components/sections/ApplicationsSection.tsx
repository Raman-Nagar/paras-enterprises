import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SafeImage } from "@/components/ui/SafeImage";
import { Reveal } from "@/components/ui/Reveal";
import { projectApplications } from "@/data/products";

export function ApplicationsSection() {
  return (
    <section className="border-b border-[#E5E3DE] bg-[#F7F6F2] py-20 lg:py-28">
      <Container>
        <SectionHeading
          eyebrow="Project Applications"
          title="Solutions for Every Scale of Construction."
          description="Illustrative application segments designed to help property owners, contractors, and procurement teams match material categories to project scale."
        />

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {projectApplications.map((app, index) => (
            <Reveal key={app.id} delay={index * 0.06} className="flex">
              <article className="group flex w-full flex-col border border-[#E5E3DE] bg-white">
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#252C33]">
                  <SafeImage
                    src={app.image}
                    alt={app.imageAlt}
                    fill
                    sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 25vw"
                    className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                  />
                  <div
                    className="absolute inset-0 bg-gradient-to-t from-[#171B20]/70 via-transparent to-transparent"
                    aria-hidden="true"
                  />
                  <span className="absolute top-3.5 left-3.5 bg-[#171B20]/85 px-2.5 py-1 text-[10px] font-bold tracking-[0.16em] text-[#E87532]">
                    {app.number}
                  </span>
                </div>

                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <h3 className="font-[family-name:var(--font-display)] text-lg font-bold text-[#20252B]">
                      {app.title}
                    </h3>
                    <p className="mt-1 text-xs font-semibold text-[#B84D12]">
                      {app.subtitle}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-[#5C636B]">
                      {app.description}
                    </p>
                  </div>

                  <ul className="mt-5 flex flex-wrap gap-1.5 border-t border-[#E5E3DE] pt-4">
                    {app.typicalMaterials.map((mat) => (
                      <li
                        key={mat}
                        className="border border-[#E5E3DE] bg-[#F7F6F2] px-2 py-1 text-[10px] font-semibold text-[#5C636B]"
                      >
                        {mat}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
