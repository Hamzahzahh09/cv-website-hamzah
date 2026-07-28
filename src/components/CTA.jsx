'use client'

import { ContainerScroll } from '@/components/ui/container-scroll-animation'

export default function CTA() {
  return (
    <section id="contact" className="relative mt-10">
      <ContainerScroll
        titleComponent={
          <>
            <h1 className="text-3xl md:text-5xl font-semibold text-white mb-8">
              Ready to build something amazing? <br />
              <span className="text-5xl md:text-[6rem] font-bold mt-2 leading-none text-white block">
                Let's Work Together
              </span>
            </h1>
          </>
        }
      >
        <div className="flex items-center justify-center h-full w-full bg-[#111] p-6 md:p-10 flex-col gap-6 text-center border border-white/10 rounded-2xl">
          <div className="w-20 h-20 bg-green-500/20 rounded-full flex items-center justify-center mb-4">
            <div className="w-10 h-10 bg-green-500 rounded-full animate-pulse"></div>
          </div>
          <h2 className="text-2xl md:text-4xl font-bold text-white">I am open for work!</h2>
          <p className="text-white/60 max-w-lg text-sm md:text-base leading-relaxed">
            Currently available for freelance projects or full-time roles. 
            Whether you have a wild idea or a structured project, I'd love to help you bring it to life with scalable and elegant solutions.
          </p>
          <a 
            href="mailto:hamzzahh09@gmail.com" 
            className="mt-4 px-8 py-4 bg-white text-black font-bold rounded-full hover:scale-105 transition-transform flex items-center gap-2"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect width="20" height="16" x="2" y="4" rx="2"/>
              <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>
            </svg>
            hamzzahh09@gmail.com
          </a>
        </div>
      </ContainerScroll>
    </section>
  )
}
