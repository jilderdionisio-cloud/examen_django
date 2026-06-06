import { RefreshCcw, TriangleAlert } from 'lucide-react'

function StatusMessage({ message, type = 'loading' }) {
  const isError = type === 'error'
  const Icon = isError ? TriangleAlert : RefreshCcw

  return (
    <div
      className={
        isError
          ? 'flex items-center gap-3 rounded-lg border border-destructive/30 bg-destructive/10 p-5 text-sm font-medium text-destructive'
          : 'flex items-center gap-3 rounded-lg border bg-card p-5 text-sm font-medium text-muted-foreground shadow-sm'
      }
    >
      <Icon
        className={isError ? 'h-4 w-4' : 'h-4 w-4 animate-spin'}
        aria-hidden="true"
      />
      {message}
    </div>
  )
}

export default StatusMessage
