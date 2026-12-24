import { Card } from '@/components/ui/card'
import { Progress } from '@/components/ui/progress'
import { CheckCircle2 } from 'lucide-react'

interface ClassifierResultsProps {
  results: {
    species: string
    confidence: number
    allPredictions: Array<{ species: string; confidence: number }>
  } | null
  isAnalyzing: boolean
}

export function ClassifierResults({ results, isAnalyzing }: ClassifierResultsProps) {
  if (isAnalyzing) {
    return (
      <Card className="border-2 bg-card p-6">
        <h3 className="mb-4 text-xl font-semibold text-card-foreground">
          {'Analysis Results'}
        </h3>
        <div className="flex h-full items-center justify-center py-12">
          <div className="text-center">
            <div className="mb-4 h-12 w-12 animate-spin rounded-full border-4 border-primary border-t-transparent mx-auto" />
            <p className="text-sm text-muted-foreground">
              {'Processing image...'}
            </p>
          </div>
        </div>
      </Card>
    )
  }

  if (!results) {
    return (
      <Card className="border-2 bg-card p-6">
        <h3 className="mb-4 text-xl font-semibold text-card-foreground">
          {'Analysis Results'}
        </h3>
        <div className="flex h-full items-center justify-center py-12">
          <p className="text-sm text-muted-foreground text-center">
            {'Upload an image and click "Classify Species" to see results'}
          </p>
        </div>
      </Card>
    )
  }

  return (
    <Card className="border-2 bg-card p-6">
      <h3 className="mb-4 text-xl font-semibold text-card-foreground">
        {'Analysis Results'}
      </h3>
      
      <div className="mb-6 rounded-lg bg-primary/10 p-4">
        <div className="flex items-center gap-3 mb-2">
          <CheckCircle2 className="h-6 w-6 text-primary" />
          <div>
            <p className="text-sm text-muted-foreground">
              {'Predicted Species'}
            </p>
            <p className="text-2xl font-bold text-card-foreground">
              {results.species}
            </p>
          </div>
        </div>
        <div className="mt-3">
          <div className="flex items-center justify-between text-sm mb-1">
            <span className="text-muted-foreground">{'Confidence'}</span>
            <span className="font-mono font-semibold text-card-foreground">
              {(results.confidence * 100).toFixed(1)}%
            </span>
          </div>
          <Progress value={results.confidence * 100} className="h-2" />
        </div>
      </div>

      <div className="space-y-4">
        <p className="text-sm font-semibold text-card-foreground">
          {'All Predictions'}
        </p>
        {results.allPredictions.map((prediction) => (
          <div key={prediction.species} className="space-y-2">
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">{prediction.species}</span>
              <span className="font-mono text-card-foreground">
                {(prediction.confidence * 100).toFixed(1)}%
              </span>
            </div>
            <Progress value={prediction.confidence * 100} className="h-1.5" />
          </div>
        ))}
      </div>
    </Card>
  )
}
