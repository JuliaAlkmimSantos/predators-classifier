import { Card } from '@/components/ui/card'

const perClass = [
  { species: 'Dingo', correct: 37, total: 41 },
  { species: 'Fox', correct: 28, total: 28 },
  { species: 'Goanna', correct: 51, total: 51 },
]

export function ModelAudit() {
  return (
    <section className="border-b border-border bg-card/50 py-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <h2 className="mb-4 text-3xl font-bold text-card-foreground">{'Model Audit'}</h2>
          <p className="mb-12 text-lg text-muted-foreground text-pretty">
            {'How well the model does on images it never saw during training, and what it actually looks at when it decides.'}
          </p>

          <div className="grid gap-8 lg:grid-cols-2">
            <Card className="border-2 bg-card p-6">
              <h3 className="mb-2 text-xl font-semibold text-card-foreground">{'Held-out accuracy: 116 of 120 (96.7 %)'}</h3>
              <p className="mb-4 text-sm text-muted-foreground leading-relaxed">
                {'Confusion matrix of the XGBoost classifier on the 20 % of images held out from training. The only errors are four dingos read as fox or goanna.'}
              </p>
              <img
                src="/audit/confusion_matrix_xgboost.png"
                alt="Confusion matrix: dingo 37 correct, 2 as fox, 2 as goanna; fox 28 correct; goanna 51 correct"
                className="mx-auto mb-4 w-full max-w-md rounded-md bg-white"
              />
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-border text-left text-muted-foreground">
                    <th className="py-2 font-medium">{'Species'}</th>
                    <th className="py-2 font-medium">{'Correct'}</th>
                    <th className="py-2 font-medium">{'Recall'}</th>
                  </tr>
                </thead>
                <tbody>
                  {perClass.map((row) => (
                    <tr key={row.species} className="border-b border-border/50">
                      <td className="py-2 text-card-foreground">{row.species}</td>
                      <td className="py-2 font-mono text-card-foreground">{`${row.correct} / ${row.total}`}</td>
                      <td className="py-2 font-mono text-card-foreground">{`${((100 * row.correct) / row.total).toFixed(1)} %`}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <p className="mt-4 text-xs text-muted-foreground leading-relaxed">
                {'For comparison, retraining only the last layer of ResNet34 reached 100 of 120 (83.3 %). The held-out images come from the same cameras and season as the training images, so these numbers say little about new sites.'}
              </p>
            </Card>

            <Card className="border-2 bg-card p-6">
              <h3 className="mb-2 text-xl font-semibold text-card-foreground">{'What the model looks at (LIME)'}</h3>
              <p className="mb-4 text-sm text-muted-foreground leading-relaxed">
                {'LIME hides parts of an image and measures how the prediction changes. The outlined regions are the ones that pushed the prediction towards the chosen species.'}
              </p>
              <div className="space-y-4">
                <figure>
                  <img src="/audit/lime_dingo.png" alt="Night camera trap image of a dingo with LIME regions outlined on the animal's body" className="w-full rounded-md" />
                  <figcaption className="mt-2 text-xs text-muted-foreground">{'Dingo: the regions that matter are on the animal.'}</figcaption>
                </figure>
                <figure>
                  <img src="/audit/lime_fox.png" alt="Night camera trap image of a fox with LIME regions outlined mostly in the vegetation around it" className="w-full rounded-md" />
                  <figcaption className="mt-2 text-xs text-muted-foreground">{'Fox: most regions are in the background, not on the fox.'}</figcaption>
                </figure>
              </div>
              <p className="mt-4 text-xs text-muted-foreground leading-relaxed">
                {'So the perfect fox score above is partly a background effect: the model has learned where foxes were photographed, not only what they look like. Cropping to the animal before classifying is the next step.'}
              </p>
            </Card>
          </div>
        </div>
      </div>
    </section>
  )
}
