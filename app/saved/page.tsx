"use client"

import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Heart, Download, Trash2, Share2 } from 'lucide-react'
import Navigation from '@/components/navigation'
import { motion } from 'framer-motion'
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

export default function SavedDesignsPage() {
  const [savedDesigns, setSavedDesigns] = useState<Design[]>([])
  const [isDownloadingAll, setIsDownloadingAll] = useState(false)
  const [downloadingIds, setDownloadingIds] = useState<Set<string>>(new Set())
  const { toast } = useToast()

  useEffect(() => {
    // Load saved designs from localStorage
    const saved = localStorage.getItem('savedDesigns')
    if (saved) {
      try {
        setSavedDesigns(JSON.parse(saved))
      } catch (error) {
        console.error('Error loading saved designs:', error)
      }
    }
  }, [])

  const downloadImage = async (design: Design) => {
    setDownloadingIds(prev => new Set(prev).add(design.id))
    
    try {
      const response = await fetch(design.imageUrl)
      const blob = await response.blob()
      const url = window.URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = url
      a.download = `${design.theme}-${design.id}.jpg`
      document.body.appendChild(a)
      a.click()
      window.URL.revokeObjectURL(url)
      document.body.removeChild(a)
      
      toast({
        title: "Downloaded!",
        description: `${design.title} saved to your device.`,
      })
    } catch (error) {
      toast({
        title: "Download Failed",
        description: "Could not download image. Please try again.",
        variant: "destructive",
      })
    } finally {
      setDownloadingIds(prev => {
        const newSet = new Set(prev)
        newSet.delete(design.id)
        return newSet
      })
    }
  }

  const downloadAllImages = async () => {
    setIsDownloadingAll(true)
    
    try {
      for (const design of savedDesigns) {
        await downloadImage(design)
        // Small delay between downloads to avoid overwhelming the browser
        await new Promise(resolve => setTimeout(resolve, 500))
      }
      
      toast({
        title: "All Downloaded!",
        description: "All your saved designs have been downloaded.",
      })
    } catch (error) {
      toast({
        title: "Download Failed",
        description: "Some images could not be downloaded.",
        variant: "destructive",
      })
    } finally {
      setIsDownloadingAll(false)
    }
  }

  const removeDesign = (designId: string) => {
    const updatedDesigns = savedDesigns.filter(design => design.id !== designId)
    setSavedDesigns(updatedDesigns)
    localStorage.setItem('savedDesigns', JSON.stringify(updatedDesigns))
    
    toast({
      title: "Removed",
      description: "Design removed from your collection.",
    })
  }

  const shareDesign = async (design: Design) => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: design.title,
          text: design.description,
          url: design.imageUrl,
        })
      } catch (error) {
        // User cancelled sharing or error occurred
      }
    } else {
      // Fallback: copy URL to clipboard
      try {
        await navigator.clipboard.writeText(design.imageUrl)
        toast({
          title: "Link Copied",
          description: "Design link copied to clipboard.",
        })
      } catch (error) {
        toast({
          title: "Share Failed",
          description: "Could not share design.",
          variant: "destructive",
        })
      }
    }
  }

  if (savedDesigns.length === 0) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
        <div className="container mx-auto px-10 pt-10 pb-24">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-2xl mx-auto text-center"
          >
            <div className="inline-flex items-center justify-center w-20 h-20 bg-gray-100 rounded-full mb-6">
              <Heart className="w-10 h-10 text-gray-400" />
            </div>
            
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              No Saved Designs Yet
            </h1>
            
            <p className="text-lg text-gray-600 mb-8">
              Start exploring designs and save your favorites to see them here.
            </p>
            
            <Button
              onClick={() => window.location.href = '/upload'}
              size="lg"
            >
              Start Designing
            </Button>
          </motion.div>
        </div>
        <Navigation />
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      <div className="container mx-auto px-10 pt-10 pb-24">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-6xl mx-auto"
        >
          {/* Header */}
          <div className="text-center mb-8">
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              My Designs
            </h1>
            <p className="text-gray-600 mb-6">
              {savedDesigns.length} saved design{savedDesigns.length !== 1 ? 's' : ''}
            </p>
            
            {savedDesigns.length > 0 && (
              <Button
                onClick={downloadAllImages}
                disabled={isDownloadingAll}
                variant="outline"
                size="lg"
              >
                <Download className="w-5 h-5 mr-2" />
                {isDownloadingAll ? 'Downloading...' : 'Download All'}
              </Button>
            )}
          </div>

          {/* Designs Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {savedDesigns.map((design, index) => (
              <motion.div
                key={design.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Card className="overflow-hidden hover:shadow-lg transition-shadow">
                  <CardContent className="p-0">
                    <div className="relative aspect-square">
                      <Image
                        src={design.imageUrl}
                        alt={design.title}
                        fill
                        className="object-cover"
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      />
                      
                      {/* Overlay with actions */}
                      <div className="absolute inset-0 bg-black/0 hover:bg-black/20 transition-colors">
                        <div className="absolute top-2 right-2 flex space-x-2 opacity-0 hover:opacity-100 transition-opacity">
                          <Button
                            onClick={() => shareDesign(design)}
                            size="icon"
                            variant="secondary"
                            className="w-8 h-8"
                          >
                            <Share2 className="w-4 h-4" />
                          </Button>
                          
                          <Button
                            onClick={() => removeDesign(design.id)}
                            size="icon"
                            variant="destructive"
                            className="w-8 h-8"
                          >
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </div>
                      </div>
                    </div>
                    
                    <div className="p-4">
                      <h3 className="font-semibold text-lg mb-1">{design.title}</h3>
                      <p className="text-gray-600 text-sm mb-3">{design.description}</p>
                      
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-2">
                          <span className="text-xs text-gray-500 capitalize">
                            {design.theme} Style
                          </span>
                          {design.aiGenerated && (
                            <div className="flex items-center text-green-600 text-xs">
                              <div className="w-1.5 h-1.5 bg-green-400 rounded-full mr-1"></div>
                              {design.isGeneratedImage ? 'AI Image' : 'AI Design'}
                            </div>
                          )}
                        </div>
                        
                        <Button
                          onClick={() => downloadImage(design)}
                          disabled={downloadingIds.has(design.id)}
                          size="sm"
                          variant="outline"
                        >
                          <Download className="w-4 h-4 mr-1" />
                          {downloadingIds.has(design.id) ? 'Downloading...' : 'Download'}
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>

      <Navigation />
    </div>
  )
}
