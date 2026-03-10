"use client"

import React, { useState } from "react"
import { TraditionalSearchForm } from "./traditional-search-form"
import { AiSearchForm } from "./ai-search-form"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Search, Sparkles } from "lucide-react"
import type { Property } from "@/lib/api-service"
import { useSession, signIn } from "next-auth/react"

export function SearchFormWrapper() {
  const [aiPrompt, setAiPrompt] = useState("")
  const [filteredProperties, setFilteredProperties] = useState<Property[]>([])
  const [isAiSearch, setIsAiSearch] = useState(false)
  const [aiResultsCount, setAiResultsCount] = useState(0)
  const { data: session } = useSession()

  // If user is not authenticated, show a message encouraging login
  if (!session?.user) {
    return (
      <div className="w-full max-w-4xl mx-auto">
        <div className="bg-card border border-border rounded-2xl p-8 text-center shadow-lg max-w-2xl mx-auto">
          <div className="mb-6">
            <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <Search className="h-10 w-10 text-primary" />
            </div>
            <h3 className="text-2xl font-semibold text-foreground mb-3 font-display">
              Advanced Search Features
            </h3>
            <p className="text-muted-foreground text-lg mb-8 max-w-md mx-auto">
              Sign in to unlock our powerful AI-assisted search and detailed property filters to find exactly what you're looking for.
            </p>
          </div>
          <button
            onClick={() => signIn('google')}
            className="inline-flex items-center justify-center gap-2 bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-3.5 rounded-xl font-medium transition-all hover:shadow-md hover:-translate-y-0.5"
          >
            <Sparkles className="h-5 w-5" />
            Sign In to Unlock Search
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="w-full max-w-4xl mx-auto">
      <Tabs defaultValue="traditional" className="w-full">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="traditional" className="flex items-center gap-2">
            <Search className="h-4 w-4" />
            Traditional Search
          </TabsTrigger>
          <TabsTrigger value="ai" className="flex items-center gap-2">
            <Sparkles className="h-4 w-4" />
            AI-Powered Search
          </TabsTrigger>
        </TabsList>

        <TabsContent value="traditional" className="space-y-4">
          <TraditionalSearchForm />
        </TabsContent>

        <TabsContent value="ai" className="space-y-4">
          <AiSearchForm
            aiPrompt={aiPrompt}
            setAiPrompt={setAiPrompt}
            setFilteredProperties={setFilteredProperties}
            setIsAiSearch={setIsAiSearch}
            setAiResultsCount={setAiResultsCount}
          />
        </TabsContent>
      </Tabs>
    </div>
  )
} 