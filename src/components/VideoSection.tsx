import { useEffect, useId, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { useLanguage } from '../language/LanguageProvider'
import type { VideoItem } from '../content'
import { ArrowIcon, PlayIcon } from './Icons'
import { NewTabHint } from './NewTabHint'

interface VideoSectionProps {
  heading?: string
  showAllLink?: boolean
}

export function VideoSection({ heading, showAllLink = true }: VideoSectionProps) {
  const { content, localeHref, strings } = useLanguage()
  const { videoItems, videosPage } = content
  const sectionHeading = heading ?? videosPage.sectionHeading
  const [activeVideo, setActiveVideo] = useState<VideoItem | null>(null)
  const hasDefaultCaption =
    activeVideo?.captions?.some((caption) => caption.default) ?? false
  const closeButtonRef = useRef<HTMLButtonElement>(null)
  const modalRef = useRef<HTMLDivElement>(null)
  const videoTriggerRef = useRef<HTMLButtonElement | null>(null)
  const modalTitleId = useId()

  useEffect(() => {
    if (!activeVideo) return undefined

    const previousOverflow = document.body.style.overflow
    const appRoot = document.getElementById('root')
    const previousInert = appRoot?.inert ?? false

    const manageModalKeyboard = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        setActiveVideo(null)
        return
      }

      if (event.key !== 'Tab') return
      const focusableElements = Array.from(
        modalRef.current?.querySelectorAll<HTMLElement>(
          'button:not([disabled]), iframe, video[controls], summary, a[href]',
        ) ?? [],
      )
      if (focusableElements.length === 0) return

      const firstElement = focusableElements[0]
      const lastElement = focusableElements.at(-1)
      const activeElement = document.activeElement
      const activeElementIsInDialog = focusableElements.some((element) => element === activeElement)

      if (event.shiftKey && (activeElement === firstElement || !activeElementIsInDialog)) {
        event.preventDefault()
        lastElement?.focus()
      } else if (!event.shiftKey && (activeElement === lastElement || !activeElementIsInDialog)) {
        event.preventDefault()
        firstElement?.focus()
      }
    }

    document.body.style.overflow = 'hidden'
    if (appRoot) appRoot.inert = true
    const focusFrame = window.requestAnimationFrame(() => closeButtonRef.current?.focus())
    window.addEventListener('keydown', manageModalKeyboard)

    return () => {
      window.cancelAnimationFrame(focusFrame)
      document.body.style.overflow = previousOverflow
      if (appRoot) appRoot.inert = previousInert
      window.removeEventListener('keydown', manageModalKeyboard)
      window.requestAnimationFrame(() => videoTriggerRef.current?.focus())
    }
  }, [activeVideo])

  return (
    <>
      <section className="home-section section videos-section" id="videos">
        <div className="section-heading">
          <h2>{sectionHeading}</h2>
          {showAllLink ? (
            <a href={localeHref('/videos')}>
              {strings.pages.allVideos} <ArrowIcon />
            </a>
          ) : null}
        </div>

        <p className="videos-section__intro">
          {strings.pages.videosIntro}
        </p>

        <div className="video-grid video-grid--research">
          {videoItems.map((video) => (
            <button
              className="video-card"
              key={video.id}
              onClick={(event) => {
                videoTriggerRef.current = event.currentTarget
                setActiveVideo(video)
              }}
              type="button"
            >
              <span className="video-card__thumbnail">
                <img alt="" loading="lazy" src={video.image} />
                <span className="video-card__play">
                  <PlayIcon />
                </span>
              </span>
              <span className="video-card__title">
                <span className="visually-hidden">{strings.a11y.playVideo}</span>
                <span className="video-card__title-full">{video.title}</span>
                <span className="video-card__title-short">{video.shortTitle}</span>
              </span>
            </button>
          ))}
        </div>
      </section>

      {activeVideo
        ? createPortal(
            <div
              aria-labelledby={modalTitleId}
              aria-modal="true"
              className="video-modal"
              onMouseDown={(event) => {
                if (event.currentTarget === event.target) setActiveVideo(null)
              }}
              ref={modalRef}
              role="dialog"
            >
              <button
                aria-label={strings.a11y.closeVideo}
                className="video-modal__close"
                onClick={() => setActiveVideo(null)}
                ref={closeButtonRef}
                type="button"
              >
                ×
              </button>
              <div
                className={
                  activeVideo.orientation === 'portrait'
                    ? 'video-modal__panel'
                    : 'video-modal__panel video-modal__panel--landscape'
                }
              >
                <div
                  className={
                    activeVideo.orientation === 'portrait'
                      ? 'video-modal__frame'
                      : 'video-modal__frame video-modal__frame--landscape'
                  }
                >
                  {activeVideo.kind === 'iframe' ? (
                    <iframe
                      allow="fullscreen; picture-in-picture"
                      allowFullScreen
                      loading="eager"
                      sandbox="allow-same-origin allow-scripts allow-popups allow-forms"
                      src={activeVideo.src}
                      title={activeVideo.title}
                    />
                  ) : (
                    <video
                      autoPlay
                      controls
                      playsInline
                      poster={activeVideo.poster ?? activeVideo.image}
                      src={activeVideo.src}
                    >
                      {activeVideo.captions?.map((caption, index) => (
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
                </div>
                <div className="video-modal__caption">
                  <div>
                    <p id={modalTitleId}>{activeVideo.title}</p>
                    <small>{activeVideo.description}</small>
                  </div>
                  <a href={activeVideo.externalHref} rel="noreferrer" target="_blank">
                    {strings.pages.viewSource} ↗
                    <NewTabHint label={strings.a11y.newTab} />
                  </a>
                </div>
                {activeVideo.transcript ? (
                  <details className="video-transcript">
                    <summary>{strings.pages.transcript}</summary>
                    <p>{activeVideo.transcript}</p>
                  </details>
                ) : null}
                {activeVideo.transcriptHref && !activeVideo.transcript ? (
                  <a
                    className="video-transcript-link"
                    href={activeVideo.transcriptHref}
                    rel="noreferrer"
                    target="_blank"
                  >
                    {strings.pages.transcript} <ArrowIcon external />
                    <NewTabHint label={strings.a11y.newTab} />
                  </a>
                ) : null}
                {activeVideo.described?.length ? (
                  <ul className="video-described">
                    {activeVideo.described.map((version) => (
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
            </div>,
            document.body,
          )
        : null}
    </>
  )
}
