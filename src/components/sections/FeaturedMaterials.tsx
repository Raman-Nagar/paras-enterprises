import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SafeImage } from "@/components/ui/SafeImage";
import { Reveal } from "@/components/ui/Reveal";
import { featuredMaterials } from "@/data/products";

export function FeaturedMaterials() {
  return (
    <section className="border-b border-[#E5E3DE] bg-white py-20 lg:py-28">
      <Container>
        <SectionHeading
          eyebrow="Featured Showcase"
          title="Key Material Selections for Modern Builds."
          description="Illustrative material areas highlighted for quick enquiry. All displayed selections and specifications require confirmation with Paras Enterprises."
        />

        <div className="mt-12 grid gap-6 lg:grid-cols-12">
          {featuredMaterials.map((item, index) => {
            const isLarge = index === 0 || index === 3;
            return (
              <Reveal
                key={item.id}
                delay={index * 0.06}
                className={isLarge ? "lg:col-span-7" : "lg:col-span-5"}
              >
                <article className="group relative flex h-full min-h-[340px] flex-col justify-end overflow-hidden border border-[#E5E3DE] bg-[#171B20] text-white">
                  <SafeImage
                    src={item.image}
                    alt={item.imageAlt}
                    fill
                    sizes={isLarge ? "(max-width: 1023px) 100vw, 58vw" : "(max-width: 1023px) 100vw, 42vw"}
                    className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                  />
                  <div
                    className="absolute inset-0 bg-gradient-to-t from-[#171B20] via-[#171B20]/65 to-[#171B20]/20"
                    aria-hidden="true"
                  />

                  <div className="relative z-10 p-7 sm:p-8">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="inline-block border border-white/20 bg-[#171B20]/85 px-2.5 py-1 text-[10px] font-bold tracking-[0.16em] text-[#E87532] uppercase">
                        {item.categoryLabel}
                      </span>
                      <span className="inline-block border border-white/15 bg-white/10 px-2.5 py-1 text-[10px] font-semibold tracking-[0.12em] text-white/85 uppercase">
                        {item.statusLabel}
                      </span>
                    </div>

                    <h3 className="mt-4 font-[family-name:var(--font-display)] text-2xl font-bold leading-tight text-white">
                      {item.title}
                    </h3>

                    <p className="mt-2.5 max-w-lg text-sm leading-relaxed text-white/80">
                      {item.description}
                    </p>

                    <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-white/15 pt-4">
                      <Link
                        href={`/contact?category=${encodeURIComponent(item.categorySlug)}`}
                        className="inline-flex min-h-10 items-center gap-2 bg-[#E87532] px-5 py-2 text-xs font-bold tracking-[0.08em] text-[#171B20] uppercase transition-colors hover:bg-[#F08647]"
                      >
                        <span>Enquire Now</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </Link>

                      <Link
                        href={`/products/${item.categorySlug}`}
                        className="text-xs font-semibold tracking-[0.06em] text-white/80 underline-offset-4 hover:text-white hover:underline"
                      >
                        View Category Details
                      </Link>
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>

        <p className="mt-6 text-xs text-[#5C636B]">
          Note: Displayed material categories and stock photography are illustrative preview selections subject to owner verification prior to launch.
        </p>
      </Container>
    </section>
  );
}
