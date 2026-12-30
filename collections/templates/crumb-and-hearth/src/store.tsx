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
  selectedAuthor: ContributorId
  setSelectedAuthor: (id: ContributorId) => void
}

const CommunityContext = createContext<CommunityContextValue | null>(null)

export function AppProvider({ children }: { children: ReactNode }) {
  const initial = useMemo(() => loadVisitor(), [])
  const [state, dispatch] = useReducer(reducer, initial.state)
  const [persistent, setPersistent] = useState(initial.persistent)
  const [query, setQuery] = useState('')
  const [drawer, setDrawer] = useState<DrawerName>(null)
  const [aboutOpen, setAboutOpen] = useState(false)
  const [toast, setToast] = useState<ToastState | null>(null)
  const [liveMessage, setLiveMessage] = useState('')
  const liveTimer = useRef<number | null>(null)
  const [selectedAuthor, setSelectedAuthor] = useState<ContributorId>('maren')
  const searchInputRef = useRef<HTMLInputElement | null>(null)
  const hydratedRef = useRef(false)

  useEffect(() => {
    if (!hydratedRef.current) {
      hydratedRef.current = true
      return
    }
    const ok = saveVisitor(state)
    if (!ok && persistent) setPersistent(false)
  }, [state, persistent])

  useEffect(() => {
    if (!toast) return
    const timer = window.setTimeout(() => setToast(null), 2800)
    return () => window.clearTimeout(timer)
  }, [toast])

  // Global '/' or Cmd/Ctrl+K focuses the search field unless the visitor is typing.
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null
      const tag = target?.tagName?.toLowerCase()
      const isTyping =
        tag === 'input' ||
        tag === 'textarea' ||
        tag === 'select' ||
        target?.isContentEditable === true
      if (isTyping) return
      if (event.key === '/' && !event.metaKey && !event.ctrlKey && !event.altKey) {
        event.preventDefault()
        searchInputRef.current?.focus()
        searchInputRef.current?.select()
      } else if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault()
        searchInputRef.current?.focus()
        searchInputRef.current?.select()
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
    dispatch({ type: 'reset' })
    clearVisitorStorage()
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
