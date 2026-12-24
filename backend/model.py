"""Load the classifier once and classify PIL images.

Pipeline: ImageNet-pretrained ResNet34 with its final layer removed (a frozen 512-d feature
extractor, no fine-tuning) -> XGBoost classifier trained on those features (see notebooks/).
The ResNet weights come from torchvision, so no weight file is stored in this repository.
"""
from __future__ import annotations

import json
from pathlib import Path

import numpy as np
import torch
import torch.nn as nn
import torchvision.models as models
import torchvision.transforms as T
import xgboost as xgb
from PIL import Image

HERE = Path(__file__).resolve().parent
CLASSES: list[str] = json.loads((HERE / "classes.json").read_text())  # ["dingo", "fox", "goanna"]

_device = torch.device("cuda" if torch.cuda.is_available() else "cpu")

backbone = models.resnet34(weights=models.ResNet34_Weights.IMAGENET1K_V1)
backbone.fc = nn.Identity()
backbone = backbone.eval().to(_device)

classifier = xgb.XGBClassifier()
classifier.load_model(str(HERE / "xgb_model.json"))

transform = T.Compose([
    T.Resize((224, 224)),
    T.ToTensor(),
    T.Normalize(mean=[0.485, 0.456, 0.406], std=[0.229, 0.224, 0.225]),
])


def features(img: Image.Image) -> np.ndarray:
    """512 ResNet34 features for one image, shape (1, 512)."""
    x = transform(img.convert("RGB")).unsqueeze(0).to(_device)
    with torch.no_grad():
        return backbone(x).cpu().numpy()


def classify(img: Image.Image) -> dict[str, float]:
    """Class probabilities for one image, e.g. {"dingo": 0.89, "fox": 0.03, "goanna": 0.08}."""
    probs = classifier.predict_proba(features(img))[0]
    return {cls: float(p) for cls, p in zip(CLASSES, probs)}


if __name__ == "__main__":
    import sys

    for path in sys.argv[1:]:
        print(path, classify(Image.open(path)))
