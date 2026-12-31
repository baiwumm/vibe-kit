import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { test } from 'node:test'
import {
  badges,
  countAnswerWords,
  contributors,
  questionBySlug,
  questions,
  topicBySlug,
  topics,
  countWordsInBlocks,
} from '../src/content.ts'
import {
  filterFeed,
  filterTopicQuestions,
  searchCommunity,
  sortAnswers,
} from '../src/lib/filters.ts'
import {
  markdownPlainText,
  parseBlocks,
  parseInline,
  sanitizeHref,
} from '../src/lib/markdown-core.ts'
import {
  consumePublishedQuestionFocus,
  hasPublishedQuestionFocus,
  markPublishedQuestion,
} from '../src/lib/router.ts'
import { reducer, emptyVisitor } from '../src/lib/state-reducer.ts'
import { formatMarkdownSelection } from '../src/lib/format-markdown.ts'

test('formatting selection works on DOM value strings (CRLF) without dropping characters', () => {
  // DOM textarea .value normalizes \n to \r\n; slicing with DOM selection offsets must match.
  const crlfText = 'first line\r\nsecond line'
  const ol = formatMarkdownSelection(crlfText, 0, crlfText.length, 'ol')
  const replaced =
    crlfText.slice(0, ol.replaceStart) + ol.insertText + crlfText.slice(ol.replaceEnd)
  assert.equal(replaced, '1. first line\r\n2. second line')

  const bold = formatMarkdownSelection('Hello world', 0, 5, 'bold')
  const afterBold =
    'Hello world'.slice(0, bold.replaceStart) +
    bold.insertText +
    'Hello world'.slice(bold.replaceEnd)
  assert.equal(afterBold, '**Hello** world')

  const link = formatMarkdownSelection('see docs', 4, 8, 'link')
  const afterLink =
    'see docs'.slice(0, link.replaceStart) + link.insertText + 'see docs'.slice(link.replaceEnd)
  assert.equal(afterLink, 'see [docs](https://example.com/bakers-percentages)')

  const quote = formatMarkdownSelection('quote me', 0, 8, 'quote')
  assert.equal(quote.insertText, '> quote me')
})

test('brand content is entirely sourdough and referentially intact', () => {
  assert.ok(contributors.filter((p) => p.id !== 'guest').length >= 8)
  assert.ok(topics.length === 6)
  assert.ok(questions.length >= 10)
  for (const topic of topics) {
    assert.ok(topic.questionCount > 0)
    assert.ok(topic.hostIds.every((id) => contributors.some((person) => person.id === id)))
  }
  for (const question of questions) {
    assert.ok(question.topicIds.every((id) => topics.some((topic) => topic.id === id)))
    assert.ok(
      question.relatedSlugs.every((slug) => questions.some((item) => item.slug === slug)),
    )
    for (const answer of question.answers) {
      assert.ok(
        countWordsInBlocks(answer.blocks) >= 180,
        `answer ${answer.id} must be >=180 words`,
      )
      assert.ok(contributors.some((person) => person.id === answer.authorId))
    }
  }
  assert.equal(questions[0].answers.length, 6)
  assert.equal(topics[0].id, 'country-loaves')
})

test('unknown slugs fall back to first real question and topic', () => {
  assert.equal(questionBySlug('does-not-exist').slug, questions[0].slug)
  assert.equal(questionBySlug('').slug, questions[0].slug)
  assert.equal(topicBySlug('does-not-exist').id, topics[0].id)
  assert.equal(topicBySlug(null).id, topics[0].id)
})

test('feed and topic filters sort purely and compute unanswered counts', () => {
  const sample = [
    { slug: 'b', votes: 10, answers: [] },
    { slug: 'a', votes: 30, answers: [{}] },
    { slug: 'c', votes: 20, answers: [{}] },
  ]
  assert.deepEqual(
    filterFeed(sample, 'trending').map((q) => q.slug),
    ['a', 'c', 'b'],
  )
  assert.deepEqual(
    filterFeed(sample, 'newest').map((q) => q.slug),
    ['b', 'a', 'c'],
  )
  assert.deepEqual(
    filterFeed(sample, 'unanswered').map((q) => q.slug),
    ['b'],
  )
  assert.deepEqual(
    filterFeed(sample, 'unanswered', new Set(['b'])).map((q) => q.slug),
    [],
  )
  assert.equal(sample[0].slug, 'b')

  assert.deepEqual(sortAnswers([{ votes: 1 }, { votes: 5 }], 'original'), [
    { votes: 1 },
    { votes: 5 },
  ])
  assert.deepEqual(
    sortAnswers([{ votes: 1 }, { votes: 5 }], 'helpful').map((a) => a.votes),
    [5, 1],
  )

  const unansweredInCountry = filterTopicQuestions(questions, 'country-loaves', 'unanswered')
  assert.ok(unansweredInCountry.every((q) => q.answers.length === 0))
  assert.equal(
    filterTopicQuestions(
      questions,
      'country-loaves',
      'unanswered',
      new Set([questions[0].slug]),
    ).length,
    unansweredInCountry.filter((question) => question.slug !== questions[0].slug).length,
  )
})

