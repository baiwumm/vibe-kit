import { useMemo } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { ArrowUpRight, ChevronRight, PenLine, Users } from 'lucide-react'
import {
  brand,
  contributorById,
  feedFilters,
  formatCompact,
  questions,
  topicById,
  uiCopy,
  type FeedFilterId,
  type Question,
} from '../content.ts'
import { filterFeed } from '../lib/filters.ts'
import { hrefFor, navigate } from '../lib/router.ts'
import { useCommunity } from '../store.tsx'
import { markdownPlainText } from '../lib/markdown-core.ts'
import { FieldNoteDiagram, Portrait } from './Artwork.tsx'
import { Pill, TopicChip, UpvoteButton } from './ui.tsx'

export function FeedView({
  onOpenContributors,
  filter,
  setFilter,
}: {
  onOpenContributors: () => void
  filter: FeedFilterId
  setFilter: (filter: FeedFilterId) => void
}) {
  const reduced = useReducedMotion()
  const { publishedAnswers } = useCommunity()
  const featured = questions[0]
  const answeredSlugs = useMemo(
    () => new Set(publishedAnswers.map((answer) => answer.questionSlug)),
    [publishedAnswers],
  )
  const stream = useMemo(
    () => filterFeed(questions.slice(1), filter, answeredSlugs),
    [answeredSlugs, filter],
  )
  const totalForFilter = stream.length
  const counts: Record<FeedFilterId, number> = useMemo(
    () => ({
      trending: questions.slice(1).length,
      newest: questions.slice(1).length,
      unanswered: questions
        .slice(1)
        .filter(
          (question) => question.answers.length === 0 && !answeredSlugs.has(question.slug),
        ).length,
    }),
    [answeredSlugs],
  )

  return (
    <div className="min-w-0 space-y-7">
      <header className="pt-1">
        <p className="font-sans text-12 font-semibold uppercase tracking-[0.14em] text-vermilion">
          {brand.feedEyebrow}
        </p>
        <h1 className="mt-1.5 font-serif text-32 font-semibold leading-[1.08] tracking-[-0.015em] text-ink sm:text-38">
          {brand.feedHeading}
        </h1>
        <p className="mt-2 max-w-[54ch] font-serif text-19 italic leading-snug text-muted">
          {brand.tagline}
        </p>
      </header>

      <FeaturedCard question={featured} />

      <section aria-label="Question stream" className="space-y-3.5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="font-serif text-24 font-semibold text-ink">Questions</h2>
          <div
            role="group"
            aria-label="Filter questions"
            className="inline-flex flex-wrap items-center gap-1 rounded-btn border border-line bg-paper p-1"
          >
            {feedFilters.map((item) => {
              const active = filter === item.id
              return (
                <button
                  key={item.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setFilter(item.id)}
                  className={`inline-flex min-h-11 items-center gap-1.5 rounded-2 px-3 font-sans text-13 font-semibold transition-colors duration-150 sm:min-h-9 ${
                    active
                      ? 'bg-forest text-paper'
                      : 'text-muted hover:bg-sage/60 hover:text-ink'
                  }`}
                >
                  {item.label}
                  <span
                    className={`tabular text-12 ${active ? 'text-paper/80' : 'text-muted'}`}
                  >
                    {counts[item.id]}
                  </span>
                </button>
              )
            })}
          </div>
        </div>

        <p className="sr-only" aria-live="polite">
          {stream.length} questions shown, {totalForFilter} available on this tab
        </p>

        {stream.length === 0 ? (
          <div className="rounded-card border border-line bg-paper p-6 text-center">
            <p className="font-serif text-22 font-medium text-ink">{uiCopy.emptyFilter}</p>
            <div className="mt-4">
              <a
                href={hrefFor(`/write/${featured.slug}`)}
                onClick={(event) => {
                  event.preventDefault()
                  navigate(`/write/${featured.slug}`)
                }}
                className="inline-flex min-h-11 items-center text-14 font-semibold text-vermilion underline decoration-2 underline-offset-4"
              >
                {uiCopy.writeAnswer}
              </a>
            </div>
          </div>
        ) : (
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={filter}
              initial={reduced ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.16 }}
              className="divide-y divide-line overflow-hidden rounded-card border border-line bg-paper"
            >
              {stream.map((question) => (
                <QuestionRow key={question.slug} question={question} />
              ))}
            </motion.div>
          </AnimatePresence>
        )}
      </section>

      {/* Below 820px trusted-guide essentials appear after the stream */}
      <section className="rounded-card border border-line bg-paper p-4 wide:hidden">
        <div className="flex items-center justify-between gap-2">
          <h2 className="font-serif text-20 font-semibold text-ink">{uiCopy.trustedGuides}</h2>
          <Users size={17} aria-hidden="true" className="text-forest" />
        </div>
        <ul className="mt-3 grid gap-2 sm:grid-cols-3">
          {(['maren', 'dev', 'jonas'] as const).map((id) => {
            const person = contributorById(id)
            const target =
              person.id === 'maren'
                ? questions[0]
                : person.id === 'dev'
                  ? questions[1]
                  : questions[6]
            return (
              <li key={id}>
                <a
                  href={hrefFor(`/question/${target.slug}`)}
                  onClick={(event) => {
                    event.preventDefault()
                    navigate(`/question/${target.slug}`)
                  }}
                  className="flex items-center gap-2.5 rounded-btn border border-line p-2 hover:bg-sage/40"
                >
                  <Portrait
                    spec={person.portrait}
                    size={34}
                    label={`Geometric portrait of ${person.name}`}
                  />
                  <span className="min-w-0">
                    <span className="block truncate font-sans text-13 font-semibold text-ink">
                      {person.name}
                    </span>
                    <span className="block truncate font-sans text-12 text-muted">
                      {person.specialty}
                    </span>
                  </span>
                </a>
              </li>
            )
          })}
        </ul>
        <button
          type="button"
          onClick={onOpenContributors}
          className="mt-3 inline-flex min-h-11 items-center gap-1.5 font-sans text-13 font-semibold text-forest underline decoration-vermilion decoration-2 underline-offset-4"
        >
          More community context
          <ArrowUpRight size={14} aria-hidden="true" />
        </button>
      </section>
    </div>
  )
}

