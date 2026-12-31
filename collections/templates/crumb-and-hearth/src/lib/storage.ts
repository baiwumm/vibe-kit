import { brand, questions, topics } from '../content.ts'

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
let persistDisabled = false

export function canUseStorage(): boolean {
  if (storageAvailable === true) return true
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

function sanitizeUpvotes(value: unknown): Record<string, number> {
  if (!isNumberRecord(value)) return {}
  return Object.fromEntries(Object.entries(value).filter(([, delta]) => delta === 1))
}

export function sanitizeVisitor(raw: unknown): VisitorState {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return { ...emptyVisitor }
  const record = raw as Record<string, unknown>
  const validTopicIds = new Set(topics.map((topic) => topic.id))
  const validQuestionIds = new Set(questions.map((question) => question.slug))

  const publishedAnswers: PublishedAnswerRecord[] = []
  const publishedAnswerIds = new Set<string>()
  if (Array.isArray(record.publishedAnswers)) {
    for (const item of record.publishedAnswers) {
      if (!item || typeof item !== 'object') continue
      const p = item as PublishedAnswerRecord
      if (
        typeof p.id !== 'string' ||
        p.id.length === 0 ||
        publishedAnswerIds.has(p.id) ||
        typeof p.questionSlug !== 'string' ||
        !validQuestionIds.has(p.questionSlug) ||
        typeof p.text !== 'string' ||
        p.text.trim().length === 0 ||
        typeof p.baseVotes !== 'number' ||
        !Number.isFinite(p.baseVotes) ||
        p.baseVotes < 0
      ) {
        continue
      }
      publishedAnswerIds.add(p.id)
      publishedAnswers.push({
        id: p.id,
        questionSlug: p.questionSlug,
        text: p.text,
        baseVotes: Math.floor(p.baseVotes),
      })
    }
  }

  return {
    version: 1,
    upvotes: sanitizeUpvotes(record.upvotes),
    collapsedIds: isStringArray(record.collapsedIds) ? [...new Set(record.collapsedIds)] : [],
    followedTopicIds: isStringArray(record.followedTopicIds)
      ? [...new Set(record.followedTopicIds.filter((id) => validTopicIds.has(id)))]
      : [],
    drafts: isStringRecord(record.drafts) ? { ...record.drafts } : {},
    publishedAnswers,
    localPoints:
      typeof record.localPoints === 'number' && Number.isFinite(record.localPoints)
        ? Math.max(0, Math.min(100000, Math.floor(record.localPoints)))
        : 0,
    lastPublishedAt:
      typeof record.lastPublishedAt === 'number' && Number.isFinite(record.lastPublishedAt)
        ? record.lastPublishedAt
        : null,
  }
}

export function loadVisitor(): { state: VisitorState; persistent: boolean } {
  if (typeof window === 'undefined' || !window.localStorage) {
    return { state: { ...emptyVisitor }, persistent: false }
  }

  let raw: string | null
  try {
    raw = window.localStorage.getItem(STORAGE_KEY)
  } catch {
    return { state: { ...emptyVisitor }, persistent: false }
  }

  if (!raw) return { state: { ...emptyVisitor }, persistent: canUseStorage() }

  try {
    const parsed: unknown = JSON.parse(raw)
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
      throw new Error('Invalid visitor state')
    }
    return { state: sanitizeVisitor(parsed), persistent: canUseStorage() }
  } catch {
    persistDisabled = true
    storageAvailable = false
    return { state: { ...emptyVisitor }, persistent: false }
  }
}

export function saveVisitor(state: VisitorState): boolean {
  if (persistDisabled || !canUseStorage()) return false
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
    return true
  } catch {
    storageAvailable = false
    return false
  }
}

export function clearVisitorStorage(): boolean {
  persistDisabled = false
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
