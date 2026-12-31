import { BadgeCheck, BookOpen, Check, Compass, Info, Plus } from 'lucide-react'
import {
  answerGuidelines,
  badgeById,
  brand,
  contributors,
  strongestQuestionForContributor,
  topics,
  uiCopy,
  type ContributorId,
} from '../content.ts'
import { badgeForPoints } from '../lib/filters.ts'
import { hrefFor, navigate, type Route } from '../lib/router.ts'
import { useCommunity } from '../store.tsx'
import { Portrait } from './Artwork.tsx'
import { BadgeLabel } from './ui.tsx'

// ---------------------------------------------------------------------------
// Left rail — navigation, topics with follow state, local profile
// ---------------------------------------------------------------------------
export function LeftRail({ route, onOpenTopics }: { route: Route; onOpenTopics: () => void }) {
  const { isFollowing, totalPoints, dispatch, announceLive } = useCommunity()
  const currentBadge = badgeById(badgeForPoints(totalPoints))
  const remaining = Math.max(0, brand.trustedGuidePoints - totalPoints)
  const progress = Math.min(100, Math.round((totalPoints / brand.trustedGuidePoints) * 100))

  return (
    <aside aria-label="Topics and local profile" className="hidden rail:block">
      <div className="sticky-rail space-y-4 pr-1">
        <nav aria-label="Community sections" className="space-y-1">
          <a
            href={hrefFor('/')}
            onClick={(event) => {
              event.preventDefault()
              navigate('/')
            }}
            aria-current={route.name === 'feed' ? 'page' : undefined}
            className={`flex h-9 items-center gap-2.5 rounded-btn px-3 font-sans text-13 font-semibold transition-colors ${
              route.name === 'feed' ? 'bg-forest text-paper' : 'text-ink hover:bg-sage/70'
            }`}
          >
            <Compass size={16} aria-hidden="true" />
            {uiCopy.navFeed}
          </a>
          <button
            type="button"
            onClick={onOpenTopics}
            className="flex h-9 w-full items-center gap-2.5 rounded-btn px-3 text-left font-sans text-13 font-semibold text-ink transition-colors hover:bg-sage/70"
          >
            <BookOpen size={16} aria-hidden="true" />
            {uiCopy.navTopics}
          </button>
        </nav>

        <div id="topic-rail" tabIndex={-1} className="border-t border-line pt-3">
          <p className="px-3 pb-1 font-sans text-11 font-semibold uppercase tracking-[0.12em] text-muted">
            {uiCopy.topicsHeading}
          </p>
          <ul className="space-y-0.5">
            {topics.map((topic) => {
              const followed = isFollowing(topic.id)
              const active = route.name === 'topic' && route.slug === topic.id
              return (
                <li key={topic.id}>
                  <div
                    className={`flex h-9 items-center justify-between gap-2 rounded-btn px-3 transition-colors duration-150 ${
                      active ? 'bg-sage text-forest' : 'hover:bg-sage/50'
                    }`}
                  >
                    <a
                      href={hrefFor(`/topic/${topic.id}`)}
                      aria-current={active ? 'page' : undefined}
                      onClick={(event) => {
                        event.preventDefault()
                        navigate(`/topic/${topic.id}`)
                      }}
                      className="flex min-w-0 flex-1 items-center gap-1.5 font-sans text-13 font-medium text-ink"
                    >
                      {followed && (
                        <span
                          className="size-1.5 shrink-0 rounded-full bg-forest"
                          aria-label="Followed"
                        />
                      )}
                      <span className="truncate">{topic.name}</span>
                    </a>
                    <span
                      className="tabular shrink-0 font-sans text-12 text-muted"
                      aria-label={`${topic.questionCount} questions`}
                    >
                      {topic.questionCount}
                    </span>
                    <button
                      type="button"
                      aria-label={followed ? `Unfollow ${topic.name}` : `Follow ${topic.name}`}
                      title={followed ? `Unfollow ${topic.name}` : `Follow ${topic.name}`}
                      aria-pressed={followed}
                      onClick={() => {
                        dispatch({ type: 'toggle-follow', topicId: topic.id })
                        announceLive(
                          followed ? `Unfollowed ${topic.name}` : `Following ${topic.name}`,
                        )
                      }}
                      className="inline-flex size-6 shrink-0 items-center justify-center rounded-full text-muted hover:bg-sage hover:text-forest"
                    >
                      {followed ? (
                        <Check size={13} aria-hidden="true" />
                      ) : (
                        <Plus size={13} aria-hidden="true" />
                      )}
                    </button>
                  </div>
                </li>
              )
            })}
          </ul>
        </div>

        <section
          aria-label={uiCopy.localProfile}
          className="rounded-card border border-line bg-paper p-3.5"
        >
          <p className="font-sans text-11 font-semibold uppercase tracking-[0.12em] text-muted">
            {uiCopy.localProfile}
          </p>
          <div className="mt-2.5 flex items-center gap-2.5">
            <Portrait
              spec={contributors.find((p) => p.id === 'guest')!.portrait}
              size={38}
              label="Geometric portrait of the guest contributor"
            />
            <div className="min-w-0">
              <p className="truncate font-sans text-14 font-semibold text-ink">
                {brand.guestName}
              </p>
              <p className="tabular font-sans text-12 text-muted">
                {totalPoints} {uiCopy.localProfileSuffix}
              </p>
            </div>
          </div>
          <div className="mt-2.5">
            <BadgeLabel badgeId={currentBadge.id} variant="quiet" />
          </div>
          <div className="mt-2.5 h-2 w-full overflow-hidden rounded-full bg-sage">
            <div
              className="h-full rounded-full bg-forest transition-[width] duration-200 motion-reduce:transition-none"
              style={{ width: `${progress}%` }}
            />
          </div>
          <p className="tabular mt-1.5 font-sans text-12 text-muted">
            {remaining > 0
              ? uiCopy.pointsToTrustedGuide(remaining)
              : 'Trusted Guide reached locally'}
          </p>
          <a
            href={hrefFor('/reputation')}
            onClick={(event) => {
              event.preventDefault()
              navigate('/reputation')
            }}
            className="mt-2.5 inline-block font-sans text-13 font-semibold text-forest underline decoration-vermilion decoration-2 underline-offset-4 hover:text-ink"
          >
            {uiCopy.howReputationWorks}
          </a>
        </section>

        <p className="px-1 font-sans text-12 text-muted">{brand.tagline}</p>
      </div>
    </aside>
  )
}

