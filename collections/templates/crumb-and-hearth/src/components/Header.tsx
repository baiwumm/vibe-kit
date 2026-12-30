import { useMemo, useState } from 'react'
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
  onAskReset: () => void
}

export function Header({ route, onOpenTopics, onAskReset }: HeaderProps) {
  const {
    query,
    setQuery,
    searchInputRef,
    focusSearch,
    setDrawer,
    aboutOpen,
    setAboutOpen,
    persistent,
  } = useCommunity()
  const reduced = useReducedMotion()
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false)

  const results = useMemo(() => searchCommunity(query, questions, topics), [query])
  const open = query.trim().length > 0
  const total = results.questions.length + results.topics.length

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
              inputRef={searchInputRef}
              placeholder={brand.searchPlaceholder}
              results={results}
              total={total}
              open={open}
              reduced={reduced}
              onSelect={selectResult}
            />
          </div>

          <div className="ml-auto flex shrink-0 items-center gap-2">
            <button
              type="button"
              onClick={() => setDrawer('contributors')}
              aria-label={uiCopy.contributors}
              className="hidden h-11 items-center gap-1.5 rounded-btn border border-line px-3 font-sans text-13 font-semibold text-ink transition-colors hover:bg-sage/50 lg:inline-flex"
            >
              <Users size={16} aria-hidden="true" />
              {uiCopy.contributors}
            </button>
            <button
              type="button"
              onClick={() => setAboutOpen(true)}
              aria-label={uiCopy.aboutDemo}
              className="hidden h-11 items-center gap-1.5 rounded-btn border border-line px-3 font-sans text-13 font-semibold text-ink transition-colors hover:bg-sage/50 lg:inline-flex"
            >
              <Info size={16} aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => {
                setMobileSearchOpen((value) => !value)
                window.setTimeout(() => focusSearch(), 30)
              }}
              aria-label={uiCopy.search}
              aria-expanded={mobileSearchOpen}
              className="inline-flex size-11 items-center justify-center rounded-btn border border-line text-ink lg:hidden"
            >
              {mobileSearchOpen ? (
                <X size={18} aria-hidden="true" />
              ) : (
                <Search size={18} aria-hidden="true" />
              )}
            </button>

            <button
              type="button"
              onClick={() => setDrawer('menu')}
              aria-label={uiCopy.menu}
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
                aria-haspopup="menu"
                aria-expanded={false}
                aria-label={uiCopy.communityMenu}
                onClick={() => setDrawer('menu')}
                className="inline-flex size-11 items-center justify-center rounded-btn border border-line text-ink transition-colors hover:bg-sage/60"
              >
                <ChevronDown size={17} aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>

        <AnimatePresence>
          {mobileSearchOpen && (
            <motion.div
              initial={reduced ? false : { opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.16 }}
              className="overflow-hidden border-t border-line bg-paper px-4 pb-3 pt-3 lg:hidden"
            >
              <SearchField
                id="mobile-search"
                query={query}
                setQuery={setQuery}
                inputRef={searchInputRef}
                placeholder={brand.searchPlaceholder}
                results={results}
                total={total}
                open={open}
                reduced={reduced}
                onSelect={selectResult}
                inline
              />
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <Dialog
        open={aboutOpen}
        onClose={() => setAboutOpen(false)}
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
            onAskReset()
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
  inline?: boolean
}) {
  return (
    <div className="relative w-full min-w-0">
      <form
        role="search"
        onSubmit={(event) => {
          event.preventDefault()
          if (results.questions[0]) {
            const slug = results.questions[0].slug
            onSelect(() => navigate(`/question/${slug}`))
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
          onChange={(event) => setQuery(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === 'Escape') {
              setQuery('')
              ;(event.target as HTMLInputElement).blur()
            }
          }}
          placeholder={placeholder}
          className="h-full min-w-0 flex-1 bg-transparent font-sans text-14 text-ink outline-none placeholder:text-muted/90"
          autoComplete="off"
          spellCheck={false}
          aria-controls={`${id}-results`}
        />
        {open && (
          <button
            type="button"
            aria-label={uiCopy.clearSearch}
            onClick={() => setQuery('')}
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
                    onClick={() => setQuery('')}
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
                      {results.questions.map((item) => (
                        <li key={item.slug}>
                          <button
                            type="button"
                            onClick={() => onSelect(() => navigate(`/question/${item.slug}`))}
                            className="flex w-full flex-col gap-0.5 rounded-btn px-2.5 py-2 text-left transition-colors hover:bg-sage/70"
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
                      {results.topics.map((item) => (
                        <li key={item.id}>
                          <button
                            type="button"
                            onClick={() => onSelect(() => navigate(`/topic/${item.id}`))}
                            className="flex w-full flex-col gap-0.5 rounded-btn px-2.5 py-2 text-left transition-colors hover:bg-sage/70"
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
