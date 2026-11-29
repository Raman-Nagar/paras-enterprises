import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ArrowLeft, CheckCircle2, Layers3, ShieldAlert } from "lucide-react";
import {
  getCategoryBySlug,
  getRelatedCategories,
  materialCategories,
  PROVISIONAL_CATALOG_NOTE
} from "@/data/categories";
import { buildPageMetadata } from "@/lib/seo";
import { Container } from "@/components/ui/Container";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { SafeImage } from "@/components/ui/SafeImage";
import { CategoryDetailActions } from "@/components/products/CategoryDetailActions";
import { CategoryCard } from "@/components/products/CategoryCard";

interface CategoryPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return materialCategories.map((cat) => ({ slug: cat.slug }));
}

export async function generateMetadata({
  params
}: CategoryPageProps): Promise<Metadata> {
  const { slug } = await params;
  const category = getCategoryBySlug(slug);
  if (!category) {
    return buildPageMetadata({
      title: "Category Not Found",
      description: "Requested building material category was not found.",
      path: `/products/${slug}`
    });
  }

  return buildPageMetadata({
    title: `${category.title} — Building Materials`,
    description: `${category.tagline} ${category.description}`,
    path: `/products/${category.slug}`,
    keywords: [category.title, ...category.keywords, "Indore Building Materials"],
    image: category.image
  });
}

export default async function CategoryDetailPage({ params }: CategoryPageProps) {
  const { slug } = await params;
  const category = getCategoryBySlug(slug);

  if (!category) {
    notFound();
  }

  const relatedCategories = getRelatedCategories(category);

  return (
    <>
      {/* Category Hero */}
      <section className="border-b border-white/10 bg-[#171B20] py-14 text-white lg:py-20">
        <Container>
          <Breadcrumbs
            theme="dark"
            items={[
              { label: "Home", href: "/" },
              { label: "Products", href: "/products" },
              { label: category.title }
            ]}
          />

          <div className="mt-8 grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <div className="inline-flex items-center gap-3">
                <span className="bg-[#E87532] px-2.5 py-1 text-xs font-bold tracking-[0.14em] text-[#171B20]">
                  {category.number}
                </span>
                <span className="text-xs font-bold tracking-[0.18em] text-white/70 uppercase">
                  {category.group}
                </span>
              </div>

              <h1 className="mt-5 font-[family-name:var(--font-display)] text-4xl font-extrabold leading-[1.05] tracking-[-0.03em] text-white sm:text-5xl">
                {category.title}
              </h1>

              <p className="mt-4 text-lg leading-relaxed text-white/85">
                {category.tagline}
              </p>

              <p className="mt-3 text-sm leading-relaxed text-white/65">
                {category.overview}
              </p>

              <div className="mt-7 flex flex-wrap gap-2">
                {category.keywords.slice(0, 6).map((kw) => (
                  <span
                    key={kw}
                    className="border border-white/15 bg-white/5 px-3 py-1 text-xs text-white/80"
                  >
                    {kw}
                  </span>
                ))}
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative aspect-[16/10] w-full overflow-hidden border border-white/15 bg-[#252C33]">
                <SafeImage
                  src={category.image}
                  alt={category.imageAlt}
                  fill
                  priority
                  sizes="(max-width: 1023px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Main Content + Enquiry Action Sidebar */}
      <section className="border-b border-[#E5E3DE] bg-[#F7F6F2] py-16 lg:py-24">
        <Container>
          <div className="grid items-start gap-10 lg:grid-cols-12">
            <div className="space-y-8 lg:col-span-7">
              {/* Material Examples */}
              <div className="border border-[#E5E3DE] bg-white p-7 sm:p-8">
                <div className="flex items-center gap-2.5">
                  <Layers3 className="h-5 w-5 text-[#E87532]" aria-hidden="true" />
                  <h2 className="font-[family-name:var(--font-display)] text-2xl font-bold text-[#20252B]">
                    Relevant Material Examples
                  </h2>
                </div>
                <p className="mt-2 text-sm text-[#5C636B]">
                  Representative material types commonly requested within this category.
                </p>

                <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                  {category.materialExamples.map((example) => (
                    <li
                      key={example}
                      className="flex items-start gap-3 border border-[#E5E3DE] bg-[#F7F6F2]/70 p-4 text-sm font-medium text-[#20252B]"
                    >
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#E87532]"
                        aria-hidden="true"
                      />
                      <span>{example}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Typical Use Cases */}
              <div className="border border-[#E5E3DE] bg-white p-7 sm:p-8">
                <h2 className="font-[family-name:var(--font-display)] text-2xl font-bold text-[#20252B]">
                  Typical Construction Use Cases
                </h2>
                <ul className="mt-5 divide-y divide-[#E5E3DE]">
                  {category.typicalUseCases.map((useCase, idx) => (
                    <li
                      key={useCase}
                      className="flex items-start gap-4 py-4 first:pt-0 last:pb-0"
                    >
                      <span className="mt-0.5 text-xs font-bold tracking-[0.14em] text-[#B84D12]">
                        0{idx + 1}
                      </span>
                      <span className="text-sm leading-relaxed text-[#20252B]">
                        {useCase}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Provisional Notice */}
              <div className="flex items-start gap-3 border border-[#E5E3DE] bg-white p-5 text-xs leading-relaxed text-[#5C636B]">
                <ShieldAlert
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#E87532]"
                  aria-hidden="true"
                />
                <p>{PROVISIONAL_CATALOG_NOTE}</p>
              </div>

              <div>
                <Link
                  href="/products"
                  className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.08em] text-[#20252B] uppercase transition-colors hover:text-[#E87532]"
                >
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                  <span>Back to All Material Categories</span>
                </Link>
              </div>
            </div>

            <aside className="lg:sticky lg:top-28 lg:col-span-5">
              <CategoryDetailActions category={category} />
            </aside>
          </div>
        </Container>
      </section>

      {/* Related Categories */}
      {relatedCategories.length > 0 && (
        <section className="bg-white py-16 lg:py-24">
          <Container>
            <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <span className="text-[11px] font-bold tracking-[0.18em] text-[#B84D12] uppercase">
                  Complementary Categories
                </span>
                <h2 className="mt-2 font-[family-name:var(--font-display)] text-3xl font-bold text-[#20252B]">
                  Related Material Categories
                </h2>
              </div>
              <Link
                href="/products"
                className="text-xs font-bold tracking-[0.08em] text-[#20252B] uppercase hover:text-[#E87532]"
              >
                View All 10 Categories →
              </Link>
            </div>

            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {relatedCategories.map((rel) => (
                <CategoryCard key={rel.slug} category={rel} />
              ))}
            </div>
          </Container>
        </section>
      )}
    </>
  );
}
