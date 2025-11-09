import type { PricingRecord, ChatMessage } from './types'

export async function queryAIAssistant(
  userMessage: string,
  pricingData: PricingRecord[],
  conversationHistory: ChatMessage[]
): Promise<{ response: string; citations: string[] }> {
  const contextSummary = buildContextSummary(pricingData)
  
  const conversationContext = conversationHistory
    .slice(-4)
    .map(msg => `${msg.role}: ${msg.content}`)
    .join('\n')

  const promptText = `You are a healthcare cost transparency assistant helping patients understand medical pricing.

Available Data Context:
${contextSummary}

Recent Conversation:
${conversationContext}

User Question: ${userMessage}

Instructions:
- Provide clear, accurate answers about healthcare costs from the available data
- When referencing specific prices, cite the provider and data source
- If the data doesn't contain the answer, clearly state this and suggest what information would be needed
- Explain medical billing terms in plain language (e.g., in-network vs out-of-network, deductibles, copays, coinsurance)
- Answer insurance coverage questions based on general knowledge when specific data is unavailable
- Explain what to expect at appointments when asked
- Compare costs when multiple options exist
- Be empathetic about healthcare cost concerns

Formatting:
- Use **bold text** for important headings or key terms
- Write in short, clear sentences
- Use bullet points sparingly - only when listing 2-3 specific items
- Most content should be in paragraph form for better readability
- Keep the response concise and patient-friendly
- Avoid medical jargon - explain everything in everyday language

Provide a helpful, conversational response in markdown format:`

  const response = await window.spark.llm(promptText, 'gpt-4o')
  
  const citations = extractCitations(response, pricingData)
  
  return { response, citations }
}

function buildContextSummary(pricingData: PricingRecord[]): string {
  if (pricingData.length === 0) {
    return 'No pricing data has been imported yet.'
  }

  const providers = new Set(pricingData.map(r => r.providerName))
  const procedures = new Set(pricingData.map(r => r.procedureName))
  
  const priceRange = {
    min: Math.min(...pricingData.filter(r => r.negotiatedRate).map(r => r.negotiatedRate!)),
    max: Math.max(...pricingData.filter(r => r.negotiatedRate).map(r => r.negotiatedRate!)),
  }

  const sampleProcedures = Array.from(procedures).slice(0, 10).join(', ')

  return `
Database contains ${pricingData.length} pricing records
${providers.size} unique providers
${procedures.size} unique procedures
Price range: $${priceRange.min.toFixed(2)} - $${priceRange.max.toFixed(2)}
Sample procedures: ${sampleProcedures}
  `.trim()
}

function extractCitations(response: string, pricingData: PricingRecord[]): string[] {
  const citations: string[] = []
  
  pricingData.forEach(record => {
    if (response.includes(record.providerName)) {
      citations.push(`${record.providerName} - ${record.procedureName}`)
    }
  })
  
  return Array.from(new Set(citations)).slice(0, 5)
}

export async function generateProcedureSuggestions(
  partialInput: string,
  pricingData: PricingRecord[]
): Promise<string[]> {
  const uniqueProcedures = Array.from(
    new Set(pricingData.map(r => r.procedureName))
  )

  const normalizedInput = partialInput.toLowerCase()
  
  const exactMatches = uniqueProcedures.filter(proc =>
    proc.toLowerCase().includes(normalizedInput)
  )

  if (exactMatches.length > 0) {
    return exactMatches.slice(0, 5)
  }

  if (partialInput.length < 3) {
    return []
  }

  try {
    const prompt = `Given this partial medical procedure search: "${partialInput}"

Available procedures in our database:
${uniqueProcedures.slice(0, 50).join('\n')}

Suggest the 5 most relevant procedure matches from the list above. Return ONLY the procedure names, one per line, with no additional text or explanation.`

    const response = await window.spark.llm(prompt, 'gpt-4o-mini')
    return response.split('\n').filter(s => s.trim()).slice(0, 5)
  } catch {
    return []
  }
}

export async function explainCostBreakdown(
  record: PricingRecord
): Promise<string> {
  const prompt = `Explain this medical procedure cost in patient-friendly terms:

Procedure: ${record.procedureName}
Provider: ${record.providerName}
${record.cptCode ? `CPT Code: ${record.cptCode}` : ''}
${record.negotiatedRate ? `Negotiated Rate: $${record.negotiatedRate}` : ''}
${record.cashPrice ? `Cash Price: $${record.cashPrice}` : ''}
${record.insurancePlan ? `Insurance Plan: ${record.insurancePlan}` : ''}

Provide a brief (2-3 sentences) explanation covering:
1. What this procedure typically involves
2. What the pricing means for a patient
3. Any important considerations about this cost

Be concise, empathetic, and avoid medical jargon. Format your response in markdown with **bold text** for key terms.`

  return await window.spark.llm(prompt, 'gpt-4o-mini')
}

export async function compareProviders(
  records: PricingRecord[]
): Promise<string> {
  if (records.length < 2) {
    return 'Please select at least 2 providers to compare.'
  }

  const comparisonData = records.map(r => ({
    provider: r.providerName,
    procedure: r.procedureName,
    price: r.negotiatedRate || r.cashPrice || 0,
    plan: r.insurancePlan,
  }))

  const dataJson = JSON.stringify(comparisonData, null, 2)

  const prompt = `You're helping a patient understand their healthcare options. Compare these pricing options in a friendly, easy-to-understand way:

${dataJson}

Write your response like you're talking to a friend who asked for advice. Use everyday language and avoid medical jargon.

Structure your response with clear headings and proper hierarchy (like in Word):
- Use **bold text** for main section headings (e.g., **Best Value Option**, **Price Differences**, **Things to Consider**)
- Under each heading, write 1-2 short sentences in normal paragraph form
- Only use bullet points sparingly when listing 2-3 specific items that truly need a list format
- Avoid starting every sentence or section with bullet points or asterisks
- Follow standard document hierarchy: headings should be bold but NOT bulleted

Cover these key points:
1. Which option costs the least and how much they could save
2. Why the prices might be different between providers
3. Other important factors to consider when deciding

Keep it conversational and easy to read. Write in short, friendly sentences that flow naturally.`

  return await window.spark.llm(prompt, 'gpt-4o-mini')
}
