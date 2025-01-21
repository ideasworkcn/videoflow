import React from 'react'
import Link from 'next/link'
import { Clapperboard } from 'lucide-react'

const navigation = [
  { name: '首页', href: '/' },
  { name: '项目', href: '/topics' },
  { name: '进度', href: '/progress' },
  // { name: '语音', href: '/audio' },
  { name: '音乐', href: '/music' },
  { name: '字幕', href: '/subtitle' },
  { name: '提词器', href: '/read' },
  { name: '封面', href: '/cover' },
  { name: '登录', href: '/login' },
  { name: '注册', href: '/register' },
]

export default function Header() {
  return (
    <header className="bg-white/80 backdrop-blur-md sticky top-0 z-50">
      <nav className="mx-auto container px-8" aria-label="Top">
        <div className="flex w-full items-center justify-between border-b border-gray-200/50 py-4 md:py-6">
          <div className="flex items-center space-x-6 md:space-x-8">
          <Link href="/" className="flex items-center space-x-2">
              <span className="sr-only">VidFlow</span>
              <Clapperboard className='w-6 h-6 text-indigo-900'/>
              <span className="text-xl font-bold text-gray-900">VideoFlow</span>
            </Link>
            <div className="flex items-center space-x-2 md:space-x-4">
              {navigation.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  className="text-sm font-medium text-gray-700 hover:text-gray-900 px-3 py-2 rounded-lg transition-colors duration-200 hover:bg-gray-100/50"
                >
                  {link.name}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </nav>
    </header>
  )
}
