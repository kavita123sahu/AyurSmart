"use client"

export function LoadingSpinner() {
  return (
    <div className="flex items-center justify-center py-20">
      <div className="space-y-4 text-center">
        <div className="inline-block">
          <div className="w-12 h-12 border-4 border-muted rounded-full border-t-primary animate-spin"></div>
        </div>
        <p className="text-muted-foreground">Loading your dashboard...</p>
      </div>
    </div>
  )
}
