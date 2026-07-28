'use client'

import React, { useState, useEffect } from 'react'
import { cn } from '@/lib/utils'
import { buttonVariants, Button } from '@/components/ui/button'
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuList,
} from '@/components/ui/navigation-menu'
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Separator } from '@/components/ui/separator'
import { Mail, Download, Menu } from 'lucide-react'
import { GitHubLogoIcon as Github, LinkedInLogoIcon as Linkedin, InstagramLogoIcon as Instagram } from '@radix-ui/react-icons'

const navigationLinks = [
  {
    name: "Menu",
    items: [
      { href: "#", label: "Overview", active: true },
      { href: "#about", label: "About" },
      { href: "#stack", label: "Stack" },
      { href: "#experience", label: "Experience" },
      { href: "#projects", label: "Projects" },
    ],
  },
]

function MobileNav({ nav }) {
  const [open, setOpen] = useState(false)

  return (
    <Popover open={open} onOpenChange={setOpen} modal={true}>
      <PopoverTrigger asChild>
        <Button
          variant="ghost"
          size="icon"
          className="md:hidden hover:bg-white/10"
        >
          <Menu className="w-5 h-5 text-white/80" />
        </Button>
      </PopoverTrigger>
      <PopoverContent
        className="w-[200px] border-white/10 bg-[#0c0c0c]/95 p-4 backdrop-blur-md"
        align="start"
        sideOffset={8}
      >
        <div className="flex flex-col gap-6">
          {nav.map((category, index) => (
            <div className="flex flex-col gap-3" key={index}>
              <p className="text-white/40 text-xs font-medium uppercase tracking-wider">
                {category.name}
              </p>
              <div className="flex flex-col gap-2">
                {category.items.map((item, idx) => (
                  <a
                    key={idx}
                    href={item.href}
                    className="text-sm font-medium text-white/80 hover:text-white transition-colors"
                    onClick={() => setOpen(false)}
                  >
                    {item.label}
                  </a>
                ))}
              </div>
            </div>
          ))}
        </div>
      </PopoverContent>
    </Popover>
  )
}

function UserProfileDropdown() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <button
          className="rounded-full focus:outline-none focus:ring-2 focus:ring-white/20 focus:ring-offset-2 focus:ring-offset-black transition-transform hover:scale-105"
          aria-label="Connect with me"
        >
          <Avatar className="h-8 w-8 border border-white/10">
            <AvatarFallback className="bg-[#111] text-xs font-mono text-white/70">HA</AvatarFallback>
          </Avatar>
        </button>
      </DropdownMenuTrigger>

      <DropdownMenuContent align="end" className="w-56">
        <DropdownMenuLabel className="font-normal">
          <div className="flex flex-col space-y-1">
            <p className="text-sm font-medium leading-none text-white">Hamzah Ahmad</p>
            <p className="text-xs leading-none text-white/50">
              Developer & Student
            </p>
          </div>
        </DropdownMenuLabel>

        <DropdownMenuSeparator />

        <DropdownMenuGroup>
          <DropdownMenuItem className="cursor-pointer" asChild>
            <a href="https://github.com/Hamzahzahh09" target="_blank" rel="noreferrer" className="flex items-center w-full">
              <Github className="mr-2 h-4 w-4" />
              <span>GitHub</span>
            </a>
          </DropdownMenuItem>
          <DropdownMenuItem className="cursor-pointer" asChild>
            <a href="https://www.linkedin.com/in/hamzah-ahmad-4a0271414/" target="_blank" rel="noreferrer" className="flex items-center w-full">
              <Linkedin className="mr-2 h-4 w-4" />
              <span>LinkedIn</span>
            </a>
          </DropdownMenuItem>
          <DropdownMenuItem className="cursor-pointer" asChild>
            <a href="https://www.instagram.com/thisiszaah/" target="_blank" rel="noreferrer" className="flex items-center w-full">
              <Instagram className="mr-2 h-4 w-4" />
              <span>Instagram</span>
            </a>
          </DropdownMenuItem>
        </DropdownMenuGroup>

        <DropdownMenuSeparator />

        <DropdownMenuItem className="cursor-pointer" asChild>
          <a href="mailto:hello@example.com" className="flex items-center w-full">
            <Mail className="mr-2 h-4 w-4" />
            <span>Contact Me</span>
          </a>
        </DropdownMenuItem>
        <DropdownMenuItem className="cursor-pointer" asChild>
          <a href="#" className="flex items-center w-full">
            <Download className="mr-2 h-4 w-4" />
            <span>Download Resume</span>
          </a>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handler)
    return () => window.removeEventListener('scroll', handler)
  }, [])

  return (
    <nav
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        scrolled ? "bg-[#0c0c0c]/90 backdrop-blur-md border-b border-white/5" : "bg-transparent border-b border-transparent"
      )}
    >
      <div className="max-w-[1100px] mx-auto w-full flex-col items-center justify-between gap-3 px-6 xl:px-8 py-3">
        <div className="flex w-full items-center justify-between gap-4">
          <div className="flex flex-1 items-center justify-start gap-4">
            
            <a href="#" className="flex items-center gap-2 group">
              <svg width="22" height="22" viewBox="0 0 22 22" fill="none" className="transition-transform group-hover:scale-110">
                <path d="M11 2L4 6v10l7 4 7-4V6L11 2z" stroke="var(--text-primary)" strokeWidth="1.2" fill="none"/>
                <path d="M11 2v18M4 6l7 4 7-4" stroke="var(--text-primary)" strokeWidth="1.2"/>
              </svg>
              <span className="font-mono text-sm tracking-wider text-white hidden sm:block whitespace-nowrap">
                Hamzah Ahmad
              </span>
            </a>

            <Separator orientation="vertical" className="hidden md:block h-5 mx-2" />

            <div className="hidden md:flex items-center justify-start">
              <NavigationMenu>
                <NavigationMenuList className="gap-1">
                  {navigationLinks[0].items.map((link, index) => (
                    <NavigationMenuItem key={index}>
                      <a
                        href={link.href}
                        className="text-white/60 hover:bg-white/10 hover:text-white px-3 py-1.5 rounded-md text-sm font-medium transition-colors"
                      >
                        {link.label}
                      </a>
                    </NavigationMenuItem>
                  ))}
                </NavigationMenuList>
              </NavigationMenu>
            </div>
            
          </div>

          <div className="flex items-center justify-end gap-3 md:flex-1">
            <div className="hidden sm:flex items-center gap-3">
              <a href="mailto:hello@example.com" className="text-xs font-mono text-white/50 hover:text-white transition-colors">
                Available for work
              </a>
              <div className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse"></div>
            </div>

            <Separator orientation="vertical" className="hidden sm:block h-5 mx-1" />

            <UserProfileDropdown />
            
            <MobileNav nav={navigationLinks} />
          </div>
        </div>
      </div>
    </nav>
  )
}
