"use client"

import * as React from "react"
import { Calendar } from "lucide-react"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { format } from "date-fns"

interface DatePickerProps {
  value?: Date | string
  onChange?: (date: Date | undefined) => void
  placeholder?: string
  disabled?: boolean
  className?: string
  id?: string
}

export function DatePicker({
  value,
  onChange,
  placeholder = "Pick a date",
  disabled = false,
  className,
  id,
}: DatePickerProps) {
  const [open, setOpen] = React.useState(false)

  // Convert value to string format for input
  const dateValue = React.useMemo(() => {
    if (!value) return ""

    try {
      const date = value instanceof Date ? value : new Date(value)
      if (isNaN(date.getTime())) return ""
      return format(date, "yyyy-MM-dd")
    } catch {
      return ""
    }
  }, [value])

  const displayValue = React.useMemo(() => {
    if (!value) return ""

    try {
      const date = value instanceof Date ? value : new Date(value)
      if (isNaN(date.getTime())) return ""
      return format(date, "PPP")
    } catch {
      return ""
    }
  }, [value])

  const handleDateChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const dateString = event.target.value

    if (!dateString) {
      onChange?.(undefined)
      return
    }

    try {
      const date = new Date(dateString)
      if (!isNaN(date.getTime())) {
        onChange?.(date)
      }
    } catch (error) {
      console.error("Invalid date:", error)
    }
  }

  return (
    <div className={cn("relative", className)}>
      {/* Desktop: Use popover with styled button */}
      <div className="hidden sm:block">
        <Popover open={open} onOpenChange={setOpen}>
          <PopoverTrigger asChild>
            <Button
              id={id}
              variant="outline"
              className={cn("w-full justify-start text-left font-normal", !value && "text-muted-foreground")}
              disabled={disabled}
            >
              <Calendar className="mr-2 h-4 w-4" />
              {displayValue || placeholder}
            </Button>
          </PopoverTrigger>
          <PopoverContent className="w-auto p-3" align="start">
            <Input type="date" value={dateValue} onChange={handleDateChange} disabled={disabled} className="w-full" />
          </PopoverContent>
        </Popover>
      </div>

      {/* Mobile: Use native date input */}
      <div className="block sm:hidden">
        <div className="relative">
          <Input
            id={id}
            type="date"
            value={dateValue}
            onChange={handleDateChange}
            disabled={disabled}
            className="w-full"
            placeholder={placeholder}
          />
          <Calendar className="absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground pointer-events-none" />
        </div>
      </div>
    </div>
  )
}
