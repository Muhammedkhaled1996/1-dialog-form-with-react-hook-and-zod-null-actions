import { LetterActions } from '@/components/LetterActions/LetterActions'
import ThemeToggle from '@/components/theme-toggle/theme-toggle'
import React from 'react'

export default function page() {
  return (
    <div className='relative'>
      <LetterActions/>
      <div className='absolute top-10 right-10'>
        <ThemeToggle/>
      </div>
    </div>
  )
}
