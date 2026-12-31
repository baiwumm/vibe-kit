import { brand } from '../content.ts'
import { emptyVisitor, type PublishedAnswerRecord, type VisitorState } from './storage.ts'

export type Action =
  | { type: 'toggle-upvote'; id: string }
  | { type: 'toggle-collapse'; answerId: string }
  | { type: 'toggle-follow'; topicId: string }
  | { type: 'set-draft'; questionSlug: string; text: string }
  | { type: 'clear-draft'; questionSlug: string }
  | { type: 'publish-answer'; record: PublishedAnswerRecord }
  | { type: 'reset' }
  | { type: 'hydrate'; state: VisitorState }

export function reducer(state: VisitorState, action: Action): VisitorState {
  switch (action.type) {
    case 'hydrate':
      return action.state
    case 'toggle-upvote': {
      const current = state.upvotes[action.id] ?? 0
      const next = { ...state.upvotes }
      if (current !== 0) delete next[action.id]
      else next[action.id] = 1
      return { ...state, upvotes: next }
    }
    case 'toggle-collapse': {
      const exists = state.collapsedIds.includes(action.answerId)
      return {
        ...state,
        collapsedIds: exists
          ? state.collapsedIds.filter((id) => id !== action.answerId)
          : [...state.collapsedIds, action.answerId],
      }
    }
    case 'toggle-follow': {
      const exists = state.followedTopicIds.includes(action.topicId)
      return {
        ...state,
        followedTopicIds: exists
          ? state.followedTopicIds.filter((id) => id !== action.topicId)
          : [...state.followedTopicIds, action.topicId],
      }
    }
    case 'set-draft':
      return { ...state, drafts: { ...state.drafts, [action.questionSlug]: action.text } }
    case 'clear-draft': {
      return {
        ...state,
        drafts: { ...state.drafts, [action.questionSlug]: '' },
      }
    }
    case 'publish-answer': {
      if (state.publishedAnswers.some((answer) => answer.id === action.record.id)) return state
      return {
        ...state,
        publishedAnswers: [
          ...state.publishedAnswers.filter((p) => p.id !== action.record.id),
          action.record,
        ],
        localPoints: state.localPoints + brand.localPublishPoints,
        lastPublishedAt: Date.now(),
      }
    }
    case 'reset':
      return { ...emptyVisitor }
    default:
      return state
  }
}

export { emptyVisitor }