// ---------------------------------------------------------------------------
// Right rail — trusted guides + answer guidelines + demo data note
// ---------------------------------------------------------------------------
const TRUSTED_IDS: ContributorId[] = ['maren', 'dev', 'jonas']

export function RightRail() {
  return (
    <aside aria-label="Contributors and answer guidelines" className="hidden wide:block">
      <div className="sticky-rail space-y-4">
        <TrustedPanel />
        <GuidelinePanel />
      </div>
    </aside>
  )
}

function TrustedPanel() {
  return (
    <section className="rounded-card border border-line bg-paper p-4">
      <div className="flex items-center justify-between gap-2">
        <h2 className="font-serif text-20 font-semibold text-ink">{uiCopy.trustedGuides}</h2>
        <BadgeCheck size={17} aria-hidden="true" className="text-forest" />
      </div>
      <ul className="mt-3 space-y-2">
        {TRUSTED_IDS.map((id) => {
          const person = contributors.find((p) => p.id === id)!
          const badge = badgeById(person.badgeId)
          const target = strongestQuestionForContributor(id)
          return (
            <li key={id}>
              <a
                href={hrefFor(`/question/${target.slug}`)}
                onClick={(event) => {
                  event.preventDefault()
                  navigate(`/question/${target.slug}`)
                }}
                className="flex items-start gap-3 rounded-btn p-1.5 transition-colors duration-150 hover:bg-sage/60"
              >
                <Portrait
                  spec={person.portrait}
                  size={40}
                  label={`Geometric portrait of ${person.name}`}
                />
                <span className="min-w-0 flex-1">
                  <span className="block font-sans text-14 font-semibold leading-tight text-ink">
                    {person.name}
                  </span>
                  <span className="mt-0.5 block font-sans text-12 leading-4 text-muted">
                    {person.specialty}
                  </span>
                  <span className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-0.5 font-sans text-12">
                    <span className="font-semibold text-gold">{badge.name}</span>
                    <span className="tabular text-muted">
                      {person.points.toLocaleString('en-US')} points
                    </span>
                  </span>
                </span>
              </a>
            </li>
          )
        })}
      </ul>
      <p className="mt-3 border-t border-line pt-2.5 font-sans text-12 leading-4 text-muted">
        {brand.demoDataNote}
      </p>
    </section>
  )
}

