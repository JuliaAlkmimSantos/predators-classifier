"use client"

import type React from "react"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Upload, Loader2 } from "lucide-react"
import { ClassifierResults } from "@/components/classifier-results"

export function ClassifierDemo() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null)
  const [selectedFile, setSelectedFile] = useState<File | null>(null)
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const [results, setResults] = useState<{
    species: string
    confidence: number
    allPredictions: Array<{ species: string; confidence: number }>
  } | null>(null)
  const [error, setError] = useState<string | null>(null)

  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (file) {
      setSelectedFile(file)
      const reader = new FileReader()
      reader.onload = (e) => {
        setSelectedImage(e.target?.result as string)
        setResults(null)
        setError(null)
      }
      reader.readAsDataURL(file)
    }
  }

  const analyzeImage = async () => {
    if (!selectedFile) return

    setIsAnalyzing(true)
    setError(null)

    try {
      // Create FormData to send the image file
      const formData = new FormData()
      formData.append("image", selectedFile)

      // Call your Flask API endpoint
      // Update this URL to match where your Flask backend is deployed
      const response = await fetch("/api/classify", {
        method: "POST",
        body: formData,
      })

      if (!response.ok) {
        throw new Error("Classification failed")
      }

      const data = await response.json()
      console.log("API Response:", data)

      // Transform the API response to match our UI format
      // data should have: { predicted_class: string, probabilities: {class: prob} }
      const allPredictions = Object.entries(data.probabilities || {})
        .map(([species, confidence]) => ({
          species: species.charAt(0).toUpperCase() + species.slice(1),
          confidence: confidence as number,
        }))
        .sort((a, b) => b.confidence - a.confidence)

      const topPrediction = allPredictions[0] || { species: "Unknown", confidence: 0 }



      setResults({
        species: data.predicted_class || topPrediction.species,
        confidence: topPrediction.confidence,
        allPredictions,
      })
    } catch (err) {
      console.error("[v0] Classification error:", err)
      setError(err instanceof Error ? err.message : "Failed to classify image. Please try again.")
    } finally {
      setIsAnalyzing(false)
    }
  }

  return (
    <section className="py-24" id="demo">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl">
          <h2 className="mb-4 text-3xl font-bold text-foreground">{"Try the Classifier"}</h2>
          <p className="mb-12 text-lg text-muted-foreground text-pretty">
            {
              "Upload a camera trap image to see the model in action. The classifier will identify the species and provide confidence scores."
            }
          </p>

          <div className="grid gap-8 md:grid-cols-2">
            <Card className="border-2 bg-card p-6">
              <h3 className="mb-4 text-xl font-semibold text-card-foreground">{"Upload Image"}</h3>

              <label
                htmlFor="image-upload"
                className="flex aspect-square cursor-pointer flex-col items-center justify-center rounded-lg border-2 border-dashed border-border bg-secondary/50 transition-colors hover:bg-secondary"
              >
                {selectedImage ? (
                  <img
                    src={selectedImage || "/placeholder.svg"}
                    alt="Uploaded wildlife"
                    className="h-full w-full rounded-lg object-cover"
                  />
                ) : (
                  <div className="flex flex-col items-center gap-2 text-muted-foreground">
                    <Upload className="h-12 w-12" />
                    <span className="text-sm font-medium">{"Click to upload image"}</span>
                    <span className="text-xs">{"PNG, JPG up to 10MB"}</span>
                  </div>
                )}
              </label>
              <input id="image-upload" type="file" accept="image/*" className="sr-only" onChange={handleImageUpload} />

              <Button onClick={analyzeImage} disabled={!selectedImage || isAnalyzing} className="mt-4 w-full" size="lg">
                {isAnalyzing ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    {"Analyzing..."}
                  </>
                ) : (
                  "Classify Species"
                )}
              </Button>

              {error && (
                <div className="mt-4 rounded-lg border border-destructive/50 bg-destructive/10 p-3 text-sm text-destructive">
                  {error}
                </div>
              )}
            </Card>

            <ClassifierResults results={results} isAnalyzing={isAnalyzing} />
          </div>

          <Card className="mt-8 border-l-4 border-l-accent bg-card/50 p-6">
            <h4 className="mb-2 font-semibold text-card-foreground">{"Model Information"}</h4>
            <p className="text-sm text-muted-foreground leading-relaxed">
              {
                "This classifier uses a pre-trained ResNet34 model for feature extraction combined with an XGBoost classifier trained on Australian camera trap data. Make sure your Gradio app is running and accessible at the correct endpoint."
              }
            </p>
          </Card>
        </div>
      </div>
    </section>
  )
}
