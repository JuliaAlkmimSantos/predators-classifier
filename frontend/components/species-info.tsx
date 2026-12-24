import { Card } from '@/components/ui/card'

const species = [
  {
    name: 'Dingo',
    scientificName: 'Canis lupus dingo',
    description: 'Australia\'s largest terrestrial predator, the dingo is an ancient lineage of dog found across the continent.',
    image: '/dingo.jpg',

  },
  {
    name: 'Goanna',
    scientificName: 'Varanus spp.',
    description: 'Large monitor lizards native to Australia, goannas are powerful predators that can grow over 2 meters in length.',
    image: '/goanna.jpg',
  },
  {
    name: 'Fox',
    scientificName: 'Vulpes vulpes',
    description: 'An introduced species in Australia, the red fox is now widespread and impacts native wildlife populations.',
    image: '/fox.jpg',
  },
]

export function SpeciesInfo() {
  return (
    <section className="border-t border-border py-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <h2 className="mb-4 text-3xl font-bold text-foreground">
            {'Target Species'}
          </h2>
          <p className="mb-12 text-lg text-muted-foreground text-pretty">
            {'The model is trained to distinguish between three key predator species found in Australian camera trap datasets.'}
          </p>

          <div className="grid gap-8 md:grid-cols-3">
            {species.map((animal) => (
              <Card key={animal.name} className="overflow-hidden border-2 bg-card">
                <img
                  src={animal.image || "/placeholder.svg"}
                  alt={animal.name}
                  className="aspect-[4/3] w-full object-cover"
                />
                <div className="p-6">
                  <h3 className="mb-1 text-2xl font-bold text-card-foreground">
                    {animal.name}
                  </h3>
                  <p className="mb-3 font-mono text-sm text-muted-foreground italic">
                    {animal.scientificName}
                  </p>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {animal.description}
                  </p>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
