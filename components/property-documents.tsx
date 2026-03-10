"use client"

import { useState } from "react"
import Link from "next/link"
import { FileText, FileCheck, FileClock, FileQuestion, Lock, Eye } from "lucide-react"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog"
import { DocumentPayment } from "@/components/document-payment"
import { checkDocumentAccess } from "@/app/actions/payment"

interface Document {
  id: string
  name: string
  url: string
  type: string
  category?: "registry" | "khatauni" | "landRecords" | "other"
}

interface PropertyDocumentsProps {
  documents: Document[]
  propertyId: string
  userId?: string
}

export function PropertyDocuments({ documents, propertyId, userId }: PropertyDocumentsProps) {
  const [selectedDocument, setSelectedDocument] = useState<string | null>(null)
  const [showAllDocsPayment, setShowAllDocsPayment] = useState(false)
  const [documentAccess, setDocumentAccess] = useState<Record<string, boolean>>({})
  const [allDocsAccess, setAllDocsAccess] = useState(false)

  // Check document access on component mount
  const checkAccess = async (docId?: string) => {
    const hasAccess = await checkDocumentAccess(propertyId, docId)
    if (docId) {
      setDocumentAccess((prev) => ({ ...prev, [docId]: hasAccess }))
    } else {
      setAllDocsAccess(hasAccess)
    }
    return hasAccess
  }

  if (documents.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-12 text-center">
        <FileText className="h-12 w-12 text-muted-foreground mb-4" />
        <h3 className="text-lg font-medium">No documents available</h3>
        <p className="text-sm text-muted-foreground">The owner hasn't uploaded any documents for this property yet.</p>
      </div>
    )
  }

  // Group documents by category
  const registryDocs = documents.filter((doc) => doc.category === "registry" || !doc.category)
  const khatauniDocs = documents.filter((doc) => doc.category === "khatauni")
  const landRecordsDocs = documents.filter((doc) => doc.category === "landRecords")
  const otherDocs = documents.filter((doc) => doc.category === "other")

  // Determine if we need tabs or just a simple list
  const needsTabs =
    khatauniDocs.length > 0 || landRecordsDocs.length > 0 || otherDocs.length > 0 || registryDocs.length > 0

  if (!needsTabs) {
    return (
      <div className="grid gap-2">
        {documents.map((doc) => (
          <DocumentItem
            key={doc.id}
            document={doc}
            propertyId={propertyId}
            hasAccess={documentAccess[doc.id] || allDocsAccess}
            onAccessCheck={() => checkAccess(doc.id)}
            userId={userId}
            onAccessGranted={() => {
              setDocumentAccess((prev) => ({ ...prev, [doc.id]: true }))
            }}
          />
        ))}
      </div>
    )
  }

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <h3 className="text-lg font-medium">Property Documents</h3>
        <Dialog>
          <DialogTrigger asChild>
            <Button variant="outline" className="gap-2" onClick={() => setShowAllDocsPayment(true)}>
              <FileCheck className="h-4 w-4" />
              Unlock All Documents (₹250)
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-md">
            <DocumentPayment
              propertyId={propertyId}
              documents={documents}
              hasAccess={allDocsAccess}
              onSuccess={() => {
                setAllDocsAccess(true)
                setShowAllDocsPayment(false)
              }}
              userId={userId}
            />
          </DialogContent>
        </Dialog>
      </div>

      <Tabs defaultValue="registry">
        <TabsList className="grid grid-cols-4 mb-4">
          <TabsTrigger value="registry">Registry</TabsTrigger>
          <TabsTrigger value="khatauni">Khatauni</TabsTrigger>
          <TabsTrigger value="landRecords">12/24/40 Sala</TabsTrigger>
          <TabsTrigger value="other">Other</TabsTrigger>
        </TabsList>

        <TabsContent value="registry">
          {registryDocs.length > 0 ? (
            <div className="grid gap-2">
              {registryDocs.map((doc) => (
                <DocumentItem
                  key={doc.id}
                  document={doc}
                  propertyId={propertyId}
                  hasAccess={documentAccess[doc.id] || allDocsAccess}
                  onAccessCheck={() => checkAccess(doc.id)}
                  userId={userId}
                  onAccessGranted={() => {
                    setDocumentAccess((prev) => ({ ...prev, [doc.id]: true }))
                  }}
                />
              ))}
            </div>
          ) : (
            <DocumentEmptyState category="registry" />
          )}
        </TabsContent>

        <TabsContent value="khatauni">
          {khatauniDocs.length > 0 ? (
            <div className="grid gap-2">
              {khatauniDocs.map((doc) => (
                <DocumentItem
                  key={doc.id}
                  document={doc}
                  propertyId={propertyId}
                  hasAccess={documentAccess[doc.id] || allDocsAccess}
                  onAccessCheck={() => checkAccess(doc.id)}
                  userId={userId}
                  onAccessGranted={() => {
                    setDocumentAccess((prev) => ({ ...prev, [doc.id]: true }))
                  }}
                />
              ))}
            </div>
          ) : (
            <DocumentEmptyState category="khatauni" />
          )}
        </TabsContent>

        <TabsContent value="landRecords">
          {landRecordsDocs.length > 0 ? (
            <div className="grid gap-2">
              {landRecordsDocs.map((doc) => (
                <DocumentItem
                  key={doc.id}
                  document={doc}
                  propertyId={propertyId}
                  hasAccess={documentAccess[doc.id] || allDocsAccess}
                  onAccessCheck={() => checkAccess(doc.id)}
                  userId={userId}
                  onAccessGranted={() => {
                    setDocumentAccess((prev) => ({ ...prev, [doc.id]: true }))
                  }}
                />
              ))}
            </div>
          ) : (
            <DocumentEmptyState category="landRecords" />
          )}
        </TabsContent>

        <TabsContent value="other">
          {otherDocs.length > 0 ? (
            <div className="grid gap-2">
              {otherDocs.map((doc) => (
                <DocumentItem
                  key={doc.id}
                  document={doc}
                  propertyId={propertyId}
                  hasAccess={documentAccess[doc.id] || allDocsAccess}
                  onAccessCheck={() => checkAccess(doc.id)}
                  userId={userId}
                  onAccessGranted={() => {
                    setDocumentAccess((prev) => ({ ...prev, [doc.id]: true }))
                  }}
                />
              ))}
            </div>
          ) : (
            <DocumentEmptyState category="other" />
          )}
        </TabsContent>
      </Tabs>
    </div>
  )
}

