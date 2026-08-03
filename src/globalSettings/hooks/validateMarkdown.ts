import type { CodeFieldValidation } from 'payload'

export const validateMarkdown: CodeFieldValidation = (value) => {
  if (!value || typeof value !== 'string') {
    return true
  }

  const trimmed = value.trim()
  if (!trimmed) {
    return true
  }

  // 1. Check for unclosed code block fences (triple backticks)
  const codeFenceMatches = trimmed.match(/```/g)
  if (codeFenceMatches && codeFenceMatches.length % 2 !== 0) {
    return 'Malformed Markdown: Unclosed code block (triple backticks ```).'
  }

  // 2. Check for basic link bracket parity (count of '[' vs ']')
  const openBrackets = (trimmed.match(/\[/g) || []).length
  const closeBrackets = (trimmed.match(/\]/g) || []).length
  if (openBrackets !== closeBrackets) {
    return 'Malformed Markdown: Unmatched link brackets [].'
  }

  // 3. Check for malformed markdown links missing closing parenthesis (e.g. [text](url)
  const openParens = (trimmed.match(/\]\(/g) || []).length
  const brokenLinks = trimmed.match(/\]\([^)\s\n]*$/gm)
  if (brokenLinks && brokenLinks.length > 0) {
    return 'Malformed Markdown: Unclosed markdown link URL.'
  }

  return true
}
