# Camera Trap Predators Classifier

**Goal**
Explore and learn using camera trap images to train a classifier. The challenge lies in the use of camera traps that tend to produce lower quality images without a clear definition of the shape and color of the species. The first prototype did well enough, and the next step would be to feed the model only the outline of the animals to see if there is more signal to differentiate the fox and dingo with more precision.

**Upload a camera trap image, get the species.** A web app that tells dingo, fox and goanna apart in
images from the [UNSW Predators](https://lila.science/datasets/unsw-predators/) dataset, with the
model's audit next to the demo so you can see where it is right and where it is cheating.

**Live:** https://predators-classifier-frontend.vercel.app
(the first request after two idle days takes about 1.5 minutes while the free API wakes up)

[![Open In Colab](https://colab.research.google.com/assets/colab-badge.svg)](https://colab.research.google.com/github/JuliaAlkmimSantos/predators-classifier/blob/main/backend/notebooks/predators_model.ipynb)

## What it does

| | |
|---|---|
| Input | one camera trap photo, day or night |
| Output | probability for dingo, fox and goanna |
| Held-out accuracy | **116 of 120 (96.7 %)**: dingo 37/41, fox 28/28, goanna 51/51 |
| Baseline | ResNet34 with only its last layer retrained: 100 of 120 (83.3 %) |

![Confusion matrix of the XGBoost classifier on the held-out images](figures/confusion_matrix_xgboost.png)

**What the model looks at.** LIME hides parts of an image and measures how the prediction moves.
For dingos the decisive regions sit on the animal. For foxes they sit in the background, so the
perfect fox score is partly the model recognising where foxes were photographed. The held-out images
also come from the same cameras and season as the training images, so the accuracy says little
about new sites. Both caveats are shown in the app's audit section.

| Dingo: regions on the animal | Fox: regions in the background |
|---|---|
| ![LIME dingo](figures/lime_dingo.png) | ![LIME fox](figures/lime_fox.png) |

## How it works

```
UNSW Predators (COCO annotations, 131 802 images)
  └─ filter to dingo / fox / goanna, 200 images each, 80/20 split      backend/notebooks/
       └─ ResNet34, ImageNet weights, final layer removed → 512 features  backend/model.py
            └─ XGBoost (multi:softprob, 10-fold CV) → probabilities       backend/xgb_model.json
                 └─ Gradio API on Hugging Face Spaces  /predict_fn(img)    backend/app.py
                      └─ Next.js route /api/classify (@gradio/client)      frontend/app/api/classify/
                           └─ upload UI + model audit, on Vercel           frontend/components/
```

- **Training** happened in the Colab notebook: annotation filter, a ResNet34 baseline, feature
  extraction, XGBoost, LIME. Outputs are stripped; the figures it produced are in `figures/`.
- **The feature extractor is not fine-tuned.** The original deployment shipped an 85 MB
  `resnet34.pth`; it was byte-for-byte torchvision's ImageNet weights, so the backend now loads them
  from torchvision and no weight file is stored anywhere. Predictions are identical.
- **GitHub is the source of truth for the API.** A GitHub Action
  ([`sync-space.yml`](.github/workflows/sync-space.yml)) uploads `backend/` to the Space
  [`jalkmim/predator_classifier`](https://huggingface.co/spaces/jalkmim/predator_classifier) on every
  push to `main` that touches it.
- **The frontend never calls the Space from the browser.** The server route receives the upload,
  calls the Space and returns `{predicted_class, probabilities}`.
- `portfolio/system.json` holds this diagram as nodes and edges for the portfolio site;
  `portfolio/product.json` holds the metrics, links and skills.

## Run it

```bash
# API
cd backend && pip install -r requirements.txt gradio
python app.py                       # http://127.0.0.1:7860, endpoint /predict_fn
python model.py photo.jpg           # command line

# Frontend (talks to the public Space by default)
cd frontend && npm install && npm run dev
```

## Data and credits

UNSW Predators: 131 802 camera trap images from 82 baited trail cameras in Myall Lakes National Park,
New South Wales, December 2022 to March 2023, five species, COCO Camera Traps format, published on
[LILA BC](https://lila.science/datasets/unsw-predators/). This project uses 600 of them. Camera trap
images shown in the audit are from that dataset.

ResNet34 weights from torchvision (ImageNet). LIME by Ribeiro, Singh and Guestrin. UI scaffolded with
v0 and shadcn/ui. Code by Júlia Alkmim Lessa Santos, MIT license.
