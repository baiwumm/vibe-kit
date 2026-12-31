import { useEffect, useMemo, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { ArrowLeft, ArrowUpRight, ChevronDown, ChevronUp, PenLine } from 'lucide-react'
import {
  answerPlainText,
  badgeById,
  brand,
  contributorById,
  questionBySlug,
  topicById,
  uiCopy,
  type Answer,
  type Question,
} from '../content.ts'
import { sortAnswers } from '../lib/filters.ts'
import { SafeMarkdown } from '../lib/markdown.tsx'
import {
  consumePublishedQuestionFocus,
  hasPublishedQuestionFocus,
  hrefFor,
  navigate,
} from '../lib/router.ts'
import { useCommunity } from '../store.tsx'
import { Portrait } from './Artwork.tsx'
import { BadgeLabel, Pill, TopicChip, UpvoteButton } from './ui.tsx'

export function QuestionView({ slug }: { slug: string | null }) {
  const question = questionBySlug(slug)
  const { displayVotes, isCollapsed, dispatch, answerFor, selectedAuthor, setSelectedAuthor } =
    useCommunity()
  const reduced = useReducedMotion()
  const [order, setOrder] = useState<'helpful' | 'original'>('helpful')
  const localAnswers = answerFor(question.slug)
  const visibleAuthorId = localAnswers[0] ? 'guest' : question.answers[0]?.authorId

  // Keep the author panel in sync with the answers actually visible for this question.
  useEffect(() => {
    if (visibleAuthorId) setSelectedAuthor(visibleAuthorId)
  }, [visibleAuthorId, setSelectedAuthor])

  // Only the publish flow requests this scroll; ordinary revisits stay at the top.
  useEffect(() => {
    if (localAnswers.length === 0 || !hasPublishedQuestionFocus(question.slug)) return
    const timer = window.setTimeout(() => {
      const target = document.getElementById('published-on-device')
      target?.scrollIntoView({
        behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches
          ? 'auto'
          : 'smooth',
        block: 'center',
      })
      consumePublishedQuestionFocus(question.slug)
    }, 120)
    return () => window.clearTimeout(timer)
  }, [localAnswers.length, question.slug])

  const sorted = useMemo(() => {
    const withVotes = question.answers.map((answer) => ({
      ...answer,
      votes: displayVotes(answer.votes, `a:${question.slug}:${answer.id}`),
    }))
    return sortAnswers(withVotes, order)
  }, [question.answers, question.slug, order, displayVotes])

  const primaryTopic = topicById(question.topicIds[0])
  const answerCount = question.answers.length + localAnswers.length
  const related = question.relatedSlugs
    .map((relatedSlug) => questionBySlug(relatedSlug))
    .filter((relatedQuestion) => relatedQuestion.slug !== question.slug)
    .slice(0, 3)

  return (
    <div className="grid min-w-0 gap-6 wide:grid-cols-[minmax(0,1fr)_264px]">
      <div className="min-w-0 space-y-6">
        <article className="min-w-0 rounded-card border border-line bg-paper p-5.5 sm:p-8">
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-2 font-sans text-13 text-muted"
          >
            <a
              href={hrefFor('/')}
              onClick={(event) => {
                event.preventDefault()
                navigate('/')
              }}
              className="font-semibold text-forest underline decoration-vermilion decoration-2 underline-offset-4 hover:text-ink"
            >
              {uiCopy.navFeed}
            </a>
            <span aria-hidden="true">/</span>
            <a
              href={hrefFor(`/topic/${primaryTopic.id}`)}
              onClick={(event) => {
                event.preventDefault()
                navigate(`/topic/${primaryTopic.id}`)
              }}
              className="hover:text-forest hover:underline"
            >
              {primaryTopic.name}
            </a>
          </nav>

          <h1 className="mt-4 font-serif text-34 font-semibold leading-[1.08] tracking-[-0.015em] text-ink sm:text-44">
            {question.title}
          </h1>

          <p className="mt-5 max-w-[65ch] font-sans text-18 leading-[1.65] text-ink/90 sm:text-19">
            {question.body}
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-2">
            {question.topicIds.map((topicId) => (
              <TopicChip key={topicId} topicId={topicId} />
            ))}
          </div>

          <div className="mt-5 flex flex-wrap items-center justify-between gap-x-4 gap-y-3 border-t border-line pt-4">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-sans text-13 text-muted">
              <span>Asked by {question.askedBy}</span>
              <span aria-hidden="true">·</span>
              <span>{question.askerDetail}</span>
              <span aria-hidden="true">·</span>
              <span>{uiCopy.sampleAnswers(answerCount)}</span>
              <span aria-hidden="true">·</span>
              <span className="tabular">{uiCopy.sampleReads(question.reads)}</span>
              <span aria-hidden="true">·</span>
              <span>{brand.disclosure}</span>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <a
                href={hrefFor('/')}
                onClick={(event) => {
                  event.preventDefault()
                  navigate('/')
                }}
                className="inline-flex min-h-11 items-center gap-1.5 font-sans text-13 font-semibold text-muted hover:text-forest"
              >
                <ArrowLeft size={15} aria-hidden="true" />
                {uiCopy.backToQuestions}
              </a>
              <a
                href={hrefFor(`/write/${question.slug}`)}
                onClick={(event) => {
                  event.preventDefault()
                  navigate(`/write/${question.slug}`)
                }}
                className="inline-flex min-h-11 items-center gap-2 rounded-btn bg-forest px-4 font-sans text-14 font-semibold text-paper hover:bg-forest-hover"
              >
                <PenLine size={16} aria-hidden="true" />
                {uiCopy.writeAnswer}
              </a>
            </div>
          </div>
        </article>

        <section
          aria-label={uiCopy.answersHeading}
          className="min-w-0 rounded-card border border-line bg-paper p-5.5 sm:p-8"
        >
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="font-serif text-28 font-semibold text-ink">
              {uiCopy.answersHeading}
            </h2>
            {answerCount > 0 && (
              <label className="flex items-center gap-2 font-sans text-13 text-muted">
                Sort by
                <span className="relative">
                  <select
                    value={order}
                    onChange={(event) => setOrder(event.target.value as 'helpful' | 'original')}
                    className="h-11 appearance-none rounded-btn border border-line bg-paper pl-3 pr-9 font-sans text-13 font-semibold text-ink outline-none focus-visible:ring-2 focus-visible:ring-forest"
                  >
                    <option value="helpful">{uiCopy.mostHelpful}</option>
                    <option value="original">{uiCopy.originalOrder}</option>
                  </select>
                  <ChevronDown
                    size={15}
                    aria-hidden="true"
                    className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-muted"
                  />
                </span>
              </label>
            )}
          </div>

          {answerCount === 0 ? (
            <div className="mt-5 rounded-card border border-dashed border-line bg-canvas/60 p-5">
              <p className="font-serif text-21 font-medium text-ink">
                This question is still open. Share the first answer.
              </p>
              <p className="mt-2 max-w-[58ch] font-sans text-14 leading-relaxed text-muted">
                {brand.disclosure}. No community answer exists for this question yet — your
                local answer will appear below the prompt and stay on this device.
              </p>
              <a
                href={hrefFor(`/write/${question.slug}`)}
                onClick={(event) => {
                  event.preventDefault()
                  navigate(`/write/${question.slug}`)
                }}
                className="mt-4 inline-flex min-h-11 items-center gap-2 rounded-btn bg-forest px-4 font-sans text-14 font-semibold text-paper hover:bg-forest-hover"
              >
                <PenLine size={16} aria-hidden="true" />
                {uiCopy.writeFirstAnswer}
              </a>
            </div>
          ) : (
            <div className="mt-6">
              {/* Locally published answers are prepended with a clear label */}
              {localAnswers.length > 0 && (
                <div id="published-on-device" className="space-y-3 pb-2">
                  {localAnswers
                    .slice()
                    .reverse()
                    .map((record) => (
                      <motion.div
                        key={record.id}
                        initial={reduced ? false : { opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.22 }}
                        className="rounded-card border border-forest/20 bg-sage/25 p-4 sm:p-5"
                      >
                        <div className="flex flex-wrap items-center gap-2">
                          <Pill tone="forest">{uiCopy.publishedOnDevice}</Pill>
                          <span className="font-sans text-12 text-muted">
                            Saved in this browser only
                          </span>
                        </div>
                        <div className="mt-3 flex flex-wrap items-center gap-3">
                          <Portrait
                            spec={contributorById('guest').portrait}
                            size={48}
                            label="Geometric portrait of the guest contributor"
                          />
                          <div className="min-w-0">
                            <p className="font-sans text-14 font-semibold text-ink">
                              {brand.guestName}
                            </p>
                            <p className="font-sans text-12 text-muted">
                              Local demo profile · demo points only
                            </p>
                          </div>
                          <div className="ml-auto flex items-center gap-2">
                            <UpvoteButton
                              base={record.baseVotes}
                              id={`local:${record.id}`}
                              label={`locally published answer on ${question.title}`}
                              horizontal
                            />
                            <button
                              type="button"
                              onClick={() => navigate(`/write/${question.slug}`)}
                              className="inline-flex min-h-11 items-center rounded-btn border border-line px-3 font-sans text-13 font-semibold text-ink hover:bg-sage/50"
                            >
                              Write another
                            </button>
                          </div>
                        </div>
                        <div className="mt-4">
                          <SafeMarkdown source={record.text} />
                        </div>
                      </motion.div>
                    ))}
                </div>
              )}

              <div className="divide-y divide-line">
                <AnimatePresence initial={false} mode="popLayout">
                  {sorted.map((answer) => (
                    <motion.div
                      key={answer.id}
                      layout={!reduced}
                      initial={reduced ? false : { opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: reduced ? 0 : 0.16 }}
                    >
                      <AnswerArticle
                        question={question}
                        answer={answer}
                        isCollapsed={isCollapsed(answer.id)}
                        onToggleCollapse={() =>
                          dispatch({ type: 'toggle-collapse', answerId: answer.id })
                        }
                        onSelectAuthor={() => setSelectedAuthor(answer.authorId)}
                        selectedAuthor={selectedAuthor}
                      />
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>
            </div>
          )}
        </section>

        <RelatedSection question={question} related={related} />
        <ClosingPanel question={question} />
      </div>

      {visibleAuthorId && (
        <AuthorPanel
          question={question}
          authorId={selectedAuthor}
          hasLocalAnswer={localAnswers.length > 0}
        />
      )}
    </div>
  )
}

function AnswerArticle({
  question,
  answer,
  isCollapsed,
  onToggleCollapse,
  onSelectAuthor,
  selectedAuthor,
}: {
  question: Question
  answer: Answer
  isCollapsed: boolean
  onToggleCollapse: () => void
  onSelectAuthor: () => void
  selectedAuthor: string
}) {
  const reduced = useReducedMotion()
  const { displayVotes } = useCommunity()
  const author = contributorById(answer.authorId)
  const badge = badgeById(author.badgeId)
  const voteId = `a:${question.slug}:${answer.id}`
  const votes = displayVotes(answer.votes, voteId)

  return (
    <article className="py-7 first:pt-0 last:pb-0" aria-labelledby={`answer-${answer.id}`}>
      <div className="flex flex-col gap-4 sm:flex-row sm:gap-5">
        {/* Mobile vote control sits horizontally beneath the author row via order classes */}
        <div className="order-2 flex shrink-0 items-center gap-3 sm:order-1 sm:w-16 sm:flex-col sm:items-start sm:pt-1">
          <div className="sm:sticky sm:top-24">
            <UpvoteButton
              base={answer.votes}
              id={voteId}
              label={`answer by ${author.name}`}
              size="lg"
              horizontal
              className="sm:!w-14 sm:!min-w-0 sm:!flex-col sm:!px-2"
            />
          </div>
        </div>

        <div className="order-1 min-w-0 flex-1 sm:order-2">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <button
              type="button"
              onClick={onSelectAuthor}
              onFocus={onSelectAuthor}
              aria-pressed={selectedAuthor === answer.authorId}
              className="flex min-w-0 items-center gap-3 rounded-btn p-1 text-left transition-colors hover:bg-sage/50"
            >
              <Portrait
                spec={author.portrait}
                size={48}
                label={`Geometric portrait of ${author.name}`}
              />
              <span className="min-w-0">
                <span className="block font-sans text-15 font-semibold leading-tight text-ink">
                  {author.name}
                </span>
                <span className="mt-0.5 flex flex-wrap items-center gap-x-2 gap-y-0.5 font-sans text-12 text-muted">
                  <span>{author.specialty}</span>
                  <span aria-hidden="true">·</span>
                  <span className="inline-flex items-center gap-1 font-semibold text-gold">
                    {badge.name}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="tabular">
                    {author.points.toLocaleString('en-US')} points
                  </span>
                </span>
              </span>
            </button>

            <button
              type="button"
              onClick={onToggleCollapse}
              aria-expanded={!isCollapsed}
              aria-controls={isCollapsed ? undefined : `answer-body-${answer.id}`}
              className="inline-flex min-h-11 items-center gap-1.5 rounded-btn border border-line px-3 font-sans text-13 font-semibold text-muted transition-colors hover:bg-sage/50 hover:text-ink"
            >
              {isCollapsed ? (
                <ChevronDown size={15} aria-hidden="true" />
              ) : (
                <ChevronUp size={15} aria-hidden="true" />
              )}
              {isCollapsed ? uiCopy.expandAnswer : uiCopy.collapseAnswer}
            </button>
          </div>

          {isCollapsed && (
            <p className="mt-3 font-sans text-13 text-muted">
              {uiCopy.answerBy(author.name)} · <span className="tabular">{votes} votes</span>
            </p>
          )}

          <AnimatePresence initial={false}>
            {!isCollapsed && (
              <motion.div
                id={`answer-body-${answer.id}`}
                key="body"
                initial={reduced ? false : { height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={reduced ? { opacity: 0 } : { height: 0, opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="overflow-hidden"
              >
                <div className="pt-4">
                  <AnswerBlocks blocks={answer.blocks} answerId={answer.id} />
                  {selectedAuthor === answer.authorId && (
                    <div className="mt-5 wide:hidden">
                      <InlineAuthorCard authorId={answer.authorId} />
                    </div>
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <span className="sr-only" id={`answer-${answer.id}`}>
            {author.name} answers
            {!isCollapsed && `: ${answerPlainText(answer).slice(0, 90)}`}
          </span>
        </div>
      </div>
    </article>
  )
}

function AnswerBlocks({ blocks, answerId }: { blocks: Answer['blocks']; answerId: string }) {
  return (
    <div className="answer-prose">
      {blocks.map((block, index) => {
        const key = `${answerId}-${index}`
        if (block.type === 'paragraph') {
          return <p key={key}>{block.text}</p>
        }
        if (block.type === 'subheading') {
          return <h3 key={key}>{block.text}</h3>
        }
        if (block.type === 'quote') {
          return <blockquote key={key}>{block.text}</blockquote>
        }
        if (block.style === 'number') {
          return (
            <ol key={key}>
              {block.items.map((item, i) => (
                <li key={`${key}-${i}`}>{item}</li>
              ))}
            </ol>
          )
        }
        return (
          <ul key={key}>
            {block.items.map((item, i) => (
              <li key={`${key}-${i}`}>{item}</li>
            ))}
          </ul>
        )
      })}
    </div>
  )
}

function InlineAuthorCard({ authorId }: { authorId: Parameters<typeof contributorById>[0] }) {
  const author = contributorById(authorId)
  const badge = badgeById(author.badgeId)
  return (
    <section
      className="rounded-card border border-line bg-canvas/70 p-4"
      aria-label={uiCopy.answeredBy(author.name)}
    >
      <p className="font-sans text-11 font-semibold uppercase tracking-[0.12em] text-muted">
        {uiCopy.answeredBy(author.name)}
      </p>
      <div className="mt-2.5 flex items-start gap-3">
        <Portrait
          spec={author.portrait}
          size={52}
          label={`Geometric portrait of ${author.name}`}
        />
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-sans text-14 font-semibold text-ink">{author.name}</span>
            <BadgeLabel badgeId={author.badgeId} />
          </div>
          <p className="mt-1 font-sans text-13 text-muted">
            {author.specialty} ·{' '}
            <span className="tabular">{author.points.toLocaleString('en-US')} demo points</span>
          </p>
        </div>
      </div>
      <p className="mt-3 font-serif text-16 leading-snug text-ink/90">{author.bio}</p>
      <div className="mt-3 flex flex-wrap gap-1.5">
        {author.frequentTopicIds.map((topicId) => (
          <TopicChip key={topicId} topicId={topicId} />
        ))}
      </div>
      <a
        href={hrefFor('/reputation')}
        onClick={(event) => {
          event.preventDefault()
          navigate('/reputation')
        }}
        className="mt-3 inline-block font-sans text-13 font-semibold text-forest underline decoration-vermilion decoration-2 underline-offset-4"
      >
        {uiCopy.whyThisBadge} ({badge.name})
      </a>
    </section>
  )
}

function AuthorPanel({
  question,
  authorId,
  hasLocalAnswer,
}: {
  question: Question
  authorId: Parameters<typeof contributorById>[0]
  hasLocalAnswer: boolean
}) {
  const reduced = useReducedMotion()
  const author = contributorById(authorId)
  const answeredThis =
    question.answers.some((answer) => answer.authorId === authorId) ||
    (authorId === 'guest' && hasLocalAnswer)

  return (
    <aside aria-label="Answer author" className="hidden wide:block">
      <div className="sticky-rail">
        <div className="rounded-card border border-line bg-paper p-5">
          <p className="font-sans text-11 font-semibold uppercase tracking-[0.12em] text-muted">
            {uiCopy.answeredBy(author.name)}
          </p>
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={author.id}
              initial={reduced ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.14 }}
            >
              <div className="mt-3 flex items-start gap-3">
                <Portrait
                  spec={author.portrait}
                  size={64}
                  label={`Geometric portrait of ${author.name}`}
                />
                <div className="min-w-0 pt-1">
                  <h2 className="font-serif text-21 font-semibold leading-tight text-ink">
                    {author.name}
                  </h2>
                  <p className="mt-1 font-sans text-13 text-muted">{author.specialty}</p>
                </div>
              </div>
              <div className="mt-3 flex flex-wrap items-center gap-2 rounded-btn bg-sage/60 px-3 py-2.5">
                <BadgeLabel badgeId={author.badgeId} />
                <span className="tabular font-sans text-13 text-ink/80">
                  {author.points.toLocaleString('en-US')} demo points
                </span>
              </div>
              <p className="mt-3 font-serif text-17 leading-snug text-ink/90">{author.bio}</p>
              {!answeredThis && (
                <p className="mt-2 font-sans text-12 text-muted">
                  Selected from this question’s community context.
                </p>
              )}
              <p className="mt-4 font-sans text-11 font-semibold uppercase tracking-[0.12em] text-muted">
                {uiCopy.frequentlyAnswersIn}
              </p>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {author.frequentTopicIds.map((topicId) => (
                  <TopicChip key={topicId} topicId={topicId} />
                ))}
              </div>
              <a
                href={hrefFor('/reputation')}
                onClick={(event) => {
                  event.preventDefault()
                  navigate('/reputation')
                }}
                className="mt-4 inline-block font-sans text-13 font-semibold text-forest underline decoration-vermilion decoration-2 underline-offset-4 hover:text-ink"
              >
                {uiCopy.whyThisBadge}
              </a>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </aside>
  )
}

function RelatedSection({ question, related }: { question: Question; related: Question[] }) {
  if (related.length === 0) return null
  return (
    <section
      aria-label={uiCopy.keepReading}
      className="rounded-card border border-line bg-paper p-5.5 sm:p-8"
    >
      <h2 className="font-serif text-26 font-semibold text-ink">{uiCopy.keepReading}</h2>
      <ul className="mt-4 divide-y divide-line border-y border-line">
        {related.map((item) => (
          <li key={item.slug}>
            <a
              href={hrefFor(`/question/${item.slug}`)}
              onClick={(event) => {
                event.preventDefault()
                navigate(`/question/${item.slug}`)
              }}
              className="group flex items-center justify-between gap-4 py-4"
            >
              <span className="font-serif text-20 font-medium leading-snug text-ink underline-offset-4 group-hover:underline group-hover:decoration-vermilion group-hover:decoration-2">
                {item.title}
              </span>
              <ArrowUpRight
                size={20}
                aria-hidden="true"
                className="shrink-0 text-muted transition-transform duration-150 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-forest"
              />
            </a>
          </li>
        ))}
      </ul>
      <p className="mt-3 font-sans text-12 text-muted">
        Related sample questions for {topicById(question.topicIds[0]).name.toLowerCase()}.
      </p>
    </section>
  )
}

function ClosingPanel({ question }: { question: Question }) {
  return (
    <section className="rounded-card bg-forest p-5 text-paper sm:p-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="min-w-0">
          <h2 className="font-serif text-24 font-semibold leading-tight text-paper">
            {uiCopy.closingTitle}
          </h2>
          <p className="mt-1.5 max-w-[52ch] font-sans text-14 leading-relaxed text-paper/85">
            {uiCopy.closingBody}
          </p>
        </div>
        <a
          href={hrefFor(`/write/${question.slug}`)}
          onClick={(event) => {
            event.preventDefault()
            navigate(`/write/${question.slug}`)
          }}
          className="inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-btn bg-paper px-4 font-sans text-14 font-semibold text-forest transition-colors hover:bg-sage"
        >
          <PenLine size={16} aria-hidden="true" />
          {uiCopy.writeYourAnswer}
        </a>
      </div>
    </section>
  )
}
