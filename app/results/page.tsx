"use client"

import { useState, useEffect } from 'react'
import { useSearchParams, useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Heart, X, Download, Save, ArrowLeft } from 'lucide-react'
import Navigation from '@/components/navigation'
import DesignDetails from '@/components/design-details'
import { motion, AnimatePresence } from 'framer-motion'
import { useToast } from '@/hooks/use-toast'
import Image from 'next/image'

interface Design {
  id: string
  imageUrl: string
  theme: string
  title: string
  description: string
  generatedAt: string
  aiGenerated?: boolean
  fullDescription?: string
  isGeneratedImage?: boolean
}

export default function ResultsPage() {
  const [designs, setDesigns] = useState<Design[]>([])
  const [currentIndex, setCurrentIndex] = useState(0)
  const [savedDesigns, setSavedDesigns] = useState<Design[]>([])
  const [isDownloading, setIsDownloading] = useState(false)
  const searchParams = useSearchParams()
  const router = useRouter()
  const { toast } = useToast()

  useEffect(() => {
    const designsParam = searchParams.get('designs')
    if (designsParam) {
      try {
        const parsedDesigns = JSON.parse(decodeURIComponent(designsParam))
        console.log('📋 Results page received designs:', {
          count: parsedDesigns.length,
          designs: parsedDesigns.map((d: any) => ({
            id: d.id,
            title: d.title,
            isGenerated: d.isGeneratedImage,
            aiGenerated: d.aiGenerated,
            imageUrlPreview: d.imageUrl?.substring(0, 50) + '...'
          }))
        })
        setDesigns(parsedDesigns)
      } catch (error) {
        console.error('Error parsing designs:', error)
        toast({
          title: "Error",
          description: "Failed to load designs. Please try again.",
          variant: "destructive",
        })
        router.push('/upload')
      }
    }
  }, [searchParams, router, toast])

  const currentDesign = designs[currentIndex]

  const handleLike = () => {
    if (currentDesign) {
      const updatedSavedDesigns = [...savedDesigns, currentDesign]
      setSavedDesigns(updatedSavedDesigns)
      
      // Save to localStorage
      localStorage.setItem('savedDesigns', JSON.stringify(updatedSavedDesigns))
      
      toast({
        title: "Saved!",
        description: "Design added to your collection.",
      })
      nextDesign()
    }
  }

  const handleDislike = () => {
    nextDesign()
  }

  const nextDesign = () => {
    if (currentIndex < designs.length - 1) {
      setCurrentIndex(prev => prev + 1)
    } else {
      // All designs viewed
      toast({
        title: "All Done!",
        description: "You've viewed all designs. Check your saved designs!",
      })
    }
  }

  const downloadImage = async () => {
    if (!currentDesign) return

    setIsDownloading(true)
    try {
      const response = await fetch(currentDesign.imageUrl)
      const blob = await response.blob()
      const url = window.URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = url
      a.download = `${currentDesign.theme}-${currentDesign.id}.jpg`
      document.body.appendChild(a)
      a.click()
      window.URL.revokeObjectURL(url)
      document.body.removeChild(a)
      
      toast({
        title: "Downloaded!",
        description: "Image saved to your device.",
      })
    } catch (error) {
      toast({
        title: "Download Failed",
        description: "Could not download image. Please try again.",
        variant: "destructive",
      })
    } finally {
      setIsDownloading(false)
    }
  }

  const goBack = () => {
    router.push('/upload')
  }

  if (designs.length === 0) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">No Designs Found</h1>
          <p className="text-gray-600 mb-6">Please upload an image and generate designs first.</p>
          <Button onClick={goBack}>
            <ArrowLeft className="w-4 h-4 mr-2" />
            Go Back
          </Button>
        </div>
      </div>
    )
  }

  if (currentIndex >= designs.length) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
        <div className="container mx-auto px-10 pt-10 pb-24">
          <div className="max-w-2xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6 }}
              className="space-y-6"
            >
              <div className="inline-flex items-center justify-center w-20 h-20 bg-green-100 rounded-full">
                <Heart className="w-10 h-10 text-green-600" />
              </div>
              
              <h1 className="text-3xl md:text-4xl font-bold text-gray-900">
                All Done!
              </h1>
              
              <p className="text-lg text-gray-600">
                You've viewed all {designs.length} design variations. 
                {savedDesigns.length > 0 && ` You saved ${savedDesigns.length} designs!`}
              </p>
              
              <div className="space-y-4">
                {savedDesigns.length > 0 && (
                  <Button
                    onClick={() => router.push('/saved')}
                    size="lg"
                    className="w-full"
                  >
                    <Heart className="w-5 h-5 mr-2" />
                    View Saved Designs ({savedDesigns.length})
                  </Button>
                )}
                
                <Button
                  onClick={goBack}
                  variant="outline"
                  size="lg"
                  className="w-full"
                >
                  Generate More Designs
                </Button>
              </div>
            </motion.div>
          </div>
        </div>
        <Navigation />
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      <div className="container mx-auto px-10 pt-10 pb-32">
        <div className="max-w-md mx-auto">
          {/* Header */}
          <div className="text-center mb-6">
            <h1 className="text-2xl font-bold text-gray-900 mb-2">
              Design {currentIndex + 1} of {designs.length}
            </h1>
            <p className="text-gray-600">{currentDesign?.theme} Style</p>
          </div>

          {/* Card Container */}
          <div className="relative h-[500px] mb-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentIndex}
                initial={{ opacity: 0, scale: 0.9, rotateY: 90 }}
                animate={{ opacity: 1, scale: 1, rotateY: 0 }}
                exit={{ opacity: 0, scale: 0.9, rotateY: -90 }}
                transition={{ duration: 0.3 }}
                className="absolute inset-0"
              >
                <Card className="h-full overflow-hidden shadow-lg">
                  <CardContent className="p-0 h-full relative">
                    <Image
                      src={currentDesign?.imageUrl || ''}
                      alt={currentDesign?.title || ''}
                      fill
                      className="object-cover"
                      sizes="(max-width: 768px) 100vw, 400px"
                    />
                    
                    {/* Overlay with design info */}
                    <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-6">
                      <h3 className="text-white font-semibold text-lg mb-1">
                        {currentDesign?.title}
                      </h3>
                      <p className="text-white/80 text-sm mb-2">
                        {currentDesign?.description}
                      </p>
                      <div className="flex items-center justify-between">
                        {currentDesign?.aiGenerated && (
                          <div className="flex items-center text-white/60 text-xs">
                            <div className="w-2 h-2 bg-green-400 rounded-full mr-2 animate-pulse"></div>
                            {currentDesign?.isGeneratedImage ? 'AI Generated Image' : 'AI Generated Design'}
                          </div>
                        )}
                        <DesignDetails design={currentDesign!} />
                      </div>
                    </div>

                    {/* Download FAB */}
                    <Button
                      onClick={downloadImage}
                      disabled={isDownloading}
                      size="icon"
                      className="absolute top-4 right-4 bg-white/90 hover:bg-white text-gray-900 shadow-lg"
                    >
                      <Download className="w-4 h-4" />
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Action Buttons */}
          <div className="flex justify-center space-x-6">
            <Button
              onClick={handleDislike}
              size="lg"
              variant="outline"
              className="rounded-full w-16 h-16 bg-white shadow-lg hover:bg-red-50 hover:border-red-200"
            >
              <X className="w-6 h-6 text-red-500" />
            </Button>

            <Button
              onClick={handleLike}
              size="lg"
              className="rounded-full w-16 h-16 bg-white shadow-lg hover:bg-green-50"
            >
              <Heart className="w-6 h-6 text-green-500" />
            </Button>
          </div>

          {/* Progress Indicator */}
          <div className="mt-8">
            <div className="flex justify-center space-x-2">
              {designs.map((_, index) => (
                <div
                  key={index}
                  className={`w-2 h-2 rounded-full transition-colors ${
                    index <= currentIndex ? 'bg-primary' : 'bg-gray-300'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>

      <Navigation />
    </div>
  )
}
