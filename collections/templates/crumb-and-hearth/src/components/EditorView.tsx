import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { useReducedMotion } from 'motion/react'
import {
  ArrowLeft,
  Bold,
  Code2,
  Eye,
  Italic,
  Link as LinkIcon,
  List,
  ListOrdered,
  PenLine,
  Quote,
  RotateCcw,
} from 'lucide-react'
import {
  brand,
  countAnswerWords,
  editorChecklist,
  questionBySlug,
  topicById,
  uiCopy,
} from '../content.ts'
import {
  formatMarkdownSelection,
  replaceTextareaSelection,
  type ToolbarAction,
} from '../lib/format-markdown.ts'
import { SafeMarkdown } from '../lib/markdown.tsx'
import { hrefFor, markPublishedQuestion, navigate } from '../lib/router.ts'
import { reducer } from '../lib/state-reducer.ts'
import { saveVisitor } from '../lib/storage.ts'
import { getResetGeneration, useCommunity } from '../store.tsx'
import { Dialog } from './Overlays.tsx'
import { TopicChip } from './ui.tsx'

interface ToolSpec {
  action: ToolbarAction
  label: string
  icon: typeof Bold
}

const TOOLS: ToolSpec[] = [
  { action: 'bold', label: 'Bold', icon: Bold },
  { action: 'italic', label: 'Italic', icon: Italic },
  { action: 'link', label: 'Link', icon: LinkIcon },
  { action: 'ul', label: 'Bulleted list', icon: List },
  { action: 'ol', label: 'Numbered list', icon: ListOrdered },
  { action: 'quote', label: 'Quote', icon: Quote },
  { action: 'code', label: 'Inline code', icon: Code2 },
]

type SaveStatus = 'idle' | 'saving' | 'saved' | 'session'

const STATUS_CLASS: Record<SaveStatus, string> = {
  idle: 'bg-canvas text-muted',
  saving: 'bg-canvas text-muted',
  saved: 'bg-sage text-forest',
  session: 'bg-blush text-vermilion',
}

function statusLabel(status: SaveStatus): string {
  if (status === 'saving') return uiCopy.draftSaving
  if (status === 'session') return uiCopy.draftSessionOnly
  if (status === 'saved') return uiCopy.draftSaved
  return uiCopy.draftSample
}

