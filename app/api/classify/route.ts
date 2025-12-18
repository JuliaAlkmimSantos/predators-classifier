import { NextRequest, NextResponse } from "next/server"
import { Client } from "@gradio/client"


export const runtime = "nodejs";

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData()
    const image = formData.get("image")

    if (!image || !(image instanceof File)) {
      return NextResponse.json({ error: "No image provided" }, { status: 400 })
    }

    const buffer = await image.arrayBuffer()
    const blob = new Blob([buffer], { type: image.type })

    const client = await Client.connect("jalkmim/predator_classifier")
    const result = await client.predict("/predict_fn", { img: blob })

    console.log("[v0] Gradio result:", result)

    const prediction = result.data?.[0]

    if (!prediction) {
      return NextResponse.json(
        { error: "No prediction returned from model" },
        { status: 500 }
      )
    }

    // Transform confidences array into an object
    const probabilities = (prediction.confidences || []).reduce(
      (acc, c) => ({ ...acc, [c.label]: c.confidence }),
      {}
    )

    return NextResponse.json({
      predicted_class: prediction.label,
      probabilities: probabilities,
    })

  } catch (error) {
    console.error("[v0] API route error:", error)
    return NextResponse.json(
      {
        error: error instanceof Error
          ? error.message
          : "Failed to classify image."
      },
      { status: 500 }
    )
  }
}