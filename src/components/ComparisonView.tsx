import { X, Sparkle, NavigationArrow, CircleNotch } from '@phosphor-icons/react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { MarkdownContent } from '@/components/MarkdownContent'
import type { ComparisonItem } from '@/lib/types'
import { formatCurrency } from '@/lib/data-parser'
import { formatDistance } from '@/lib/location-utils'

interface ComparisonViewProps {
  items: ComparisonItem[]
  onRemove: (id: string) => void
  onGetAIComparison: () => void
  aiComparison?: string
  isLoadingComparison?: boolean
}

export function ComparisonView({
  items,
  onRemove,
  onGetAIComparison,
  aiComparison,
  isLoadingComparison,
}: ComparisonViewProps) {
  if (items.length === 0) {
    return (
      <Card className="p-12 text-center">
        <p className="text-muted-foreground">
          No items to compare. Add procedures from search results to get started.
        </p>
      </Card>
    )
  }

  const minPrice = Math.min(...items.map((item) => item.price))
  const maxPrice = Math.max(...items.map((item) => item.price))
  const savings = maxPrice - minPrice

  const getSourceColor = (type: string): string => {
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

  return (
    <div className="flex flex-col gap-6">
      {items.length >= 2 && (
        <Card className="bg-accent/5 border-accent/20">
          <CardContent className="pt-6">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div>
                <p className="text-sm text-muted-foreground">Potential Savings</p>
                <p className="text-3xl font-semibold tabular-nums text-accent-foreground">
                  {formatCurrency(savings)}
                </p>
                <p className="text-sm text-muted-foreground mt-1">
                  by choosing lowest cost option
                </p>
              </div>
              <Button 
                onClick={onGetAIComparison} 
                variant="outline"
                disabled={isLoadingComparison}
              >
                {isLoadingComparison ? (
                  <CircleNotch size={16} className="mr-2 animate-spin" />
                ) : (
                  <Sparkle size={16} className="mr-2" />
                )}
                Get AI Analysis
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {isLoadingComparison && (
        <Alert className="border-accent/20 bg-accent/5">
          <CircleNotch size={16} className="text-accent animate-spin" />
          <AlertDescription className="ml-2">
            Analyzing your options with AI...
          </AlertDescription>
        </Alert>
      )}

      {aiComparison && !isLoadingComparison && (
        <Alert className="border-accent/20 bg-accent/5">
          <Sparkle size={16} className="text-accent shrink-0 mt-1" weight="fill" />
          <AlertDescription className="ml-2">
            <MarkdownContent content={aiComparison} />
          </AlertDescription>
        </Alert>
      )}

      <div className="grid gap-4 md:grid-cols-2">
        {items.map((item, index) => {
          const isLowest = item.price === minPrice
          const isHighest = item.price === maxPrice && items.length > 1

          return (
            <Card
              key={item.id}
              className={`relative ${
                isLowest
                  ? 'border-accent shadow-md'
                  : isHighest
                  ? 'border-destructive/30'
                  : ''
              }`}
            >
              <CardHeader>
                <div className="flex items-start justify-between gap-2">
                  <CardTitle className="text-base">{item.procedureName}</CardTitle>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-6 w-6 shrink-0"
                    onClick={() => onRemove(item.id)}
                  >
                    <X size={14} />
                  </Button>
                </div>
              </CardHeader>
              <CardContent className="flex flex-col gap-4">
                <div>
                  <p className="font-medium">{item.providerName}</p>
                  {item.location && (
                    <p className="text-sm text-muted-foreground">{item.location}</p>
                  )}
                  {item.distance !== undefined && !(item.location?.toLowerCase().includes('telehealth') || item.location?.toLowerCase().includes('virtual') || item.location?.toLowerCase().includes('online')) && (
                    <div className="flex items-center gap-1 mt-1 text-sm text-accent font-medium">
                      <NavigationArrow size={14} weight="fill" />
                      {formatDistance(item.distance)}
                    </div>
                  )}
                </div>

                <Separator />

                <div>
                  <p className="text-sm text-muted-foreground mb-1">Price</p>
                  <div className="flex items-baseline gap-2">
                    <p className="text-3xl font-semibold tabular-nums">
                      {formatCurrency(item.price)}
                    </p>
                    {isLowest && items.length > 1 && (
                      <Badge className="bg-accent text-accent-foreground">
                        Lowest
                      </Badge>
                    )}
                    {isHighest && (
                      <Badge variant="destructive">Highest</Badge>
                    )}
                  </div>
                </div>

                {items.length > 1 && !isLowest && (
                  <div className="text-sm">
                    <p className="text-muted-foreground">Compared to lowest:</p>
                    <p className="text-destructive font-medium">
                      +{formatCurrency(item.price - minPrice)} more
                    </p>
                  </div>
                )}

                <div className="flex flex-wrap gap-2">
                  <Badge className={getSourceColor(item.sourceType)}>
                    {item.sourceType.replace('-', ' ')}
                  </Badge>
                  {item.insurancePlan && (
                    <Badge variant="secondary">{item.insurancePlan}</Badge>
                  )}
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>

      {items.length === 1 && (
        <Card className="p-8 text-center border-dashed">
          <p className="text-muted-foreground">
            Add at least one more item to see comparison insights
          </p>
        </Card>
      )}
    </div>
  )
}