export function EditorView({ slug }: { slug: string | null }) {
  const question = questionBySlug(slug)
  const { state, dispatch, persistent, announce, resetVersion } = useCommunity()
  const reduced = useReducedMotion()
  const textareaRef = useRef<HTMLTextAreaElement>(null)
  const saveTimer = useRef<number | null>(null)
  const pendingDraft = useRef<{
    questionSlug: string
    text: string
    resetVersion: number
  } | null>(null)
  const isPublishing = useRef(false)
  const lastResetVersion = useRef(resetVersion)
  const stateRef = useRef(state)
  stateRef.current = state

  const savedDraft = state.drafts[question.slug]
  const [text, setText] = useState(savedDraft ?? question.sampleDraft)
  const [status, setStatus] = useState<SaveStatus>(
    savedDraft !== undefined ? (persistent ? 'saved' : 'session') : 'idle',
  )
  const [error, setError] = useState('')
  const [clearOpen, setClearOpen] = useState(false)
  const [publishOpen, setPublishOpen] = useState(false)
  const [mobilePane, setMobilePane] = useState<'write' | 'preview'>('write')

  useEffect(() => {
    const flushPendingDraft = () => {
      if (saveTimer.current !== null) window.clearTimeout(saveTimer.current)
      saveTimer.current = null
      const pending = pendingDraft.current
      if (!pending || pending.resetVersion !== getResetGeneration()) return
      pendingDraft.current = null
      const action = {
        type: 'set-draft' as const,
        questionSlug: pending.questionSlug,
        text: pending.text,
      }
      saveVisitor(reducer(stateRef.current, action))
      dispatch(action)
    }
    window.addEventListener('pagehide', flushPendingDraft)
    window.addEventListener('beforeunload', flushPendingDraft)
    return () => {
      window.removeEventListener('pagehide', flushPendingDraft)
      window.removeEventListener('beforeunload', flushPendingDraft)
      flushPendingDraft()
    }
  }, [dispatch])

  useEffect(() => {
    if (lastResetVersion.current === resetVersion) return
    lastResetVersion.current = resetVersion
    if (saveTimer.current !== null) window.clearTimeout(saveTimer.current)
    saveTimer.current = null
    pendingDraft.current = null
    isPublishing.current = false
    setText(question.sampleDraft)
    setStatus('idle')
    setError('')
    setPublishOpen(false)
  }, [question.sampleDraft, resetVersion])

  useEffect(() => {
    setStatus((current) => (current === 'saved' && !persistent ? 'session' : current))
  }, [persistent])

  const scheduleSave = useCallback(
    (nextValue: string) => {
      if (saveTimer.current !== null) window.clearTimeout(saveTimer.current)
      setStatus('saving')
      const version = getResetGeneration()
      pendingDraft.current = {
        questionSlug: question.slug,
        text: nextValue,
        resetVersion: version,
      }
      saveTimer.current = window.setTimeout(() => {
        if (getResetGeneration() !== version) {
          saveTimer.current = null
          pendingDraft.current = null
          return
        }
        dispatch({ type: 'set-draft', questionSlug: question.slug, text: nextValue })
        saveTimer.current = null
        pendingDraft.current = null
        setStatus(persistent ? 'saved' : 'session')
      }, 300)
    },
    [dispatch, persistent, question.slug],
  )

  const onChange = (value: string) => {
    setText(value)
    if (error) setError('')
    scheduleSave(value)
  }

  const applyFormatting = (action: ToolbarAction) => {
    const el = textareaRef.current
    if (!el) return

    // Always derive indices against el.value, because DOM selection offsets use
    // normalized CRLF newlines whereas React state may hold LF-only strings.
    const result = formatMarkdownSelection(el.value, el.selectionStart, el.selectionEnd, action)
    setError('')

    const nextValue = replaceTextareaSelection(el, result, setText)
    scheduleSave(nextValue)
  }

  const words = useMemo(() => countAnswerWords(text), [text])
  const canPublish = words >= brand.minAnswerWords

  const handlePublish = () => {
    if (!canPublish) {
      setError(uiCopy.minWordsError(words, brand.minAnswerWords))
      setMobilePane('write')
      window.requestAnimationFrame(() => {
        textareaRef.current?.focus()
        textareaRef.current?.scrollIntoView({
          block: 'center',
          behavior: reduced ? 'auto' : 'smooth',
        })
      })
      return
    }
    setPublishOpen(true)
  }

  const confirmPublish = () => {
    setPublishOpen(false)
    if (isPublishing.current) return
    isPublishing.current = true

    if (saveTimer.current !== null) window.clearTimeout(saveTimer.current)
    saveTimer.current = null
    pendingDraft.current = null
    dispatch({
      type: 'publish-answer',
      record: {
        id: `local-${Date.now()}`,
        questionSlug: question.slug,
        text: text.trim(),
        baseVotes: 0,
      },
    })
    dispatch({ type: 'clear-draft', questionSlug: question.slug })
    announce(uiCopy.publishedToast)
    navigate(`/question/${question.slug}`)
    markPublishedQuestion(question.slug)
  }

  const confirmClear = () => {
    if (saveTimer.current !== null) window.clearTimeout(saveTimer.current)
    saveTimer.current = null
    pendingDraft.current = null
    setText('')
    dispatch({ type: 'clear-draft', questionSlug: question.slug })
    setStatus('idle')
    setClearOpen(false)
    setError('')
    announce(uiCopy.localDraftRemoved)
  }

  const writePaneVisibility = mobilePane === 'preview' ? 'hidden wide:block' : ''
  const previewPaneVisibility = mobilePane === 'write' ? 'hidden wide:block' : ''

  return (
    <div className="min-w-0 space-y-5">
      <nav
        aria-label="Breadcrumb"
        className="flex flex-wrap items-center gap-2 font-sans text-14 text-muted"
      >
        <a
          href={hrefFor(`/question/${question.slug}`)}
          onClick={(event) => {
            event.preventDefault()
            navigate(`/question/${question.slug}`)
          }}
          className="font-semibold text-forest underline decoration-vermilion decoration-2 underline-offset-4"
        >
          {question.title}
        </a>
        <span aria-hidden="true">/</span>
        <a
          href={hrefFor(`/topic/${question.topicIds[0]}`)}
          onClick={(event) => {
            event.preventDefault()
            navigate(`/topic/${question.topicIds[0]}`)
          }}
          className="hover:text-forest hover:underline"
        >
          {topicById(question.topicIds[0]).name}
        </a>
      </nav>

      <div className="flex flex-wrap items-end justify-between gap-3">
        <div className="min-w-0">
          <h1 className="font-serif text-32 font-semibold leading-tight text-ink sm:text-38">
            {uiCopy.writeAnswer}
          </h1>
          <p className="mt-1 font-sans text-13 text-muted">{uiCopy.answeringAs}</p>
        </div>
        <a
          href={hrefFor(`/question/${question.slug}`)}
          onClick={(event) => {
            event.preventDefault()
            navigate(`/question/${question.slug}`)
          }}
          className="inline-flex min-h-11 items-center gap-1.5 font-sans text-13 font-semibold text-muted hover:text-forest"
        >
          <ArrowLeft size={15} aria-hidden="true" />
          {uiCopy.returnToQuestion}
        </a>
      </div>

      <div className="wide:hidden" aria-live="polite">
        <p
          className={`inline-flex items-center rounded-full px-3 py-1 font-sans text-12 font-semibold transition-opacity duration-150 ${STATUS_CLASS[status]}`}
        >
          {statusLabel(status)}
        </p>
      </div>

      <section
        className="rounded-card border border-line bg-paper p-5"
        aria-label="Question summary"
      >
        <h2 className="font-serif text-20 font-semibold leading-snug text-ink">
          {question.title}
        </h2>
        <div className="mt-2 flex flex-wrap gap-1.5">
          {question.topicIds.map((topicId) => (
            <TopicChip key={topicId} topicId={topicId} />
          ))}
        </div>
        <p className="mt-3 font-sans text-13 text-muted">{uiCopy.answeringAs}</p>
        <p className="mt-1 font-sans text-13 text-muted">{uiCopy.draftDisclosure}</p>
      </section>

      <div className="editor-layout-grid grid min-w-0 gap-5">
        <div className="min-w-0 space-y-4">
          <div
            role="group"
            aria-label="Editor views"
            className="inline-flex items-center gap-1 rounded-btn border border-line bg-paper p-1 wide:hidden"
          >
            <button
              type="button"
              aria-pressed={mobilePane === 'write'}
              onClick={() => setMobilePane('write')}
              className={`inline-flex min-h-11 items-center gap-1.5 rounded-2 px-4 font-sans text-13 font-semibold ${
                mobilePane === 'write' ? 'bg-forest text-paper' : 'text-muted'
              }`}
            >
              <PenLine size={15} aria-hidden="true" />
              {uiCopy.writeTab}
            </button>
            <button
              type="button"
              aria-pressed={mobilePane === 'preview'}
              onClick={() => setMobilePane('preview')}
              className={`inline-flex min-h-11 items-center gap-1.5 rounded-2 px-4 font-sans text-13 font-semibold ${
                mobilePane === 'preview' ? 'bg-forest text-paper' : 'text-muted'
              }`}
            >
              <Eye size={15} aria-hidden="true" />
              {uiCopy.previewTab}
            </button>
          </div>

          <div className="editor-split-grid min-w-0 gap-5">
            <section
              aria-label={uiCopy.writeTab}
              className={`min-w-0 rounded-panel border border-line bg-paper transition-shadow focus-within:border-forest focus-within:ring-2 focus-within:ring-sage ${writePaneVisibility}`}
            >
              <div
                className="flex flex-wrap items-center gap-1.5 border-b border-line p-3"
                role="group"
                aria-label="Formatting"
              >
                {TOOLS.map(({ action, label, icon: Icon }) => (
                  <button
                    key={action}
                    type="button"
                    aria-label={label}
                    title={label}
                    onMouseDown={(event) => event.preventDefault()}
                    onClick={() => applyFormatting(action)}
                    className="inline-flex size-11 items-center justify-center rounded-btn border border-line text-ink transition-colors hover:bg-sage/60 sm:size-10"
                  >
                    <Icon size={16} aria-hidden="true" />
                  </button>
                ))}
                <button
                  type="button"
                  onClick={() => setClearOpen(true)}
                  className="ml-auto inline-flex min-h-11 items-center gap-1.5 rounded-btn px-2 font-sans text-12 font-semibold text-muted hover:bg-sage/50 hover:text-ink"
                >
                  <RotateCcw size={14} aria-hidden="true" />
                  {uiCopy.clearDraft}
                </button>
              </div>

              <label htmlFor="answer-textarea" className="sr-only">
                {uiCopy.yourAnswer}
              </label>
              <textarea
                id="answer-textarea"
                ref={textareaRef}
                onKeyDown={(event) => {
                  if (!(event.metaKey || event.ctrlKey) || event.altKey) return
                  const key = event.key.toLowerCase()
                  const action: ToolbarAction | null =
                    key === 'b' ? 'bold' : key === 'i' ? 'italic' : key === 'k' ? 'link' : null
                  if (!action) return
                  event.preventDefault()
                  event.stopPropagation()
                  applyFormatting(action)
                }}
                value={text}
                onChange={(event) => onChange(event.target.value)}
                placeholder={uiCopy.answerPlaceholder}
                className="answer-input w-full resize-y p-4"
                aria-describedby="answer-helper"
              />
              <div
                id="answer-helper"
                className="flex flex-wrap items-center justify-between gap-2 border-t border-line px-4 py-2.5 font-sans text-12"
              >
                <span className={`tabular ${canPublish ? 'text-forest' : 'text-muted'}`}>
                  {uiCopy.wordCount(words, brand.minAnswerWords)}
                </span>
                <span className="text-muted">
                  Markdown: **bold**, *italic*, [link](url), lists, &gt; quote, `code`
                </span>
              </div>
              {error && (
                <p
                  role="alert"
                  className="border-t border-vermilion/30 bg-blush px-4 py-3 font-sans text-13 font-medium text-vermilion"
                >
                  {error}
                </p>
              )}
            </section>

            <section
              aria-label={uiCopy.preview}
              className={`min-w-0 rounded-panel border border-line bg-paper ${previewPaneVisibility}`}
            >
              <div className="flex items-center gap-2 border-b border-line px-4 py-3">
                <Eye size={16} aria-hidden="true" className="text-forest" />
                <h2 className="font-sans text-14 font-semibold text-ink">{uiCopy.preview}</h2>
              </div>
              <div className="max-w-170 p-5 sm:p-7">
                <SafeMarkdown source={text} />
              </div>
            </section>
          </div>
        </div>

        <aside className="min-w-0 space-y-3">
          <section className="rounded-card border border-line bg-paper p-4">
            <h2 className="font-serif text-20 font-semibold text-ink">{uiCopy.makeUseful}</h2>
            <ul className="mt-3 space-y-2">
              {editorChecklist.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2 font-sans text-13 leading-snug text-ink/90"
                >
                  <span
                    className="mt-1.5 size-1.5 shrink-0 rounded-full bg-vermilion"
                    aria-hidden="true"
                  />
                  {item}
                </li>
              ))}
            </ul>
          </section>

          <div className="sticky bottom-3 z-20 space-y-2.5 rounded-card border border-line bg-paper p-4 shadow-overlay wide:static wide:shadow-none">
            <button
              type="button"
              onClick={handlePublish}
              data-ready={canPublish}
              className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-btn bg-forest px-4 font-sans text-14 font-semibold text-paper transition-colors hover:bg-forest-hover active:bg-forest/90"
            >
              <PenLine size={16} aria-hidden="true" />
              {uiCopy.publishAnswer}
            </button>
            <a
              href={hrefFor(`/question/${question.slug}`)}
              onClick={(event) => {
                event.preventDefault()
                navigate(`/question/${question.slug}`)
              }}
              className="inline-flex min-h-11 w-full items-center justify-center rounded-btn border border-line px-4 font-sans text-13 font-semibold text-ink hover:bg-sage/50"
            >
              {uiCopy.returnToQuestion}
            </a>
            <p className="font-sans text-12 leading-4 text-muted">
              Publishing adds +{brand.localPublishPoints} local demo points and stores the
              answer only in this browser.
            </p>
            <div className="hidden wide:block" aria-live="polite">
              <p
                className={`font-sans text-12 font-semibold transition-opacity duration-150 ${
                  status === 'saving' ? 'text-muted opacity-70' : 'text-forest opacity-100'
                }`}
              >
                {statusLabel(status)}
              </p>
            </div>
          </div>
        </aside>
      </div>

      <Dialog
        open={publishOpen}
        onClose={() => setPublishOpen(false)}
        titleId="publish-answer-title"
        title={uiCopy.publishConfirmTitle}
        role="alertdialog"
        footer={
          <>
            <button
              type="button"
              onClick={() => setPublishOpen(false)}
              className="inline-flex min-h-11 items-center rounded-btn border border-line px-4 font-sans text-14 font-semibold text-ink hover:bg-sage/50"
            >
              {uiCopy.cancel}
            </button>
            <button
              type="button"
              onClick={confirmPublish}
              className="inline-flex min-h-11 items-center rounded-btn bg-forest px-4 font-sans text-14 font-semibold text-paper hover:bg-forest/90"
            >
              {uiCopy.publishAnswer}
            </button>
          </>
        }
      >
        <p>{uiCopy.publishConfirmBody}</p>
      </Dialog>

      <Dialog
        open={clearOpen}
        onClose={() => setClearOpen(false)}
        titleId="clear-draft-title"
        title={uiCopy.clearDraftTitle}
        role="alertdialog"
        footer={
          <>
            <button
              type="button"
              onClick={() => setClearOpen(false)}
              className="inline-flex min-h-11 items-center rounded-btn border border-line px-4 font-sans text-14 font-semibold text-ink hover:bg-sage/50"
            >
              {uiCopy.cancel}
            </button>
            <button
              type="button"
              onClick={confirmClear}
              className="inline-flex min-h-11 items-center rounded-btn bg-vermilion px-4 font-sans text-14 font-semibold text-white hover:bg-vermilion-hover"
            >
              {uiCopy.clearDraft}
            </button>
          </>
        }
      >
        <p>{uiCopy.clearDraftBody}</p>
      </Dialog>
    </div>
  )
}