function FeaturedCard({ question }: { question: Question }) {
  const { answerFor } = useCommunity()
  const first = question.answers[0]
  const author = contributorById(first.authorId)
  const topic = topicById(question.topicIds[0])
  const localCount = answerFor(question.slug).length
  const firstBlock = first.blocks.find((block) => block.type === 'paragraph')
  const answerExcerpt =
    firstBlock && firstBlock.type === 'paragraph'
      ? firstBlock.text
          .split(/(?<=[.!?])\s+/)
          .slice(0, 2)
          .join(' ')
      : question.excerpt

  const openQuestion = () => navigate(`/question/${question.slug}`)

  return (
    <article className="relative overflow-hidden rounded-panel border border-line bg-paper shadow-[0_1px_0_rgba(32,42,36,0.03)]">
      <div className="absolute inset-x-0 top-0 h-0.5 bg-vermilion" aria-hidden="true" />
      <div className="grid gap-0 lg:grid-cols-[minmax(0,62fr)_minmax(0,38fr)]">
        <div className="min-w-0 p-5 sm:p-6 lg:pr-5">
          <div className="flex flex-wrap items-center gap-2">
            <Pill tone="blush">{topic.name}</Pill>
            <Pill tone="sage">Community field note</Pill>
          </div>

          <h2 className="mt-3.5 font-serif text-24 font-semibold leading-[1.15] tracking-[-0.01em] text-ink sm:text-28">
            <a
              href={hrefFor(`/question/${question.slug}`)}
              onClick={(event) => {
                event.preventDefault()
                openQuestion()
              }}
              className="transition-colors hover:text-forest"
            >
              {question.title}
            </a>
          </h2>

          <p className="mt-3 font-sans text-15 leading-relaxed text-ink/85">
            {question.excerpt}
          </p>

          <div className="mt-4 rounded-btn border-l-3 border-vermilion bg-canvas/70 py-2.5 pl-3.5 pr-3">
            <p className="font-sans text-11 font-semibold uppercase tracking-[0.1em] text-muted">
              {author.name} · {author.specialty}
            </p>
            <p className="mt-1 font-serif text-17 leading-snug text-ink/90">
              <a
                href={hrefFor(`/question/${question.slug}`)}
                onClick={(event) => {
                  event.preventDefault()
                  openQuestion()
                }}
                className="hover:underline hover:decoration-vermilion hover:decoration-2 hover:underline-offset-2"
              >
                “{answerExcerpt}”
              </a>
            </p>
          </div>

          <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-2 font-sans text-13 text-muted">
            <span>Asked by {question.askedBy}</span>
            <span aria-hidden="true">·</span>
            <span>{uiCopy.sampleAnswers(question.answers.length + localCount)}</span>
            <span aria-hidden="true">·</span>
            <span className="tabular">{uiCopy.sampleReads(question.reads)}</span>
          </div>

          <div className="mt-5 flex flex-wrap items-center gap-3">
            <UpvoteButton
              base={question.votes}
              id={`q:${question.slug}`}
              label={`featured question: ${question.title}`}
              horizontal
            />
            <a
              href={hrefFor(`/question/${question.slug}`)}
              onClick={(event) => {
                event.preventDefault()
                openQuestion()
              }}
              className="inline-flex min-h-11 items-center gap-1 font-sans text-14 font-semibold text-forest underline decoration-vermilion decoration-2 underline-offset-4 hover:text-ink"
            >
              {uiCopy.readAnswers(question.answers.length + localCount)}
              <ChevronRight size={16} aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="border-t border-line bg-sage/30 p-4 sm:p-5 lg:border-l lg:border-t-0">
          <FieldNoteDiagram spec={question.diagram} />
        </div>
      </div>
    </article>
  )
}

