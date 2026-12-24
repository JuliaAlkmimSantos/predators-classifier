"""Gradio app for the Hugging Face Space jalkmim/predator_classifier.

The web frontend calls the endpoint /predict_fn with one argument named ``img``; keep both names.
"""
import gradio as gr

from model import classify


def predict_fn(img):
    return classify(img)


demo = gr.Interface(
    fn=predict_fn,
    inputs=gr.Image(type="pil", label="Camera trap image"),
    outputs=gr.Label(num_top_classes=3, label="Species"),
    title="Australian Predators Classifier",
    description="Upload a camera trap image of a dingo, fox or goanna. "
                "ResNet34 features + XGBoost, trained on the UNSW Predators dataset.",
    api_name="predict_fn",
    flagging_mode="never",
)

if __name__ == "__main__":
    demo.launch()
