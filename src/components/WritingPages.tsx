import { useState, type ReactNode } from 'react'
import { useLanguage } from '../language/LanguageProvider'
import type { ArticleBlock } from '../content'
import { readingTimeMinutes } from '../content/readingTime'
import { ArrowIcon } from './Icons'
import { ImageLightbox, type ImagePreview } from './ImageLightbox'
import { NewTabHint } from './NewTabHint'
import { PageHero } from './PageHero'
import { WritingSection } from './WritingSection'

const INLINE_TOKEN = /(\*\*[^*]+\*\*|\[[^\]]+\]\([^)]+\)|\[\d+\])/g

function renderInline(text: string, newTabLabel?: string): ReactNode[] {
  const nodes: ReactNode[] = []
  let match: RegExpExecArray | null
  let cursor = 0
  INLINE_TOKEN.lastIndex = 0
  while ((match = INLINE_TOKEN.exec(text))) {
    if (match.index > cursor) nodes.push(text.slice(cursor, match.index))
    const token = match[0]
    const key = nodes.length
    if (token.startsWith('**')) {
      nodes.push(<strong key={key}>{token.slice(2, -2)}</strong>)
    } else if (token.startsWith('[') && !token.includes('](')) {
      nodes.push(
        <a href={`#ref-${token.slice(1, -1)}`} key={key}>
          {token}
        </a>,
      )
    } else {
      const opening = token.indexOf('](')
      const href = token.slice(opening + 2, -1)
      // Only an http(s) address leaves the site. A site-relative link stays in
      // the tab and goes through the client router, so it gets no new-tab
      // warning and no `target`: the reader follows it like the "More insights"
      // links beside the article.
      const leavesSite = /^https?:\/\//i.test(href) || href.startsWith('//')
      nodes.push(
        <a
          href={href}
          key={key}
          rel={leavesSite ? 'noreferrer' : undefined}
          target={leavesSite ? '_blank' : undefined}
        >
          {token.slice(1, opening)}
          {leavesSite && newTabLabel ? <NewTabHint label={newTabLabel} /> : null}
        </a>,
      )
    }
    cursor = match.index + token.length
  }
  if (cursor < text.length) nodes.push(text.slice(cursor))
  return nodes
}

function ArticleBlocks({
  blocks,
  galleryLabel,
  newTabLabel,
  onZoom,
  zoomLabel,
}: {
  blocks: ArticleBlock[]
  galleryLabel: string
  newTabLabel?: string
  onZoom: (image: ImagePreview) => void
  zoomLabel: string
}) {
  return (
    <>
      {blocks.map((block, index) => {
        switch (block.type) {
          case 'paragraph':
            return <p key={index}>{renderInline(block.text, newTabLabel)}</p>
          case 'heading':
            return block.level === 2 ? (
              <h2 key={index}>{renderInline(block.text, newTabLabel)}</h2>
            ) : (
              <h3 key={index}>{renderInline(block.text, newTabLabel)}</h3>
            )
          case 'list': {
            const items = block.items.map((item, itemIndex) =>
              typeof item === 'string' ? (
                <li key={itemIndex}>{renderInline(item, newTabLabel)}</li>
              ) : (
                <li id={item.id} key={itemIndex}>
                  {renderInline(item.text, newTabLabel)}
                </li>
              ),
            )
            return block.ordered ? <ol key={index}>{items}</ol> : <ul key={index}>{items}</ul>
          }
          case 'figure':
            return (
              <figure className="article-figure" key={index}>
                <button
                  aria-label={`${zoomLabel} — ${block.alt}`}
                  className="figure-zoom"
                  onClick={() => onZoom({ alt: block.alt, caption: block.caption, src: block.image })}
                  type="button"
                >
                  <img alt={block.alt} loading="lazy" src={block.image} />
                </button>
                {block.caption ? (
                  <figcaption>{renderInline(block.caption, newTabLabel)}</figcaption>
                ) : null}
              </figure>
            )
          // The strip scrolls horizontally, so it is a focusable region: a
          // keyboard user tabs to it and scrolls the row with the arrow keys,
          // then tabs through the zoom buttons inside it.
          case 'gallery':
            return (
              <figure className="article-figure article-gallery" key={index}>
                <ul aria-label={galleryLabel} className="article-gallery__track" tabIndex={0}>
                  {block.images.map((image, imageIndex) => (
                    <li key={imageIndex}>
                      <button
                        aria-label={`${zoomLabel} — ${image.alt}`}
                        className="figure-zoom"
                        onClick={() =>
                          onZoom({ alt: image.alt, caption: block.caption, src: image.image })
                        }
                        type="button"
                      >
                        <img alt={image.alt} loading="lazy" src={image.image} />
                      </button>
                    </li>
                  ))}
                </ul>
                {block.caption ? (
                  <figcaption>{renderInline(block.caption, newTabLabel)}</figcaption>
                ) : null}
              </figure>
            )
        }
      })}
    </>
  )
}

export function WritingPage() {
  const { content } = useLanguage()
  const { writingPage } = content

  return (
    <main id="main-content" tabIndex={-1}>
      <PageHero
        eyebrow={writingPage.eyebrow}
        intro={writingPage.intro}
        title={writingPage.title}
      />
      <WritingSection heading={writingPage.sectionHeading} showAllLink={false} />
    </main>
  )
}

