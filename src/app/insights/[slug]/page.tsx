import type { Metadata } from "next";
import dynamic from "next/dynamic";
import { generateArticleSchema, generateBreadcrumbSchema, generateFAQSchema, generatePageMetadata, siteConfig } from "@/lib/seo";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { articlesData, authors } from "@/data/insights-articles";

const MissedCallCalculator = dynamic(
    () => import("@/components/ui/missed-call-calculator").then((m) => m.MissedCallCalculator),
    { loading: () => <div className="min-h-[440px] rounded-2xl border border-border/80 bg-surface-50" /> }
);

function renderArticleMarkdown(rawContent: string): string {
    const inlineFormat = (text: string): string =>
        text
            .replace(/\*\*(.*?)\*\*/g, '<strong class="text-ink-primary font-semibold">$1</strong>')
            .replace(/\*(.*?)\*/g, '<em class="text-ink-secondary">$1</em>')
            .replace(/`([^`]+)`/g, '<code class="px-1.5 py-0.5 rounded-md bg-surface-sunken text-brand-deep font-mono text-sm">$1</code>')
            .replace(/\[([^\]]+)\]\(([^)]+)\)/g, (_m, label: string, href: string) => {
                const isExternal = href.startsWith("http://") || href.startsWith("https://");
                const attrs = isExternal ? ' target="_blank" rel="noopener noreferrer"' : "";
                return `<a href="${href}"${attrs} class="font-medium text-brand-deep hover:text-foreground underline underline-offset-4">${label}</a>`;
            });

    const lines = rawContent.replace(/\r\n/g, "\n").split("\n");
    const out: string[] = [];
    let i = 0;

    while (i < lines.length) {
        const line = lines[i];
        const trimmed = line.trim();

        // Markdown tables
        if (trimmed.startsWith("|") && trimmed.endsWith("|")) {
            const tableRows: string[][] = [];
            while (i < lines.length && lines[i].trim().startsWith("|") && lines[i].trim().endsWith("|")) {
                const cells = lines[i]
                    .trim()
                    .slice(1, -1)
                    .split("|")
                    .map((c) => c.trim());
                tableRows.push(cells);
                i++;
            }
            const isSeparator = (cells: string[]) => cells.every((c) => /^:?-{2,}:?$/.test(c));
            const headerCells = tableRows[0] || [];
            const bodyRows = tableRows.filter((row, idx) => idx > 0 && !isSeparator(row));
            const thead = `<thead><tr class="border-b border-line-subtle bg-surface-sunken">${headerCells
                .map((c) => `<th scope="col" class="px-4 py-3 text-xs font-semibold text-ink-primary">${inlineFormat(c)}</th>`)
                .join("")}</tr></thead>`;
            const tbody = `<tbody class="divide-y divide-line-subtle bg-white">${bodyRows
                .map(
                    (row) =>
                        `<tr>${row
                            .map((c) => `<td class="px-4 py-3 text-xs md:text-sm text-ink-secondary align-top">${inlineFormat(c)}</td>`)
                            .join("")}</tr>`
                )
                .join("")}</tbody>`;
            out.push(`<div class="my-8 overflow-x-auto rounded-xl border border-line-subtle bg-white shadow-2xs"><table class="w-full text-left border-collapse">${thead}${tbody}</table></div>`);
            continue;
        }

        // Unordered list
        if (/^- /.test(trimmed)) {
            const items: string[] = [];
            while (i < lines.length && /^- /.test(lines[i].trim())) {
                items.push(`<li class="mb-2">${inlineFormat(lines[i].trim().slice(2))}</li>`);
                i++;
            }
            out.push(`<ul class="list-disc pl-6 my-5 space-y-1 text-ink-secondary">${items.join("")}</ul>`);
            continue;
        }

        // Ordered list
        if (/^\d+\.\s+/.test(trimmed)) {
            const items: string[] = [];
            while (i < lines.length && /^\d+\.\s+/.test(lines[i].trim())) {
                items.push(`<li class="mb-2">${inlineFormat(lines[i].trim().replace(/^\d+\.\s+/, ""))}</li>`);
                i++;
            }
            out.push(`<ol class="list-decimal pl-6 my-5 space-y-1 text-ink-secondary">${items.join("")}</ol>`);
            continue;
        }

        // Headings, blockquote, hr, paragraphs
        if (trimmed.startsWith("### ")) {
            out.push(`<h3 class="text-xl md:text-2xl font-display font-semibold mt-8 mb-3 text-ink-primary">${inlineFormat(trimmed.slice(4))}</h3>`);
        } else if (trimmed.startsWith("## ")) {
            out.push(`<h2 class="text-2xl md:text-3xl font-display font-semibold mt-12 mb-4 text-ink-primary">${inlineFormat(trimmed.slice(3))}</h2>`);
        } else if (trimmed.startsWith("> ")) {
            out.push(`<blockquote class="my-6 rounded-xl border-l-4 border-brand bg-surface-sunken px-5 py-4 text-sm text-ink-primary">${inlineFormat(trimmed.slice(2))}</blockquote>`);
        } else if (trimmed === "---") {
            out.push(`<hr class="my-8 border-line-subtle" />`);
        } else if (trimmed.length > 0) {
            out.push(`<p class="mb-5 leading-relaxed text-ink-secondary">${inlineFormat(trimmed)}</p>`);
        }
        i++;
    }

    return out.join("\n");
}

function extractFaqsFromContent(content: string): { question: string; answer: string }[] {
    const normalized = content.replace(/\\n/g, '\n').replace(/\\r/g, '').replace(/\r\n/g, '\n');
    const parts = normalized.split(/## Frequently Asked Questions/i);
    if (parts.length < 2) return [];

    const afterFaq = parts[1];
    const endMatch = afterFaq.match(/\n## (?!#)/);
    const faqSection = endMatch ? afterFaq.slice(0, endMatch.index) : afterFaq;

    const qParts = faqSection.split(/\n### /);
    const faqs: { question: string; answer: string }[] = [];

    for (let i = 1; i < qParts.length; i++) {
        const item = qParts[i];
        const firstLineEnd = item.indexOf('\n');
        if (firstLineEnd === -1) continue;
        const question = item.slice(0, firstLineEnd).trim();
        const rawAnswer = item.slice(firstLineEnd).trim();

        const cleanAnswer = rawAnswer
            .split(/\n---\n/)[0]
            .split(/\n\*[^*]+\*\s*$/)[0]
            .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
            .replace(/[*_`#]/g, '')
            .trim();

        if (question && cleanAnswer) {
            faqs.push({ question, answer: cleanAnswer });
        }
    }
    return faqs;
}

