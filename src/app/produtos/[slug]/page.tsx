import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Section } from "@/components/ui/Section";
import { Heading } from "@/components/ui/Heading";
import { Badge } from "@/components/ui/Badge";
import { Breadcrumb } from "@/components/shared/Breadcrumb";
import { OptimizedImage } from "@/components/ui/OptimizedImage";
import { ProductDetailActions } from "@/features/catalog/presentation/components/ProductDetailActions";
import { RelatedProducts } from "@/features/catalog/presentation/components/RelatedProducts";
import { TrackProductView } from "@/features/catalog/presentation/components/TrackProductView";
import { getProductBySlug } from "@/features/catalog/infrastructure/container";
import { PRODUCTS } from "@/features/catalog/infrastructure/data/products.data";
import { getCategoryBySlug } from "@/features/catalog/domain/entities/product-category";
import { formatPriceBRL } from "@/lib/format";
import { productJsonLd, breadcrumbJsonLd } from "@/lib/seo";

interface ProdutoPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return PRODUCTS.map((product) => ({ slug: product.slug }));
}

// O catálogo hoje é local/estático — um slug fora dessa lista é sempre um
// 404 real. Se o catálogo passar a vir de uma API/CMS (produtos podem ser
// criados fora do build), remova esta linha para permitir renderização sob
// demanda de slugs novos.
export const dynamicParams = false;

export async function generateMetadata({ params }: ProdutoPageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = await getProductBySlug.execute(slug);
  if (!product) return {};

  return {
    title: product.name,
    description: product.shortDescription,
    alternates: { canonical: `/produtos/${product.slug}` },
    openGraph: { title: product.name, description: product.shortDescription },
  };
}

export default async function ProdutoPage({ params }: ProdutoPageProps) {
  const { slug } = await params;
  const product = await getProductBySlug.execute(slug);
  if (!product) notFound();

  const category = getCategoryBySlug(product.categorySlug);
  const relatedProducts = (
    await Promise.all((product.relatedSlugs ?? []).map((relatedSlug) => getProductBySlug.execute(relatedSlug)))
  ).filter((related): related is NonNullable<typeof related> => Boolean(related));

  const breadcrumbItems = [
    { label: "Início", href: "/" },
    { label: "Produtos", href: "/#produtos" },
    ...(category ? [{ label: category.name, href: `/?categoria=${category.slug}#produtos` }] : []),
    { label: product.name },
  ];

  return (
    <>
      <TrackProductView slug={product.slug} category={product.categorySlug} hasPrice={product.priceInBRL !== undefined} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(productJsonLd(product)) }} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            breadcrumbJsonLd(breadcrumbItems.map((item) => ({ label: item.label, href: item.href ?? `/produtos/${product.slug}` }))),
          ),
        }}
      />

      <Section padding="lg">
        <Breadcrumb items={breadcrumbItems} />

        <div className="mt-6 grid grid-cols-1 lg:grid-cols-2 gap-10">
          <div className="relative aspect-square w-full rounded-2xl overflow-hidden bg-primary/5">
            <OptimizedImage
              src={product.imageUrl}
              alt={product.name}
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              containerClassName="w-full h-full"
              className="object-cover"
            />
            {product.badge && (
              <span className="absolute top-4 right-4 bg-secondary text-white text-xs font-bold uppercase tracking-wide px-3 py-1.5 rounded-full shadow-sm">
                {product.badge}
              </span>
            )}
          </div>

          <div className="flex flex-col gap-4">
            {category && <Badge variant="tertiary">{category.name}</Badge>}
            <Heading as="h1" size="xl" className="text-primary">
              {product.name}
            </Heading>
            <p className="text-stone-600 leading-relaxed">{product.description}</p>

            <p className="text-2xl font-bold text-primary">
              {product.priceInBRL !== undefined ? (
                <>
                  {formatPriceBRL(product.priceInBRL)}
                  {product.priceUnit && <span className="text-sm font-normal text-stone-400"> /{product.priceUnit}</span>}
                </>
              ) : (
                <span className="text-lg text-stone-500 font-medium">Consulte o preço com a nossa equipe</span>
              )}
            </p>

            {product.availability === "sob-encomenda" && (
              <p className="text-sm text-stone-500">Produto sob encomenda — combine o prazo com a nossa equipe.</p>
            )}

            {product.highlights.length > 0 && (
              <ul className="flex flex-col gap-2">
                {product.highlights.map((highlight) => (
                  <li key={highlight} className="flex items-start gap-2 text-sm text-stone-600">
                    <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-secondary shrink-0" />
                    {highlight}
                  </li>
                ))}
              </ul>
            )}

            <ProductDetailActions product={product} />
          </div>
        </div>
      </Section>

      {relatedProducts.length > 0 && (
        <Section variant="surface" padding="lg">
          <RelatedProducts products={relatedProducts} />
        </Section>
      )}
    </>
  );
}