test('search matches question titles, answer text, and topic names case-insensitively', () => {
  assert.ok(searchCommunity('HYDRATION', questions, topics).questions.length > 0)
  assert.ok(searchCommunity('amylase', questions, topics).questions.length > 0)
  assert.ok(searchCommunity('rye', questions, topics).questions.length > 0)
  assert.ok(searchCommunity('crumb', questions, topics).topics.length > 0)
  assert.deepEqual(searchCommunity('   ', questions, topics), { questions: [], topics: [] })
  assert.deepEqual(searchCommunity('zzzznotfound', questions, topics), {
    questions: [],
    topics: [],
  })
  assert.equal(
    searchCommunity('quartz-sourdough-signal', questions, topics, [
      { questionSlug: questions[0].slug, text: 'A unique quartz-sourdough-signal note' },
    ]).questions[0]?.slug,
    questions[0].slug,
  )
})

test('safe markdown never allows javascript: links and parses lists/quotes', () => {
  assert.equal(sanitizeHref('javascript:alert(1)'), null)
  assert.equal(sanitizeHref('  https://example.com/a '), 'https://example.com/a')
  assert.equal(sanitizeHref('data:text/html,<script>alert(1)</script>'), null)

  const blocks = parseBlocks(
    'Hello **bold** and `code`\n\n> A pull quote\n\n- item one\n- item two\n\n1. first\n2. second',
  )
  assert.equal(blocks[0].type, 'paragraph')
  assert.ok(blocks.some((b) => b.type === 'quote'))
  assert.ok(blocks.some((b) => b.type === 'ul' && b.items.length === 2))
  assert.ok(blocks.some((b) => b.type === 'ol' && b.items.length === 2))

  const imageSyntax = 'Before ![alt](https://example.com/x) after'
  const imageNodes = parseInline(imageSyntax)
  assert.ok(imageNodes.every((node) => node.type === 'text'))
  assert.equal(imageNodes.map((node) => node.text).join(''), imageSyntax)
})

test('markdown strips control characters before parsing inline content', () => {
  const text = parseInline('safe\u0000 text\u007f')
    .map((node) => (node.type === 'text' ? node.text : ''))
    .join('')
  assert.equal(text, 'safe text')
})

test('markdown plain text keeps labels and list content without syntax', () => {
  assert.equal(
    markdownPlainText('**Bold** and [docs](https://example.com)\n\n- one\n- two'),
    'Bold and docs one two',
  )
})

test('word count ignores markdown punctuation-only tokens', () => {
  assert.equal(countAnswerWords('--- *** \n'), 0)
  assert.equal(countAnswerWords('A 75% loaf with salt.'), 5)
  assert.equal(countAnswerWords('面团 发酵 75%'), 5)
})

test('published-question focus can be peeked without consuming the one-shot marker', () => {
  const slug = 'gummy-country-crumb'
  markPublishedQuestion(slug)
  assert.equal(hasPublishedQuestionFocus(slug), true)
  assert.equal(hasPublishedQuestionFocus(slug), true)
  assert.equal(consumePublishedQuestionFocus(slug), true)
  assert.equal(hasPublishedQuestionFocus(slug), false)
})

test('public favicon.svg is valid well-formed SVG XML', () => {
  const dir = path.dirname(fileURLToPath(import.meta.url))
  const file = path.resolve(dir, '..', 'public', 'favicon.svg')
  const text = readFileSync(file, 'utf8')
  assert.match(text, /^<svg[^>]*viewBox="0 0 32 32"[^>]*>/)
  assert.ok(!/<[^>]*\s&\s/.test(text), 'SVG attributes must not contain unescaped ampersands')
  assert.ok(text.includes('#234B3A') && text.includes('#B84A32'))
})

test('visitor reducer toggles, publishes (+5 points), and resets', () => {
  let state = { ...emptyVisitor }
  state = reducer(state, { type: 'toggle-upvote', id: 'q:test' })
  assert.equal(state.upvotes['q:test'], 1)
  state = reducer(state, { type: 'toggle-upvote', id: 'q:test' })
  assert.equal(state.upvotes['q:test'], undefined)

  state = reducer(state, { type: 'toggle-collapse', answerId: 'a1' })
  assert.ok(state.collapsedIds.includes('a1'))
  state = reducer(state, { type: 'toggle-follow', topicId: 'country-loaves' })
  assert.ok(state.followedTopicIds.includes('country-loaves'))
  state = reducer(state, {
    type: 'set-draft',
    questionSlug: 'gummy-country-crumb',
    text: 'draft body',
  })
  assert.equal(state.drafts['gummy-country-crumb'], 'draft body')

  state = reducer(state, {
    type: 'publish-answer',
    record: {
      id: 'p1',
      questionSlug: 'gummy-country-crumb',
      text: 'draft body with more words',
      baseVotes: 0,
    },
  })
  assert.equal(state.localPoints, 5)
  assert.equal(state.publishedAnswers.length, 1)
  assert.equal(state.drafts['gummy-country-crumb'], 'draft body') // reducer only clears explicitly

  state = reducer(state, { type: 'reset' })
  assert.deepEqual(state, emptyVisitor)
  assert.equal(badges[2].threshold, 500)
})
