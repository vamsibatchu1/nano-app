import { NextRequest, NextResponse } from 'next/server'
import { GoogleGenerativeAI } from '@google/generative-ai'

export async function GET(request: NextRequest) {
  try {
    const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY!)
    const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash-image-preview" })

    console.log('Testing image generation with Gemini 2.5 Flash Image...')

    // Test with a more detailed prompt for better image generation
    const testPrompt = "Create a beautiful, detailed interior design image of a modern living room. Include warm lighting, comfortable furniture, plants, artwork on walls, and cozy textures. Make it look realistic and inviting with good composition and professional photography quality."

    const result = await model.generateContent(testPrompt)
    const response = await result.response

    console.log('Response received:', {
      hasCandidates: !!response.candidates,
      candidatesLength: response.candidates?.length
    })

    const candidates = response.candidates
    if (candidates && candidates[0] && candidates[0].content && candidates[0].content.parts) {
      const parts = candidates[0].content.parts
      console.log('Response parts:', parts.length)

      const generatedImages = []
      let textContent = ""

      for (let i = 0; i < parts.length; i++) {
        const part = parts[i]
        console.log(`Part ${i}:`, {
          hasText: !!part.text,
          hasInlineData: !!part.inlineData,
          mimeType: part.inlineData?.mimeType
        })

        if (part.inlineData && part.inlineData.mimeType?.startsWith('image/')) {
          const imageDataUrl = `data:${part.inlineData.mimeType};base64,${part.inlineData.data}`
          generatedImages.push(imageDataUrl)
          console.log(`✅ Generated image ${generatedImages.length} found`)
          console.log(`Image data length: ${part.inlineData.data.length} characters`)
          console.log(`Image MIME type: ${part.inlineData.mimeType}`)
        } else if (part.text) {
          textContent += part.text
          console.log('Text content:', part.text.substring(0, 200))
        }
      }

      return NextResponse.json({
        success: true,
        message: `Generated ${generatedImages.length} images`,
        images: generatedImages,
        textContent: textContent,
        partsCount: parts.length
      })
    } else {
      return NextResponse.json({
        success: false,
        message: 'No candidates in response',
        error: 'Unexpected response structure'
      })
    }
  } catch (error) {
    console.error('Image generation test error:', error)
    return NextResponse.json(
      {
        success: false,
        message: 'Failed to generate test image',
        error: error instanceof Error ? error.message : 'Unknown error'
      },
      { status: 500 }
    )
  }
}
