"use client"

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { CheckCircle, XCircle, Loader2, Image as ImageIcon, AlertCircle } from 'lucide-react'
import Navigation from '@/components/navigation'
import { motion } from 'framer-motion'
import { useToast } from '@/hooks/use-toast'
import Image from 'next/image'

interface TestResult {
  success: boolean
  message: string
  images?: string[]
  responseTime?: number
  error?: string
}

export default function TestPage() {
  const [isTesting, setIsTesting] = useState(false)
  const [testResult, setTestResult] = useState<TestResult | null>(null)
  const { toast } = useToast()

  const testDebug = async () => {
    setIsTesting(true)
    setTestResult(null)

    try {
      console.log('🔍 Running debug test...')
      
      const response = await fetch('/api/debug-gemini')
      
      if (response.ok) {
        const result = await response.json()
        console.log('📊 Debug result:', result)

        const successfulTests = result.results.filter((r: any) => r.success && r.hasImages).length
        const totalTests = result.results.length

        setTestResult({
          success: successfulTests > 0,
          message: `Debug Results: ${successfulTests}/${totalTests} prompts generated images`,
          error: `Details: ${JSON.stringify(result.results, null, 2)}`
        })
        
        toast({
          title: successfulTests > 0 ? "✅ Some Prompts Work!" : "❌ No Prompts Work",
          description: `${successfulTests}/${totalTests} prompts generated images`,
        })
      } else {
        setTestResult({
          success: false,
          message: `Debug test failed: ${response.status}`,
          error: 'Server error'
        })
      }
    } catch (error) {
      setTestResult({
        success: false,
        message: 'Debug test error',
        error: error instanceof Error ? error.message : 'Unknown error'
      })
    } finally {
      setIsTesting(false)
    }
  }

  const testImageGeneration = async () => {
    setIsTesting(true)
    setTestResult(null)

    const startTime = Date.now()

    try {
      console.log('🧪 Testing Gemini image generation...')
      
      const response = await fetch('/api/test-image-generation')
      const endTime = Date.now()
      const responseTime = endTime - startTime

      if (response.ok) {
        const result = await response.json()
        console.log('📊 Test result:', result)

        if (result.images && result.images.length > 0) {
          setTestResult({
            success: true,
            message: `✅ SUCCESS! Gemini generated ${result.images.length} image(s)`,
            images: result.images,
            responseTime
          })
          
          toast({
            title: "✅ Image Generation Works!",
            description: `Gemini generated ${result.images.length} images successfully`,
          })
        } else {
          setTestResult({
            success: false,
            message: `❌ FAILED! No images generated. Only text: "${result.textContent?.substring(0, 100)}..."`,
            responseTime,
            error: 'No images in response'
          })
          
          toast({
            title: "❌ No Images Generated",
            description: "Gemini returned text only, no images",
            variant: "destructive",
          })
        }
      } else {
        const errorData = await response.json()
        setTestResult({
          success: false,
          message: `❌ API Error: ${response.status}`,
          error: errorData.error || 'Unknown error',
          responseTime
        })
        
        toast({
          title: "❌ API Error",
          description: `Server returned error: ${response.status}`,
          variant: "destructive",
        })
      }
    } catch (error) {
      const endTime = Date.now()
      const responseTime = endTime - startTime
      
      setTestResult({
        success: false,
        message: '❌ Network Error',
        error: error instanceof Error ? error.message : 'Unknown error',
        responseTime
      })

      toast({
        title: "❌ Network Error",
        description: "Could not connect to the API",
        variant: "destructive",
      })
    } finally {
      setIsTesting(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      <div className="container mx-auto px-10 pt-10 pb-24">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-4xl mx-auto space-y-8"
        >
          {/* Header */}
          <div className="text-center">
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              🧪 Gemini Image Generation Test
            </h1>
            <p className="text-gray-600 text-lg">
              Simple test to check if Gemini 2.5 Flash Image can generate actual images
            </p>
          </div>

          {/* Simple Test Card */}
          <Card className="max-w-2xl mx-auto">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-center justify-center">
                <ImageIcon className="w-6 h-6" />
                Test Image Generation
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="text-center space-y-4">
                <p className="text-gray-600">
                  Test if Gemini 2.5 Flash Image can generate actual images
                </p>
                
                <div className="flex gap-4">
                  <Button 
                    onClick={testImageGeneration} 
                    disabled={isTesting} 
                    size="lg"
                    className="flex-1"
                  >
                    {isTesting ? (
                      <>
                        <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                        Testing...
                      </>
                    ) : (
                      <>
                        <ImageIcon className="w-5 h-5 mr-2" />
                        Test Living Room
                      </>
                    )}
                  </Button>

                  <Button 
                    onClick={testDebug} 
                    disabled={isTesting} 
                    size="lg"
                    variant="outline"
                    className="flex-1"
                  >
                    {isTesting ? (
                      <>
                        <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                        Testing...
                      </>
                    ) : (
                      <>
                        <AlertCircle className="w-5 h-5 mr-2" />
                        Debug Test
                      </>
                    )}
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Results */}
          {testResult && (
            <Card className="max-w-4xl mx-auto">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  {testResult.success ? (
                    <CheckCircle className="w-6 h-6 text-green-600" />
                  ) : (
                    <XCircle className="w-6 h-6 text-red-600" />
                  )}
                  Test Results
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {/* Status Message */}
                <div className={`p-4 rounded-lg ${testResult.success ? 'bg-green-50 border border-green-200' : 'bg-red-50 border border-red-200'}`}>
                  <p className={`font-medium ${testResult.success ? 'text-green-800' : 'text-red-800'}`}>
                    {testResult.message}
                  </p>
                  {testResult.responseTime && (
                    <p className="text-sm text-gray-600 mt-1">
                      Response time: {testResult.responseTime}ms
                    </p>
                  )}
                  {testResult.error && (
                    <p className="text-sm text-red-600 mt-1">
                      Error: {testResult.error}
                    </p>
                  )}
                </div>

                {/* Generated Images */}
                {testResult.images && testResult.images.length > 0 && (
                  <div>
                    <h4 className="font-semibold mb-3 text-green-800">
                      🎨 Generated Images ({testResult.images.length})
                    </h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {testResult.images.map((imageUrl, index) => (
                        <div key={index} className="border-2 border-green-200 rounded-lg p-2 bg-green-50">
                          <div className="flex items-center gap-2 mb-2">
                            <CheckCircle className="w-4 h-4 text-green-600" />
                            <span className="font-medium text-green-800">Generated Image {index + 1}</span>
                          </div>
                          <img
                            src={imageUrl}
                            alt={`Generated image ${index + 1}`}
                            className="w-full h-48 object-cover rounded"
                          />
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Instructions */}
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                  <div className="flex items-start gap-2">
                    <AlertCircle className="w-5 h-5 text-blue-600 mt-0.5" />
                    <div>
                      <h4 className="font-semibold text-blue-800 mb-1">What This Means:</h4>
                      <ul className="text-sm text-blue-700 space-y-1">
                        <li>✅ <strong>SUCCESS:</strong> Gemini can generate images! Your app will show real AI-generated images.</li>
                        <li>❌ <strong>FAILED:</strong> Gemini only returns text descriptions. Your app will show placeholder images.</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}
        </motion.div>
      </div>

      <Navigation />
    </div>
  )
}