export function ArticlePage({ articleId }: { articleId: string }) {
  const { content, getArticle, localeHref, strings } = useLanguage()
  const { articleItems, videoItems } = content
  const [preview, setPreview] = useState<ImagePreview | null>(null)
  const article = getArticle(articleId)
  if (!article) return null
  const video =
    article.id === 'eclat-interview'
      ? videoItems.find((item) => item.id === 'eclat-interview')
      : article.id === 'webinar-hpc-applications-as-a-service'
        ? videoItems.find((item) => item.id === 'hpc-service-webinar')
        : article.id === 'international-hackathon-for-astronomy'
          ? videoItems.find((item) => item.id === 'astronomy-hackathon')
          : article.id === 'mcp-server-software-ontology'
            ? videoItems.find((item) => item.id === 'mcp-demo-video')
            : article.id === 'exascale-astronomy-cybersecurity'
              ? videoItems.find((item) => item.id === 'sc26-talk')
              : undefined

  const hasDefaultCaption = video?.captions?.some((caption) => caption.default) ?? false

  return (
    <main className="article-page" id="main-content" tabIndex={-1}>
      <article>
        <header className="article-hero section">
          <h1>{article.title}</h1>
          <p>{article.description}</p>
        </header>

        <div className="article-cover section">
          <button
            aria-label={`${strings.a11y.openFigure} — ${article.imageAlt}`}
            className="figure-zoom"
            onClick={() => setPreview({ alt: article.imageAlt, src: article.image })}
            type="button"
          >
            <img alt={article.imageAlt} src={article.image} />
          </button>
          <p className="section-label article-cover__meta">
            {article.category} · {article.date}
            {article.body.length > 0
              ? ` · ${readingTimeMinutes(article)} ${strings.pages.readingTime}`
              : ''}
          </p>
        </div>

        <div className="article-prose section">
          {article.status === 'coming-soon' ? (
            <div className="coming-soon-card">
              <p className="section-label">{strings.pages.comingSoon}</p>
              <h2>{strings.pages.comingSoonHeading}</h2>
              <p>{strings.pages.comingSoonBody}</p>
              <a className="button button--primary" href={localeHref('/research')}>
                {strings.pages.exploreResearchArea} <ArrowIcon />
              </a>
            </div>
          ) : (
            <>
              <ArticleBlocks
                blocks={article.body}
                galleryLabel={strings.a11y.galleryScroll}
                newTabLabel={strings.a11y.newTab}
                onZoom={setPreview}
                zoomLabel={strings.a11y.openFigure}
              />

              {video ? (
                <div className="article-media">
                  <figure>
                    {video.kind === 'iframe' ? (
                      <iframe
                        allow="fullscreen; picture-in-picture"
                        allowFullScreen
                        loading="lazy"
                        sandbox="allow-same-origin allow-scripts allow-popups allow-forms"
                        src={video.src}
                        title={video.title}
                      />
                    ) : (
                      <video
                        controls
                        playsInline
                        poster={video.poster ?? video.image}
                        preload="metadata"
                        src={video.src}
                      >
                        {video.captions?.map((caption, index) => (
                          <track
                            default={caption.default || (!hasDefaultCaption && index === 0)}
                            key={caption.src}
                            kind="captions"
                            label={caption.label}
                            src={caption.src}
                            srcLang={caption.lang}
                          />
                        ))}
                        {strings.pages.videoFallback}
                      </video>
                    )}
                    <figcaption>{video.description}</figcaption>
                  </figure>
                  {video.transcript ? (
                    <details className="video-transcript">
                      <summary>{strings.pages.transcript}</summary>
                      <p>{video.transcript}</p>
                    </details>
                  ) : null}
                  {video.transcriptHref && !video.transcript ? (
                    <a
                      className="video-transcript-link"
                      href={video.transcriptHref}
                      rel="noreferrer"
                      target="_blank"
                    >
                      {strings.pages.transcript} <ArrowIcon external />
                      <NewTabHint label={strings.a11y.newTab} />
                    </a>
                  ) : null}
                  {video.described?.length ? (
                    <ul className="video-described">
                      {video.described.map((version) => (
                        <li key={version.src}>
                          <a href={version.src} rel="noreferrer" target="_blank">
                            {strings.pages.audioDescribed} — {version.label} <ArrowIcon external />
                            <NewTabHint label={strings.a11y.newTab} />
                          </a>
                        </li>
                      ))}
                    </ul>
                  ) : null}
                </div>
              ) : null}

              {article.sourceHref ? (
                <p className="article-source">
                  <a href={article.sourceHref} rel="noreferrer" target="_blank">
                    {strings.pages.viewPrimarySource} <ArrowIcon external />
                    <NewTabHint label={strings.a11y.newTab} />
                  </a>
                </p>
              ) : null}
            </>
          )}
        </div>
      </article>

      <nav aria-label={strings.pages.moreInsights} className="related-writing section">
        <p className="section-label">{strings.pages.moreInsights}</p>
        {articleItems
          .filter((item) => item.id !== article.id)
          .map((item) => (
            <a href={localeHref(item.href)} key={item.id}>
              <span>{item.category}</span>
              <strong>{item.title}</strong>
            </a>
          ))}
      </nav>

      {preview ? (
        <ImageLightbox
          alt={preview.alt}
          caption={preview.caption ? renderInline(preview.caption, strings.a11y.newTab) : undefined}
          closeLabel={strings.a11y.closeImage}
          onClose={() => setPreview(null)}
          src={preview.src}
        />
      ) : null}
    </main>
  )
}
