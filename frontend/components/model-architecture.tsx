import { Card } from '@/components/ui/card'
import { ArrowRight } from 'lucide-react'

export function ModelArchitecture() {
  return (
    <section className="border-b border-border bg-card/50 py-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl">
          <h2 className="mb-4 text-3xl font-bold text-card-foreground">
            {'Model Architecture'}
          </h2>
          <p className="mb-12 text-lg text-muted-foreground text-pretty">
            {'A two-stage approach combining deep learning feature extraction with gradient boosting classification.'}
          </p>
          
          <div className="grid gap-6 md:grid-cols-3">
            <Card className="border-2 bg-card p-6">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                <span className="text-2xl font-bold text-primary">{'1'}</span>
              </div>
              <h3 className="mb-2 text-xl font-semibold text-card-foreground">
                {'Input Processing'}
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {'Camera trap images are preprocessed and normalized for the pre-trained ResNet34 model.'}
              </p>
            </Card>

            <div className="relative flex items-center justify-center">
              <ArrowRight className="h-8 w-8 text-primary hidden md:block" />
            </div>

            <Card className="border-2 bg-card p-6">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                <span className="text-2xl font-bold text-primary">{'2'}</span>
              </div>
              <h3 className="mb-2 text-xl font-semibold text-card-foreground">
                {'Feature Extraction'}
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {'ResNet34 (pre-trained on ImageNet) extracts rich visual features from the wildlife images.'}
              </p>
            </Card>

            <div className="relative flex items-center justify-center md:col-start-2">
              <ArrowRight className="h-8 w-8 rotate-90 text-primary md:rotate-0" />
            </div>

            <Card className="border-2 bg-card p-6 md:col-start-2">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                <span className="text-2xl font-bold text-primary">{'3'}</span>
              </div>
              <h3 className="mb-2 text-xl font-semibold text-card-foreground">
                {'Classification'}
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {'XGBoost classifier processes the extracted features to predict species with confidence scores.'}
              </p>
            </Card>
          </div>
        </div>
      </div>
    </section>
  )
}
