import { useState } from 'react'
import { CloudArrowUp, Trash, FileText, Warning, CheckCircle } from '@phosphor-icons/react'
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

interface FileWithType {
  file: File
  sourceType: DataSourceType
  status: 'pending' | 'processing' | 'success' | 'error'
  error?: string
}

interface FileUploadProps {
  onUploadComplete: (file: File, sourceType: DataSourceType) => Promise<void>
  onClose?: () => void
}

export function FileUpload({ onUploadComplete, onClose }: FileUploadProps) {
  const [files, setFiles] = useState<FileWithType[]>([])
  const [defaultSourceType, setDefaultSourceType] = useState<DataSourceType>('employer')
  const [uploading, setUploading] = useState(false)
  const [progress, setProgress] = useState(0)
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
    
    if (e.dataTransfer.files) {
      handleFilesSelection(Array.from(e.dataTransfer.files))
    }
  }

  const handleFilesSelection = (selectedFiles: File[]) => {
    const csvFiles = selectedFiles.filter(file => file.name.endsWith('.csv'))
    
    if (csvFiles.length === 0) {
      return
    }

    const newFiles: FileWithType[] = csvFiles.map(file => ({
      file,
      sourceType: defaultSourceType,
      status: 'pending',
    }))

    setFiles(prev => [...prev, ...newFiles])
  }

  const handleRemoveFile = (index: number) => {
    setFiles(prev => prev.filter((_, i) => i !== index))
  }

  const handleSourceTypeChange = (index: number, sourceType: DataSourceType) => {
    setFiles(prev =>
      prev.map((f, i) =>
        i === index ? { ...f, sourceType } : f
      )
    )
  }

  const handleUpload = async () => {
    if (files.length === 0) return

    setUploading(true)
    setProgress(0)

    const totalFiles = files.length
    let completedFiles = 0

    for (let i = 0; i < files.length; i++) {
      const fileWithType = files[i]
      
      setFiles(prev =>
        prev.map((f, idx) =>
          idx === i ? { ...f, status: 'processing' } : f
        )
      )

      try {
        await onUploadComplete(fileWithType.file, fileWithType.sourceType)
        
        setFiles(prev =>
          prev.map((f, idx) =>
            idx === i ? { ...f, status: 'success' } : f
          )
        )
      } catch (err) {
        setFiles(prev =>
          prev.map((f, idx) =>
            idx === i
              ? {
                  ...f,
                  status: 'error',
                  error: err instanceof Error ? err.message : 'Upload failed',
                }
              : f
          )
        )
      }

      completedFiles++
      setProgress((completedFiles / totalFiles) * 100)
    }

    setUploading(false)
    
    setTimeout(() => {
      const hasErrors = files.some(f => f.status === 'error')
      if (!hasErrors && onClose) {
        onClose()
      }
    }, 1500)
  }

  const pendingCount = files.filter(f => f.status === 'pending').length
  const successCount = files.filter(f => f.status === 'success').length
  const errorCount = files.filter(f => f.status === 'error').length
  const hasMultipleFiles = files.length > 1

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-2">
        <Label htmlFor="default-source-type">
          {hasMultipleFiles ? 'Default Data Source Type' : 'Data Source Type'}
        </Label>
        <Select
          value={defaultSourceType}
          onValueChange={(value) => setDefaultSourceType(value as DataSourceType)}
          disabled={uploading}
        >
          <SelectTrigger id="default-source-type">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="employer">Employer Pricing</SelectItem>
            <SelectItem value="carrier">Insurance Carrier</SelectItem>
            <SelectItem value="health-system">Health System</SelectItem>
          </SelectContent>
        </Select>
        {hasMultipleFiles && (
          <p className="text-xs text-muted-foreground">
            New files will use this type by default. You can change individual files below.
          </p>
        )}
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
          
          <div className="flex flex-col gap-1">
            <p className="font-medium">Drop CSV files here</p>
            <p className="text-sm text-muted-foreground">
              or click to browse (single or multiple)
            </p>
          </div>
          
          <input
            type="file"
            accept=".csv"
            multiple
            onChange={(e) => {
              if (e.target.files) {
                handleFilesSelection(Array.from(e.target.files))
              }
            }}
            className="absolute inset-0 cursor-pointer opacity-0"
            disabled={uploading}
          />
        </div>
      </Card>

      {files.length > 0 && (
        <div className="flex flex-col gap-3">
          <div className="flex items-center justify-between">
            <Label className="text-base">Files to Import ({files.length})</Label>
            {!uploading && (
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setFiles([])}
              >
                Clear All
              </Button>
            )}
          </div>

          <div className="max-h-80 overflow-y-auto space-y-2 rounded-lg border p-3">
            {files.map((fileWithType, index) => (
              <div
                key={index}
                className="flex items-center gap-3 rounded-md border bg-card p-3"
              >
                <div className="flex-shrink-0">
                  {fileWithType.status === 'pending' && (
                    <FileText size={24} className="text-muted-foreground" />
                  )}
                  {fileWithType.status === 'processing' && (
                    <div className="h-6 w-6 animate-spin rounded-full border-2 border-primary border-t-transparent" />
                  )}
                  {fileWithType.status === 'success' && (
                    <CheckCircle size={24} className="text-green-600" weight="fill" />
                  )}
                  {fileWithType.status === 'error' && (
                    <Warning size={24} className="text-destructive" weight="fill" />
                  )}
                </div>

                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium truncate">
                    {fileWithType.file.name}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {(fileWithType.file.size / 1024).toFixed(1)} KB
                  </p>
                  {fileWithType.error && (
                    <p className="text-xs text-destructive mt-1">
                      {fileWithType.error}
                    </p>
                  )}
                </div>

                {hasMultipleFiles && (
                  <Select
                    value={fileWithType.sourceType}
                    onValueChange={(value) =>
                      handleSourceTypeChange(index, value as DataSourceType)
                    }
                    disabled={uploading || fileWithType.status !== 'pending'}
                  >
                    <SelectTrigger className="w-40">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="employer">Employer</SelectItem>
                      <SelectItem value="carrier">Carrier</SelectItem>
                      <SelectItem value="health-system">Health System</SelectItem>
                    </SelectContent>
                  </Select>
                )}

                {!uploading && fileWithType.status === 'pending' && (
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => handleRemoveFile(index)}
                  >
                    <Trash size={18} />
                  </Button>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {uploading && (
        <div className="flex flex-col gap-2">
          <Progress value={progress} />
          <div className="flex justify-between text-sm text-muted-foreground">
            <span>
              Processing files... {successCount + errorCount} of {files.length}
            </span>
            <span>{Math.round(progress)}%</span>
          </div>
        </div>
      )}

      {errorCount > 0 && !uploading && (
        <Alert variant="destructive">
          <Warning size={16} />
          <AlertDescription>
            {errorCount} file{errorCount > 1 ? 's' : ''} failed to upload. Check individual errors above.
          </AlertDescription>
        </Alert>
      )}

      {successCount > 0 && !uploading && (
        <Alert className="border-green-600/20 bg-green-50 dark:bg-green-950/20">
          <CheckCircle size={16} className="text-green-600" />
          <AlertDescription className="text-green-600">
            Successfully imported {successCount} file{successCount > 1 ? 's' : ''}
          </AlertDescription>
        </Alert>
      )}

      <div className="flex gap-2">
        <Button
          onClick={handleUpload}
          disabled={pendingCount === 0 || uploading}
          size="lg"
          className="flex-1"
        >
          {uploading
            ? `Importing ${successCount + errorCount}/${files.length}...`
            : `Import ${pendingCount} File${pendingCount !== 1 ? 's' : ''}`}
        </Button>
        {onClose && !uploading && (
          <Button
            variant="outline"
            onClick={onClose}
            size="lg"
          >
            Cancel
          </Button>
        )}
      </div>
    </div>
  )
}
