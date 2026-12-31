import { motion, useReducedMotion } from 'motion/react'
import { ArrowRight, RotateCcw } from 'lucide-react'
import {
  badgeById,
  badges,
  brand,
  communityStandards,
  contributorById,
  pointRules,
  uiCopy,
  type BadgeId,
} from '../content.ts'
import { badgeForPoints } from '../lib/filters.ts'
import { hrefFor, navigate } from '../lib/router.ts'
import { useCommunity } from '../store.tsx'
import { BadgeEmblem, Portrait } from './Artwork.tsx'
import { BadgeLabel, Pill } from './ui.tsx'

export function ReputationView({ onAskReset }: { onAskReset: () => void }) {
  const { totalPoints, state } = useCommunity()
  const reduced = useReducedMotion()
  const currentBadge = badgeById(badgeForPoints(totalPoints))
  const remaining = Math.max(0, brand.trustedGuidePoints - totalPoints)
  const progress = Math.min(100, Math.round((totalPoints / brand.trustedGuidePoints) * 100))
  const guest = contributorById('guest')

  return (
    <div className="min-w-0 space-y-6">
      <header className="max-w-[62ch]">
        <h1 className="font-serif text-34 font-semibold leading-[1.08] tracking-[-0.015em] text-ink sm:text-42">
          {uiCopy.reputationTitle}
        </h1>
        <p className="mt-3 font-sans text-17 leading-relaxed text-ink/85">
          {uiCopy.reputationIntro}
        </p>
      </header>

      <section
        className="overflow-hidden rounded-panel border border-line bg-paper"
        aria-label="Your local reputation"
      >
        <div className="grid gap-0 md:grid-cols-[minmax(0,1fr)_280px]">
          <div className="min-w-0 p-5 sm:p-7">
            <div className="flex items-center gap-3">
              <Portrait
                spec={guest.portrait}
                size={56}
                label="Geometric portrait of the guest contributor"
              />
              <div className="min-w-0">
                <p className="font-sans text-11 font-semibold uppercase tracking-[0.12em] text-muted">
                  {uiCopy.localProfile}
                </p>
                <p className="font-serif text-25 font-semibold leading-tight text-ink">
                  {brand.guestName}
                </p>
              </div>
            </div>

            <div className="mt-5 flex flex-wrap items-end gap-x-6 gap-y-3">
              <div>
                <p className="tabular font-serif text-40 font-semibold leading-none text-ink">
                  {totalPoints}
                </p>
                <p className="mt-1 font-sans text-13 text-muted">
                  demo reputation points · {state.localPoints} added on this device
                </p>
              </div>
              <div className="pb-0.5">
                <BadgeLabel badgeId={currentBadge.id} />
              </div>
            </div>

            <div className="mt-5">
              <div className="flex items-center justify-between gap-3 font-sans text-13 text-muted">
                <span>Progress toward Trusted Guide</span>
                <span className="tabular font-semibold text-ink">
                  {totalPoints} / {brand.trustedGuidePoints}
                </span>
              </div>
              <div
                className="mt-2 h-2.5 w-full overflow-hidden rounded-full bg-sage"
                role="progressbar"
                aria-label="Progress toward Trusted Guide"
                aria-valuemin={0}
                aria-valuemax={brand.trustedGuidePoints}
                aria-valuenow={Math.min(totalPoints, brand.trustedGuidePoints)}
              >
                <div
                  className="h-full rounded-full bg-forest transition-[width] duration-200 motion-reduce:transition-none"
                  style={{ width: `${progress}%` }}
                />
              </div>
              <p className="tabular mt-2 font-sans text-13 text-muted">
                {remaining > 0
                  ? uiCopy.pointsToTrustedGuide(remaining)
                  : 'Trusted Guide reached locally'}{' '}
                · Publishing locally adds +{brand.localPublishPoints} demo points.
              </p>
            </div>
          </div>

          <div className="relative flex items-center justify-center bg-sage p-6">
            <motion.div
              key={state.localPoints}
              initial={reduced ? false : { opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.18 }}
              className="flex flex-col items-center gap-3"
            >
              <BadgeComposition points={totalPoints} />
              <p className="max-w-[30ch] text-center font-sans text-13 leading-snug text-forest">
                {uiCopy.reputationHeroNote}
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      <section aria-labelledby="levels-title">
        <h2 id="levels-title" className="font-serif text-26 font-semibold text-ink">
          Four levels, one purpose
        </h2>
        <p className="mt-1 max-w-[64ch] font-sans text-14 text-muted">
          Sample contributor points are fictional. Badge emblems are original geometric marks;
          thresholds are illustrative community rules.
        </p>
        <div className="mt-4 grid grid-cols-2 gap-3 lg:grid-cols-4">
          {badges.map((badge) => {
            const reached = totalPoints >= badge.threshold
            return (
              <article
                key={badge.id}
                className={`flex min-w-0 flex-col rounded-card border p-4 ${
                  badge.id === currentBadge.id
                    ? 'border-forest/30 bg-paper ring-1 ring-forest/15'
                    : 'border-line bg-paper'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex size-12 items-center justify-center rounded-xl bg-sage">
                    <BadgeEmblem id={badge.id} size={26} />
                  </span>
                  {reached && badge.threshold > 0 && <Pill tone="sage">Demo reached</Pill>}
                </div>
                <h3 className="mt-3 font-serif text-20 font-semibold leading-tight text-ink">
                  {badge.name}
                </h3>
                <p className="tabular mt-0.5 font-sans text-13 font-semibold text-forest">
                  {badge.threshold.toLocaleString('en-US')} points
                </p>
                <p className="mt-2 font-sans text-15 leading-snug text-muted">
                  {badge.description}
                </p>
              </article>
            )
          })}
        </div>
      </section>

      <section
        aria-labelledby="rules-title"
        className="min-w-0 overflow-hidden rounded-card border border-line bg-paper"
      >
        <div className="flex flex-wrap items-end justify-between gap-2 p-5 pb-3 sm:px-6">
          <div>
            <h2 id="rules-title" className="font-serif text-26 font-semibold text-ink">
              How points and answers work
            </h2>
            <p className="mt-1 font-sans text-13 text-muted">{uiCopy.illustrativeRules}</p>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="hidden w-full min-w-130 border-collapse text-left md:table">
            <thead>
              <tr className="border-y border-line bg-canvas/60 font-sans text-12 font-semibold uppercase tracking-[0.08em] text-muted">
                <th scope="col" className="px-6 py-2.5">
                  {uiCopy.contributionTableHeaders.contribution}
                </th>
                <th scope="col" className="px-4 py-2.5">
                  {uiCopy.contributionTableHeaders.value}
                </th>
                <th scope="col" className="px-6 py-2.5 text-right">
                  {uiCopy.contributionTableHeaders.points}
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {pointRules.map((rule) => (
                <tr
                  key={rule.contribution}
                  className="font-sans transition-colors hover:bg-sage/30"
                >
                  <th
                    scope="row"
                    className="px-6 py-3.5 align-top text-15 font-semibold text-ink"
                  >
                    {rule.contribution}
                    {rule.local ? (
                      <span className="ml-2 inline-flex rounded-full bg-sage px-2 py-0.5 text-11 font-semibold text-forest">
                        active locally
                      </span>
                    ) : (
                      <span className="ml-2 inline-flex rounded-full bg-canvas px-2 py-0.5 text-11 font-semibold text-muted">
                        illustration only
                      </span>
                    )}
                  </th>
                  <td className="px-4 py-3.5 align-top text-15 text-muted">{rule.value}</td>
                  <td className="tabular px-6 py-3.5 text-right align-top text-15 font-semibold text-forest">
                    +{rule.points}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <ul className="divide-y divide-line md:hidden">
          {pointRules.map((rule) => (
            <li key={rule.contribution} className="px-5 py-3.5">
              <div className="flex items-start justify-between gap-3">
                <p className="font-sans text-15 font-semibold leading-snug text-ink">
                  {rule.contribution}
                </p>
                <p className="tabular shrink-0 font-sans text-15 font-semibold text-forest">
                  +{rule.points}
                </p>
              </div>
              <p className="mt-1 font-sans text-14 leading-snug text-muted">{rule.value}</p>
              <p className="mt-1.5">
                {rule.local ? (
                  <span className="inline-flex rounded-full bg-sage px-2 py-0.5 font-sans text-11 font-semibold text-forest">
                    active locally
                  </span>
                ) : (
                  <span className="inline-flex rounded-full bg-canvas px-2 py-0.5 font-sans text-11 font-semibold text-muted">
                    illustration only
                  </span>
                )}
              </p>
            </li>
          ))}
        </ul>
      </section>

      <div className="grid gap-4 md:grid-cols-2">
        <section className="rounded-card border border-line bg-paper p-5">
          <h2 className="font-serif text-22 font-semibold text-ink">
            {uiCopy.votingPanelTitle}
          </h2>
          <p className="mt-2 font-sans text-15 leading-relaxed text-ink/85">
            {uiCopy.votingPanelBody}
          </p>
        </section>
        <section className="rounded-card border border-line bg-paper p-5">
          <h2 className="font-serif text-22 font-semibold text-ink">Badge names and context</h2>
          <p className="mt-2 font-sans text-15 leading-relaxed text-ink/85">
            Badges describe a contributor’s sample history on this demo site. They are not
            credentials, do not represent real experience, and never transfer between devices or
            browsers.
          </p>
          <a
            href={hrefFor('/')}
            onClick={(event) => {
              event.preventDefault()
              navigate('/')
            }}
            className="mt-3 inline-flex items-center gap-1.5 font-sans text-14 font-semibold text-forest underline decoration-vermilion decoration-2 underline-offset-4"
          >
            {uiCopy.exploreQuestions}
            <ArrowRight size={15} aria-hidden="true" />
          </a>
        </section>
      </div>

      <section
        className="overflow-hidden rounded-panel bg-forest"
        aria-labelledby="standards-title"
      >
        <div className="p-5 sm:p-7">
          <h2
            id="standards-title"
            className="font-serif text-28 font-semibold leading-tight text-paper sm:text-32"
          >
            {uiCopy.standardsTitle}
          </h2>
          <ol className="mt-5 divide-y divide-paper/15 border-y border-paper/15">
            {communityStandards.map((standard) => (
              <li
                key={standard.number}
                className="grid gap-2 py-4 sm:grid-cols-[56px_minmax(0,1fr)] sm:gap-4"
              >
                <span className="tabular font-serif text-20 font-semibold text-sage">
                  {standard.number}
                </span>
                <div>
                  <h3 className="font-serif text-21 font-semibold leading-snug text-paper">
                    {standard.title}
                  </h3>
                  <p className="mt-1 max-w-[64ch] font-sans text-15 leading-relaxed text-paper/80">
                    {standard.body}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
        <div className="flex flex-col gap-4 border-t border-paper/15 bg-paper px-5 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-7">
          <a
            href={hrefFor('/')}
            onClick={(event) => {
              event.preventDefault()
              navigate('/')
            }}
            className="inline-flex min-h-11 items-center gap-2 font-sans text-14 font-semibold text-forest underline decoration-vermilion decoration-2 underline-offset-4 hover:text-ink"
          >
            {uiCopy.exploreQuestions}
            <ArrowRight size={15} aria-hidden="true" />
          </a>
          <button
            type="button"
            onClick={onAskReset}
            className="inline-flex min-h-11 items-center justify-center gap-2 rounded-btn border border-line px-4 font-sans text-13 font-semibold text-ink transition-colors hover:bg-blush hover:text-vermilion"
          >
            <RotateCcw size={15} aria-hidden="true" />
            {uiCopy.resetDemo}
          </button>
        </div>
      </section>
    </div>
  )
}

function BadgeComposition({ points }: { points: number }) {
  const current = badgeForPoints(points)
  const next = badges.find((badge) => badge.threshold > points)
  const ids: BadgeId[] = next ? [current, next.id] : [current]
  return (
    <div className="relative flex size-36 items-center justify-center">
      <div className="absolute inset-0 rounded-full border border-forest/15" />
      <div className="absolute inset-4 rounded-full border border-forest/15" />
      <div className="relative flex items-center gap-2 rounded-2xl border border-paper bg-paper/85 px-4 py-3 shadow-overlay">
        {ids.map((id) => (
          <BadgeEmblem key={id} id={id} size={34} />
        ))}
      </div>
    </div>
  )
}
