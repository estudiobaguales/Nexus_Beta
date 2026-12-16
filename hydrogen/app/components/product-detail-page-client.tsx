"use client"

import { useState } from "react"
import Image from "@/components/ui/image"
import { ShoppingBag } from "lucide-react"
import type { Product } from "@/lib/shopify/types"
import { useCart } from "@/components/cart/cart-context"
import { SiteShell } from "@/components/site-shell"
import { Section } from "@/components/ui/section"
import { Button } from "@/components/ui/button"
import { QuantityInput } from "@/components/ui/quantity-input"
import { Breadcrumbs } from "@/components/breadcrumbs"
import { ProductInfo } from "@/components/sections/product-info"
import { RelatedArticles } from "@/components/sections/related-articles"
import { RelatedProducts } from "@/components/sections/related-products"
import { getFirstAvailableVariant } from "@/lib/shopify/utils"
import { PRODUCT_LABEL } from "@/lib/site-config"

export function ProductDetailPageClient({
  product,
  relatedProducts = [],
}: {
  product: Product
  relatedProducts?: Product[]
}) {
  const [activeImage, setActiveImage] = useState(0)
  const [quantity, setQuantity] = useState(1)
  const { addItem, isLoading } = useCart()
  const images = product.images.edges.map((edge) => edge.node)
  const price = parseFloat(product.priceRange.minVariantPrice.amount)
  const currentImage = images[activeImage]
  const availableVariant = getFirstAvailableVariant(product)

  // Stock real de Shopify. Viene null/undefined si la tienda no lleva inventario
  // con seguimiento; en ese caso no se impone tope local.
  const stock = availableVariant?.quantityAvailable ?? null

  return (
    <SiteShell>
      <Section spacing="compact">
        <Breadcrumbs
          items={[
            { label: "Inicio", href: "/" },
            { label: "Tienda", href: "/productos" },
            { label: product.title, href: `/productos/${product.handle}` },
          ]}
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16">
          <div>
            <div className="relative aspect-square overflow-hidden rounded-2xl bg-secondary mb-4">
              {currentImage && (
                <Image
                  src={currentImage.url}
                  alt={currentImage.altText || product.title}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              )}
            </div>
            {images.length > 1 && (
              <div className="flex gap-3">
                {images.map((image, i) => (
                  <button
                    key={image.url + i}
                    onClick={() => setActiveImage(i)}
                    aria-label={`Ver imagen ${i + 1} de ${product.title}`}
                    aria-pressed={activeImage === i}
                    className={`relative w-16 h-16 rounded-xl overflow-hidden bg-secondary border-2 transition-colors ${
                      activeImage === i ? "border-accent" : "border-transparent"
                    }`}
                  >
                    <Image
                      src={image.url}
                      alt={image.altText || product.title}
                      fill
                      sizes="64px"
                      className="object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="flex flex-col">
            {(PRODUCT_LABEL ?? product.productType) && (
              <span className="text-eyebrow tracking-[0.1em] uppercase text-accent font-medium mb-3">
                {PRODUCT_LABEL ?? product.productType}
              </span>
            )}
            <h1 className="text-subsection font-semibold tracking-[-0.03em] text-foreground">
              {product.title}
            </h1>
            {product.info?.shortDescription && (
              <p
                lang="es"
                className="mt-4 max-w-[65ch] text-body text-muted-foreground text-justify hyphens-auto"
              >
                {product.info.shortDescription}
              </p>
            )}
            <p className="mt-4 text-xl font-semibold text-foreground tabular-nums">
              ${price.toLocaleString("es-CL")}
            </p>
            {/* Con ficha cargada (metafields), la descripcion breve va bajo el H1 y el
                resto en <ProductInfo>; la descripcion nativa queda solo como respaldo
                para los productos que todavia no tienen ficha.
                descriptionHtml viene del admin de Shopify (contenido del comercio, no de
                usuarios). Trae H2/H3 y listas, asi que se estiliza aqui con los tokens;
                el unico H1 de la pagina sigue siendo el titulo del producto. */}
            {product.info ? null : product.descriptionHtml ? (
              <div
                className="mt-6 text-body text-muted-foreground max-w-md [&_h2]:mt-8 [&_h2]:mb-3 [&_h2]:text-body-lg [&_h2]:font-semibold [&_h2]:text-foreground [&_h3]:mt-5 [&_h3]:mb-2 [&_h3]:text-body [&_h3]:font-semibold [&_h3]:text-foreground [&_p]:mb-4 [&_ul]:list-disc [&_ul]:pl-5 [&_ul]:space-y-1.5 [&_strong]:font-semibold [&_strong]:text-foreground"
                dangerouslySetInnerHTML={{ __html: product.descriptionHtml }}
              />
            ) : (
              <p className="mt-6 text-body text-muted-foreground max-w-md">
                {product.description}
              </p>
            )}

            {availableVariant ? (
              <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-end">
                <QuantityInput
                  value={quantity}
                  onChange={setQuantity}
                  max={stock}
                  disabled={isLoading}
                />
                <Button
                  onClick={() => addItem(availableVariant, product, quantity)}
                  disabled={isLoading}
                  className="w-full sm:w-auto"
                >
                  <ShoppingBag className="w-4 h-4" strokeWidth={2} />
                  {isLoading
                    ? "Agregando..."
                    : quantity === 1
                      ? "Agregar al carrito"
                      : `Agregar ${quantity} al carrito`}
                </Button>
              </div>
            ) : (
              <div className="mt-8">
                <Button disabled className="w-full sm:w-auto">
                  <ShoppingBag className="w-4 h-4" strokeWidth={2} />
                  Agotado
                </Button>
                <p className="mt-3 text-caption text-muted-foreground">
                  Este producto no tiene stock disponible por ahora.
                </p>
              </div>
            )}
          </div>
        </div>
      </Section>

      <ProductInfo info={product.info} />
      <RelatedArticles productHandle={product.handle} productType={product.productType} />
      <RelatedProducts products={relatedProducts} />
    </SiteShell>
  )
}
