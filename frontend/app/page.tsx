import { Hero } from '@/components/hero'
import { ModelArchitecture } from '@/components/model-architecture'
import { ClassifierDemo } from '@/components/classifier-demo'
import { SpeciesInfo } from '@/components/species-info'
import { ModelAudit } from '@/components/model-audit'

export default function Page() {
  return (
    <main className="min-h-screen">
      <Hero />
      <ModelArchitecture />
      <ClassifierDemo />
      <ModelAudit />
      <SpeciesInfo />
    </main>
  )
}
