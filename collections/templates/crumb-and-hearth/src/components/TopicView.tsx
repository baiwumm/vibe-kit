import { useMemo, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { PenLine } from 'lucide-react'
import {
  badgeById,
  contributorById,
  featuredQuestion,
  formatCompact,
  questions,
  strongestQuestionForContributor,
  topicBySlug,
  topicTabs,
  uiCopy,
  type TopicTabId,
} from '../content.ts'
import { filterTopicQuestions } from '../lib/filters.ts'
import { markdownPlainText } from '../lib/markdown-core.ts'
import { hrefFor, navigate } from '../lib/router.ts'
import { useCommunity } from '../store.tsx'
import { Portrait, TopicEmblem } from './Artwork.tsx'
import { FollowButton, TopicChip, UpvoteButton } from './ui.tsx'

export function TopicView({ slug }: { slug: string | null }) {
  const topic = topicBySlug(slug)
  const { isFollowing, answerFor, displayVotes, publishedAnswers } = useCommunity()
  const reduced = useReducedMotion()
  const [tab, setTab] = useState<TopicTabId>('top')
  const followed = isFollowing(topic.id)
  const followerCount = topic.followerCount + (followed ? 1 : 0)
  const answeredSlugs = useMemo(
    () => new Set(publishedAnswers.map((answer) => answer.questionSlug)),
    [publishedAnswers],
  )

  const counts = useMemo(
    () => ({
      top: filterTopicQuestions(questions, topic.id, 'top', answeredSlugs).length,
      unanswered: filterTopicQuestions(questions, topic.id, 'unanswered', answeredSlugs).length,
      all: filterTopicQuestions(questions, topic.id, 'all', answeredSlugs).length,
    }),
    [answeredSlugs, topic.id],
  )

  const list = useMemo(
    () => filterTopicQuestions(questions, topic.id, tab, answeredSlugs),
    [answeredSlugs, tab, topic.id],
  )
  const related = topic.relatedTopicIds.map((id) => topicBySlug(id))

  return (
    <div className="min-w-0 space-y-6">
      <section
        className="plot-grid-pattern relative overflow-hidden rounded-panel bg-forest p-5 text-paper sm:p-8"
        aria-labelledby="topic-title"
      >
        <div className="pointer-events-none absolute -right-8 -top-8 opacity-20 sm:right-4 sm:top-6 sm:opacity-100">
          <TopicEmblem seed={topic.emblemSeed} size={200} />
        </div>

        <div className="relative z-10 max-w-[62ch]">
          <p className="font-sans text-12 font-semibold uppercase tracking-[0.16em] text-sage">
            TOPIC
          </p>
          <h1
            id="topic-title"
            className="mt-2 font-serif text-32 font-semibold leading-[1.05] tracking-[-0.015em] text-paper sm:text-46"
          >
            {topic.name}
          </h1>
          <p className="mt-3 font-sans text-16 leading-relaxed text-paper/90">
            {topic.description}
          </p>

          <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-1 font-sans text-14 text-paper/85">
            <span className="tabular">{uiCopy.sampleQuestions(topic.questionCount)}</span>
            <span aria-hidden="true">·</span>
            <span className="tabular" aria-live="polite">
              {uiCopy.sampleFollowers(followerCount)}
            </span>
          </div>

          <div className="mt-5 flex flex-wrap items-center gap-3">
            <div className="rounded-btn bg-paper/10 p-0.5">
              <FollowButton topicId={topic.id} />
            </div>
            <a
              href={hrefFor(`/write/${featuredQuestion.slug}`)}
              onClick={(event) => {
                event.preventDefault()
                navigate(`/write/${featuredQuestion.slug}`)
              }}
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-btn border border-paper/40 px-4 font-sans text-14 font-semibold text-paper transition-colors hover:bg-paper/10"
            >
              <PenLine size={16} aria-hidden="true" />
              {uiCopy.writeAnswer}
            </a>
          </div>
          <p className="mt-4 font-sans text-12 text-paper/70">{topicMetricsCaption}</p>
        </div>
      </section>

      <div className="grid min-w-0 gap-6 lg:grid-cols-[minmax(0,1fr)_240px]">
        <div className="min-w-0 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div
              role="group"
              aria-label="Filter topic questions"
              className="flex max-w-full items-center gap-1 overflow-x-auto rounded-btn border border-line bg-paper p-1"
            >
              {topicTabs.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  aria-pressed={tab === item.id}
                  onClick={() => setTab(item.id)}
                  className={`inline-flex min-h-11 shrink-0 items-center gap-1.5 rounded-2 px-3 font-sans text-13 font-semibold transition-colors ${
                    tab === item.id
                      ? 'bg-forest text-paper'
                      : 'text-muted hover:bg-sage/60 hover:text-ink'
                  }`}
                >
                  {item.label}
                  <span
                    className={`tabular text-12 ${tab === item.id ? 'text-paper/80' : 'text-muted'}`}
                  >
                    {counts[item.id]}
                  </span>
                </button>
              ))}
            </div>
          </div>

          <p className="sr-only" aria-live="polite">
            {list.length} {list.length === 1 ? 'question' : 'questions'} in{' '}
            {topicTabs.find((t) => t.id === tab)?.label}
          </p>

          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={tab}
              initial={reduced ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.16 }}
            >
              {list.length === 0 ? (
                <div className="rounded-card border border-line bg-paper p-6 text-center">
                  <p className="font-serif text-22 font-medium text-ink">
                    {tab === 'unanswered'
                      ? uiCopy.emptyUnansweredTopic
                      : uiCopy.emptyTopicGeneral}
                  </p>
                  <button
                    type="button"
                    onClick={() => setTab('all')}
                    className="mt-4 inline-flex min-h-11 items-center rounded-btn border border-line px-4 font-sans text-14 font-semibold text-ink hover:bg-sage/60"
                  >
                    {uiCopy.showAllQuestions}
                  </button>
                </div>
              ) : (
                <div className="divide-y divide-line overflow-hidden rounded-card border border-line bg-paper">
                  {list.map((question) => {
                    const localAnswers = answerFor(question.slug)
                    const localCount = localAnswers.length
                    const firstParagraph = question.answers[0]?.blocks.find(
                      (block) => block.type === 'paragraph',
                    )
                    const excerpt =
                      firstParagraph?.type === 'paragraph'
                        ? firstParagraph.text
                        : markdownPlainText(localAnswers[0]?.text ?? question.excerpt)
                    return (
                      <article
                        key={question.slug}
                        className="flex min-w-0 gap-3 p-4 sm:gap-5 sm:p-5.5"
                      >
                        <div className="w-12 shrink-0">
                          <UpvoteButton
                            base={question.votes}
                            id={`q:${question.slug}`}
                            label={question.title}
                          />
                        </div>
                        <div className="min-w-0 flex-1">
                          {topic.id === 'country-loaves' &&
                            question.slug === featuredQuestion.slug && (
                              <div className="mb-2.5 text-13 font-medium leading-snug text-vermilion">
                                <a
                                  href={hrefFor(`/question/${question.slug}`)}
                                  onClick={(event) => {
                                    event.preventDefault()
                                    navigate(`/question/${question.slug}`)
                                  }}
                                  className="hover:underline"
                                >
                                  Start here: match the flour and kitchen temperature you
                                  actually have, then choose the hydration.
                                </a>
                              </div>
                            )}
                          <div className="flex flex-wrap gap-1.5">
                            {question.topicIds.map((topicId) => (
                              <TopicChip key={topicId} topicId={topicId} />
                            ))}
                          </div>
                          <h3 className="mt-2 font-serif text-21 font-semibold leading-snug text-ink sm:text-23">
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
                            {excerpt}
                          </p>
                          <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 font-sans text-13 text-muted">
                            {question.answers[0] ? (
                              <span className="flex items-center gap-2">
                                <Portrait
                                  spec={contributorById(question.answers[0].authorId).portrait}
                                  size={26}
                                  label={`Geometric portrait of ${contributorById(question.answers[0].authorId).name}`}
                                />
                                <span className="font-semibold text-ink">
                                  {contributorById(question.answers[0].authorId).name}
                                </span>
                              </span>
                            ) : localCount > 0 ? (
                              <span className="font-medium text-forest">
                                {uiCopy.localAnswer}
                              </span>
                            ) : (
                              <span className="font-medium text-forest">
                                {uiCopy.writeFirstAnswer}
                              </span>
                            )}
                            <span>
                              {question.answers.length + localCount === 0
                                ? uiCopy.openQuestion
                                : uiCopy.answersCount(question.answers.length + localCount)}
                            </span>
                            <span>
                              {displayVotes(question.votes, `q:${question.slug}`)} sample votes
                              · {formatCompact(question.reads)} sample reads
                            </span>
                          </div>
                        </div>
                      </article>
                    )
                  })}
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>

        <aside aria-label={uiCopy.aboutTopic} className="min-w-0 space-y-4">
          <section className="rounded-card border border-line bg-paper p-4.5">
            <h2 className="font-serif text-21 font-semibold text-ink">{uiCopy.aboutTopic}</h2>
            <p className="mt-2 font-sans text-14 leading-relaxed text-ink/90">
              {topic.guidance}
            </p>

            <p className="mt-4 font-sans text-11 font-semibold uppercase tracking-[0.12em] text-muted">
              {uiCopy.topicHosts}
            </p>
            <ul className="mt-2 space-y-1.5">
              {topic.hostIds.map((hostId) => {
                const person = contributorById(hostId)
                const target = strongestQuestionForContributor(hostId)
                const badge = badgeById(person.badgeId)
                return (
                  <li key={hostId}>
                    <a
                      href={hrefFor(`/question/${target.slug}`)}
                      onClick={(event) => {
                        event.preventDefault()
                        navigate(`/question/${target.slug}`)
                      }}
                      className="flex items-center gap-2.5 rounded-btn p-1.5 transition-colors hover:bg-sage/60"
                    >
                      <Portrait
                        spec={person.portrait}
                        size={36}
                        label={`Geometric portrait of ${person.name}`}
                      />
                      <span className="min-w-0">
                        <span className="block truncate font-sans text-14 font-semibold text-ink">
                          {person.name}
                        </span>
                        <span className="block truncate font-sans text-12 text-gold">
                          {badge.name}
                        </span>
                      </span>
                    </a>
                  </li>
                )
              })}
            </ul>

            <p className="mt-4 font-sans text-11 font-semibold uppercase tracking-[0.12em] text-muted">
              {uiCopy.relatedTopics}
            </p>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {related.map((relatedTopic) => (
                <TopicChip key={relatedTopic.id} topicId={relatedTopic.id} />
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
              {uiCopy.howBadgesWork}
            </a>
          </section>
        </aside>
      </div>
    </div>
  )
}

const topicMetricsCaption = 'Sample topic metrics'
