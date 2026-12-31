import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useReducer,
  useRef,
  useState,
  type ReactNode,
} from 'react'
import {
  brand,
  contributorById,
  questions,
  questionBySlug,
  topics,
  type ContributorId,
} from './content.ts'
import {
  clearVisitorStorage,
  loadVisitor,
  saveVisitor,
  type PublishedAnswerRecord,
  type VisitorState,
} from './lib/storage.ts'
import { reducer, type Action } from './lib/state-reducer.ts'

interface ToastState {
  id: number
  message: string
}

export type DrawerName = 'topics' | 'contributors' | 'menu' | null

interface CommunityContextValue {
  state: VisitorState
  dispatch: React.Dispatch<Action>
  persistent: boolean
  query: string
  setQuery: (value: string) => void
  searchInputRef: React.RefObject<HTMLInputElement | null>
  focusSearch: () => void
  drawer: DrawerName
  setDrawer: (drawer: DrawerName) => void
  aboutOpen: boolean
  setAboutOpen: (open: boolean) => void
  publishedAnswers: PublishedAnswerRecord[]
  answerFor: (questionSlug: string) => PublishedAnswerRecord[]
  displayVotes: (base: number, id: string) => number
  isUpvoted: (id: string) => boolean
  isCollapsed: (id: string) => boolean
  isFollowing: (topicId: string) => boolean
  totalPoints: number
  toast: ToastState | null
  liveMessage: string
  announceLive: (message: string) => void
  announce: (message: string) => void
  resetAll: () => void
  resetVersion: number
  mobileSearchOpen: boolean
  setMobileSearchOpen: (open: boolean) => void
  selectedAuthor: ContributorId
  setSelectedAuthor: (id: ContributorId) => void
}

const CommunityContext = createContext<CommunityContextValue | null>(null)
let resetGeneration = 0

export function getResetGeneration(): number {
  return resetGeneration
}

export function AppProvider({ children }: { children: ReactNode }) {
  const initial = useMemo(() => loadVisitor(), [])
  const [state, dispatch] = useReducer(reducer, initial.state)
  const [persistent, setPersistent] = useState(initial.persistent)
  const [query, setQuery] = useState('')
  const [drawer, setDrawer] = useState<DrawerName>(null)
  const [aboutOpen, setAboutOpen] = useState(false)
  const [resetVersion, setResetVersion] = useState(resetGeneration)
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false)
  const [toast, setToast] = useState<ToastState | null>(null)
  const [liveMessage, setLiveMessage] = useState('')
  const liveTimer = useRef<number | null>(null)
  const [selectedAuthor, setSelectedAuthor] = useState<ContributorId>('maren')
  const searchInputRef = useRef<HTMLInputElement | null>(null)
  const skipNextPersistRef = useRef(false)
  const lastPersistedRef = useRef({ state: initial.state, persistent: initial.persistent })

  useEffect(() => {
    if (skipNextPersistRef.current) {
      skipNextPersistRef.current = false
      lastPersistedRef.current = { state, persistent }
      return
    }
    if (
      lastPersistedRef.current.state === state &&
      lastPersistedRef.current.persistent === persistent
    ) {
      return
    }
    const ok = saveVisitor(state)
    lastPersistedRef.current = { state, persistent: ok ? true : false }
    if (ok && !persistent) setPersistent(true)
    if (!ok && persistent) setPersistent(false)
  }, [state, persistent])

  useEffect(() => {
    if (!toast) return
    const timer = window.setTimeout(() => setToast(null), 2800)
    return () => window.clearTimeout(timer)
  }, [toast])

  // Global Cmd/Ctrl+K always opens search; bare '/' does so only outside editable fields.
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (document.querySelector('[aria-modal="true"]')) return
      const target = event.target as HTMLElement | null
      const tag = target?.tagName?.toLowerCase()
      const isTyping =
        tag === 'input' ||
        tag === 'textarea' ||
        tag === 'select' ||
        target?.isContentEditable === true
      const focusOrOpenSearch = () => {
        if (searchInputRef.current) {
          searchInputRef.current.focus()
          searchInputRef.current.select()
          return
        }
        if (window.matchMedia('(max-width: 1023px)').matches) {
          setMobileSearchOpen(true)
        }
      }
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault()
        focusOrOpenSearch()
      } else if (event.key === '/' && !event.metaKey && !event.ctrlKey && !event.altKey) {
        if (isTyping) return
        event.preventDefault()
        focusOrOpenSearch()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  const announce = useCallback((message: string) => {
    setToast({ id: Date.now(), message })
  }, [])

  const announceLive = useCallback((message: string) => {
    if (liveTimer.current) window.clearTimeout(liveTimer.current)
    setLiveMessage('')
    liveTimer.current = window.setTimeout(() => setLiveMessage(message), 30)
  }, [])

  useEffect(() => {
    return () => {
      if (liveTimer.current) window.clearTimeout(liveTimer.current)
    }
  }, [])

  const focusSearch = useCallback(() => {
    searchInputRef.current?.focus()
    searchInputRef.current?.select()
  }, [])

  const answerFor = useCallback(
    (questionSlug: string) =>
      state.publishedAnswers.filter((p) => p.questionSlug === questionSlug),
    [state.publishedAnswers],
  )

  const displayVotes = useCallback(
    (base: number, id: string) => base + (state.upvotes[id] ? 1 : 0),
    [state.upvotes],
  )

  const isUpvoted = useCallback((id: string) => Boolean(state.upvotes[id]), [state.upvotes])

  const isCollapsed = useCallback(
    (id: string) => state.collapsedIds.includes(id),
    [state.collapsedIds],
  )

  const isFollowing = useCallback(
    (topicId: string) => state.followedTopicIds.includes(topicId),
    [state.followedTopicIds],
  )

  const resetAll = useCallback(() => {
    resetGeneration += 1
    skipNextPersistRef.current = true
    dispatch({ type: 'reset' })
    setResetVersion((version) => version + 1)
    setMobileSearchOpen(false)
    setPersistent(clearVisitorStorage())
    setSelectedAuthor('maren')
    announce('Local demo data reset')
  }, [announce])

  const totalPoints = brand.baselinePoints + state.localPoints

  const value: CommunityContextValue = {
    state,
    dispatch,
    persistent,
    query,
    setQuery,
    searchInputRef,
    focusSearch,
    drawer,
    setDrawer,
    aboutOpen,
    setAboutOpen,
    publishedAnswers: state.publishedAnswers,
    answerFor,
    displayVotes,
    isUpvoted,
    isCollapsed,
    isFollowing,
    totalPoints,
    toast,
    liveMessage,
    announceLive,
    announce,
    resetAll,
    resetVersion,
    mobileSearchOpen,
    setMobileSearchOpen,
    selectedAuthor,
    setSelectedAuthor,
  }

  return <CommunityContext.Provider value={value}>{children}</CommunityContext.Provider>
}

export function useCommunity(): CommunityContextValue {
  const context = useContext(CommunityContext)
  if (!context) throw new Error('useCommunity must be used inside AppProvider')
  return context
}

// Pure helpers used by the UI and covered by the item's script tests.
export function allQuestions() {
  return questions
}

export function questionTitleForSlug(slug: string) {
  return questionBySlug(slug).title
}

export function authorDisplayName(id: ContributorId) {
  return contributorById(id).name
}

export function topicNameById(id: string) {
  return topics.find((topic) => topic.id === id)?.name ?? topics[0].name
}
