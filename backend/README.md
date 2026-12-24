---
title: Predator Classifier
emoji: 🦊
colorFrom: pink
colorTo: blue
sdk: gradio
sdk_version: 6.0.2
app_file: app.py
pinned: false
license: mit
---

# Predator classifier (inference API)

Classifies a camera trap image as **dingo**, **fox** or **goanna**. An ImageNet-pretrained ResNet34
turns the image into 512 features; an XGBoost model trained on the
[UNSW Predators](https://lila.science/datasets/unsw-predators/) dataset classifies them.

This folder is deployed as the Hugging Face Space
[`jalkmim/predator_classifier`](https://huggingface.co/spaces/jalkmim/predator_classifier) by a
GitHub Action on every push to `main`. The source of truth is
[github.com/JuliaAlkmimSantos/predators-classifier](https://github.com/JuliaAlkmimSantos/predators-classifier),
where the web frontend, the training notebook and the model audit live.

- `app.py`: the Gradio interface; endpoint `/predict_fn(img)` returns class probabilities.
- `model.py`: loads the models once and classifies PIL images.
- `xgb_model.json`, `classes.json`: the trained classifier and its label order.
- `notebooks/predators_model.ipynb`: data filtering, ResNet34 baseline, XGBoost training, LIME (GitHub only).

Run locally:

```bash
pip install -r requirements.txt gradio
python app.py                         # http://127.0.0.1:7860
python model.py some_image.jpg        # command line
```
