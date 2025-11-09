import { useState } from 'react'
import { MapPin, X, PencilSimple } from '@phosphor-icons/react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import type { PatientLocation } from '@/lib/types'
import { parsePatientLocation } from '@/lib/location-utils'
import { toast } from 'sonner'

interface LocationInputProps {
  location: PatientLocation | null
  onLocationChange: (location: PatientLocation | null) => void
  collapsed?: boolean
  onToggleCollapse?: (collapsed: boolean) => void
}

export function LocationInput({ 
  location, 
  onLocationChange, 
  collapsed = false,
  onToggleCollapse
}: LocationInputProps) {
  const [inputValue, setInputValue] = useState('')
  const [showInput, setShowInput] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    
    const parsed = parsePatientLocation(inputValue)
    if (parsed) {
      onLocationChange(parsed)
      setInputValue('')
      setShowInput(false)
      toast.success('Location updated - search results refreshed')
    } else {
      toast.error('Invalid location. Try: "Seattle, WA" or "98101"')
    }
  }

  const handleRemove = () => {
    onLocationChange(null)
    setInputValue('')
    onToggleCollapse?.(false)
    toast.info('Location removed')
  }

  const handleCollapse = () => {
    onToggleCollapse?.(true)
    toast.info('Location saved - click to edit anytime')
  }

  if (collapsed && location) {
    const displayText = location.zipCode 
      ? location.zipCode 
      : location.displayName
    return (
      <Button
        variant="ghost"
        size="sm"
        onClick={() => onToggleCollapse?.(false)}
        className="h-auto py-1.5 px-3 gap-2"
      >
        <MapPin size={16} className="text-accent" weight="fill" />
        <span className="text-sm">{displayText}</span>
      </Button>
    )
  }

  if (location && !showInput) {
    const displayText = location.zipCode 
      ? location.zipCode 
      : location.displayName
    return (
      <Card className="p-4 border-accent/20 bg-accent/5">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <MapPin size={18} className="text-accent" weight="fill" />
            <div>
              <p className="text-sm font-medium">Your Location</p>
              <p className="text-xs text-muted-foreground">{displayText}</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setShowInput(true)}
            >
              <PencilSimple size={16} className="mr-1.5" />
              Change
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="h-8 w-8"
              onClick={handleCollapse}
              title="Collapse location"
            >
              <X size={16} />
            </Button>
          </div>
        </div>
      </Card>
    )
  }

  if (showInput || !location) {
    return (
      <Card className="p-4">
        <form onSubmit={handleSubmit} className="flex flex-col gap-3">
          <div className="flex items-center gap-2">
            <MapPin size={18} className="text-muted-foreground" />
            <p className="text-sm font-medium">Add Your Location</p>
          </div>
          <div className="flex gap-2">
            <Input
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder="City, State or ZIP (e.g., Seattle, WA or 98101)"
              className="flex-1"
            />
            <Button type="submit" size="sm">
              Add
            </Button>
            {location && (
              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={() => setShowInput(false)}
              >
                Cancel
              </Button>
            )}
          </div>
        </form>
      </Card>
    )
  }

  return null
}
