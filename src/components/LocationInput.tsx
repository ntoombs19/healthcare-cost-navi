import { useState } from 'react'
import { MapPin, X } from '@phosphor-icons/react'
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
}

export function LocationInput({ location, onLocationChange }: LocationInputProps) {
  const [inputValue, setInputValue] = useState('')
  const [showInput, setShowInput] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    
    const parsed = parsePatientLocation(inputValue)
    if (parsed) {
      onLocationChange(parsed)
      setInputValue('')
      setShowInput(false)
      toast.success('Location added')
    } else {
      toast.error('Invalid location. Try: "Seattle, WA" or "98101"')
    }
  }

  const handleRemove = () => {
    onLocationChange(null)
    setInputValue('')
    toast.info('Location removed')
  }

  if (location && !showInput) {
    return (
      <Card className="p-4 border-accent/20 bg-accent/5">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <MapPin size={18} className="text-accent" weight="fill" />
            <div>
              <p className="text-sm font-medium">Your Location</p>
              <p className="text-xs text-muted-foreground">{location.displayName}</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setShowInput(true)}
            >
              Change
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="h-8 w-8"
              onClick={handleRemove}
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
          <p className="text-xs text-muted-foreground">
            Examples: "Seattle, WA", "New York, NY", "98101", or "10001"
          </p>
        </form>
      </Card>
    )
  }

  return null
}
