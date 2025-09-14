"use client"

import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { Eye, Sparkles } from 'lucide-react'

interface DesignDetailsProps {
  design: {
    id: string
    title: string
    description: string
    fullDescription?: string
    aiGenerated?: boolean
    isGeneratedImage?: boolean
    theme: string
  }
}

export default function DesignDetails({ design }: DesignDetailsProps) {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="ghost" size="sm" className="text-white/80 hover:text-white">
          <Eye className="w-4 h-4 mr-1" />
          Details
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            {design.title}
            {design.aiGenerated && (
              <div className="flex items-center text-green-600 text-sm">
                <Sparkles className="w-4 h-4 mr-1" />
                {design.isGeneratedImage ? 'AI Generated Image' : 'AI Generated Design'}
              </div>
            )}
          </DialogTitle>
        </DialogHeader>
        
        <div className="space-y-4">
          <div>
            <h4 className="font-semibold text-sm text-gray-600 uppercase tracking-wide mb-2">
              {design.theme} Style Description
            </h4>
            <p className="text-gray-700 leading-relaxed">
              {design.fullDescription || design.description}
            </p>
          </div>
          
          {design.aiGenerated && (
            <div className="bg-green-50 border border-green-200 rounded-lg p-4">
              <div className="flex items-center gap-2 mb-2">
                <Sparkles className="w-4 h-4 text-green-600" />
                <h4 className="font-semibold text-green-800">AI-Powered Design</h4>
              </div>
              <p className="text-green-700 text-sm">
                {design.isGeneratedImage 
                  ? `This image was generated using Google's Gemini 2.5 Flash Image model, analyzing your room image and creating a new ${design.theme} style transformation.`
                  : `This design was generated using Google's Gemini AI model, analyzing your room image and applying ${design.theme} styling principles to create unique variations.`
                }
              </p>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  )
}
