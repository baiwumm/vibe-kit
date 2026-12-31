import {
  answerPlainText,
  type FeedFilterId,
  type Question,
  type Topic,
  type TopicTabId,
} from '../content.ts'

export interface SearchQuestionMatch {
  kind: 'question'
  slug: string
  title: string
  excerpt: string
  topicNames: string[]
}

export interface SearchTopicMatch {
  kind: 'topic'
  id: string
  name: string
  description: string
}

export type SearchMatch = SearchQuestionMatch | SearchTopicMatch

export function filterFeed(
  questions: Question[],
  filter: FeedFilterId,
  answeredSlugs: ReadonlySet<string> = new Set(),
): Question[] {
  const list = [...questions]
  if (filter === 'newest') return list // content-file order, no dates displayed
  if (filter === 'unanswered') {
    return list.filter(
      (question) => question.answers.length === 0 && !answeredSlugs.has(question.slug),
    )
  }
  return list.sort((a, b) => b.votes - a.votes)
}

export function filterTopicQuestions(
  questions: Question[],
  topicId: string,
  tab: TopicTabId,
  answeredSlugs: ReadonlySet<string> = new Set(),
): Question[] {
  const inTopic = questions.filter((question) => question.topicIds.includes(topicId))
  if (tab === 'unanswered') {
    return inTopic.filter(
      (question) => question.answers.length === 0 && !answeredSlugs.has(question.slug),
    )
  }
  if (tab === 'all') return inTopic
  return [...inTopic].sort((a, b) => b.votes - a.votes)
}

export function sortAnswers<T extends { votes: number }>(
  answers: T[],
  order: 'helpful' | 'original',
): T[] {
  if (order === 'original') return answers
  return [...answers].sort((a, b) => b.votes - a.votes)
}

export function searchCommunity(
  query: string,
  questions: Question[],
  topics: Topic[],
  localAnswers: readonly { questionSlug: string; text: string }[] = [],
): { questions: SearchQuestionMatch[]; topics: SearchTopicMatch[] } {
  const q = query.trim().toLowerCase()
  if (!q) return { questions: [], topics: [] }

  const topicNameById = new Map(topics.map((topic) => [topic.id, topic.name]))
  const localTextBySlug = new Map<string, string[]>()
  for (const answer of localAnswers) {
    const entries = localTextBySlug.get(answer.questionSlug) ?? []
    entries.push(answer.text)
    localTextBySlug.set(answer.questionSlug, entries)
  }
  const topicMatches: SearchTopicMatch[] = topics
    .filter(
      (topic) =>
        topic.name.toLowerCase().includes(q) ||
        topic.description.toLowerCase().includes(q) ||
        topic.id.toLowerCase().includes(q),
    )
    .slice(0, 3)
    .map((topic) => ({
      kind: 'topic' as const,
      id: topic.id,
      name: topic.name,
      description: topic.description,
    }))

  const questionMatches: SearchQuestionMatch[] = questions
    .filter((question) => {
      const haystack = [
        question.title,
        question.excerpt,
        question.body,
        ...question.topicIds.map((id) => topicNameById.get(id) ?? id),
        ...question.answers.map((answer) => answerPlainText(answer)),
        ...(localTextBySlug.get(question.slug) ?? []),
      ]
        .join(' ')
        .toLowerCase()
      return haystack.includes(q)
    })
    .slice(0, 6)
    .map((question) => ({
      kind: 'question' as const,
      slug: question.slug,
      title: question.title,
      excerpt: question.excerpt,
      topicNames: question.topicIds.map((id) => topicNameById.get(id) ?? id),
    }))

  return { questions: questionMatches, topics: topicMatches }
}

export function badgeForPoints(
  points: number,
): 'new-voice' | 'helpful-hand' | 'trusted-guide' | 'community-anchor' {
  if (points >= 1500) return 'community-anchor'
  if (points >= 500) return 'trusted-guide'
  if (points >= 100) return 'helpful-hand'
  return 'new-voice'
}
