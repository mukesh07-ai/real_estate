import { FileText } from "lucide-react"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

export function DocumentInfo() {
  return (
    <Card>
      <CardHeader className="pb-2">
        <div className="flex items-center gap-2">
          <FileText className="h-5 w-5 text-muted-foreground" />
          <CardTitle className="text-base">Land Document Guide</CardTitle>
        </div>
        <CardDescription>Understanding different types of land documents</CardDescription>
      </CardHeader>
      <CardContent>
        <Accordion type="single" collapsible className="w-full">
          <AccordionItem value="registry">
            <AccordionTrigger>Land Registry Documents</AccordionTrigger>
            <AccordionContent>
              <p className="text-sm text-muted-foreground mb-2">
                Land registry documents are legal documents that prove ownership of the property. These include:
              </p>
              <ul className="list-disc pl-5 space-y-1 text-sm text-muted-foreground">
                <li>Sale Deed (Bai-nama)</li>
                <li>Title Deed</li>
                <li>Property Registration Certificate</li>
                <li>Conveyance Deed</li>
                <li>Gift Deed (if applicable)</li>
              </ul>
            </AccordionContent>
          </AccordionItem>

          <AccordionItem value="khatauni">
            <AccordionTrigger>Khatauni/Khasara Documents</AccordionTrigger>
            <AccordionContent>
              <p className="text-sm text-muted-foreground mb-2">
                Khatauni and Khasara are land record documents that contain details about the land:
              </p>
              <ul className="list-disc pl-5 space-y-1 text-sm text-muted-foreground">
                <li>
                  <strong>Khatauni:</strong> Record of rights showing ownership, area, and land type
                </li>
                <li>
                  <strong>Khasara:</strong> Map of the land showing boundaries and measurements
                </li>
                <li>
                  <strong>Jamabandi:</strong> Record of land ownership and cultivation details
                </li>
              </ul>
            </AccordionContent>
          </AccordionItem>

          <AccordionItem value="landRecords">
            <AccordionTrigger>12/24/40 Sala Documents</AccordionTrigger>
            <AccordionContent>
              <p className="text-sm text-muted-foreground mb-2">
                These are periodic land records maintained by revenue departments:
              </p>
              <ul className="list-disc pl-5 space-y-1 text-sm text-muted-foreground">
                <li>
                  <strong>12 Sala:</strong> 12-year land record showing ownership history
                </li>
                <li>
                  <strong>24 Sala:</strong> 24-year land record with more detailed history
                </li>
                <li>
                  <strong>40 Sala:</strong> 40-year comprehensive land record
                </li>
                <li>These documents help establish long-term ownership history</li>
              </ul>
            </AccordionContent>
          </AccordionItem>

          <AccordionItem value="other">
            <AccordionTrigger>Other Important Documents</AccordionTrigger>
            <AccordionContent>
              <p className="text-sm text-muted-foreground mb-2">
                Other documents that may be relevant for land transactions:
              </p>
              <ul className="list-disc pl-5 space-y-1 text-sm text-muted-foreground">
                <li>No Objection Certificate (NOC) from relevant authorities</li>
                <li>Tax receipts and payment history</li>
                <li>Mutation records (Intkal/Dakhil-Kharij)</li>
                <li>Land use conversion certificates (if applicable)</li>
                <li>Soil testing reports</li>
                <li>Encumbrance Certificate</li>
              </ul>
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </CardContent>
    </Card>
  )
}