function QuestionRow({ question }: { question: Question }) {
  const { answerFor } = useCommunity()
  const top = question.answers[0]
  const localAnswers = answerFor(question.slug)
  const localCount = localAnswers.length
  const totalAnswers = question.answers.length + localCount

  return (
    <article className="flex min-w-0 gap-3 p-4 sm:gap-5 sm:p-5.5">
      <div className="flex w-12 shrink-0 flex-col items-center sm:w-12">
        <UpvoteButton base={question.votes} id={`q:${question.slug}`} label={question.title} />
      </div>

      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-1.5">
          <TopicChip topicId={question.topicIds[0]} />
          {question.topicIds[1] && <TopicChip topicId={question.topicIds[1]} />}
        </div>

        <h3 className="mt-2 font-serif text-21 font-semibold leading-snug tracking-[-0.005em] text-ink sm:text-23">
          <a
            href={hrefFor(`/question/${question.slug}`)}
            onClick={(event) => {
              event.preventDefault()
              navigate(`/question/${question.slug}`)
            }}
            className="transition-colors hover:text-forest"
          >
            {question.title}
          </a>
        </h3>

        <p className="mt-1.5 line-clamp-2 font-sans text-15 leading-relaxed text-muted">
          {top
            ? top.blocks[0].type === 'paragraph' || top.blocks[0].type === 'quote'
              ? top.blocks[0].text
              : question.excerpt
            : markdownPlainText(localAnswers[0]?.text ?? question.excerpt)}
        </p>

        <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-2">
          {top ? (
            <>
              <div className="flex min-w-0 items-center gap-2">
                <Portrait
                  spec={contributorById(top.authorId).portrait}
                  size={28}
                  label={`Geometric portrait of ${contributorById(top.authorId).name}`}
                />
                <span className="truncate font-sans text-13 font-semibold text-ink">
                  {contributorById(top.authorId).name}
                </span>
              </div>
              <span className="hidden font-sans text-12 text-gold sm:inline">
                {contributorById(top.authorId).badgeId === 'community-anchor'
                  ? 'Community Anchor'
                  : contributorById(top.authorId).badgeId === 'trusted-guide'
                    ? 'Trusted Guide'
                    : 'Helpful Hand'}
              </span>
            </>
          ) : localAnswers.length > 0 ? (
            <span className="font-sans text-13 text-muted">{uiCopy.localAnswer}</span>
          ) : (
            <span className="font-sans text-13 text-muted">{uiCopy.openQuestion}</span>
          )}
          <span className="ml-auto hidden font-sans text-13 text-muted sm:inline">
            {uiCopy.answersCount(question.answers.length + localCount)}
          </span>
          <span className="hidden font-sans text-13 text-muted sm:inline">·</span>
          <span className="hidden font-sans text-13 text-muted sm:inline">
            {uiCopy.sampleReads(question.reads)}
          </span>
        </div>

        {/* Mobile metadata row with compact actions */}
        <div className="mt-2.5 flex flex-wrap items-center justify-between gap-3 font-sans text-13 text-muted sm:hidden">
          {totalAnswers === 0 ? (
            <a
              href={hrefFor(`/write/${question.slug}`)}
              onClick={(event) => {
                event.preventDefault()
                navigate(`/write/${question.slug}`)
              }}
              className="inline-flex min-h-11 items-center font-semibold text-vermilion underline decoration-2 underline-offset-2"
            >
              {uiCopy.writeFirstAnswer}
            </a>
          ) : (
            <span>{uiCopy.answersCount(question.answers.length + localCount)}</span>
          )}
          <span className="tabular">{formatCompact(question.reads)} reads</span>
        </div>
        <span className="sr-only">
          {totalAnswers === 0
            ? `${uiCopy.writeFirstAnswer} for ${question.title}`
            : uiCopy.answersCount(question.answers.length + localCount)}
        </span>
      </div>

      {totalAnswers === 0 && (
        <div className="hidden shrink-0 items-start pt-1 sm:block">
          <a
            href={hrefFor(`/write/${question.slug}`)}
            onClick={(event) => {
              event.preventDefault()
              navigate(`/write/${question.slug}`)
            }}
            className="inline-flex min-h-11 items-center gap-1.5 rounded-btn border border-vermilion px-3 font-sans text-13 font-semibold text-vermilion hover:bg-blush"
          >
            <PenLine size={14} aria-hidden="true" />
            {uiCopy.writeFirstAnswer}
          </a>
        </div>
      )}
    </article>
  )
}
