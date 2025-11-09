import { useState } from 'react'
import { Database, Trash, Warning, Check, Clock, PencilSimple } from '@phosphor-icons/react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { Input } from '@/components/ui/input'
import type { DataSource } from '@/lib/types'
import { formatDate } from '@/lib/data-parser'

interface DataSourcesListProps {
  sources: DataSource[]
  onDelete: (id: string) => void
  onUpdateName?: (id: string, newName: string) => void
  onUpdateSource?: (id: string, newSource: string) => void
}

export function DataSourcesList({ sources, onDelete, onUpdateName, onUpdateSource }: DataSourcesListProps) {
  const [editingId, setEditingId] = useState<string | null>(null)
  const [editValue, setEditValue] = useState('')
  const [editingSourceId, setEditingSourceId] = useState<string | null>(null)
  const [editSourceValue, setEditSourceValue] = useState('')

  const getStatusIcon = (status: DataSource['status']) => {
    switch (status) {
      case 'active':
        return <Check size={16} className="text-green-600" weight="bold" />
      case 'processing':
        return <Clock size={16} className="text-blue-600 animate-pulse" />
      case 'error':
        return <Warning size={16} className="text-destructive" weight="bold" />
      case 'stale':
        return <Warning size={16} className="text-orange-600" />
      default:
        return null
    }
  }

  const getStatusBadge = (status: DataSource['status']) => {
    switch (status) {
      case 'active':
        return <Badge className="bg-green-500/10 text-green-700 border-green-200">Active</Badge>
      case 'processing':
        return <Badge className="bg-blue-500/10 text-blue-700 border-blue-200">Processing</Badge>
      case 'error':
        return <Badge variant="destructive">Error</Badge>
      case 'stale':
        return <Badge className="bg-orange-500/10 text-orange-700 border-orange-200">Stale</Badge>
      default:
        return null
    }
  }

  const getTypeColor = (type: DataSource['type']) => {
    switch (type) {
      case 'employer':
        return 'bg-blue-500/10 text-blue-700 border-blue-200'
      case 'carrier':
        return 'bg-green-500/10 text-green-700 border-green-200'
      case 'health-system':
        return 'bg-purple-500/10 text-purple-700 border-purple-200'
      default:
        return 'bg-gray-500/10 text-gray-700 border-gray-200'
    }
  }

  const totalRecords = sources.reduce((sum, source) => sum + source.recordCount, 0)
  const activeSources = sources.filter((s) => s.status === 'active').length
  const staleSources = sources.filter((s) => s.status === 'stale').length

  const handleStartEdit = (source: DataSource) => {
    setEditingId(source.id)
    setEditValue(source.name)
  }

  const handleSaveEdit = (id: string) => {
    if (editValue.trim() && onUpdateName) {
      onUpdateName(id, editValue.trim())
    }
    setEditingId(null)
    setEditValue('')
  }

  const handleCancelEdit = () => {
    setEditingId(null)
    setEditValue('')
  }

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>, id: string) => {
    if (e.key === 'Enter') {
      handleSaveEdit(id)
    } else if (e.key === 'Escape') {
      handleCancelEdit()
    }
  }

  const handleStartEditSource = (source: DataSource) => {
    setEditingSourceId(source.id)
    setEditSourceValue(source.type)
  }

  const handleSaveEditSource = (id: string) => {
    if (editSourceValue.trim() && onUpdateSource) {
      onUpdateSource(id, editSourceValue.trim())
    }
    setEditingSourceId(null)
    setEditSourceValue('')
  }

  const handleCancelEditSource = () => {
    setEditingSourceId(null)
    setEditSourceValue('')
  }

  const handleKeyDownSource = (e: React.KeyboardEvent<HTMLInputElement>, id: string) => {
    if (e.key === 'Enter') {
      handleSaveEditSource(id)
    } else if (e.key === 'Escape') {
      handleCancelEditSource()
    }
  }

  if (sources.length === 0) {
    return (
      <Card className="p-12 text-center">
        <Database size={48} className="mx-auto mb-4 text-muted-foreground" />
        <p className="text-muted-foreground">
          No data sources imported yet. Upload your first pricing file to get started.
        </p>
      </Card>
    )
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="grid gap-4 sm:grid-cols-2">
        <Card>
          <CardContent className="pt-6">
            <div className="text-sm text-muted-foreground">Total Sources</div>
            <div className="text-3xl font-semibold tabular-nums mt-1">
              {sources.length}
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="text-sm text-muted-foreground">Total Records</div>
            <div className="text-3xl font-semibold tabular-nums mt-1">
              {totalRecords.toLocaleString()}
            </div>
          </CardContent>
        </Card>
      </div>

      {staleSources > 0 && (
        <Alert variant="destructive">
          <Warning size={16} />
          <AlertDescription>
            {staleSources} data {staleSources === 1 ? 'source is' : 'sources are'} over
            90 days old. Consider updating for current pricing.
          </AlertDescription>
        </Alert>
      )}

      <div className="flex flex-col gap-4">
        {sources.map((source) => (
          <Card key={source.id}>
            <CardHeader>
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1 min-w-0">
                  {editingId === source.id ? (
                    <div className="flex items-center gap-2">
                      <Input
                        value={editValue}
                        onChange={(e) => setEditValue(e.target.value)}
                        onKeyDown={(e) => handleKeyDown(e, source.id)}
                        onBlur={() => handleSaveEdit(source.id)}
                        autoFocus
                        className="text-lg font-semibold"
                      />
                    </div>
                  ) : (
                    <CardTitle className="text-lg flex items-center gap-2">
                      <span className="truncate">{source.name}</span>
                      {onUpdateName && (
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-6 w-6 shrink-0"
                          onClick={() => handleStartEdit(source)}
                        >
                          <PencilSimple size={14} />
                        </Button>
                      )}
                    </CardTitle>
                  )}
                  {source.fileName && (
                    <p className="text-sm text-muted-foreground font-mono mt-1 truncate">
                      {source.fileName}
                    </p>
                  )}
                </div>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => onDelete(source.id)}
                  className="shrink-0"
                >
                  <Trash size={16} />
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="flex flex-col gap-4">
                <div className="flex flex-wrap items-center gap-2">
                  {editingSourceId === source.id ? (
                    <div className="flex items-center gap-2">
                      <Input
                        value={editSourceValue}
                        onChange={(e) => setEditSourceValue(e.target.value)}
                        onKeyDown={(e) => handleKeyDownSource(e, source.id)}
                        onBlur={() => handleSaveEditSource(source.id)}
                        autoFocus
                        className="text-sm h-7 max-w-[200px]"
                      />
                    </div>
                  ) : (
                    <div className="flex items-center gap-1">
                      <Badge className={getTypeColor(source.type)}>
                        {source.type.replace('-', ' ')}
                      </Badge>
                      {onUpdateSource && (
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-6 w-6 shrink-0"
                          onClick={() => handleStartEditSource(source)}
                        >
                          <PencilSimple size={12} />
                        </Button>
                      )}
                    </div>
                  )}
                  <Badge variant="outline">{source.recordCount.toLocaleString()} records</Badge>
                </div>

                <div className="flex flex-col sm:flex-row gap-4 text-sm">
                  <div>
                    <span className="text-muted-foreground">Imported: </span>
                    <span className="font-medium">{formatDate(source.uploadDate)}</span>
                  </div>
                </div>

                {source.errorMessage && (
                  <Alert variant="destructive">
                    <Warning size={16} />
                    <AlertDescription>{source.errorMessage}</AlertDescription>
                  </Alert>
                )}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
