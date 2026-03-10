"use client"

import type React from "react"
import { useState } from "react"
import { Upload, X, FileText, AlertTriangle, Check } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"

export interface AgreementDocument {
  id: string
  file: File
  name: string
  type: string
  url?: string
  uploadProgress?: number
  status: "pending" | "uploading" | "success" | "error"
  error?: string
}

interface AgreementDocumentUploadProps {
  documents: AgreementDocument[]
  onAddDocuments: (files: File[]) => void
  onRemoveDocument: (id: string) => void
  disabled?: boolean
  required?: boolean
}

export function AgreementDocumentUpload({
  documents,
  onAddDocuments,
  onRemoveDocument,
  disabled = false,
  required = false,
}: AgreementDocumentUploadProps) {
  const [error, setError] = useState("")

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      const newFiles = Array.from(e.target.files)

      // Validate file types (only PDF for agreements)
      const invalidFiles = newFiles.filter((file) => file.type !== "application/pdf")
      if (invalidFiles.length > 0) {
        setError("Only PDF files are allowed for agreement documents")
        return
      }

      // Validate file size (max 10MB)
      const oversizedFiles = newFiles.filter((file) => file.size > 10 * 1024 * 1024)
      if (oversizedFiles.length > 0) {
        setError("File size must be less than 10MB")
        return
      }

      setError("")
      onAddDocuments(newFiles)
      e.target.value = "" // Reset input
    }
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h4 className="text-sm font-medium">
            Agreement Documents {required && <span className="text-red-500">*</span>}
          </h4>
          <p className="text-xs text-muted-foreground mt-1">Upload the signed agreement document (PDF only)</p>
        </div>
        <span className="text-sm text-muted-foreground">
          {documents.length} document{documents.length !== 1 ? "s" : ""}
        </span>
      </div>

      {error && (
        <Alert variant="destructive">
          <AlertTriangle className="h-4 w-4" />
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}

      {required && documents.length === 0 && (
        <Alert variant="destructive">
          <AlertTriangle className="h-4 w-4" />
          <AlertDescription>Agreement document is required when property is under agreement</AlertDescription>
        </Alert>
      )}

      {documents.length > 0 && (
        <div className="space-y-2">
          {documents.map((doc) => (
            <div key={doc.id} className="flex items-center justify-between p-3 rounded-md border bg-muted/30">
              <div className="flex items-center gap-3 overflow-hidden">
                <FileText className="h-5 w-5 flex-shrink-0 text-red-600" />
                <div className="overflow-hidden">
                  <p className="font-medium truncate">{doc.name}</p>
                  <p className="text-xs text-muted-foreground">PDF Document</p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                {doc.status === "uploading" && (
                  <div className="w-16">
                    <Progress value={doc.uploadProgress} className="h-1" />
                  </div>
                )}

                {doc.status === "success" && (
                  <Badge variant="secondary" className="text-xs bg-green-100 text-green-800">
                    <Check className="h-3 w-3 mr-1" />
                    Uploaded
                  </Badge>
                )}

                {doc.status === "error" && (
                  <Badge variant="destructive" className="text-xs">
                    Error
                  </Badge>
                )}

                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  className="h-8 w-8 rounded-full"
                  onClick={() => onRemoveDocument(doc.id)}
                  disabled={disabled || doc.status === "uploading"}
                >
                  <X className="h-4 w-4" />
                  <span className="sr-only">Remove document</span>
                </Button>
              </div>
            </div>
          ))}
        </div>
      )}

      <label className="flex flex-col items-center justify-center p-4 rounded-md border border-dashed cursor-pointer hover:bg-muted/50 transition-colors">
        <Upload className="h-8 w-8 text-muted-foreground mb-2" />
        <span className="text-sm text-center font-medium">Upload Agreement Document</span>
        <span className="text-xs text-muted-foreground text-center mt-1">
          PDF only (Max 10MB) {required && <span className="text-red-500">- Required</span>}
        </span>
        <input
          type="file"
          accept=".pdf,application/pdf"
          multiple
          className="hidden"
          onChange={handleFileChange}
          disabled={disabled}
        />
      </label>

      <div className="flex items-start gap-2 p-3 bg-amber-50 rounded-md">
        <AlertTriangle className="h-4 w-4 text-amber-600 mt-0.5 flex-shrink-0" />
        <div className="text-xs text-amber-800">
          <p className="font-medium mb-1">Important</p>
          <p>
            Upload the complete signed agreement document. This helps verify the agreement details and builds trust with
            potential buyers.
          </p>
        </div>
      </div>
    </div>
  )
}