function GuidelinePanel() {
  return (
    <section className="rounded-card border border-line bg-paper p-4">
      <div className="flex items-center gap-2">
        <Info size={17} aria-hidden="true" className="text-forest" />
        <h2 className="font-serif text-20 font-semibold text-ink">{uiCopy.betterAnswer}</h2>
      </div>
      <ul className="mt-3 space-y-2.5">
        {answerGuidelines.map((line, index) => (
          <li key={line} className="flex gap-2.5 font-sans text-14 leading-snug text-ink/90">
            <span className="tabular mt-0.5 inline-flex size-5 shrink-0 items-center justify-center rounded-full bg-sage font-sans text-11 font-bold text-forest">
              {index + 1}
            </span>
            <span>{line}</span>
          </li>
        ))}
      </ul>
      <a
        href={hrefFor('/reputation')}
        onClick={(event) => {
          event.preventDefault()
          navigate('/reputation')
        }}
        className="mt-3 inline-block font-sans text-13 font-semibold text-forest underline decoration-vermilion decoration-2 underline-offset-4 hover:text-ink"
      >
        {uiCopy.readStandards}
      </a>
    </section>
  )
}

// ---------------------------------------------------------------------------
// Mobile drawer bodies (rendered inside Drawer)
// ---------------------------------------------------------------------------
export function TopicsDrawerBody() {
  const { isFollowing, dispatch, setDrawer, announceLive } = useCommunity()
  return (
    <div className="space-y-1">
      <p className="px-2 pb-1 font-sans text-12 text-muted">
        Follow a topic to mark it in this browser. Counts are sample data.
      </p>
      <ul className="space-y-1">
        {topics.map((topic) => {
          const followed = isFollowing(topic.id)
          return (
            <li key={topic.id}>
              <div className="flex items-center justify-between gap-2 rounded-btn px-2 py-1 hover:bg-sage/50">
                <a
                  href={hrefFor(`/topic/${topic.id}`)}
                  onClick={(event) => {
                    event.preventDefault()
                    setDrawer(null)
                    navigate(`/topic/${topic.id}`)
                  }}
                  className="flex min-w-0 flex-1 items-center gap-2 py-2 font-sans text-15 font-medium text-ink"
                >
                  {followed && (
                    <span
                      className="size-2 shrink-0 rounded-full bg-forest"
                      aria-hidden="true"
                    />
                  )}
                  <span className="truncate">{topic.name}</span>
                </a>
                <button
                  type="button"
                  aria-pressed={followed}
                  aria-label={followed ? `Unfollow ${topic.name}` : `Follow ${topic.name}`}
                  onClick={() => {
                    dispatch({ type: 'toggle-follow', topicId: topic.id })
                    announceLive(
                      followed ? `Unfollowed ${topic.name}` : `Following ${topic.name}`,
                    )
                  }}
                  className={`min-h-11 shrink-0 rounded-btn border px-3 font-sans text-12 font-semibold ${
                    followed
                      ? 'border-forest/25 bg-sage text-forest'
                      : 'border-line bg-paper text-ink hover:bg-sage/60'
                  }`}
                >
                  {followed ? uiCopy.following : uiCopy.followTopic}
                </button>
              </div>
            </li>
          )
        })}
      </ul>
    </div>
  )
}

export function ContributorsDrawerBody({ questionSlug }: { questionSlug?: string }) {
  const { setDrawer } = useCommunity()
  return (
    <div className="space-y-4">
      <TrustedPanel />
      <GuidelinePanel />
      {questionSlug && (
        <a
          href={hrefFor(`/question/${questionSlug}`)}
          onClick={(event) => {
            event.preventDefault()
            setDrawer(null)
            navigate(`/question/${questionSlug}`)
          }}
          className="inline-block font-sans text-13 font-semibold text-forest underline decoration-vermilion decoration-2 underline-offset-4"
        >
          Back to the question
        </a>
      )}
    </div>
  )
}
