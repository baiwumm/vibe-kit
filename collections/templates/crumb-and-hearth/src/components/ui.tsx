import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { ArrowUp, Check, Plus } from 'lucide-react'
import {
  badgeById,
  contributorById,
  topicById,
  uiCopy,
  type BadgeId,
  type ContributorId,
} from '../content.ts'
import { hrefFor, navigate } from '../lib/router.ts'
import { useCommunity } from '../store.tsx'
import { BadgeEmblem, Portrait } from './Artwork.tsx'

export function Pill({
  children,
  tone = 'sage',
  className = '',
}: {
  children: React.ReactNode
  tone?: 'sage' | 'blush' | 'forest' | 'gold' | 'paper' | 'outline'
  className?: string
}) {
  const tones: Record<string, string> = {
    sage: 'border-transparent bg-sage text-forest',
    blush: 'border-transparent bg-blush text-vermilion',
    forest: 'border-transparent bg-forest text-paper',
    gold: 'border-transparent bg-gold-soft text-gold',
    paper: 'border-line bg-paper text-ink',
    outline: 'border-forest/25 bg-transparent text-forest',
  }
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 font-sans text-12 font-semibold leading-5 ${tones[tone]} ${className}`}
    >
      {children}
    </span>
  )
}

export function BadgeLabel({
  badgeId,
  variant = 'default',
}: {
  badgeId: BadgeId
  variant?: 'default' | 'compact' | 'quiet'
}) {
  const badge = badgeById(badgeId)
  return (
    <span
      className={`inline-flex shrink-0 items-center gap-1.5 rounded-full font-sans font-semibold text-gold ${
        variant === 'compact'
          ? 'bg-transparent px-0 text-12'
          : variant === 'quiet'
            ? 'border border-gold/25 bg-paper px-2.5 py-0.5 text-12'
            : 'bg-blush px-2.5 py-0.5 text-12'
      }`}
    >
      <BadgeEmblem id={badgeId} size={variant === 'compact' ? 13 : 14} />
      {badge.name}
    </span>
  )
}

export function UpvoteButton({
  base,
  id,
  label,
  size = 'sm',
  horizontal = false,
  className = '',
}: {
  base: number
  id: string
  label: string
  size?: 'sm' | 'md' | 'lg'
  horizontal?: boolean
  className?: string
}) {
  const { displayVotes, isUpvoted, dispatch, announceLive } = useCommunity()
  const reduced = useReducedMotion()
  const voted = isUpvoted(id)
  const count = displayVotes(base, id)

  const dimension =
    size === 'lg'
      ? horizontal
        ? 'min-h-11 min-w-36 flex-row gap-2 rounded-btn px-4'
        : 'min-h-16 w-14 flex-col gap-1 rounded-btn px-2 py-2'
      : horizontal
        ? 'min-h-11 min-w-28 flex-row gap-2 rounded-btn px-3'
        : 'min-h-11 min-w-11 flex-col gap-0.5 rounded-btn px-1 py-1'

  return (
    <button
      type="button"
      aria-pressed={voted}
      aria-label={`${voted ? uiCopy.votedLabel : uiCopy.upvoteLabel}: ${label}, ${count} ${count === 1 ? 'vote' : 'votes'}`}
      onClick={() => {
        dispatch({ type: 'toggle-upvote', id })
        announceLive(
          voted ? `Upvote removed. ${count - 1} votes.` : `Upvoted. ${count + 1} votes.`,
        )
      }}
      className={`inline-flex shrink-0 items-center justify-center border transition-colors duration-150 active:scale-100 ${dimension} ${
        voted
          ? 'border-vermilion/35 bg-blush text-vermilion'
          : 'border-line bg-paper text-ink hover:border-forest/40 hover:bg-sage/50'
      } ${className}`}
    >
      <ArrowUp
        size={size === 'sm' ? 15 : 18}
        strokeWidth={2.4}
        aria-hidden="true"
        className="shrink-0"
      />
      <span
        className={`tabular font-sans font-bold leading-none ${size === 'lg' ? 'text-16' : 'text-13'}`}
      >
        <AnimatePresence initial={false} mode="popLayout">
          {reduced ? (
            <span key={count}>{count}</span>
          ) : (
            <motion.span
              key={count}
              initial={{ opacity: 0, y: voted ? 3 : -3 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: voted ? -3 : 3 }}
              transition={{ duration: 0.14 }}
              className="inline-block"
            >
              {count}
            </motion.span>
          )}
        </AnimatePresence>
      </span>
    </button>
  )
}

export function TopicChip({
  topicId,
  tone = 'paper',
}: {
  topicId: string
  tone?: 'paper' | 'onForest'
}) {
  const topic = topicById(topicId)
  return (
    <a
      href={hrefFor(`/topic/${topic.id}`)}
      onClick={(event) => {
        event.preventDefault()
        navigate(`/topic/${topic.id}`)
      }}
      className={`inline-flex max-w-full items-center rounded-full border px-2.5 py-0.5 font-sans text-12 font-semibold transition-colors ${
        tone === 'onForest'
          ? 'border-paper/25 bg-paper/10 text-paper hover:bg-paper/20'
          : 'border-line bg-paper text-muted hover:border-forest/40 hover:text-forest'
      }`}
    >
      <span className="truncate">{topic.name}</span>
    </a>
  )
}

export function FollowButton({
  topicId,
  fullWidth = false,
}: {
  topicId: string
  fullWidth?: boolean
}) {
  const { isFollowing, dispatch, announceLive } = useCommunity()
  const reduced = useReducedMotion()
  const followed = isFollowing(topicId)
  const topic = topicById(topicId)

  return (
    <button
      type="button"
      aria-pressed={followed}
      aria-label={followed ? `Unfollow ${topic.name}` : `Follow ${topic.name}`}
      onClick={() => {
        dispatch({ type: 'toggle-follow', topicId })
        announceLive(followed ? `Unfollowed ${topic.name}` : `Following ${topic.name}`)
      }}
      className={`inline-flex min-h-11 items-center justify-center gap-2 rounded-btn px-4 font-sans text-14 font-semibold transition-colors duration-150 ${
        fullWidth ? 'w-full' : 'min-w-36'
      } ${
        followed
          ? 'border border-forest/25 bg-sage text-forest'
          : 'border border-transparent bg-forest text-paper hover:bg-forest-hover'
      }`}
    >
      <AnimatePresence initial={false} mode="wait">
        <motion.span
          key={followed ? 'following' : 'follow'}
          initial={reduced ? false : { opacity: 0, y: 2 }}
          animate={{ opacity: 1, y: 0 }}
          exit={reduced ? { opacity: 0 } : { opacity: 0, y: -2 }}
          transition={{ duration: 0.16, ease: 'easeOut' }}
          className="inline-flex items-center gap-2 whitespace-nowrap"
        >
          {followed ? (
            <Check size={16} aria-hidden="true" />
          ) : (
            <Plus size={16} aria-hidden="true" />
          )}
          {followed ? uiCopy.following : uiCopy.followTopic}
        </motion.span>
      </AnimatePresence>
    </button>
  )
}

export function AuthorRow({
  contributorId,
  onActivate,
  active = false,
  portraitSize = 48,
  showPoints = true,
}: {
  contributorId: ContributorId
  onActivate?: () => void
  active?: boolean
  portraitSize?: number
  showPoints?: boolean
}) {
  const person = contributorById(contributorId)
  const badge = badgeById(person.badgeId)
  const body = (
    <>
      <Portrait
        spec={person.portrait}
        size={portraitSize}
        label={`Geometric portrait of ${person.name}`}
      />
      <span className="min-w-0 flex-1 text-left">
        <span className="flex flex-wrap items-center gap-x-2 gap-y-1">
          <span className="font-sans text-14 font-semibold leading-tight text-ink">
            {person.name}
          </span>
          <span className="inline-flex items-center gap-1 font-sans text-12 font-semibold text-gold">
            <BadgeEmblem id={person.badgeId} size={13} />
            {badge.name}
          </span>
        </span>
        <span className="mt-0.5 flex flex-wrap items-center gap-x-2 gap-y-0.5 font-sans text-12 leading-4 text-muted">
          <span>{person.specialty}</span>
          {showPoints && (
            <span className="tabular">{person.points.toLocaleString('en-US')} points</span>
          )}
        </span>
      </span>
    </>
  )

  if (onActivate) {
    return (
      <button
        type="button"
        onClick={onActivate}
        aria-pressed={active}
        className={`flex w-full min-w-0 items-center gap-3 rounded-btn p-1.5 text-left transition-colors duration-150 hover:bg-sage/60 ${
          active ? 'bg-sage/70' : ''
        }`}
      >
        {body}
      </button>
    )
  }

  return <div className="flex w-full min-w-0 items-center gap-3 p-1.5">{body}</div>
}
