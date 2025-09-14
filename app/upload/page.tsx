"use client"

import { useState, useCallback } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Textarea } from '@/components/ui/textarea'
import { useDropzone } from 'react-dropzone'
import { Camera, Upload as UploadIcon, X, Sparkles } from 'lucide-react'
import Navigation from '@/components/navigation'
import { motion } from 'framer-motion'
import { useToast } from '@/hooks/use-toast'

const THEMES = [
  { value: 'scandinavian', label: 'Scandinavian' },
  { value: 'minimal', label: 'Minimal' },
  { value: 'industrial', label: 'Industrial' },
  { value: 'boho', label: 'Boho' },
  { value: 'modern', label: 'Modern' },
  { value: 'traditional', label: 'Traditional' },
  { value: 'japandi', label: 'Japandi' },
  { value: 'mid-century', label: 'Mid-Century' },
]

export default function UploadPage() {
  const [selectedImage, setSelectedImage] = useState<File | null>(null)
  const [selectedTheme, setSelectedTheme] = useState<string>('')
  const [additionalDetails, setAdditionalDetails] = useState<string>('')
  const [isGenerating, setIsGenerating] = useState(false)
  const router = useRouter()
  const { toast } = useToast()

  const onDrop = useCallback((acceptedFiles: File[]) => {
    if (acceptedFiles.length > 0) {
      setSelectedImage(acceptedFiles[0])
    }
  }, [])

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'image/*': ['.jpeg', '.jpg', '.png', '.webp']
    },
    multiple: false,
    maxSize: 10 * 1024 * 1024, // 10MB
  })

  const removeImage = () => {
    setSelectedImage(null)
  }

  const handleGenerate = async () => {
    if (!selectedImage || !selectedTheme) {
      toast({
        title: "Missing Information",
        description: "Please upload an image and select a theme.",
        variant: "destructive",
      })
      return
    }

    setIsGenerating(true)
    console.log('🚀 Starting design generation with:', { 
      imageName: selectedImage.name, 
      imageSize: selectedImage.size,
      theme: selectedTheme 
    })
    
    try {
      const formData = new FormData()
      formData.append('image', selectedImage)
      formData.append('theme', selectedTheme)
      formData.append('additionalDetails', additionalDetails)

      console.log('📤 Sending request to /api/generate...')
      const response = await fetch('/api/generate', {
        method: 'POST',
        body: formData,
      })

      if (response.ok) {
        const result = await response.json()
        console.log('✅ Generation successful:', {
          success: result.success,
          designsCount: result.designs?.length,
          fallback: result.fallback,
          firstDesign: result.designs?.[0] ? {
            id: result.designs[0].id,
            hasImage: !!result.designs[0].imageUrl,
            isGenerated: result.designs[0].isGeneratedImage,
            imageUrlPreview: result.designs[0].imageUrl?.substring(0, 50) + '...'
          } : null
        })
        
        // Navigate to results page with the generated designs
        router.push(`/results?designs=${encodeURIComponent(JSON.stringify(result.designs))}`)
      } else {
        const errorData = await response.json()
        console.error('❌ Generation failed:', errorData)
        throw new Error(`Failed to generate designs: ${errorData.error || 'Unknown error'}`)
      }
    } catch (error) {
      console.error('❌ Generation error:', error)
      toast({
        title: "Generation Failed",
        description: "Something went wrong. Please try again.",
        variant: "destructive",
      })
    } finally {
      setIsGenerating(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      <div className="container mx-auto px-10 pt-10 pb-24">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-2xl mx-auto space-y-8"
        >
          {/* Header */}
          <div className="text-left">
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Upload Your Room
            </h1>
            <p className="text-gray-600">
              Upload a photo of your room and choose a style to generate AI-powered design variations.
            </p>
          </div>

          {/* Image Upload Section */}
          <div className="space-y-6">
            {!selectedImage ? (
              <div
                {...getRootProps()}
                className={`border-2 border-dashed rounded-lg p-8 text-center cursor-pointer transition-colors ${
                  isDragActive
                    ? 'border-primary bg-primary/5'
                    : 'border-gray-300 hover:border-primary/50'
                }`}
              >
                <input {...getInputProps()} />
                <div className="space-y-4">
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-primary/10 rounded-full">
                    <UploadIcon className="w-8 h-8 text-primary" />
                  </div>
                  <div>
                    <p className="text-lg font-medium text-gray-900">
                      {isDragActive ? 'Drop your image here' : 'Upload your room photo'}
                    </p>
                    <p className="text-sm text-gray-500 mt-1">
                      Drag & drop or click to browse • JPG, PNG, WebP up to 10MB
                    </p>
                  </div>
                  <Button variant="outline" className="mt-4">
                    <Camera className="w-4 h-4 mr-2" />
                    Choose File
                  </Button>
                </div>
              </div>
            ) : (
              <div className="relative">
                <img
                  src={URL.createObjectURL(selectedImage)}
                  alt="Uploaded room"
                  className="w-full h-64 object-cover rounded-lg"
                />
                <Button
                  variant="destructive"
                  size="icon"
                  className="absolute top-2 right-2"
                  onClick={removeImage}
                >
                  <X className="w-4 h-4" />
                </Button>
                <div className="mt-4 text-center">
                  <p className="text-sm text-gray-600">
                    {selectedImage.name} ({(selectedImage.size / 1024 / 1024).toFixed(1)}MB)
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* Theme Selection */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-left">Choose Your Style</h3>
            <Select value={selectedTheme} onValueChange={setSelectedTheme}>
              <SelectTrigger>
                <SelectValue placeholder="Select a design theme" />
              </SelectTrigger>
              <SelectContent>
                {THEMES.map((theme) => (
                  <SelectItem key={theme.value} value={theme.value}>
                    {theme.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Additional Details */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-left">Add Additional Details</h3>
            <Textarea
              placeholder="Describe any specific requirements, colors, furniture preferences, or other details you'd like to include in your design..."
              value={additionalDetails}
              onChange={(e) => setAdditionalDetails(e.target.value)}
              className="min-h-[100px] resize-none"
            />
          </div>

          {/* Generate Button */}
          <Button
            onClick={handleGenerate}
            disabled={!selectedImage || !selectedTheme || isGenerating}
            size="lg"
            className="w-full"
          >
            {isGenerating ? (
              <>
                <Sparkles className="w-5 h-5 mr-2 animate-spin" />
                Generating Designs...
              </>
            ) : (
              <>
                <Sparkles className="w-5 h-5 mr-2" />
                Generate Designs
              </>
            )}
          </Button>
        </motion.div>
      </div>

      <Navigation />
    </div>
  )
}
