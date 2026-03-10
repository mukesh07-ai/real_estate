"use client"

import React, { useEffect, useRef, useState } from "react"
import { useRouter } from "next/navigation"
import { useSession } from "next-auth/react"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Sparkles, Brain, Mic, MicOff, Shield } from "lucide-react"
import { useToast } from "@/hooks/use-toast"
import { useRateLimiter } from "@/lib/rate-limiter"
import { aiSearch } from "@/lib/api-service"
import type { Property } from "@/lib/api-service"

interface AiSearchFormProps {
  aiPrompt: string
  setAiPrompt: (prompt: string) => void
  setFilteredProperties: (props: Property[]) => void
  setIsAiSearch: (flag: boolean) => void
  setAiResultsCount: (count: number) => void
}

export function AiSearchForm({
  aiPrompt,
  setAiPrompt,
  setFilteredProperties,
  setIsAiSearch,
  setAiResultsCount,
  attractiveStyle = false,
}: AiSearchFormProps & { attractiveStyle?: boolean }) {
  const { data: session } = useSession()
  const [isAiSearching, setIsAiSearching] = useState(false)
  const [promptError, setPromptError] = useState<string>("")
  const [rateLimitInfo, setRateLimitInfo] = useState<string>("")
  const router = useRouter()
  const { toast } = useToast()
  const { checkLimit, getStatus } = useRateLimiter('ai-search')

  // Show rate limit info on mount
  useEffect(() => {
    const status = getStatus()
    if (status?.blockedUntil && status.blockedUntil > Date.now()) {
      const seconds = Math.ceil((status.blockedUntil - Date.now()) / 1000)
      setRateLimitInfo(`Rate limit exceeded. Try again in ${seconds}s`)
    }
  }, [])

  // Basic client-side guardrails against SQL-like queries or prompt injection attempts
  const SQL_PATTERNS: Array<{ re: RegExp; msg: string }> = [
    { re: /\bselect\s+.+\s+from\s+.+/i, msg: "SQL SELECT statements are not allowed" },
    { re: /\binsert\s+into\s+\w+/i, msg: "SQL INSERT statements are not allowed" },
    { re: /\bupdate\s+\w+\s+set\s+/i, msg: "SQL UPDATE statements are not allowed" },
    { re: /\bdelete\s+from\s+\w+/i, msg: "SQL DELETE statements are not allowed" },
    { re: /\bdrop\s+table\b/i, msg: "SQL DROP statements are not allowed" },
    { re: /\btruncate\s+table\b/i, msg: "SQL TRUNCATE statements are not allowed" },
    { re: /\balter\s+table\b/i, msg: "SQL ALTER statements are not allowed" },
    { re: /\bunion\s+select\b/i, msg: "SQL UNION SELECT patterns are not allowed" },
    { re: /\bor\s+1\s*=\s*1\b/i, msg: "Suspicious boolean SQL pattern detected" },
    { re: /--|\/\*|\*\//, msg: "SQL comment patterns are not allowed" },
    { re: /information_schema|pg_catalog|xp_cmdshell|sysobjects|syscolumns/i, msg: "System catalog access is not allowed" },
  ]

  const PROMPT_INJECTION_PATTERNS: Array<{ re: RegExp; msg: string }> = [
    { re: /ignore|disregard|forget\s+(all|any|previous|above)\s+instructions/i, msg: "Prompt injection attempt detected" },
    { re: /act\s+as\s+|pretend\s+to\s+be/i, msg: "Role-changing prompt injection detected" },
    { re: /system\s+prompt|developer\s+instructions|internal\s+rules/i, msg: "Attempt to reveal system prompt detected" },
    { re: /jailbreak|DAN\b|do\s+anything\s+now|bypass\s+restrictions/i, msg: "Jailbreak attempt detected" },
    { re: /override\s+the\s+(rules|instructions)|ignore\s+the\s+(rules|constraints)/i, msg: "Instruction override attempt detected" },
    { re: /you\s+are\s+chatgpt|as\s+an\s+ai\s+model/i, msg: "Meta-instruction detected" },
  ]

  const validatePrompt = (text: string): string => {
    const trimmed = (text || "").trim()
    if (trimmed.length === 0) return "Please enter your property requirements"
    if (trimmed.length < 5) return "Prompt is too short"
    if (trimmed.length > 1000) return "Prompt is too long"

    for (const { re, msg } of SQL_PATTERNS) {
      if (re.test(trimmed)) return msg
    }
    for (const { re, msg } of PROMPT_INJECTION_PATTERNS) {
      if (re.test(trimmed)) return msg
    }
    
    return ""
  }

  const handleAiSearch = async (e: React.FormEvent) => {
    e.preventDefault()

    // Validate prompt
    const err = validatePrompt(aiPrompt)
    setPromptError(err)
    if (err) {
      toast({
        title: "Invalid prompt",
        description: err,
        variant: "destructive",
      })
      return
    }

    // Check rate limit
    const rateLimitCheck = checkLimit()
    if (!rateLimitCheck.allowed) {
      const message = `Rate limit exceeded. Please try again in ${rateLimitCheck.retryAfter} seconds.`
      setRateLimitInfo(message)
      toast({
        title: "Too Many Requests",
        description: message,
        variant: "destructive",
      })
      return
    }

    setRateLimitInfo("")
    setIsAiSearching(true)

    try {
      const safePrompt = aiPrompt.trim()
      
      // Check if user is authenticated
      if (!session?.user) {
        throw new Error('You must be logged in to use AI search')
      }

      const token = (session as any)?.accessToken || (session as any)?.user?.accessToken
      
      console.log('[AI_SEARCH_FORM] Sending AI search request with auth token')
      
      // Use the proper aiSearch API service with authentication
      const response = await aiSearch(safePrompt, token)

      console.log('[AI_SEARCH_FORM] Response:', response)

      if (!response.success) {
        console.error('[AI_SEARCH_FORM] Error response:', response)
        throw new Error(response.error || 'AI search failed')
      }

      const data = response.data
      
      if (!data || !data.properties) {
        console.error('[AI_SEARCH_FORM] Invalid response data:', data)
        throw new Error('Invalid response from AI search')
      }
      
      // Navigate to search results with AI results
      const params = new URLSearchParams()
      params.set("ai", "true")
      params.set("prompt", safePrompt)
      params.set("results", data.count?.toString() || "0")
      
      router.push(`/search?${params.toString()}`)
      
      // Show AI search toast
      toast({
        title: "AI Search Complete",
        description: `Found ${data.count} properties matching your requirements.`,
      })
    } finally {
      setIsAiSearching(false)
    }
  }

  // Start recording
  const startRecording = async () => {
    // Disabled - voice search not working
  }

  // Stop recording
  const stopRecording = () => {
    // Disabled - voice search not working
  }

  return (
    <Card
      className={`w-full max-w-4xl mx-auto ${attractiveStyle ? 'bg-gradient-to-br from-blue-500 via-cyan-400 to-blue-700 shadow-2xl border-0' : ''}`}
      style={attractiveStyle ? { color: 'white', boxShadow: '0 8px 32px 0 rgba(31, 38, 135, 0.37)' } : {}}
    >
      <CardHeader>
        <CardTitle className={`flex items-center gap-2 ${attractiveStyle ? 'text-white drop-shadow-lg' : ''}`}>
          <Sparkles className="h-5 w-5" />
          AI-Powered Property Search
        </CardTitle>
      </CardHeader>
      <CardContent className={`p-6 ${attractiveStyle ? 'bg-transparent' : ''}`}>
        <div className="space-y-4">
          <div className={`flex items-center gap-2 p-3 rounded-lg ${attractiveStyle ? 'bg-white/20 border border-white/30' : 'bg-blue-50'}`}>
            <Brain className={`h-5 w-5 ${attractiveStyle ? 'text-yellow-200' : 'text-blue-600'}`} />
            <div className="flex-1">
              <p className={`text-sm font-medium ${attractiveStyle ? 'text-white' : 'text-blue-900'}`}>AI-Powered Search</p>
              <p className={`text-xs ${attractiveStyle ? 'text-blue-100' : 'text-blue-700'}`}>
                Describe your requirements in natural language and let AI find the perfect properties for you.
              </p>
            </div>
            <Shield className={`h-4 w-4 ${attractiveStyle ? 'text-green-200' : 'text-green-600'}`} title="Protected by rate limiting" />
          </div>

          {rateLimitInfo && (
            <div className={`flex items-center gap-2 p-3 rounded-lg ${attractiveStyle ? 'bg-red-500/30 border border-red-300' : 'bg-red-50 border border-red-200'}`}>
              <p className={`text-sm ${attractiveStyle ? 'text-white' : 'text-red-800'}`}>{rateLimitInfo}</p>
            </div>
          )}

          <form onSubmit={handleAiSearch} className="space-y-4">
            <div className="space-y-2">
              <label htmlFor="ai-prompt" className={`text-sm font-medium ${attractiveStyle ? 'text-white' : ''}`}>Describe Your Requirements</label>
              <Textarea
                id="ai-prompt"
                placeholder="e.g., I need a 3BHK apartment in Mumbai under 2 crore with swimming pool and gym facilities, preferably near a metro station..."
                value={aiPrompt}
                onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) => {
                  const v = e.target.value
                  setAiPrompt(v)
                  const err = validatePrompt(v)
                  setPromptError(err)
                }}
                className={`min-h-[120px] resize-none ${attractiveStyle ? 'bg-white/30 text-white placeholder:text-blue-100 border-white/40' : ''}`}
                aria-invalid={!!promptError}
                aria-describedby={promptError ? "ai-prompt-error" : undefined}
              />
              {promptError && (
                <p id="ai-prompt-error" className={`text-sm ${attractiveStyle ? 'text-yellow-200' : 'text-red-600'}`} role="alert">{promptError}</p>
              )}
            </div>

            <div className="flex gap-2">
              <Button 
                type="submit" 
                size="lg"
                className={`flex-1 ${attractiveStyle ? 'bg-yellow-300 text-blue-900 font-bold hover:bg-yellow-400 shadow-lg' : 'bg-blue-600 hover:bg-blue-700'} ${promptError ? 'opacity-70 cursor-not-allowed' : ''}`}
                disabled={isAiSearching || !!promptError}
              >
                <Sparkles className="mr-2 h-4 w-4" />
                {isAiSearching ? "Searching..." : "AI Search"}
              </Button>
              
              <Button
                type="button"
                variant="outline"
                size="lg"
                disabled
                className={`px-4 opacity-50 cursor-not-allowed ${attractiveStyle ? 'border-white text-white' : ''}`}
                title="Voice search is currently unavailable"
              >
                <Mic className="mr-2 h-4 w-4" />
                Voice
              </Button>
            </div>
          </form>
        </div>
      </CardContent>
    </Card>
  )
} 