interface DocumentItemProps {
  document: Document
  propertyId: string
  hasAccess?: boolean
  onAccessCheck: () => Promise<boolean>
  userId?: string
  onAccessGranted: () => void
}

function DocumentItem({ document, propertyId, hasAccess, onAccessCheck, userId, onAccessGranted }: DocumentItemProps) {
  const [isCheckingAccess, setIsCheckingAccess] = useState(false)
  const [hasCheckedAccess, setHasCheckedAccess] = useState(false)
  const [documentHasAccess, setDocumentHasAccess] = useState(hasAccess || false)

  const getDocumentIcon = (category?: string) => {
    switch (category) {
      case "registry":
        return <FileCheck className="h-5 w-5 mr-3 text-primary" />
      case "khatauni":
        return <FileText className="h-5 w-5 mr-3 text-amber-500" />
      case "landRecords":
        return <FileClock className="h-5 w-5 mr-3 text-blue-500" />
      case "other":
        return <FileQuestion className="h-5 w-5 mr-3 text-purple-500" />
      default:
        return <FileText className="h-5 w-5 mr-3 text-muted-foreground" />
    }
  }

  const handleAccessCheck = async () => {
    if (!hasCheckedAccess && !documentHasAccess) {
      setIsCheckingAccess(true)
      const access = await onAccessCheck()
      setDocumentHasAccess(access)
      setHasCheckedAccess(true)
      setIsCheckingAccess(false)
      return access
    }
    return documentHasAccess
  }

  return (
    <div className="flex items-center justify-between p-3 rounded-md border hover:bg-muted/50 transition-colors">
      <div className="flex items-center">
        {getDocumentIcon(document.category)}
        <div>
          <p className="font-medium">{document.name}</p>
          <p className="text-xs text-muted-foreground">{document.type}</p>
        </div>
      </div>

      <Dialog>
        <DialogTrigger asChild>
          <Button
            variant={documentHasAccess ? "default" : "outline"}
            size="sm"
            className="gap-2"
            onClick={handleAccessCheck}
          >
            {isCheckingAccess ? (
              <span className="animate-spin">◌</span>
            ) : documentHasAccess ? (
              <>
                <Eye className="h-4 w-4" />
                View
              </>
            ) : (
              <>
                <Lock className="h-4 w-4" />
                Pay ₹99
              </>
            )}
          </Button>
        </DialogTrigger>
        <DialogContent className="sm:max-w-md">
          {documentHasAccess ? (
            <div className="space-y-4">
              <h3 className="text-lg font-bold">Document Preview</h3>
              <div className="aspect-[3/4] bg-muted rounded-md flex items-center justify-center">
                <iframe src={document.url} className="w-full h-full rounded-md" title={document.name} />
              </div>
              <div className="flex justify-end gap-2">
                <Button variant="outline" asChild>
                  <Link href={document.url} target="_blank" rel="noopener noreferrer">
                    Open in New Tab
                  </Link>
                </Button>
                <Button asChild>
                  <Link href={document.url} download={document.name}>
                    Download
                  </Link>
                </Button>
              </div>
            </div>
          ) : (
            <DocumentPayment
              propertyId={propertyId}
              documents={[document]}
              hasAccess={documentHasAccess}
              singleDocumentId={document.id}
              onSuccess={() => {
                setDocumentHasAccess(true)
                onAccessGranted()
              }}
              userId={userId}
            />
          )}
        </DialogContent>
      </Dialog>
    </div>
  )
}

function DocumentEmptyState({ category }: { category: string }) {
  const getCategoryLabel = (category: string): string => {
    switch (category) {
      case "registry":
        return "Land Registry"
      case "khatauni":
        return "Khatauni/Khasara"
      case "landRecords":
        return "12/24/40 Sala"
      case "other":
        return "Other Documents"
      default:
        return "Documents"
    }
  }

  return (
    <div className="flex flex-col items-center justify-center py-8 text-center">
      <FileText className="h-10 w-10 text-muted-foreground mb-3" />
      <h3 className="text-base font-medium">No {getCategoryLabel(category)} Documents</h3>
      <p className="text-sm text-muted-foreground">The owner hasn't uploaded any documents in this category.</p>
    </div>
  )
}
