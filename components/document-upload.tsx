"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { Upload, X, FileText, AlertTriangle, Check, AlertCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Progress } from "@/components/ui/progress"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

export interface DocumentFile {
  id: string
  file: File | null
  name: string
  type: string
  category: DocumentCategory
  url?: string
  uploadProgress?: number
  status: "pending" | "uploading" | "success" | "error"
  error?: string
  size: number // File size in bytes
}

export type DocumentCategory = "registry" | "khatauni" | "landRecords" | "agreement" | "other"

interface DocumentUploadProps {
  documents: DocumentFile[]
  onAddDocuments: (files: File[], category: DocumentCategory) => void
  onRemoveDocument: (id: string) => void
  disabled?: boolean
  initialActiveTab?: DocumentCategory
}

const MAX_SECTION_SIZE = 5 * 1024 * 1024 // 5MB in bytes
const MAX_FILE_SIZE = 10 * 1024 * 1024 // 10MB per file

export function DocumentUpload({ documents, onAddDocuments, onRemoveDocument, disabled = false, initialActiveTab }: DocumentUploadProps) {
  const getFirstCategoryWithDocs = (docs: DocumentFile[]): DocumentCategory => {
    const order: DocumentCategory[] = ["registry", "khatauni", "landRecords", "agreement", "other"]
    const hasDocs = new Set(docs.map(d => d.category))
    for (const cat of order) {
      if (hasDocs.has(cat)) return cat
    }
    return "registry"
  }
  
  // Initialize with the first category that has docs, or use initialActiveTab if provided
  const getInitialTab = (): DocumentCategory => {
    if (documents.length > 0) {
      return getFirstCategoryWithDocs(documents)
    }
    return initialActiveTab || "registry"
  }
  
  const [activeTab, setActiveTab] = useState<DocumentCategory>(getInitialTab())
  const [errors, setErrors] = useState<Record<DocumentCategory, string>>({
    registry: "",
    khatauni: "",
    landRecords: "",
    agreement: "",
    other: "",
  })

  // When documents change, switch to the first tab that actually has docs if current tab is empty
  useEffect(() => {
    if (documents.length > 0) {
      const currentHasDocs = documents.some(d => d.category === activeTab)
      if (!currentHasDocs) {
        const next = getFirstCategoryWithDocs(documents)
        setActiveTab(next)
      }
    }
  }, [documents, activeTab])

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>, category: DocumentCategory) => {
    if (e.target.files && e.target.files.length > 0) {
      const newFiles = Array.from(e.target.files)
      
      // Validate file sizes
      const validationResult = validateFiles(newFiles, category)
      
      if (validationResult.isValid) {
        onAddDocuments(newFiles, category)
        // Clear error for this category
        setErrors(prev => ({ ...prev, [category]: "" }))
      } else {
        // Set error message
        setErrors(prev => ({ ...prev, [category]: validationResult.error }))
      }
      
      e.target.value = "" // Reset input
    }
  }

  const validateFiles = (files: File[], category: DocumentCategory): { isValid: boolean; error: string } => {
    // Get current documents in this category
    const currentCategoryDocs = documents.filter(doc => doc.category === category)
    const currentCategorySize = currentCategoryDocs.reduce((total, doc) => total + doc.size, 0)
    
    // Calculate new files size
    const newFilesSize = files.reduce((total, file) => total + file.size, 0)
    
    // Check individual file sizes
    for (const file of files) {
      if (file.size > MAX_FILE_SIZE) {
        return {
          isValid: false,
          error: `File "${file.name}" is too large. Maximum file size is 10MB.`
        }
      }
    }
    
    // Check total section size
    const totalSize = currentCategorySize + newFilesSize
    if (totalSize > MAX_SECTION_SIZE) {
      const currentSizeMB = (currentCategorySize / (1024 * 1024)).toFixed(2)
      const newSizeMB = (newFilesSize / (1024 * 1024)).toFixed(2)
      const totalSizeMB = (totalSize / (1024 * 1024)).toFixed(2)
      
      return {
        isValid: false,
        error: `Total size would exceed 5MB limit. Current: ${currentSizeMB}MB + New: ${newSizeMB}MB = ${totalSizeMB}MB`
      }
    }
    
    return { isValid: true, error: "" }
  }

  const getCategoryDocuments = (category: DocumentCategory) => {
    return documents.filter((doc) => doc.category === category)
  }

  const getCategorySize = (category: DocumentCategory): number => {
    return getCategoryDocuments(category).reduce((total, doc) => total + doc.size, 0)
  }

  const formatFileSize = (bytes: number): string => {
    if (bytes === 0) return '0 Bytes'
    const k = 1024
    const sizes = ['Bytes', 'KB', 'MB', 'GB']
    const i = Math.floor(Math.log(bytes) / Math.log(k))
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i]
  }

  const getDocumentCategoryLabel = (category: DocumentCategory): string => {
    switch (category) {
      case "registry":
        return "Land Registry"
      case "khatauni":
        return "Khatauni/Khasara"
      case "landRecords":
        return "12/24/40 Sala"
      case "agreement":
        return "Agreement"
      case "other":
        return "Other Documents"
      default:
        return "Documents"
    }
  }

  const getDocumentCategoryDescription = (category: DocumentCategory): string => {
    switch (category) {
      case "registry":
        return "Upload land registry documents, sale deeds, or property ownership papers"
      case "khatauni":
        return "Upload Khatauni or Khasara documents showing land details and ownership"
      case "landRecords":
        return "Upload 12/24/40 Sala or other periodic land record documents"
      case "agreement":
        return "Upload rental agreements, lease agreements, or other contractual documents"
      case "other":
        return "Upload any other relevant property documents"
      default:
        return "Upload property documents"
    }
  }

  const renderDocumentList = (category: DocumentCategory) => {
    const categoryDocuments = getCategoryDocuments(category)
    const categorySize = getCategorySize(category)
    const sizePercentage = (categorySize / MAX_SECTION_SIZE) * 100

    if (categoryDocuments.length === 0) {
      return (
        <div className="flex flex-col items-center justify-center py-6 text-center">
          <FileText className="h-10 w-10 text-muted-foreground mb-2" />
          <p className="text-sm text-muted-foreground">No documents uploaded yet</p>
          <p className="text-xs text-muted-foreground mt-1">Size limit: 5MB per section</p>
        </div>
      )
    }

    return (
      <div className="space-y-4">
        {/* Size indicator */}
        <div className="flex items-center justify-between text-sm">
          <span className="text-muted-foreground">
            Total size: {formatFileSize(categorySize)} / 5MB
          </span>
          <span className={`text-xs px-2 py-1 rounded ${
            sizePercentage > 90 ? 'bg-red-100 text-red-700' :
            sizePercentage > 70 ? 'bg-yellow-100 text-yellow-700' :
            'bg-green-100 text-green-700'
          }`}>
            {sizePercentage.toFixed(1)}% used
          </span>
        </div>
        
        {/* Progress bar */}
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div 
            className={`h-2 rounded-full transition-all ${
              sizePercentage > 90 ? 'bg-red-500' :
              sizePercentage > 70 ? 'bg-yellow-500' :
              'bg-green-500'
            }`}
            style={{ width: `${Math.min(sizePercentage, 100)}%` }}
          />
        </div>

        {/* Document list */}
        <div className="space-y-2">
          {categoryDocuments.map((doc) => (
            <div key={doc.id} className="flex items-center justify-between p-3 rounded-md border">
              <div className="flex items-center gap-3 overflow-hidden flex-1">
                <FileText className="h-5 w-5 flex-shrink-0 text-muted-foreground" />
                <div className="overflow-hidden flex-1">
                  <div className="flex items-center gap-2">
                    {doc.url ? (
                      <a 
                        href={doc.url} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="font-medium text-blue-600 hover:text-blue-800 hover:underline truncate"
                      >
                        {doc.name}
                      </a>
                    ) : (
                      <p className="font-medium truncate">{doc.name}</p>
                    )}
                  </div>
                  <p className="text-xs text-muted-foreground">{doc.type} • {formatFileSize(doc.size)}</p>
                </div>
              </div>

              <div className="flex items-center gap-2 ml-2">
                {doc.status === "uploading" && (
                  <div className="w-16">
                    <Progress value={doc.uploadProgress} className="h-1" />
                  </div>
                )}

                {doc.status === "success" && <Check className="h-4 w-4 text-green-500" />}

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
      </div>
    )
  }

  return (
    <Card>
      <CardHeader className="pb-3">
        <CardTitle className="text-base">Property Documents</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <Tabs value={activeTab} onValueChange={(value) => setActiveTab(value as DocumentCategory)}>
          <TabsList className="grid grid-cols-5 mb-4">
            <TabsTrigger value="registry">Registry</TabsTrigger>
            <TabsTrigger value="khatauni">Khatauni</TabsTrigger>
            <TabsTrigger value="landRecords">12/24/40 Sala</TabsTrigger>
            <TabsTrigger value="agreement">Agreement</TabsTrigger>
            <TabsTrigger value="other">Other</TabsTrigger>
          </TabsList>

          <TabsContent value="registry" className="space-y-4">
            <div className="text-sm text-muted-foreground">{getDocumentCategoryDescription("registry")}</div>
            {errors.registry && (
              <Alert variant="destructive">
                <AlertCircle className="h-4 w-4" />
                <AlertDescription>{errors.registry}</AlertDescription>
              </Alert>
            )}
            {renderDocumentList("registry")}
            <DocumentUploader
              category="registry"
              onFileChange={handleFileChange}
              disabled={disabled}
              label="Upload Registry Documents"
            />
          </TabsContent>

          <TabsContent value="khatauni" className="space-y-4">
            <div className="text-sm text-muted-foreground">{getDocumentCategoryDescription("khatauni")}</div>
            {errors.khatauni && (
              <Alert variant="destructive">
                <AlertCircle className="h-4 w-4" />
                <AlertDescription>{errors.khatauni}</AlertDescription>
              </Alert>
            )}
            {renderDocumentList("khatauni")}
            <DocumentUploader
              category="khatauni"
              onFileChange={handleFileChange}
              disabled={disabled}
              label="Upload Khatauni/Khasara"
            />
          </TabsContent>

          <TabsContent value="landRecords" className="space-y-4">
            <div className="text-sm text-muted-foreground">{getDocumentCategoryDescription("landRecords")}</div>
            {errors.landRecords && (
              <Alert variant="destructive">
                <AlertCircle className="h-4 w-4" />
                <AlertDescription>{errors.landRecords}</AlertDescription>
              </Alert>
            )}
            {renderDocumentList("landRecords")}
            <DocumentUploader
              category="landRecords"
              onFileChange={handleFileChange}
              disabled={disabled}
              label="Upload 12/24/40 Sala Records"
            />
          </TabsContent>

          <TabsContent value="agreement" className="space-y-4">
            <div className="text-sm text-muted-foreground">{getDocumentCategoryDescription("agreement")}</div>
            {errors.agreement && (
              <Alert variant="destructive">
                <AlertCircle className="h-4 w-4" />
                <AlertDescription>{errors.agreement}</AlertDescription>
              </Alert>
            )}
            {renderDocumentList("agreement")}
            <DocumentUploader
              category="agreement"
              onFileChange={handleFileChange}
              disabled={disabled}
              label="Upload Agreement Documents"
            />
          </TabsContent>

          <TabsContent value="other" className="space-y-4">
            <div className="text-sm text-muted-foreground">{getDocumentCategoryDescription("other")}</div>
            {errors.other && (
              <Alert variant="destructive">
                <AlertCircle className="h-4 w-4" />
                <AlertDescription>{errors.other}</AlertDescription>
              </Alert>
            )}
            {renderDocumentList("other")}
            <DocumentUploader
              category="other"
              onFileChange={handleFileChange}
              disabled={disabled}
              label="Upload Other Documents"
            />
          </TabsContent>
        </Tabs>

        <Alert className="bg-muted/30 mt-4">
          <AlertTriangle className="h-4 w-4" />
          <AlertDescription className="text-xs">
            <strong>Size Limits:</strong> Maximum 5MB per document section, 10MB per individual file. 
            Documents help establish property authenticity. Upload clear, legible copies of all relevant documents.
          </AlertDescription>
        </Alert>
      </CardContent>
    </Card>
  )
}

interface DocumentUploaderProps {
  category: DocumentCategory
  onFileChange: (e: React.ChangeEvent<HTMLInputElement>, category: DocumentCategory) => void
  disabled?: boolean
  label: string
}

function DocumentUploader({ category, onFileChange, disabled, label }: DocumentUploaderProps) {
  return (
    <label className="flex flex-col items-center justify-center p-4 rounded-md border border-dashed cursor-pointer hover:bg-muted/50 transition-colors">
      <Upload className="h-8 w-8 text-muted-foreground mb-2" />
      <span className="text-sm text-center">{label}</span>
      <span className="text-xs text-muted-foreground text-center mt-1">PDF, JPG, PNG or DOCX (Max 10MB per file, 5MB per section)</span>
      <input
        type="file"
        accept=".pdf,.jpg,.jpeg,.png,.docx"
        multiple
        className="hidden"
        onChange={(e) => onFileChange(e, category)}
        disabled={disabled}
      />
    </label>
  )
}
