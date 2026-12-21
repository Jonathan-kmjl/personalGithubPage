# Jonathan Lee — Developer Portfolio

Static GitHub Pages portfolio for **Kwok Ming Jonathan Lee**.

## Local preview

Open `index.html` in a browser, or:

```bash
npx --yes serve .
```

## Deploy to GitHub Pages

This folder is ready to push to `Jonathan-kmjl/Jonathan-kmjl.github.io` (user site), or any repo with Pages enabled on the `main` branch root.

1. Init git if needed, commit, push to `https://github.com/Jonathan-kmjl/Jonathan-kmjl.github.io`
2. Settings → Pages → Deploy from branch `main` / `/ (root)`
3. Site URL: `https://jonathan-kmjl.github.io/`

Keep existing `app-ads.txt` in that repo if AdMob still needs it — merge rather than overwrite blindly.

## Contents

- Homepage EN (`index.html`) + Traditional Chinese / Cantonese (`zh.html`)
- Five featured cards: two public products (Secret Treehole, StockRush) and three applied AI systems (Histopathologic Cancer Detection & XAI, Medical Navigator, Huanggang Forecast)
- Case studies and technical reports under `projects/` in English and Traditional Chinese, including:
  - **Histopathologic Cancer Detection & Explainability** ([EN](projects/histo-cancer-detection.html) · [繁體中文](projects/histo-cancer-detection-zh.html)) — Open-source repo: [`deepLearningDemo-histoSlideCancerDetection`](https://github.com/Jonathan-kmjl/deepLearningDemo-histoSlideCancerDetection) (EfficientNet-B0 on official PCam, 0.9664 test ROC-AUC, exact zero-backprop Grad-CAM inside ONNX, Grad-CAM error analysis galleries)
- Other private repos inform skills only — no extra project cards or private product details
- Facts sourced from GitHub repos + live/App Store listings — no invented metrics
