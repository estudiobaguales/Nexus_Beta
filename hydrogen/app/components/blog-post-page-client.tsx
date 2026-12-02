"use client"

import type { ReactNode } from "react"
import Image from "@/components/ui/image"
import { Clock } from "lucide-react"
import { SiteShell } from "@/components/site-shell"
import { Breadcrumbs } from "@/components/breadcrumbs"
import Link from "@/components/ui/link"
import type { BlogPost, BlogBlock, BlogInline } from "@/lib/blog-data"

function Inline({ parts }: { parts: BlogInline[] }) {
  return (
    <>
      {parts.map((part, i) => {
        if (typeof part === "string") return part
        let node: ReactNode = part.text
        if (part.italic) node = <em>{node}</em>
        if (part.bold) node = <strong className="font-semibold text-foreground">{node}</strong>
        if (part.href) {
          node = (
            <Link href={part.href} className="text-foreground underline underline-offset-4 decoration-accent hover:text-accent transition-colors duration-300">
              {node}
            </Link>
          )
        }
        return <span key={i}>{node}</span>
      })}
    </>
  )
}

/** Cuerpo del articulo: H2/H3, parrafos y listas en el orden del documento. */
function ArticleBody({ blocks }: { blocks: BlogBlock[] }) {
  return (
    <div className="text-body-lg text-muted-foreground space-y-5">
      {blocks.map((block, i) => {
        switch (block.type) {
          case "h2":
            return (
              <h2 key={i} className="pt-6 text-2xl lg:text-3xl font-semibold tracking-[-0.02em] text-foreground leading-tight">
                {block.text}
              </h2>
            )
          case "h3":
            return (
              <h3 key={i} className="pt-2 text-lg lg:text-xl font-semibold tracking-[-0.01em] text-foreground leading-snug">
                {block.text}
              </h3>
            )
          case "ul":
            return (
              <ul key={i} className="list-disc pl-5 space-y-2 marker:text-accent">
                {block.items.map((item, j) => (
                  <li key={j}>
                    <Inline parts={item} />
                  </li>
                ))}
              </ul>
            )
          default:
            return (
              <p key={i}>
                <Inline parts={block.content} />
              </p>
            )
        }
      })}
    </div>
  )
}

export function BlogPostPageClient({ post }: { post: BlogPost }) {
  return (
    <SiteShell>
      <article className="py-16 lg:py-20">
        <div className="mx-auto max-w-[820px] px-6 lg:px-10">
          <Breadcrumbs
            items={[
              { label: "Inicio", href: "/" },
              { label: "Blog", href: "/blog" },
              { label: post.title, href: `/blog/${post.slug}` },
            ]}
          />

          <div className="flex items-center gap-3 mb-4">
            <span className="text-eyebrow tracking-[0.1em] uppercase text-accent font-medium">{post.category}</span>
            <span className="w-1 h-1 rounded-full bg-border" />
            <span className="text-caption text-muted-foreground">{post.date}</span>
            <span className="w-1 h-1 rounded-full bg-border" />
            <div className="flex items-center gap-1.5 text-caption text-muted-foreground">
              <Clock className="w-3.5 h-3.5" strokeWidth={1.5} />
              {post.readTime}
            </div>
          </div>

          <h1 className="text-[clamp(1.75rem,4vw,3rem)] font-semibold tracking-[-0.03em] text-foreground leading-[1.1]">
            {post.title}
          </h1>

          <div className="relative aspect-[16/9] overflow-hidden rounded-2xl bg-secondary mt-8 mb-10">
            <Image src={post.image} alt={post.title} fill priority sizes="(max-width: 820px) 100vw, 820px" className="object-cover" />
          </div>

          <ArticleBody blocks={post.content} />
        </div>
      </article>
    </SiteShell>
  )
}
