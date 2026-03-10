"use client"

import { useState, useEffect, useRef } from "react"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { FileText, Eye, Clock, Lock, Download, X } from "lucide-react"
import { config } from "@/lib/config"

interface Document {
  id: string
  name: string
  url: string
  type: string
  category?: string
}

interface DocumentPreviewProps {
  documents: Document[]
  propertyId: string
  trigger?: React.ReactNode
  className?: string
}

export function DocumentPreview({ documents, propertyId, trigger, className }: DocumentPreviewProps) {
  const [isOpen, setIsOpen] = useState(false)
  const [currentDocument, setCurrentDocument] = useState<Document | null>(null)
  const [previewStartTime, setPreviewStartTime] = useState<number | null>(null)
  const PREVIEW_DURATION = config?.documentPreview?.previewDuration ?? 10000
  const [timeRemaining, setTimeRemaining] = useState<number>(PREVIEW_DURATION)
  const [isPreviewActive, setIsPreviewActive] = useState(false)
  const timerRef = useRef<NodeJS.Timeout | null>(null)

  // Start preview timer when document is selected
  useEffect(() => {
    if (currentDocument && isPreviewActive) {
      setPreviewStartTime(Date.now())
  setTimeRemaining(PREVIEW_DURATION)
      
      timerRef.current = setInterval(() => {
        setTimeRemaining((prev) => {
          if (prev <= 100) {
            // Preview time expired
            setIsPreviewActive(false)
            setCurrentDocument(null)
            if (timerRef.current) {
              clearInterval(timerRef.current)
            }
            return 0
          }
          return prev - 100
        })
      }, 100)
    }

    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current)
      }
    }
  }, [currentDocument, isPreviewActive])

  // Cleanup timer when dialog closes
  useEffect(() => {
    if (!isOpen) {
      setIsPreviewActive(false)
      setCurrentDocument(null)
  setTimeRemaining(PREVIEW_DURATION)
      if (timerRef.current) {
        clearInterval(timerRef.current)
      }
    }
  }, [isOpen])

  const handleDocumentClick = (document: Document) => {
    setCurrentDocument(document)
    setIsPreviewActive(true)
  }

  const formatTime = (ms: number): string => {
    const seconds = Math.ceil(ms / 1000)
    return `${seconds}s`
  }

  const getDocumentIcon = (category?: string) => {
    switch (category) {
      case "registry":
        return <FileText className="h-5 w-5 text-primary" />
      case "khatauni":
        return <FileText className="h-5 w-5 text-amber-500" />
      case "landRecords":
        return <FileText className="h-5 w-5 text-blue-500" />
      case "agreement":
        return <FileText className="h-5 w-5 text-green-500" />
      default:
        return <FileText className="h-5 w-5 text-muted-foreground" />
    }
  }

  const getDocumentCategoryLabel = (category?: string): string => {
    switch (category) {
      case "registry":
        return "Registry"
      case "khatauni":
        return "Khatauni"
      case "landRecords":
        return "12/24/40 Sala"
      case "agreement":
        return "Agreement"
      case "other":
        return "Other"
      default:
        return "Document"
    }
  }

  if (documents.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-8 text-center">
        <FileText className="h-12 w-12 text-muted-foreground mb-4" />
        <h3 className="text-lg font-medium mb-2">No documents available</h3>
        <p className="text-sm text-muted-foreground">
          The owner hasn't uploaded any documents for this property yet.
        </p>
      </div>
    )
  }

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        {trigger || (
          <Button variant="outline" className={className}>
            <Eye className="h-4 w-4 mr-2" />
            Preview Documents ({documents.length})
          </Button>
        )}
      </DialogTrigger>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-hidden">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <FileText className="h-5 w-5" />
            Property Documents Preview
          </DialogTitle>
        </DialogHeader>

        <div className="flex h-full gap-4">
          {/* Document List */}
          <div className="w-1/3 border-r pr-4 overflow-y-auto">
            <div className="space-y-2">
              {documents.map((doc) => (
                <div
                  key={doc.id}
                  className={`p-3 rounded-lg border cursor-pointer transition-colors ${
                    currentDocument?.id === doc.id
                      ? "border-primary bg-primary/5"
                      : "border-border hover:border-primary/50"
                  }`}
                  onClick={() => handleDocumentClick(doc)}
                >
                  <div className="flex items-start gap-3">
                    {getDocumentIcon(doc.category)}
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-sm truncate">{doc.name}</p>
                      <div className="flex items-center gap-2 mt-1">
                        <Badge variant="outline" className="text-xs">
                          {getDocumentCategoryLabel(doc.category)}
                        </Badge>
                        <span className="text-xs text-muted-foreground">
                          {doc.type.toUpperCase()}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Document Preview */}
          <div className="flex-1 flex flex-col">
            {currentDocument && isPreviewActive ? (
              <>
                {/* Preview Header */}
                <div className="flex items-center justify-between mb-4 p-3 bg-muted rounded-lg">
                  <div className="flex items-center gap-3">
                    {getDocumentIcon(currentDocument.category)}
                    <div>
                      <h3 className="font-medium">{currentDocument.name}</h3>
                      <p className="text-sm text-muted-foreground">
                        {getDocumentCategoryLabel(currentDocument.category)}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="h-4 w-4 text-amber-500" />
                    <span className="text-sm font-medium text-amber-600">
                      {formatTime(timeRemaining)} remaining
                    </span>
                  </div>
                </div>

                {/* Document Content */}
                <div className="flex-1 bg-muted rounded-lg overflow-hidden">
                  {currentDocument.type.includes('pdf') ? (
                    <iframe
                      src={currentDocument.url}
                      className="w-full h-full"
                      title={currentDocument.name}
                    />
                  ) : currentDocument.type.includes('image') ? (
                    <img
                      src={currentDocument.url}
                      alt={currentDocument.name}
                      className="w-full h-full object-contain"
                    />
                  ) : (
                    <div className="flex items-center justify-center h-full">
                      <div className="text-center">
                        <FileText className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
                        <p className="text-muted-foreground">
                          Preview not available for this file type
                        </p>
                        <p className="text-sm text-muted-foreground">
                          {currentDocument.type}
                        </p>
                      </div>
                    </div>
                  )}
                </div>

                {/* Preview Notice */}
                <Alert className="mt-4">
                  <Lock className="h-4 w-4" />
                  <AlertDescription>
                    <strong>Preview Mode:</strong> This document is shown for {formatTime(PREVIEW_DURATION)} only. 
                    Downloads are disabled to protect document security.
                  </AlertDescription>
                </Alert>
              </>
            ) : (
              <div className="flex items-center justify-center h-full">
                <div className="text-center">
                  <Eye className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
                  <h3 className="text-lg font-medium mb-2">Select a document to preview</h3>
                  <p className="text-sm text-muted-foreground">
                    Click on any document from the list to start a {formatTime(PREVIEW_DURATION)} preview
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
} 