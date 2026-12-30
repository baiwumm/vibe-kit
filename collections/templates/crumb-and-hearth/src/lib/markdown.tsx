import { Fragment, type ReactNode } from 'react'
import { parseBlocks, type Inline } from './markdown-core.ts'

export { parseBlocks, sanitizeHref, parseInline } from './markdown-core.ts'

export function renderInline(nodes: Inline[], keyPrefix = 'i'): ReactNode[] {
  return nodes.map((node, index) => {
    const key = `${keyPrefix}-${index}`
    switch (node.type) {
      case 'text':
        return <Fragment key={key}>{node.text}</Fragment>
      case 'strong':
        return <strong key={key}>{renderInline(node.children, `${key}s`)}</strong>
      case 'em':
        return <em key={key}>{renderInline(node.children, `${key}e`)}</em>
      case 'code':
        return <code key={key}>{node.text}</code>
      case 'link':
        return (
          <a key={key} href={node.href} target="_blank" rel="noopener noreferrer nofollow">
            {renderInline(node.children, `${key}l`)}
          </a>
        )
      default:
        return null
    }
  })
}

export function SafeMarkdown({
  source,
  className = '',
}: {
  source: string
  className?: string
}) {
  const blocks = parseBlocks(source)
  return (
    <div className={`answer-prose ${className}`}>
      {blocks.map((block, index) => {
        const key = `b-${index}`
        switch (block.type) {
          case 'paragraph':
            return <p key={key}>{renderInline(block.children, key)}</p>
          case 'heading':
            return block.level === 2 ? (
              <h2 key={key} className="font-serif text-24 font-semibold leading-tight">
                {renderInline(block.children, key)}
              </h2>
            ) : (
              <h3 key={key}>{renderInline(block.children, key)}</h3>
            )
          case 'quote':
            return <blockquote key={key}>{renderInline(block.children, key)}</blockquote>
          case 'ul':
            return (
              <ul key={key}>
                {block.items.map((item, itemIndex) => (
                  <li key={`${key}-${itemIndex}`}>
                    {renderInline(item, `${key}-${itemIndex}`)}
                  </li>
                ))}
              </ul>
            )
          case 'ol':
            return (
              <ol key={key}>
                {block.items.map((item, itemIndex) => (
                  <li key={`${key}-${itemIndex}`}>
                    {renderInline(item, `${key}-${itemIndex}`)}
                  </li>
                ))}
              </ol>
            )
          default:
            return null
        }
      })}
    </div>
  )
}
