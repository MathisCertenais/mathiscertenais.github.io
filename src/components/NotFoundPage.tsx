import { useLanguage } from '../language/LanguageProvider'

export function NotFoundPage() {
  const { localeHref, strings } = useLanguage()

  return (
    <main id="main-content" tabIndex={-1}>
      <section className="not-found-page">
        <p className="section-label">404</p>
        <h1>{strings.pages.notFoundTitle}</h1>
        <p>{strings.pages.notFoundText}</p>
        <a className="button button--primary" href={localeHref('/')}>
          {strings.pages.backHome}
        </a>
        <nav aria-label={strings.pages.suggestedPages}>
          <span>{strings.pages.orJumpTo}</span>
          <a className="nav-link" href={localeHref('/research')}>
            {strings.nav.research}
          </a>
          <a className="nav-link" href={localeHref('/writing')}>
            {strings.nav.insights}
          </a>
          <a className="nav-link" href={localeHref('/about')}>
            {strings.nav.about}
          </a>
          <a className="nav-link" href={localeHref('/contact')}>
            {strings.nav.contact}
          </a>
        </nav>
      </section>
    </main>
  )
}
