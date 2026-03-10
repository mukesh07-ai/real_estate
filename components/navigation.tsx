"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { useRouter, usePathname } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetTrigger, SheetTitle } from "@/components/ui/sheet"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import {
  DropdownMenu, DropdownMenuContent, DropdownMenuItem,
  DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Menu, Search, Upload, LogOut, Home, MapPin, User, Star, FileSearch, Sun, Moon } from "lucide-react"
import { useSession, signIn, signOut } from "next-auth/react"
import { useTheme } from "@/components/theme-provider"
import { VisuallyHidden } from "@radix-ui/react-visually-hidden"
import React from "react"

export function Navigation() {
  const { data: session, status } = useSession()
  const user = session?.user
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [isHydrated, setIsHydrated] = useState(false)
  const pathname = usePathname()
  const { resolvedTheme, toggleTheme } = useTheme()

  useEffect(() => { setIsHydrated(true) }, [])

  const isAdmin = React.useMemo(() => {
    if (!user?.email) return false
    const adminEmails = (process.env.NEXT_PUBLIC_ADMIN_EMAIL || 'rajadiglobal@gmail.com').split(',').map(e => e.trim())
    return adminEmails.includes(user.email) || (user as any).userType === 'admin'
  }, [user])

  const handleLogout = async () => { await signOut({ callbackUrl: '/' }) }

  const publicNavItems = [
    { href: "/", label: "Home", icon: Home },
    { href: "/search", label: "Search", icon: Search },
  ]
  const authNavItems = [
    { href: "/buyer-requirements", label: "Buyer Requirements", icon: FileSearch },
    { href: "/upload", label: "Add Property", icon: Upload },
    { href: "/search?featured=true", label: "Featured", icon: Star },
  ]
  const navItems = !isHydrated || status === "loading"
    ? publicNavItems
    : (user ? [...publicNavItems, ...authNavItems] : publicNavItems)

  const getUserInitials = (name?: string | null) => {
    if (!name || typeof name !== 'string') return 'U'
    return name.split(" ").map(n => n[0]).join("").toUpperCase().slice(0, 2)
  }

  return (
    <nav className="no-print sticky top-0 z-50 border-b bg-background/95 backdrop-blur-xl border-border shadow-sm">
      <div className="max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-8 xl:px-12">
        <div className="flex justify-between items-center h-16 md:h-18">

          {/* Logo */}
          <div className="flex items-center">
            <Link href="/" className="flex items-center space-x-2 group" aria-label="मेरी जमीन - Home">
              <div className="p-1.5 rounded-lg bg-primary/10 transition-transform duration-300 group-hover:scale-105 group-hover:bg-primary/20">
                <MapPin className="h-5 w-5 text-primary" />
              </div>
              <span className="font-bold text-xl hidden sm:block text-foreground transition-colors group-hover:text-primary" style={{ fontFamily: 'var(--font-display)' }}>
                <span className="text-primary">मेरी</span>{" "}जमीन
              </span>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-1">
            {navItems.map((item) => {
              const Icon = item.icon
              const isActive = pathname === item.href || (item.href !== "/" && pathname.startsWith(item.href))
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`flex items-center space-x-1.5 px-3 py-2 rounded-xl text-sm font-medium transition-all duration-200 focus-visible:outline-none ${isActive
                    ? "bg-primary/10 text-primary"
                    : "text-muted-foreground hover:text-foreground hover:bg-accent"
                    }`}
                  style={{ fontFamily: 'var(--font-body)' }}
                >
                  <Icon className="h-4 w-4 flex-shrink-0" />
                  <span>{item.label}</span>
                </Link>
              )
            })}
          </div>

          {/* Right Side Actions */}
          <div className="flex items-center space-x-2 md:space-x-3">

            {/* Theme Toggle */}
            <button
              onClick={toggleTheme}
              suppressHydrationWarning
              className="no-print p-2 rounded-xl text-muted-foreground hover:text-foreground hover:bg-accent transition-colors focus-visible:outline-none"
              aria-label={resolvedTheme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            >
              <span suppressHydrationWarning>
                {resolvedTheme === 'dark'
                  ? <Sun className="h-4 w-4" />
                  : <Moon className="h-4 w-4" />
                }
              </span>
            </button>

            {/* User Menu */}
            {!isHydrated || status === "loading" ? (
              <div className="h-9 w-9 rounded-full bg-muted animate-pulse" />
            ) : user ? (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button
                    variant="ghost"
                    className="relative h-9 w-9 rounded-full focus-visible:outline-none hover:ring-2 hover:ring-primary/20 transition-all"
                    aria-label={`${user.name || 'User'} profile menu`}
                  >
                    <Avatar className="h-9 w-9 border border-primary/10">
                      <AvatarFallback className="bg-primary/10 text-primary font-bold text-xs" style={{ fontFamily: 'var(--font-mono)' }}>
                        {getUserInitials(user.name)}
                      </AvatarFallback>
                    </Avatar>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent
                  className="w-56"
                  align="end"
                  forceMount
                >
                  <DropdownMenuLabel className="font-normal">
                    <div className="flex flex-col space-y-1">
                      <p className="text-sm font-semibold text-foreground tracking-tight" style={{ fontFamily: 'var(--font-display)' }}>{user.name || 'User'}</p>
                      <p className="text-xs text-muted-foreground truncate">{user.email}</p>
                    </div>
                  </DropdownMenuLabel>
                  <DropdownMenuSeparator />

                  <DropdownMenuItem asChild>
                    <Link href="/profile" className="flex items-center cursor-pointer text-muted-foreground hover:text-foreground">
                      <User className="mr-2 h-4 w-4" />
                      <span>Profile</span>
                    </Link>
                  </DropdownMenuItem>

                  {isHydrated && isAdmin && (
                    <>
                      <DropdownMenuSeparator />
                      <DropdownMenuItem asChild>
                        <Link href="/admin/properties" className="flex items-center cursor-pointer text-amber-500 hover:text-amber-600 focus:text-amber-600">
                          <Star className="mr-2 h-4 w-4" />
                          <span>Verify Properties</span>
                        </Link>
                      </DropdownMenuItem>
                      <DropdownMenuItem asChild>
                        <Link href="/admin/buyer-requirements" className="flex items-center cursor-pointer text-amber-500 hover:text-amber-600 focus:text-amber-600">
                          <FileSearch className="mr-2 h-4 w-4" />
                          <span>Verify Requirements</span>
                        </Link>
                      </DropdownMenuItem>
                    </>
                  )}

                  <DropdownMenuSeparator />
                  <DropdownMenuItem
                    onClick={handleLogout}
                    className="cursor-pointer text-destructive focus:text-destructive focus:bg-destructive/10"
                  >
                    <LogOut className="mr-2 h-4 w-4" />
                    <span>Logout</span>
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              <button
                onClick={() => signIn("google")}
                className="no-print px-4 py-2 rounded-xl text-sm font-medium bg-primary text-primary-foreground shadow-sm hover:bg-primary/90 transition-all duration-200 focus-visible:outline-none active:scale-95"
                aria-label="Sign in with Google"
              >
                Sign in
              </button>
            )}

            {/* Mobile Menu Button */}
            <div className="md:hidden">
              <Sheet open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
                <SheetTrigger asChild>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="text-muted-foreground"
                    aria-label={isMobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
                    aria-expanded={isMobileMenuOpen}
                  >
                    <Menu className="h-5 w-5" />
                  </Button>
                </SheetTrigger>
                <SheetContent
                  side="right"
                  className="w-72 bg-background border-l border-border"
                >
                  <SheetTitle>
                    <VisuallyHidden>Mobile Navigation Menu</VisuallyHidden>
                  </SheetTitle>
                  <div className="flex flex-col space-y-2 mt-8" role="navigation" aria-label="Mobile navigation">
                    {navItems.map((item) => {
                      const Icon = item.icon
                      const isActive = pathname === item.href
                      return (
                        <Link
                          key={item.href}
                          href={item.href}
                          onClick={() => setIsMobileMenuOpen(false)}
                          className={`flex items-center space-x-3 px-3 py-3 rounded-xl text-sm font-medium transition-colors ${isActive
                            ? "bg-primary/10 text-primary"
                            : "text-muted-foreground hover:bg-accent hover:text-foreground"
                            }`}
                        >
                          <Icon className="h-4 w-4 flex-shrink-0" />
                          <span>{item.label}</span>
                        </Link>
                      )
                    })}

                    <div className="border-t border-border my-2" />

                    {/* Theme toggle in mobile menu */}
                    <button
                      onClick={() => { toggleTheme(); setIsMobileMenuOpen(false) }}
                      className="flex items-center space-x-3 px-3 py-3 rounded-xl text-sm font-medium w-full text-left text-muted-foreground hover:bg-accent hover:text-foreground transition-colors"
                    >
                      {resolvedTheme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
                      <span>{resolvedTheme === 'dark' ? 'Light Mode' : 'Dark Mode'}</span>
                    </button>

                    {user ? (
                      <>
                        <div className="border-t border-border my-2" />
                        <div className="flex items-center space-x-3 px-3 py-2 mb-2 bg-muted/50 rounded-xl">
                          <Avatar className="h-8 w-8 border border-primary/10">
                            <AvatarFallback className="bg-primary/10 text-primary font-bold text-xs">
                              {getUserInitials(user?.name)}
                            </AvatarFallback>
                          </Avatar>
                          <div className="flex-1 min-w-0">
                            <p className="text-sm font-semibold truncate text-foreground tracking-tight">{user.name}</p>
                            <p className="text-xs truncate text-muted-foreground">{user.email}</p>
                          </div>
                        </div>
                        <Link
                          href="/profile"
                          onClick={() => setIsMobileMenuOpen(false)}
                          className="flex items-center space-x-3 px-3 py-3 rounded-xl text-sm font-medium text-muted-foreground hover:bg-accent hover:text-foreground transition-colors"
                        >
                          <User className="h-4 w-4" />
                          <span>Profile</span>
                        </Link>
                        <button
                          onClick={() => { setIsMobileMenuOpen(false); handleLogout() }}
                          className="flex items-center space-x-3 px-3 py-3 rounded-xl text-sm font-medium w-full text-left text-destructive hover:bg-destructive/10 transition-colors"
                          aria-label="Logout from your account"
                        >
                          <LogOut className="h-4 w-4" />
                          <span>Logout</span>
                        </button>
                      </>
                    ) : (
                      <button
                        onClick={() => { setIsMobileMenuOpen(false); signIn("google") }}
                        className="flex items-center justify-center px-4 py-3 rounded-xl text-sm font-medium w-full mt-4 bg-primary text-primary-foreground shadow-sm hover:bg-primary/90 transition-colors"
                      >
                        Sign in with Google
                      </button>
                    )}
                  </div>
                </SheetContent>
              </Sheet>
            </div>
          </div>
        </div>
      </div>
    </nav>
  )
}
