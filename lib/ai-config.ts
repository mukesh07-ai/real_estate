import { AISearchConfig } from "./ai-search"

// AI Provider Configurations
export const aiProviders = {
  mock: {
    name: "Mock AI (Development)",
    description: "Local AI simulation for development and testing",
    enabled: true,
    provider: 'mock' as const,
    model: 'mock-model',
    maxTokens: 1000,
    temperature: 0.7,
  },
  
  openai: {
    name: "OpenAI GPT",
    description: "Powered by OpenAI's GPT models",
    enabled: false,
    provider: 'openai' as const,
    model: 'gpt-3.5-turbo',
    maxTokens: 1000,
    temperature: 0.7,
    apiKey: process.env.OPENAI_API_KEY,
  },
  
  gemini: {
    name: "Google Gemini",
    description: "Powered by Google's Gemini models",
    enabled: false,
    provider: 'gemini' as const,
    model: 'gemini-2.0-flash-exp',
    maxTokens: 1000,
    temperature: 0.7,
    apiKey: process.env.GEMINI_API_KEY,
  },
  
  anthropic: {
    name: "Anthropic Claude",
    description: "Powered by Anthropic's Claude models",
    enabled: false,
    provider: 'anthropic' as const,
    model: 'claude-3-sonnet-20240229',
    maxTokens: 1000,
    temperature: 0.7,
    apiKey: process.env.ANTHROPIC_API_KEY,
  },
  
  custom: {
    name: "Custom AI Endpoint",
    description: "Connect to your own AI service",
    enabled: false,
    provider: 'custom' as const,
    endpoint: process.env.CUSTOM_AI_ENDPOINT,
    maxTokens: 1000,
    temperature: 0.7,
  },
}

// Default configuration
export const defaultAiConfig: AISearchConfig = {
  enabled: true,
  provider: 'mock',
  model: 'mock-model',
  maxTokens: 1000,
  temperature: 0.7,
}

// Helper function to get active provider config
export function getActiveProviderConfig(): AISearchConfig {
  const activeProvider = Object.values(aiProviders).find(p => p.enabled)
  return activeProvider || defaultAiConfig
}

// Helper function to update provider configuration
export function updateProviderConfig(provider: string, config: Partial<AISearchConfig>): void {
  if (aiProviders[provider as keyof typeof aiProviders]) {
    Object.assign(aiProviders[provider as keyof typeof aiProviders], config)
  }
}

// Environment variables for AI configuration
export const aiEnvironmentVars = {
  OPENAI_API_KEY: process.env.OPENAI_API_KEY,
  GEMINI_API_KEY: process.env.GEMINI_API_KEY,
  ANTHROPIC_API_KEY: process.env.ANTHROPIC_API_KEY,
  CUSTOM_AI_ENDPOINT: process.env.CUSTOM_AI_ENDPOINT,
  AI_SEARCH_ENABLED: process.env.AI_SEARCH_ENABLED === 'true',
  AI_PROVIDER: process.env.AI_PROVIDER || 'mock',
}

// Configuration validation
export function validateAiConfig(config: AISearchConfig): { valid: boolean; errors: string[] } {
  const errors: string[] = []
  
  if (!config.enabled) {
    return { valid: true, errors: [] }
  }
  
  if (!config.provider) {
    errors.push('AI provider is required')
  }
  
  switch (config.provider) {
    case 'openai':
      if (!config.apiKey) {
        errors.push('OpenAI API key is required')
      }
      break
    case 'gemini':
      if (!config.apiKey) {
        errors.push('Gemini API key is required')
      }
      break
    case 'anthropic':
      if (!config.apiKey) {
        errors.push('Anthropic API key is required')
      }
      break
    case 'custom':
      if (!config.endpoint) {
        errors.push('Custom AI endpoint is required')
      }
      break
  }
  
  return { valid: errors.length === 0, errors }
} 