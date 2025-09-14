import { NextRequest, NextResponse } from 'next/server'
import { GoogleGenerativeAI } from '@google/generative-ai'

export async function GET(request: NextRequest) {
  try {
    const apiKey = process.env.GEMINI_API_KEY

    if (!apiKey) {
      return NextResponse.json(
        { valid: false, error: 'API key not found in environment variables' },
        { status: 400 }
      )
    }

    // Test the API key by making a simple request
    const genAI = new GoogleGenerativeAI(apiKey)
    
    try {
      // Try to initialize the model to test the API key
      const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash-image-preview" })
      
      // Make a simple test request
      const result = await model.generateContent("Say 'API key is valid' if you can read this.")
      const response = await result.response
      const text = response.text()

      return NextResponse.json({
        valid: true,
        message: 'API key is valid and working',
        model: 'gemini-2.5-flash-image-preview',
        testResponse: text.substring(0, 100) // First 100 chars of response
      })
    } catch (apiError) {
      console.error('API test error:', apiError)
      
      // Check if it's an API key error or model error
      const errorMessage = apiError instanceof Error ? apiError.message : 'Unknown error'
      
      if (errorMessage.includes('API_KEY_INVALID') || errorMessage.includes('INVALID_ARGUMENT')) {
        return NextResponse.json({
          valid: false,
          error: 'Invalid API key',
          details: errorMessage
        })
      } else if (errorMessage.includes('MODEL_NOT_FOUND')) {
        return NextResponse.json({
          valid: false,
          error: 'Model not found or not accessible',
          details: errorMessage
        })
      } else {
        return NextResponse.json({
          valid: false,
          error: 'API connection error',
          details: errorMessage
        })
      }
    }
  } catch (error) {
    console.error('Test key error:', error)
    return NextResponse.json(
      { 
        valid: false, 
        error: 'Failed to test API key',
        details: error instanceof Error ? error.message : 'Unknown error'
      },
      { status: 500 }
    )
  }
}
