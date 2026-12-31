import { useCallback, useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { Award, BookOpen, Compass, Info, RotateCcw, Users } from 'lucide-react'
import {
  brand,
  featuredQuestion,
  questionBySlug,
  topicBySlug,
  uiCopy,
  type FeedFilterId,
} from './content.ts'
import { useHashRoute, navigate } from './lib/router.ts'
import { useCommunity } from './store.tsx'
import { BrandMark } from './components/Artwork.tsx'
import { EditorView } from './components/EditorView.tsx'
import { FeedView } from './components/FeedView.tsx'
import { Header } from './components/Header.tsx'
import { Dialog, Drawer, Toasts } from './components/Overlays.tsx'
import { QuestionView } from './components/QuestionView.tsx'
import {
  ContributorsDrawerBody,
  LeftRail,
  RightRail,
  TopicsDrawerBody,
} from './components/Rails.tsx'
import { ReputationView } from './components/ReputationView.tsx'
import { TopicView } from './components/TopicView.tsx'

export default function App() {
  const route = useHashRoute()
  const {
    drawer,
    setDrawer,
    setAboutOpen,
    resetAll,
    persistent,
    liveMessage,
    setQuery,
    setMobileSearchOpen,
  } = useCommunity()
  const [feedFilter, setFeedFilter] = useState<FeedFilterId>('trending')
  const [resetOpen, setResetOpen] = useState(false)
  const menuTriggerRef = useRef<HTMLElement | null>(null)
  const contributorsTriggerRef = useRef<HTMLElement | null>(null)
  const aboutTriggerRef = useRef<HTMLElement | null>(null)
  const resetTriggerRef = useRef<HTMLElement | null>(null)
  const topicHighlightTimer = useRef<number | null>(null)
  const reduced = useReducedMotion()

  useEffect(() => {
    return () => {
      if (topicHighlightTimer.current) window.clearTimeout(topicHighlightTimer.current)
    }
  }, [])

  // Update document title per the active community focus.
  useEffect(() => {
    document.title = brand.pageTitle
  }, [])

  // Close drawers when route changes; keep focus sensible.
  const routeSlug = 'slug' in route ? route.slug : undefined
  const prevRouteKeyRef = useRef<string | null>(null)
  useEffect(() => {
    setDrawer(null)
    const currentKey = `${route.name}:${routeSlug ?? ''}`
    let focusTimer: number | undefined
    if (prevRouteKeyRef.current !== null && prevRouteKeyRef.current !== currentKey) {
      setQuery('')
      setMobileSearchOpen(false)
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior })
      focusTimer = window.setTimeout(
        () => document.getElementById('main-content')?.focus({ preventScroll: true }),
        reduced ? 0 : 220,
      )
    }
    prevRouteKeyRef.current = currentKey
    return () => {
      if (focusTimer !== undefined) window.clearTimeout(focusTimer)
    }
  }, [route.name, routeSlug, reduced, setDrawer, setMobileSearchOpen, setQuery])

  const openTopics = useCallback(() => {
    const topicList = document.getElementById('topic-rail')
    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(min-width: 1180px)').matches &&
      topicList
    ) {
      if (topicList) {
        if (topicHighlightTimer.current) window.clearTimeout(topicHighlightTimer.current)
        topicList.classList.remove('ring-2', 'ring-forest/40', 'rounded-xl', 'ring-offset-4')
        void topicList.offsetWidth
        topicList.classList.add('ring-2', 'ring-forest/40', 'rounded-xl', 'ring-offset-4')
        topicHighlightTimer.current = window.setTimeout(
          () => {
            topicList.classList.remove(
              'ring-2',
              'ring-forest/40',
              'rounded-xl',
              'ring-offset-4',
            )
          },
          reduced ? 600 : 1400,
        )
      }
      const firstLink = topicList?.querySelector<HTMLAnchorElement>('a[href^="#/topic/"]')
      firstLink?.focus({ preventScroll: true })
    } else {
      setDrawer('topics')
    }
  }, [reduced, setDrawer])

  const openContributors = useCallback(() => {
    setDrawer('contributors')
  }, [setDrawer])

  const askReset = useCallback((returnFocus: HTMLElement | null = null) => {
    resetTriggerRef.current = returnFocus
    setResetOpen(true)
  }, [])

  const isEditor = route.name === 'write'
  const currentQuestion =
    route.name === 'question' || route.name === 'write'
      ? questionBySlug(route.slug)
      : featuredQuestion
  const currentTopicSlug =
    route.name === 'topic' ? topicBySlug(route.slug).id : topicBySlug(null).id

  return (
    <div className="flex min-h-dvh flex-col bg-canvas">
      <a
        href="#main-content"
        onClick={(event) => {
          event.preventDefault()
          const main = document.getElementById('main-content')
          main?.focus({ preventScroll: true })
          main?.scrollIntoView({ block: 'start', behavior: reduced ? 'auto' : 'smooth' })
        }}
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-3 focus:z-70 focus:rounded-btn focus:bg-paper focus:px-4 focus:py-2 focus:font-sans focus:text-13 focus:font-semibold focus:text-forest focus:shadow-overlay"
      >
        Skip to main content
      </a>

      <Header
        route={route}
        onOpenTopics={openTopics}
        onAskReset={askReset}
        menuTriggerRef={menuTriggerRef}
        contributorsTriggerRef={contributorsTriggerRef}
        aboutTriggerRef={aboutTriggerRef}
      />

      <div className={`workspace-grid flex-1 pb-16 pt-6 ${isEditor ? 'is-editor' : ''}`}>
        {!isEditor && <LeftRail route={route} onOpenTopics={openTopics} />}

        <main
          id="main-content"
          className={`min-w-0 scroll-mt-24 ${route.name === 'question' ? 'wide:col-span-2' : ''}`}
          tabIndex={-1}
        >
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={`${route.name}-${routeSlug ?? 'default'}`}
              initial={reduced ? false : { opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduced ? { opacity: 0 } : { opacity: 0 }}
              transition={{ duration: 0.18 }}
              className="min-w-0"
            >
              {route.name === 'feed' && (
                <FeedView
                  filter={feedFilter}
                  setFilter={setFeedFilter}
                  onOpenContributors={openContributors}
                />
              )}

              {route.name === 'question' && (
                <QuestionView key={currentQuestion.slug} slug={route.slug} />
              )}

              {route.name === 'topic' && <TopicView key={currentTopicSlug} slug={route.slug} />}

              {route.name === 'write' && (
                <EditorView key={currentQuestion.slug} slug={route.slug} />
              )}

              {route.name === 'reputation' && <ReputationView onAskReset={askReset} />}
            </motion.div>
          </AnimatePresence>
        </main>

        {!isEditor && route.name !== 'question' && <RightRail />}
      </div>

      <footer className="border-t border-line bg-paper">
        <div className="mx-auto flex max-w-370 flex-col gap-2 px-4 py-5 font-sans text-12 text-muted md:flex-row md:items-center md:justify-between md:px-7">
          <span className="inline-flex items-center gap-2">
            <BrandMark size={16} />
            {brand.name} · {brand.disclosure.toLowerCase()} · everything stays in this browser.
          </span>
          <span>
            {brand.tagline}{' '}
            {!persistent && 'Storage is unavailable; changes last for this session.'}
          </span>
        </div>
      </footer>

      {/* Mobile drawers */}
      <Drawer
        open={drawer === 'topics'}
        onClose={() => setDrawer(null)}
        side="left"
        titleId="topics-drawer-title"
        title={uiCopy.topicsHeading}
      >
        <TopicsDrawerBody />
      </Drawer>

      <Drawer
        open={drawer === 'contributors'}
        onClose={() => setDrawer(null)}
        returnFocusRef={contributorsTriggerRef}
        side="right"
        titleId="contributors-drawer-title"
        title={uiCopy.contributors}
      >
        <ContributorsDrawerBody
          questionSlug={route.name === 'question' ? currentQuestion.slug : undefined}
        />
      </Drawer>

      <Drawer
        open={drawer === 'menu'}
        onClose={() => setDrawer(null)}
        side="right"
        titleId="menu-drawer-title"
        title={brand.name}
      >
        <nav aria-label="Mobile navigation" className="space-y-1">
          <MobileNavLink
            icon={Compass}
            label={uiCopy.navFeed}
            active={route.name === 'feed'}
            onClick={() => {
              setDrawer(null)
              navigate('/')
            }}
          />
          <MobileNavLink
            icon={BookOpen}
            label={uiCopy.topicsHeading}
            active={route.name === 'topic'}
            onClick={() => {
              setDrawer(null)
              navigate(`/topic/${featuredQuestion.topicIds[0]}`)
            }}
          />
          <MobileNavLink
            icon={Award}
            label={uiCopy.navReputation}
            active={route.name === 'reputation'}
            onClick={() => {
              setDrawer(null)
              navigate('/reputation')
            }}
          />
          <MobileNavLink
            icon={Users}
            label={uiCopy.contributors}
            onClick={() => {
              contributorsTriggerRef.current = menuTriggerRef.current
              setDrawer('contributors')
            }}
          />
        </nav>
        <div className="my-4 border-t border-line" />
        <div className="space-y-2">
          <button
            type="button"
            onClick={() => {
              setDrawer(null)
              navigate(`/write/${featuredQuestion.slug}`)
            }}
            className="inline-flex min-h-11 w-full items-center justify-center rounded-btn border border-vermilion px-4 font-sans text-14 font-semibold text-vermilion hover:bg-blush"
          >
            {uiCopy.writeAnswer}
          </button>
          <button
            type="button"
            onClick={() => {
              setDrawer(null)
              aboutTriggerRef.current = menuTriggerRef.current
              setAboutOpen(true)
            }}
            className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-btn border border-line px-4 font-sans text-13 font-semibold text-ink hover:bg-sage/50"
          >
            <Info size={15} aria-hidden="true" />
            {uiCopy.aboutDemo}
          </button>
          <button
            type="button"
            onClick={() => {
              setDrawer(null)
              askReset(menuTriggerRef.current)
            }}
            className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-btn border border-line px-4 font-sans text-13 font-semibold text-ink hover:bg-blush hover:text-vermilion"
          >
            <RotateCcw size={15} aria-hidden="true" />
            {uiCopy.resetDemo}
          </button>
        </div>
        <p className="mt-4 font-sans text-12 leading-relaxed text-muted">
          {brand.demoDataNote}
        </p>
      </Drawer>

      <Dialog
        open={resetOpen}
        onClose={() => setResetOpen(false)}
        returnFocusRef={resetTriggerRef}
        titleId="reset-demo-title"
        title={uiCopy.resetTitle}
        role="alertdialog"
        footer={
          <>
            <button
              type="button"
              onClick={() => setResetOpen(false)}
              className="inline-flex min-h-11 items-center rounded-btn border border-line px-4 font-sans text-14 font-semibold text-ink hover:bg-sage/50"
            >
              {uiCopy.cancel}
            </button>
            <button
              type="button"
              onClick={() => {
                setResetOpen(false)
                navigate('/')
                resetAll()
                setFeedFilter('trending')
              }}
              className="inline-flex min-h-11 items-center rounded-btn bg-vermilion px-4 font-sans text-14 font-semibold text-white hover:bg-vermilion-hover"
            >
              {uiCopy.confirmReset}
            </button>
          </>
        }
      >
        <p>{uiCopy.resetBody}</p>
      </Dialog>

      <div className="sr-only" role="status" aria-live="polite" aria-atomic="true">
        {liveMessage}
      </div>

      <Toasts />
    </div>
  )
}

function MobileNavLink({
  icon: Icon,
  label,
  active = false,
  onClick,
}: {
  icon: typeof Compass
  label: string
  active?: boolean
  onClick: () => void
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-current={active ? 'page' : undefined}
      className={`flex min-h-11 w-full items-center gap-2.5 rounded-btn px-3 font-sans text-14 font-semibold ${
        active ? 'bg-forest text-paper' : 'text-ink hover:bg-sage/60'
      }`}
    >
      <Icon size={17} aria-hidden="true" />
      {label}
    </button>
  )
}
