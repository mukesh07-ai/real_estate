"use client"

import { Printer } from "lucide-react"

interface PrintButtonProps {
    label?: string
    className?: string
}

export function PrintButton({ label = "Print", className = "" }: PrintButtonProps) {
    const handlePrint = () => {
        if (typeof window !== "undefined") {
            window.print()
        }
    }

    return (
        <div className={`print-button-wrapper no-print ${className}`}>
            <button
                onClick={handlePrint}
                className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-150 focus-visible:outline-none"
                style={{
                    background: 'var(--bg-subtle)',
                    color: 'var(--text-secondary)',
                    border: '1px solid var(--border-default)',
                    fontFamily: 'var(--font-body)',
                }}
                aria-label={`Print this page — ${label}`}
                onMouseEnter={e => {
                    const el = e.currentTarget as HTMLElement
                    el.style.background = 'var(--accent-primary-soft)'
                    el.style.color = 'var(--accent-primary)'
                    el.style.borderColor = 'var(--accent-primary)'
                }}
                onMouseLeave={e => {
                    const el = e.currentTarget as HTMLElement
                    el.style.background = 'var(--bg-subtle)'
                    el.style.color = 'var(--text-secondary)'
                    el.style.borderColor = 'var(--border-default)'
                }}
            >
                <Printer className="h-4 w-4 flex-shrink-0" />
                <span>{label}</span>
            </button>
        </div>
    )
}