export function generateStaticParams() {
    return Object.keys(articlesData).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
    const resolvedParams = await params;
    const article = articlesData[resolvedParams.slug];

    if (!article) return { title: 'Not Found' };

    const author = authors[article.authorKey] || authors["jazib"];
    const base = generatePageMetadata(`/insights/${resolvedParams.slug}`, {
        title: article.metaTitle || article.title,
        description: article.description,
    });

    const canonical = article.canonicalUrl
        ? (article.canonicalUrl.startsWith("http") ? article.canonicalUrl : `${siteConfig.domain}${article.canonicalUrl}`)
        : undefined;

    return {
        ...base,
        ...(canonical && {
            alternates: {
                ...base.alternates,
                canonical,
            },
        }),
        ...(article.noindex && {
            robots: {
                index: false,
                follow: true,
            },
        }),
        openGraph: {
            ...base.openGraph,
            type: "article",
            publishedTime: article.date,
            modifiedTime: article.dateModified,
            authors: [author.name],
        },
    };
}

export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
    const resolvedParams = await params;
    const article = articlesData[resolvedParams.slug];

    if (!article) {
        notFound();
    }

    const author = authors[article.authorKey] || authors["jazib"];
    const reviewer = article.reviewerKey ? authors[article.reviewerKey] : authors["ahsan"];
    const url = `${siteConfig.domain}/insights/${resolvedParams.slug}`;

    const breadcrumbSchema = generateBreadcrumbSchema([
        { name: "Home", url: siteConfig.domain },
        { name: "Insights", url: `${siteConfig.domain}/insights` },
        { name: article.title, url },
    ]);

    const wordCount = article.content.split(/\s+/).filter(Boolean).length;
    const keywords = article.relatedServices.map((s) => s.label);

    const articleSchema = generateArticleSchema({
        headline: article.title,
        description: article.description,
        image: `${siteConfig.domain}/api/og?title=${encodeURIComponent(article.title)}`,
        datePublished: article.date,
        dateModified: article.dateModified,
        author: { name: author.name, url: author.url, jobTitle: author.role },
        url,
        wordCount,
        articleSection: "Engineering Insights",
        keywords,
    });

    const extractedFaqs = extractFaqsFromContent(article.content);
    const faqSchema = extractedFaqs.length > 0 ? generateFAQSchema(extractedFaqs) : null;

    return (
        <>
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
            {faqSchema && (
                <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
            )}

            <main id="main" className="pb-24 pt-5 md:pt-7">
                <article className="mx-auto w-full max-w-reading px-4 md:px-8">
                    <Link href="/insights" className="mb-10 inline-flex items-center font-mono text-caption text-accent hover:text-accent-hover transition-colors">
                        <ArrowLeft className="w-4 h-4 mr-2" /> Back to Insights
                    </Link>

                    <header className="mb-12">
                        <h1 className="font-display text-display-md md:text-display-lg text-ink-primary mb-6">
                            {article.title}
                        </h1>
                        <div className="flex flex-wrap items-center gap-4 font-mono text-caption text-ink-tertiary border-b border-line-subtle pb-8">
                            <time dateTime={article.date}>Published: {new Date(article.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</time>
                            {article.dateModified && (
                                <>
                                    <span className="w-1 h-1 rounded-full bg-ink-tertiary/50" />
                                    <time dateTime={article.dateModified} className="text-accent font-semibold">
                                        Last Updated: {new Date(article.dateModified).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                                    </time>
                                </>
                            )}
                            <span className="w-1 h-1 rounded-full bg-ink-tertiary/50" />
                            <span>{article.readTime}</span>
                            <span className="w-1 h-1 rounded-full bg-ink-tertiary/50" />
                            <Link href={author.url} className="hover:text-accent transition-colors font-semibold">
                                By {author.name}
                            </Link>
                            {reviewer && reviewer.name !== author.name && (
                                <>
                                    <span className="w-1 h-1 rounded-full bg-ink-tertiary/50" />
                                    <span>Reviewed by {reviewer.name}</span>
                                </>
                            )}
                            {article.lastReviewedLabel && (
                                <>
                                    <span className="w-1 h-1 rounded-full bg-ink-tertiary/50" />
                                    <span>Last reviewed: {article.lastReviewedLabel}</span>
                                </>
                            )}
                        </div>
                    </header>

                    {article.openingAnswer && (
                        <section className="mb-8 rounded-2xl border border-brand/25 bg-brand/5 p-6 text-foreground">
                            <h2 className="font-display text-xl font-bold text-foreground">
                                {article.openingAnswer.heading}
                            </h2>
                            <p className="mt-2.5 text-sm leading-relaxed text-foreground/80">
                                {article.openingAnswer.summary}
                            </p>
                            <div className="mt-4 flex flex-wrap items-center gap-3">
                                <Link
                                    href={article.openingAnswer.ctaHref}
                                    className="inline-flex items-center justify-center rounded-lg bg-brand px-4 py-2.5 text-xs font-semibold text-white shadow-xs transition hover:bg-brand-deep"
                                >
                                    {article.openingAnswer.ctaLabel}
                                    <ArrowRight className="ml-1.5 h-3.5 w-3.5" />
                                </Link>
                                {article.openingAnswer.secondaryHref && article.openingAnswer.secondaryLabel && (
                                    <Link
                                        href={article.openingAnswer.secondaryHref}
                                        className="inline-flex items-center justify-center rounded-lg border border-border/80 bg-white px-4 py-2.5 text-xs font-semibold text-foreground transition hover:bg-surface-100"
                                    >
                                        {article.openingAnswer.secondaryLabel}
                                    </Link>
                                )}
                            </div>
                        </section>
                    )}

                    {article.isUpdating && (
                        <div className="mb-10 rounded-2xl border border-amber-200 bg-amber-50 p-6 text-foreground">
                            <div className="flex items-center gap-2 font-semibold text-amber-800">
                                <span className="inline-block h-2.5 w-2.5 rounded-full bg-amber-500" />
                                Telephony Benchmark Audit in Progress
                            </div>
                            <p className="mt-2 text-sm text-foreground/80 leading-relaxed">
                                This research paper is currently being updated with newly audited call telemetry across our customer base. Check back soon for the revised and independently referenced benchmark data.
                            </p>
                        </div>
                    )}

                    <div className="mb-12 flex items-start gap-4 rounded-lg border border-line-subtle bg-surface-sunken p-4">
                        <div className="h-12 w-12 shrink-0 rounded-lg bg-accent-soft flex items-center justify-center text-accent font-display font-semibold text-lg">
                            {author.name.charAt(0)}
                        </div>
                        <div>
                            <Link href={author.url} className="text-ink-primary font-display font-semibold text-sm hover:text-accent transition-colors">
                                {author.name}
                            </Link>
                            <div className="text-accent font-mono text-xs mb-1">{author.role}</div>
                            <p className="text-ink-secondary text-xs leading-relaxed">{author.bio}</p>
                        </div>
                    </div>

                    <div
                        className="prose prose-slate max-w-none prose-headings:font-display prose-a:text-brand-deep hover:prose-a:text-foreground prose-p:text-ink-secondary prose-li:text-ink-secondary"
                        dangerouslySetInnerHTML={{
                            __html: renderArticleMarkdown(article.content),
                        }}
                    />

                    {article.showCalculator && (
                        <section className="my-12 min-h-[440px] [contain:layout]">
                            <div className="mb-4">
                                <p className="font-mono text-xs font-medium uppercase tracking-[0.12em] text-brand-deep">
                                    Interactive Revenue Leak Modeler
                                </p>
                                <h2 className="mt-1 font-display text-2xl font-semibold text-ink-primary">
                                    Calculate Your Monthly Missed-Call Revenue Leak
                                </h2>
                            </div>
                            <MissedCallCalculator defaultBookingUrl="/contact" />
                        </section>
                    )}

                    {/* Free AI Automation Audit CTA Box */}
                    <div className="my-14 overflow-hidden rounded-2xl border border-brand/40 bg-surface-50 p-8 shadow-sm md:p-10">
                        <div className="max-w-2xl">
                            <p className="font-mono text-xs font-medium uppercase tracking-[0.12em] text-brand-deep">
                                Free Telephony &amp; Lead Recovery Audit
                            </p>
                            <h3 className="mt-3 font-display text-2xl font-semibold text-foreground md:text-3xl">
                                Discover how many leads you&apos;re currently losing from missed calls
                            </h3>
                            <p className="mt-3 text-base leading-relaxed text-foreground/80">
                                Over 80% of after-hours callers hang up when they reach voicemail. Book a free 20-minute AI automation audit and we will inspect your intake workflow, calculate your uncaptured call revenue, and demonstrate how our AI receptionist answers and books clients 24/7.
                            </p>
                            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
                                <Link
                                    href="/contact"
                                    className="inline-flex items-center justify-center gap-2 rounded-lg bg-brand px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition hover:bg-brand-deep"
                                >
                                    Book a free AI automation audit
                                    <ArrowRight className="h-4 w-4" />
                                </Link>
                                <Link
                                    href="/try-voice-agent"
                                    className="inline-flex items-center justify-center rounded-lg border border-border/80 bg-white px-5 py-3.5 text-sm font-semibold text-foreground transition hover:bg-surface-200"
                                >
                                    Test live voice agent
                                </Link>
                            </div>
                        </div>
                    </div>

                    {article.relatedServices.length > 0 && (
                        <div className="mt-16 pt-8 border-t border-line-subtle">
                            <h3 className="text-lg font-display font-semibold text-ink-primary mb-4">Related Services</h3>
                            <div className="flex flex-wrap gap-3">
                                {article.relatedServices.map((s) => (
                                    <Link
                                        key={s.href}
                                        href={s.href}
                                        className="px-4 py-2 rounded-xl border border-accent/35 bg-accent-soft text-accent font-mono text-sm hover:bg-accent/15 transition-colors"
                                    >
                                        {s.label} →
                                    </Link>
                                ))}
                            </div>
                        </div>
                    )}

                    {article.relatedSlugs.length > 0 && (
                        <div className="mt-12 pt-8 border-t border-line-subtle">
                            <h3 className="text-lg font-display font-semibold text-ink-primary mb-4">Related Articles</h3>
                            <div className="space-y-4">
                                {article.relatedSlugs.map((slug) => {
                                    const related = articlesData[slug];
                                    if (!related) return null;
                                    return (
                                        <Link
                                            key={slug}
                                            href={`/insights/${slug}`}
                                            className="block p-4 rounded-lg border border-line-subtle bg-surface-sunken hover:border-accent/45 transition-colors"
                                        >
                                            <div className="text-ink-primary font-display font-semibold mb-1">{related.title}</div>
                                            <div className="text-ink-secondary text-sm">{related.description}</div>
                                        </Link>
                                    );
                                })}
                            </div>
                        </div>
                    )}

                    <div className="mt-12 pt-8 border-t border-line-subtle font-mono text-caption text-ink-tertiary">
                        Last updated: {new Date(article.dateModified).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
                    </div>
                </article>
            </main>
        </>
    );
}
