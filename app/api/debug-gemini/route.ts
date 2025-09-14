import { NextRequest, NextResponse } from 'next/server'
import { GoogleGenerativeAI } from '@google/generative-ai'

export async function GET(request: NextRequest) {
  try {
    const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY!)
    const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash-image-preview" })

    console.log('🔍 Debugging Gemini 2.5 Flash Image model...')

    // Try multiple different prompts to see what works
    const testPrompts = [
      "Generate an image of a cat",
      "Create a photo of a beautiful sunset over mountains",
      "Draw a simple house with a red roof",
      "Make an image of a modern living room with furniture",
    ]

    const results = []

    for (let i = 0; i < testPrompts.length; i++) {
      const prompt = testPrompts[i]
      console.log(`Testing prompt ${i + 1}: "${prompt}"`)
      
      try {
        const result = await model.generateContent(prompt)
        const response = await result.response
        
        const candidates = response.candidates
        if (candidates && candidates[0] && candidates[0].content && candidates[0].content.parts) {
          const parts = candidates[0].content.parts
          
          let hasImages = false
          let hasText = false
          let imageCount = 0
          
          for (const part of parts) {
            if (part.inlineData && part.inlineData.mimeType?.startsWith('image/')) {
              hasImages = true
              imageCount++
              console.log(`  ✅ Image found: ${part.inlineData.mimeType}, data length: ${part.inlineData.data.length}`)
            } else if (part.text) {
              hasText = true
              console.log(`  📝 Text found: ${part.text.substring(0, 100)}...`)
            }
          }
          
          results.push({
            prompt,
            success: true,
            hasImages,
            hasText,
            imageCount,
            partsCount: parts.length
          })
        } else {
          results.push({
            prompt,
            success: false,
            error: 'No candidates in response'
          })
        }
      } catch (error) {
        console.error(`  ❌ Error with prompt ${i + 1}:`, error)
        results.push({
          prompt,
          success: false,
          error: error instanceof Error ? error.message : 'Unknown error'
        })
      }
    }

    return NextResponse.json({
      success: true,
      message: 'Debug test completed',
      results
    })

  } catch (error) {
    console.error('Debug test error:', error)
    return NextResponse.json(
      {
        success: false,
        message: 'Failed to run debug test',
        error: error instanceof Error ? error.message : 'Unknown error'
      },
      { status: 500 }
    )
  }
}
