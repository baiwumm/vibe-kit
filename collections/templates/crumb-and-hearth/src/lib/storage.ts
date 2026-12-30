import { brand, topics } from '../content.ts'

export interface PublishedAnswerRecord {
  id: string
  questionSlug: string
  text: string
  baseVotes: number
}

export interface VisitorState {
  version: 1
  upvotes: Record<string, number> // target id -> delta (+1 or -1 relative to initial or +1 local)
  collapsedIds: string[]
  followedTopicIds: string[]
  drafts: Record<string, string>
  publishedAnswers: PublishedAnswerRecord[]
  localPoints: number
  lastPublishedAt: number | null
}

export const emptyVisitor: VisitorState = {
  version: 1,
  upvotes: {},
  collapsedIds: [],
  followedTopicIds: [],
  drafts: {},
  publishedAnswers: [],
  localPoints: 0,
  lastPublishedAt: null,
}

export const STORAGE_KEY = brand.storageKey

let storageAvailable: boolean | null = null

export function canUseStorage(): boolean {
  if (storageAvailable !== null) return storageAvailable
  try {
    if (typeof window === 'undefined' || !window.localStorage) {
      storageAvailable = false
      return false
    }
    const probe = `${STORAGE_KEY}:probe`
    window.localStorage.setItem(probe, '1')
    window.localStorage.removeItem(probe)
    storageAvailable = true
    return true
  } catch {
    storageAvailable = false
    return false
  }
}

function isStringRecord(value: unknown): value is Record<string, string> {
  if (!value || typeof value !== 'object' || Array.isArray(value)) return false
  return Object.values(value).every((entry) => typeof entry === 'string')
}

function isNumberRecord(value: unknown): value is Record<string, number> {
  if (!value || typeof value !== 'object' || Array.isArray(value)) return false
  return Object.values(value).every(
    (entry) => typeof entry === 'number' && Number.isFinite(entry),
  )
}

function isStringArray(value: unknown): value is string[] {
  return Array.isArray(value) && value.every((entry) => typeof entry === 'string')
}

export function sanitizeVisitor(raw: unknown): VisitorState {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return { ...emptyVisitor }
  const record = raw as Record<string, unknown>
  const validTopicIds = new Set(topics.map((topic) => topic.id))

  const publishedAnswers: PublishedAnswerRecord[] = []
  if (Array.isArray(record.publishedAnswers)) {
    for (const item of record.publishedAnswers) {
      if (
        item &&
        typeof item === 'object' &&
        typeof (item as PublishedAnswerRecord).id === 'string' &&
        typeof (item as PublishedAnswerRecord).questionSlug === 'string' &&
        typeof (item as PublishedAnswerRecord).text === 'string' &&
        typeof (item as PublishedAnswerRecord).baseVotes === 'number'
      ) {
        const p = item as PublishedAnswerRecord
        publishedAnswers.push({
          id: p.id,
          questionSlug: p.questionSlug,
          text: p.text,
          baseVotes: Number.isFinite(p.baseVotes) ? p.baseVotes : 0,
        })
      }
    }
  }

  return {
    version: 1,
    upvotes: isNumberRecord(record.upvotes) ? { ...record.upvotes } : {},
    collapsedIds: isStringArray(record.collapsedIds) ? [...record.collapsedIds] : [],
    followedTopicIds: isStringArray(record.followedTopicIds)
      ? record.followedTopicIds.filter((id) => validTopicIds.has(id))
      : [],
    drafts: isStringRecord(record.drafts) ? { ...record.drafts } : {},
    publishedAnswers,
    localPoints:
      typeof record.localPoints === 'number' && Number.isFinite(record.localPoints)
        ? Math.max(0, Math.min(100000, record.localPoints))
        : 0,
    lastPublishedAt: typeof record.lastPublishedAt === 'number' ? record.lastPublishedAt : null,
  }
}

export function loadVisitor(): { state: VisitorState; persistent: boolean } {
  if (!canUseStorage()) return { state: { ...emptyVisitor }, persistent: false }
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (!raw) return { state: { ...emptyVisitor }, persistent: true }
    return { state: sanitizeVisitor(JSON.parse(raw)), persistent: true }
  } catch {
    return { state: { ...emptyVisitor }, persistent: true }
  }
}

export function saveVisitor(state: VisitorState): boolean {
  if (!canUseStorage()) return false
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
    return true
  } catch {
    storageAvailable = false
    return false
  }
}

export function clearVisitorStorage(): boolean {
  try {
    if (typeof window !== 'undefined' && window.localStorage) {
      window.localStorage.removeItem(STORAGE_KEY)
    }
    storageAvailable = null
    return canUseStorage()
  } catch {
    storageAvailable = false
    return false
  }
}
