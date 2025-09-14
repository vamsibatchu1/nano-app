"use client"

import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Home, Upload, Heart, Camera, TestTube } from 'lucide-react'
import { usePathname } from 'next/navigation'

const Navigation = () => {
  const pathname = usePathname()

  const navItems = [
    { href: '/', label: 'Home', icon: Home },
    { href: '/upload', label: 'Upload', icon: Camera },
    { href: '/saved', label: 'My Designs', icon: Heart },
    { href: '/test', label: 'Test', icon: TestTube },
  ]

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 border-t">
      <div className="container mx-auto px-4">
        <div className="flex justify-around items-center py-2">
          {navItems.map(({ href, label, icon: Icon }) => {
            const isActive = pathname === href
            return (
              <Link key={href} href={href}>
                <Button
                  variant="ghost"
                  size="sm"
                  className={`flex flex-col items-center gap-1 h-auto py-2 px-3 ${
                    isActive 
                      ? 'text-black hover:text-black hover:bg-transparent' 
                      : 'text-gray-500 hover:text-gray-700 hover:bg-transparent'
                  }`}
                >
                  <Icon className={`h-4 w-4 ${isActive ? 'text-black' : 'text-gray-500'}`} />
                  <span className={`text-xs ${isActive ? 'text-black font-bold' : 'text-gray-500'}`}>
                    {label}
                  </span>
                </Button>
              </Link>
            )
          })}
        </div>
      </div>
    </nav>
  )
}

export default Navigation
