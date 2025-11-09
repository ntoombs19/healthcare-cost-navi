export interface SearchMatch {
  score: number
  matchedField: 'procedureName' | 'providerName' | 'cptCode' | 'procedureCode'
  matchType: 'exact' | 'partial' | 'fuzzy'
}

function normalizeText(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^\w\s-]/g, '')
    .replace(/\s+/g, ' ')
    .trim()
}

function calculateLevenshteinDistance(str1: string, str2: string): number {
  const matrix: number[][] = []

  for (let i = 0; i <= str2.length; i++) {
    matrix[i] = [i]
  }

  for (let j = 0; j <= str1.length; j++) {
    matrix[0][j] = j
  }

  for (let i = 1; i <= str2.length; i++) {
    for (let j = 1; j <= str1.length; j++) {
      if (str2.charAt(i - 1) === str1.charAt(j - 1)) {
        matrix[i][j] = matrix[i - 1][j - 1]
      } else {
        matrix[i][j] = Math.min(
          matrix[i - 1][j - 1] + 1,
          matrix[i][j - 1] + 1,
          matrix[i - 1][j] + 1
        )
      }
    }
  }

  return matrix[str2.length][str1.length]
}

function calculateSimilarityScore(query: string, text: string): number {
  const normalizedQuery = normalizeText(query)
  const normalizedText = normalizeText(text)

  if (normalizedText === normalizedQuery) {
    return 1.0
  }

  if (normalizedText.includes(normalizedQuery)) {
    return 0.9
  }

  const queryTokens = normalizedQuery.split(' ')
  const textTokens = normalizedText.split(' ')

  let tokenMatches = 0
  for (const queryToken of queryTokens) {
    for (const textToken of textTokens) {
      if (textToken === queryToken) {
        tokenMatches += 1.0
        break
      } else if (textToken.includes(queryToken) || queryToken.includes(textToken)) {
        tokenMatches += 0.7
        break
      } else {
        const distance = calculateLevenshteinDistance(queryToken, textToken)
        const maxLength = Math.max(queryToken.length, textToken.length)
        const similarity = 1 - distance / maxLength
        
        if (similarity >= 0.75) {
          tokenMatches += similarity * 0.6
          break
        }
      }
    }
  }

  const tokenScore = queryTokens.length > 0 ? tokenMatches / queryTokens.length : 0

  const fullDistance = calculateLevenshteinDistance(normalizedQuery, normalizedText)
  const maxLength = Math.max(normalizedQuery.length, normalizedText.length)
  const fullSimilarity = 1 - fullDistance / maxLength

  return Math.max(tokenScore, fullSimilarity * 0.5)
}

export function scoreSearchMatch(query: string, record: {
  procedureName: string
  providerName: string
  cptCode?: string
  procedureCode?: string
}): SearchMatch | null {
  const normalizedQuery = normalizeText(query)
  
  if (!normalizedQuery) {
    return null
  }

  let bestScore = 0
  let bestField: SearchMatch['matchedField'] = 'procedureName'
  let bestMatchType: SearchMatch['matchType'] = 'fuzzy'

  const fields: Array<{
    value: string
    field: SearchMatch['matchedField']
    weight: number
  }> = [
    { value: record.procedureName, field: 'procedureName', weight: 1.0 },
    { value: record.providerName, field: 'providerName', weight: 0.8 },
  ]

  if (record.cptCode) {
    fields.push({ value: record.cptCode, field: 'cptCode', weight: 1.0 })
  }
  if (record.procedureCode) {
    fields.push({ value: record.procedureCode, field: 'procedureCode', weight: 1.0 })
  }

  for (const { value, field, weight } of fields) {
    const normalizedValue = normalizeText(value)
    
    if (normalizedValue === normalizedQuery) {
      const score = 1.0 * weight
      if (score > bestScore) {
        bestScore = score
        bestField = field
        bestMatchType = 'exact'
      }
      continue
    }

    if (normalizedValue.includes(normalizedQuery)) {
      const score = 0.9 * weight
      if (score > bestScore) {
        bestScore = score
        bestField = field
        bestMatchType = 'partial'
      }
      continue
    }

    const similarity = calculateSimilarityScore(normalizedQuery, normalizedValue)
    const score = similarity * weight
    
    if (score > bestScore) {
      bestScore = score
      bestField = field
      bestMatchType = 'fuzzy'
    }
  }

  if (bestScore < 0.3) {
    return null
  }

  return {
    score: bestScore,
    matchedField: bestField,
    matchType: bestMatchType,
  }
}
