'use client'

import Hero from '@/components/landing/Hero'
import Features from '@/components/landing/Features'
import CTA from '@/components/landing/CTA'
import SocialProof from '@/components/landing/SocialProof'
import FAQ from '@/components/landing/FAQ'
import Pricing from '@/components/landing/Pricing'

export default function Home() {

  return (
    <div className="max-w-3lg container mx-auto py-10 px-8">
      <main>
        <Hero/>
        <Features/>
        <SocialProof/>
        {/* <Pricing/> */}
        {/* <FAQ/> */}
        <CTA/>
      </main>
    </div>
  )
}