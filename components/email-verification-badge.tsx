import { CheckCircle2, AlertCircle } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"

interface EmailVerificationBadgeProps {
  isVerified: boolean
}

export function EmailVerificationBadge({ isVerified }: EmailVerificationBadgeProps) {
  return (
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger asChild>
          <Badge variant={isVerified ? "outline" : "destructive"} className="ml-2">
            {isVerified ? (
              <span className="flex items-center text-xs">
                <CheckCircle2 className="h-3 w-3 mr-1" />
                Verified
              </span>
            ) : (
              <span className="flex items-center text-xs">
                <AlertCircle className="h-3 w-3 mr-1" />
                Unverified
              </span>
            )}
          </Badge>
        </TooltipTrigger>
        <TooltipContent>
          {isVerified ? "Your email has been verified" : "Please verify your email to access all features"}
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  )
}
