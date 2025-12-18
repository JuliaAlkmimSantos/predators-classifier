import { Badge } from '@/components/ui/badge'

export function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-border bg-gradient-to-b from-background to-background/50">
      <div className="container mx-auto px-4 py-24 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <Badge variant="secondary" className="mb-6 text-sm font-mono">
            {'ML Portfolio Project'}
          </Badge>
          <h1 className="mb-6 text-5xl font-bold tracking-tight text-foreground sm:text-6xl lg:text-7xl text-balance">
            {'Australian Wildlife'}<br />
            {'Species Classifier'}
          </h1>
          <p className="mb-8 text-xl text-muted-foreground text-pretty leading-relaxed">
            {'A machine learning model trained to identify Australian predators from camera trap images. Using ResNet34 for feature extraction and XGBoost for classification across three species: Dingo, Goanna, and Fox.'}
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4 text-sm text-muted-foreground">
            <div className="flex items-center gap-2">
              <div className="h-2 w-2 rounded-full bg-primary" />
              <span className="font-mono">{'ResNet34'}</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="h-2 w-2 rounded-full bg-primary" />
              <span className="font-mono">{'XGBoost'}</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="h-2 w-2 rounded-full bg-primary" />
              <span className="font-mono">{'PyTorch'}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
