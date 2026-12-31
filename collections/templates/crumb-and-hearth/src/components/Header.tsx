import { useEffect, useMemo, useRef, useState, type RefObject } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import {
  Award,
  ChevronDown,
  Compass,
  Info,
  Menu,
  PenLine,
  RotateCcw,
  Search,
  Users,
  X,
} from 'lucide-react'
import { brand, featuredQuestion, questions, topics, uiCopy } from '../content.ts'
import { searchCommunity } from '../lib/filters.ts'
import { hrefFor, navigate, type Route } from '../lib/router.ts'
import { useCommunity } from '../store.tsx'
import { BrandMark } from './Artwork.tsx'
import { Dialog } from './Overlays.tsx'

interface HeaderProps {
  route: Route
  onOpenTopics: () => void
  onAskReset: (returnFocus?: HTMLElement | null) => void
  menuTriggerRef: RefObject<HTMLElement | null>
  contributorsTriggerRef: RefObject<HTMLElement | null>
  aboutTriggerRef: RefObject<HTMLElement | null>
}

export function Header({
  route,
  onOpenTopics,
  onAskReset,
  menuTriggerRef,
  contributorsTriggerRef,
  aboutTriggerRef,
}: HeaderProps) {
  const {
    query,
    setQuery,
    searchInputRef,
    drawer,
    setDrawer,
    aboutOpen,
    setAboutOpen,
    persistent,
    mobileSearchOpen,
    setMobileSearchOpen,
    publishedAnswers,
  } = useCommunity()
  const reduced = useReducedMotion()
  const [isDesktop, setIsDesktop] = useState(
    () => window.matchMedia('(min-width: 1024px)').matches,
  )
  const desktopSearchRef = useRef<HTMLInputElement>(null)
  const mobileSearchRef = useRef<HTMLInputElement>(null)
  const searchToggleRef = useRef<HTMLButtonElement>(null)
  const [searchDismissed, setSearchDismissed] = useState(false)

  useEffect(() => {
    const media = window.matchMedia('(min-width: 1024px)')
    const onChange = () => {
      setIsDesktop(media.matches)
      if (media.matches) {
        setMobileSearchOpen(false)
        setDrawer(null)
      }
    }
    media.addEventListener('change', onChange)
    return () => media.removeEventListener('change', onChange)
  }, [setMobileSearchOpen])

  useEffect(() => {
    const activeInput = isDesktop ? desktopSearchRef.current : mobileSearchRef.current
    searchInputRef.current = activeInput
    return () => {
      if (searchInputRef.current === activeInput) searchInputRef.current = null
    }
  }, [isDesktop, mobileSearchOpen, searchInputRef])

  useEffect(() => {
    if (mobileSearchOpen && !isDesktop) searchInputRef.current?.focus()
  }, [isDesktop, mobileSearchOpen, searchInputRef])

  useEffect(() => {
    if (!mobileSearchOpen || isDesktop) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return
      if (document.querySelector('[aria-modal="true"]')) return
      setMobileSearchOpen(false)
      searchToggleRef.current?.focus()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [isDesktop, mobileSearchOpen, setMobileSearchOpen])

  const results = useMemo(
    () => searchCommunity(query, questions, topics, publishedAnswers),
    [publishedAnswers, query],
  )

  useEffect(() => {
    setSearchDismissed(false)
  }, [query])

  const open = query.trim().length > 0 && !searchDismissed
  const total = results.questions.length + results.topics.length

  useEffect(() => {
    if (!open) return
    const onPointerDown = (event: PointerEvent) => {
      const target = event.target
      if (target instanceof Element && !target.closest('[data-global-search]')) {
        setSearchDismissed(true)
      }
    }
    document.addEventListener('pointerdown', onPointerDown)
    return () => document.removeEventListener('pointerdown', onPointerDown)
  }, [open])

  const selectResult = (action: () => void) => {
    setQuery('')
    setMobileSearchOpen(false)
    setDrawer(null)
    action()
  }

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-line bg-paper/95 backdrop-blur-sm">
        <div className="mx-auto flex h-17 max-w-370 items-center gap-5 px-4 rail:px-7">
          <a
            href={hrefFor('/')}
            onClick={(event) => {
              event.preventDefault()
              navigate('/')
            }}
            className="flex min-w-0 shrink-0 items-center gap-2.5 rail:w-52"
            aria-label={`${brand.name} home`}
          >
            <BrandMark size={30} />
            <span className="truncate font-serif text-22 font-semibold tracking-[-0.01em] text-ink">
              {brand.name}
            </span>
          </a>

          <nav aria-label="Primary" className="hidden items-center gap-1 lg:flex">
            <a
              href={hrefFor('/')}
              onClick={(event) => {
                event.preventDefault()
                navigate('/')
              }}
              aria-current={route.name === 'feed' ? 'page' : undefined}
              className={`inline-flex h-10 items-center gap-1.5 rounded-btn px-3 font-sans text-14 font-semibold transition-colors ${
                route.name === 'feed'
                  ? 'bg-sage text-forest'
                  : 'text-ink/80 hover:bg-sage/60 hover:text-ink'
              }`}
            >
              <Compass size={16} aria-hidden="true" />
              {uiCopy.navFeed}
            </a>
            <button
              type="button"
              onClick={onOpenTopics}
              className="inline-flex h-10 items-center gap-1.5 rounded-btn px-3 font-sans text-14 font-semibold text-ink/80 transition-colors hover:bg-sage/60 hover:text-ink"
            >
              {uiCopy.navTopics}
            </button>
            <a
              href={hrefFor('/reputation')}
              onClick={(event) => {
                event.preventDefault()
                navigate('/reputation')
              }}
              aria-current={route.name === 'reputation' ? 'page' : undefined}
              className={`inline-flex h-10 items-center gap-1.5 rounded-btn px-3 font-sans text-14 font-semibold transition-colors ${
                route.name === 'reputation'
                  ? 'bg-sage text-forest'
                  : 'text-ink/80 hover:bg-sage/60 hover:text-ink'
              }`}
            >
              <Award size={16} aria-hidden="true" />
              {uiCopy.navReputation}
            </a>
          </nav>

          <div className="mx-auto hidden min-w-0 flex-1 justify-center lg:flex lg:max-w-130">
            <SearchField
              id="global-search"
              query={query}
              setQuery={setQuery}
              inputRef={desktopSearchRef}
              placeholder={brand.searchPlaceholder}
              results={results}
              total={total}
              open={open}
              reduced={reduced}
              onSelect={selectResult}
              onDismiss={() => setSearchDismissed(true)}
              onActivate={() => setSearchDismissed(false)}
            />
          </div>

          <div className="ml-auto flex shrink-0 items-center gap-2">
            <button
              type="button"
              onClick={(event) => {
                contributorsTriggerRef.current = event.currentTarget
                setDrawer('contributors')
              }}
              aria-label={uiCopy.contributors}
              aria-haspopup="dialog"
              aria-expanded={drawer === 'contributors'}
              aria-controls="contributors-drawer-title-panel"
              className="hidden h-11 items-center gap-1.5 rounded-btn border border-line px-3 font-sans text-13 font-semibold text-ink transition-colors hover:bg-sage/50 lg:inline-flex"
            >
              <Users size={16} aria-hidden="true" />
              {uiCopy.contributors}
            </button>
            <button
              type="button"
              onClick={(event) => {
                aboutTriggerRef.current = event.currentTarget
                setAboutOpen(true)
              }}
              aria-label={uiCopy.aboutDemo}
              aria-haspopup="dialog"
              aria-expanded={aboutOpen}
              aria-controls="about-demo-title-panel"
              className="hidden h-11 items-center gap-1.5 rounded-btn border border-line px-3 font-sans text-13 font-semibold text-ink transition-colors hover:bg-sage/50 lg:inline-flex"
            >
              <Info size={16} aria-hidden="true" />
            </button>
            <button
              ref={searchToggleRef}
              type="button"
              onClick={() => setMobileSearchOpen(!mobileSearchOpen)}
              aria-label={uiCopy.search}
              aria-expanded={mobileSearchOpen && !isDesktop}
              aria-controls={mobileSearchOpen && !isDesktop ? 'mobile-search-panel' : undefined}
              className="inline-flex size-11 items-center justify-center rounded-btn border border-line text-ink lg:hidden"
            >
              {mobileSearchOpen && !isDesktop ? (
                <X size={18} aria-hidden="true" />
              ) : (
                <Search size={18} aria-hidden="true" />
              )}
            </button>

            <button
              type="button"
              onClick={(event) => {
                menuTriggerRef.current = event.currentTarget
                setDrawer('menu')
              }}
              aria-label={uiCopy.menu}
              aria-haspopup="dialog"
              aria-expanded={drawer === 'menu'}
              aria-controls="menu-drawer-title-panel"
              className="inline-flex h-11 items-center gap-1.5 rounded-btn border border-line px-3 font-sans text-13 font-semibold text-ink lg:hidden"
            >
              <Menu size={17} aria-hidden="true" />
              <span className="hidden sm:inline">{uiCopy.menu}</span>
            </button>

            <a
              href={hrefFor(`/write/${featuredQuestion.slug}`)}
              onClick={(event) => {
                event.preventDefault()
                navigate(`/write/${featuredQuestion.slug}`)
              }}
              className="hidden h-11 items-center gap-2 rounded-btn border border-vermilion px-4 font-sans text-14 font-semibold text-vermilion transition-colors hover:bg-blush sm:inline-flex"
            >
              <PenLine size={16} aria-hidden="true" />
              {uiCopy.writeAnswer}
            </a>

            <div className="relative hidden rail:block">
              <button
                type="button"
                aria-haspopup="dialog"
                aria-expanded={drawer === 'menu'}
                aria-controls="menu-drawer-title-panel"
                aria-label={uiCopy.communityMenu}
                onClick={(event) => {
                  menuTriggerRef.current = event.currentTarget
                  setDrawer('menu')
                }}
                className="inline-flex size-11 items-center justify-center rounded-btn border border-line text-ink transition-colors hover:bg-sage/60"
              >
                <ChevronDown size={17} aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>

        <AnimatePresence>
          {mobileSearchOpen && !isDesktop && (
            <motion.div
              id="mobile-search-panel"
              initial={reduced ? false : { opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={reduced ? { opacity: 0 } : { opacity: 0, height: 0 }}
              transition={{ duration: reduced ? 0 : 0.16 }}
              className="overflow-hidden border-t border-line bg-paper px-4 pb-3 pt-3 lg:hidden"
            >
              <SearchField
                id="mobile-search"
                query={query}
                setQuery={setQuery}
                inputRef={mobileSearchRef}
                placeholder={brand.searchPlaceholder}
                results={results}
                total={total}
                open={open}
                reduced={reduced}
                onSelect={selectResult}
                onDismiss={() => setSearchDismissed(true)}
                onActivate={() => setSearchDismissed(false)}
                inline
              />
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <Dialog
        open={aboutOpen}
        onClose={() => setAboutOpen(false)}
        returnFocusRef={aboutTriggerRef}
        titleId="about-demo-title"
        title="About this demo"
        footer={
          <button
            type="button"
            onClick={() => setAboutOpen(false)}
            className="inline-flex min-h-11 items-center justify-center rounded-btn bg-forest px-4 font-sans text-14 font-semibold text-paper hover:bg-forest-hover"
          >
            {uiCopy.close}
          </button>
        }
      >
        <p>{uiCopy.aboutBody1}</p>
        <p className="mt-3">{uiCopy.aboutBody2}</p>
        {!persistent && (
          <p className="mt-3 rounded-btn border border-line bg-sage/40 p-3 text-13 text-forest">
            Storage is unavailable in this view, so changes last only for this session.
          </p>
        )}
        <button
          type="button"
          onClick={() => {
            setAboutOpen(false)
            onAskReset(aboutTriggerRef.current)
          }}
          className="mt-4 inline-flex min-h-11 items-center gap-2 rounded-btn border border-line px-3 font-sans text-13 font-semibold text-ink hover:bg-sage/60"
        >
          <RotateCcw size={15} aria-hidden="true" />
          {uiCopy.resetDemo}
        </button>
      </Dialog>
    </>
  )
}

function SearchField({
  id,
  query,
  setQuery,
  inputRef,
  placeholder,
  results,
  total,
  open,
  reduced,
  onSelect,
  onDismiss,
  onActivate,
  inline = false,
}: {
  id: string
  query: string
  setQuery: (value: string) => void
  inputRef: React.RefObject<HTMLInputElement | null>
  placeholder: string
  results: ReturnType<typeof searchCommunity>
  total: number
  open: boolean
  reduced: boolean | null
  onSelect: (action: () => void) => void
  onDismiss: () => void
  onActivate: () => void
  inline?: boolean
}) {
  const [activeIndex, setActiveIndex] = useState(-1)

  useEffect(() => {
    setActiveIndex(-1)
  }, [open, query])

  const optionId = (index: number) => `${id}-option-${index}`
  const selectedIndex = activeIndex >= 0 && activeIndex < total ? activeIndex : 0

  return (
    <div
      className="relative w-full min-w-0"
      data-global-search
      onFocusCapture={onActivate}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) onDismiss()
      }}
    >
      <form
        role="search"
        onSubmit={(event) => {
          event.preventDefault()
          if (selectedIndex < results.questions.length) {
            const item = results.questions[selectedIndex]
            if (item) {
              const slug = item.slug
              onSelect(() => navigate(`/question/${slug}`))
            }
          } else {
            const item = results.topics[selectedIndex - results.questions.length]
            if (item) {
              const topicId = item.id
              onSelect(() => navigate(`/topic/${topicId}`))
            }
          }
        }}
        className="flex h-11 min-w-0 items-center gap-2 rounded-btn border border-line bg-canvas/60 px-3 focus-within:border-forest focus-within:bg-paper focus-within:ring-2 focus-within:ring-sage"
      >
        <Search size={17} aria-hidden="true" className="shrink-0 text-muted" />
        <label htmlFor={id} className="sr-only">
          {placeholder}
        </label>
        <input
          id={id}
          ref={inputRef}
          type="search"
          value={query}
          onFocus={onActivate}
          onChange={(event) => setQuery(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === 'Escape') {
              event.preventDefault()
              setQuery('')
              setActiveIndex(-1)
              return
            }
            if (!open || total === 0) return
            if (event.key === 'ArrowDown') {
              event.preventDefault()
              setActiveIndex((current) => (current < 0 ? 0 : (current + 1) % total))
            } else if (event.key === 'ArrowUp') {
              event.preventDefault()
              setActiveIndex((current) => (current <= 0 ? total - 1 : current - 1))
            }
          }}
          placeholder={placeholder}
          className="h-full min-w-0 flex-1 bg-transparent font-sans text-14 text-ink outline-none placeholder:text-muted"
          autoComplete="off"
          spellCheck={false}
          role="combobox"
          aria-autocomplete="list"
          aria-expanded={open}
          aria-controls={open ? `${id}-results` : undefined}
          aria-activedescendant={open && activeIndex >= 0 ? optionId(activeIndex) : undefined}
        />
        {open && (
          <button
            type="button"
            aria-label={uiCopy.clearSearch}
            onClick={() => {
              setQuery('')
              setActiveIndex(-1)
              inputRef.current?.focus()
            }}
            className="inline-flex size-8 shrink-0 items-center justify-center rounded-full text-muted hover:bg-sage hover:text-ink"
          >
            <X size={15} aria-hidden="true" />
          </button>
        )}
        <kbd className="hidden shrink-0 rounded border border-line bg-paper px-1.5 font-sans text-11 text-muted lg:inline">
          /
        </kbd>
      </form>
      <span className="sr-only" aria-live="polite">
        {open ? `${total} results shown for ${query.trim()}` : ''}
      </span>

      <AnimatePresence>
        {open && (
          <motion.div
            id={`${id}-results`}
            role="listbox"
            aria-label="Search results"
            initial={reduced ? false : { opacity: 0, scale: 0.99 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={reduced ? { opacity: 0 } : { opacity: 0, scale: 0.99 }}
            transition={{ duration: 0.14 }}
            className={
              inline
                ? 'mt-2 max-h-[46dvh] overflow-y-auto rounded-card border border-line bg-paper p-2 shadow-overlay'
                : 'absolute left-0 right-0 top-[calc(100%+8px)] z-50 max-h-100 overflow-y-auto rounded-card border border-line bg-paper p-2 shadow-overlay'
            }
          >
            {total === 0 ? (
              <div className="px-3 py-4">
                <p className="font-serif text-18 font-medium text-ink">
                  {uiCopy.emptySearch(query.trim())}
                </p>
                <div className="mt-3 flex flex-wrap gap-4">
                  <button
                    type="button"
                    onClick={() => {
                      setQuery('')
                      inputRef.current?.focus()
                    }}
                    className="font-sans text-13 font-semibold text-forest underline underline-offset-2"
                  >
                    {uiCopy.clearSearch}
                  </button>
                  <button
                    type="button"
                    onClick={() => onSelect(() => navigate(`/write/${featuredQuestion.slug}`))}
                    className="font-sans text-13 font-semibold text-vermilion underline underline-offset-2"
                  >
                    {uiCopy.writeAnswer}
                  </button>
                </div>
              </div>
            ) : (
              <div>
                {results.questions.length > 0 && (
                  <div>
                    <p className="px-2 pb-1 pt-1.5 font-sans text-11 font-semibold uppercase tracking-[0.12em] text-muted">
                      Questions · {results.questions.length}
                    </p>
                    <ul>
                      {results.questions.map((item, index) => (
                        <li key={item.slug}>
                          <button
                            type="button"
                            role="option"
                            id={optionId(index)}
                            aria-selected={index === activeIndex}
                            tabIndex={-1}
                            onClick={() => onSelect(() => navigate(`/question/${item.slug}`))}
                            className={`flex w-full flex-col gap-0.5 rounded-btn px-2.5 py-2 text-left transition-colors hover:bg-sage/70 ${
                              index === activeIndex ? 'bg-sage' : ''
                            }`}
                          >
                            <span className="font-serif text-16 font-medium leading-snug text-ink">
                              {item.title}
                            </span>
                            <span className="font-sans text-12 text-muted">
                              Question · {item.topicNames.join(' · ')}
                            </span>
                          </button>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
                {results.topics.length > 0 && (
                  <div className="mt-1">
                    <p className="px-2 pb-1 pt-1.5 font-sans text-11 font-semibold uppercase tracking-[0.12em] text-muted">
                      Topics · {results.topics.length}
                    </p>
                    <ul>
                      {results.topics.map((item, index) => (
                        <li key={item.id}>
                          <button
                            type="button"
                            role="option"
                            id={optionId(results.questions.length + index)}
                            aria-selected={results.questions.length + index === activeIndex}
                            tabIndex={-1}
                            onClick={() => onSelect(() => navigate(`/topic/${item.id}`))}
                            className={`flex w-full flex-col gap-0.5 rounded-btn px-2.5 py-2 text-left transition-colors hover:bg-sage/70 ${
                              results.questions.length + index === activeIndex ? 'bg-sage' : ''
                            }`}
                          >
                            <span className="font-serif text-16 font-medium text-ink">
                              {item.name}
                            </span>
                            <span className="font-sans text-12 text-muted">
                              Topic · {item.description}
                            </span>
                          </button>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
