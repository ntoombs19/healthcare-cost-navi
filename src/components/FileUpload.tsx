import { useState } from 'react'
import { CloudArrowUp, Check, Warning } from '@phosphor-icons/react'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Label } from '@/components/ui/label'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { Progress } from '@/components/ui/progress'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import type { DataSourceType } from '@/lib/types'

interface FileUploadProps {
  onUploadComplete: (file: File, sourceType: DataSourceType) => Promise<void>
}

export function FileUpload({ onUploadComplete }: FileUploadProps) {
  const [selectedFile, setSelectedFile] = useState<File | null>(null)
  const [sourceType, setSourceType] = useState<DataSourceType>('employer')
  const [uploading, setUploading] = useState(false)
  const [progress, setProgress] = useState(0)
  const [error, setError] = useState<string | null>(null)
  const [dragActive, setDragActive] = useState(false)

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true)
    } else if (e.type === 'dragleave') {
      setDragActive(false)
    }
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    setDragActive(false)
    
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFileSelection(e.dataTransfer.files[0])
    }
  }

  const handleFileSelection = (file: File) => {
    if (!file.name.endsWith('.csv')) {
      setError('Please upload a CSV file')
      return
    }
    
    if (file.size > 50 * 1024 * 1024) {
      setError('File size must be less than 50MB')
      return
    }

    setSelectedFile(file)
    setError(null)
  }

  const handleUpload = async () => {
    if (!selectedFile) return

    setUploading(true)
    setProgress(0)
    setError(null)

    try {
      const interval = setInterval(() => {
        setProgress(prev => Math.min(prev + 10, 90))
      }, 200)

      await onUploadComplete(selectedFile, sourceType)
      
      clearInterval(interval)
      setProgress(100)
      
      setTimeout(() => {
        setSelectedFile(null)
        setProgress(0)
        setUploading(false)
      }, 1000)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Upload failed')
      setUploading(false)
      setProgress(0)
    }
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-2">
        <Label htmlFor="source-type">Data Source Type</Label>
        <Select
          value={sourceType}
          onValueChange={(value) => setSourceType(value as DataSourceType)}
          disabled={uploading}
        >
          <SelectTrigger id="source-type">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="employer">Employer Pricing</SelectItem>
            <SelectItem value="carrier">Insurance Carrier</SelectItem>
            <SelectItem value="health-system">Health System</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <Card
        className={`relative border-2 border-dashed p-8 transition-all ${
          dragActive
            ? 'border-primary bg-primary/5'
            : 'border-border hover:border-primary/50'
        } ${uploading ? 'pointer-events-none opacity-60' : ''}`}
        onDragEnter={handleDrag}
        onDragLeave={handleDrag}
        onDragOver={handleDrag}
        onDrop={handleDrop}
      >
        <div className="flex flex-col items-center gap-4 text-center">
          <CloudArrowUp size={48} className="text-muted-foreground" />
          
          {selectedFile ? (
            <div className="flex items-center gap-2">
              <Check size={20} className="text-primary" />
              <span className="font-medium">{selectedFile.name}</span>
              <span className="text-sm text-muted-foreground">
                ({(selectedFile.size / 1024).toFixed(1)} KB)
              </span>
            </div>
          ) : (
            <>
              <div className="flex flex-col gap-1">
                <p className="font-medium">Drop your CSV file here</p>
                <p className="text-sm text-muted-foreground">
                  or click to browse
                </p>
              </div>
              <input
                type="file"
                accept=".csv"
                onChange={(e) => {
                  if (e.target.files?.[0]) {
                    handleFileSelection(e.target.files[0])
                  }
                }}
                className="absolute inset-0 cursor-pointer opacity-0"
                disabled={uploading}
              />
            </>
          )}
        </div>
      </Card>

      {error && (
        <Alert variant="destructive">
          <Warning size={16} />
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}

      {uploading && (
        <div className="flex flex-col gap-2">
          <Progress value={progress} />
          <p className="text-sm text-center text-muted-foreground">
            Processing file... {progress}%
          </p>
        </div>
      )}

      <Button
        onClick={handleUpload}
        disabled={!selectedFile || uploading}
        size="lg"
        className="w-full"
      >
        {uploading ? 'Importing...' : 'Import Data'}
      </Button>
    </div>
  )
}
