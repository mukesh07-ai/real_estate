'use client'

import { useState, useEffect } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { healthCheck } from '@/lib/api-service'
import { config, isFastAPIEnabled } from '@/lib/config'

interface HealthStatus {
  status: string
  source: string
  timestamp?: string
}

export function APIStatus() {
  const [health, setHealth] = useState<HealthStatus | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const checkHealth = async () => {
    setLoading(true)
    setError(null)
    
    try {
      const result = await healthCheck()
      setHealth(result)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unknown error')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    checkHealth()
  }, [])

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'healthy':
        return 'bg-green-500'
      case 'unhealthy':
        return 'bg-red-500'
      default:
        return 'bg-yellow-500'
    }
  }

  const getSourceColor = (source: string) => {
    switch (source) {
      case 'fastapi':
        return 'bg-blue-500'
      case 'mock-data':
        return 'bg-purple-500'
      default:
        return 'bg-gray-500'
    }
  }

  return (
    <Card className="w-full max-w-md">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          API Status
          <Button
            variant="outline"
            size="sm"
            onClick={checkHealth}
            disabled={loading}
          >
            {loading ? 'Checking...' : 'Refresh'}
          </Button>
        </CardTitle>
        <CardDescription>
          Current data source and connection status
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Configuration Summary */}
        <div className="space-y-2">
          <h4 className="text-sm font-medium">Configuration</h4>
          <div className="flex flex-wrap gap-2">
            <Badge variant={isFastAPIEnabled() ? 'default' : 'secondary'}>
              FastAPI: {isFastAPIEnabled() ? 'Enabled' : 'Disabled'}
            </Badge>
          </div>
        </div>

        {/* FastAPI Settings */}
        {isFastAPIEnabled() && (
          <div className="space-y-2">
            <h4 className="text-sm font-medium">FastAPI Settings</h4>
            <div className="text-xs space-y-1">
              <div>Base URL: {config.fastApiBaseUrl}</div>
              <div>Timeout: {config.apiTimeout}ms</div>
              <div>Retries: {config.apiRetries}</div>
            </div>
          </div>
        )}

        {/* Health Status */}
        {health && (
          <div className="space-y-2">
            <h4 className="text-sm font-medium">Health Status</h4>
            <div className="flex items-center gap-2">
              <div className={`w-3 h-3 rounded-full ${getStatusColor(health.status)}`} />
              <span className="text-sm capitalize">{health.status}</span>
            </div>
            <div className="flex items-center gap-2">
              <div className={`w-3 h-3 rounded-full ${getSourceColor(health.source)}`} />
              <span className="text-sm">
                Source: {health.source === 'fastapi' ? 'FastAPI Backend' : 'Mock Data'}
              </span>
            </div>
            {health.timestamp && (
              <div className="text-xs text-muted-foreground">
                Last checked: {new Date(health.timestamp).toLocaleString()}
              </div>
            )}
          </div>
        )}

        {/* Error Display */}
        {error && (
          <Alert>
            <AlertDescription className="text-sm">
              {error}
            </AlertDescription>
          </Alert>
        )}

        {/* Recommendations */}
        <div className="space-y-2">
          <h4 className="text-sm font-medium">Recommendations</h4>
          <div className="text-xs space-y-1">
            {!isFastAPIEnabled() && (
              <div className="text-amber-600">
                • Set USE_FASTAPI=true to enable FastAPI backend
              </div>
            )}
            {health?.source === 'mock-data' && isFastAPIEnabled() && (
              <div className="text-amber-600">
                • FastAPI backend is not responding, check server status
              </div>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  )
} 