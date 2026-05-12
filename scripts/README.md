# Kaggle Phone Importer

## Setup

1. Install Python dependencies:
```bash
pip install kagglehub pandas
```

2. Set up Kaggle API credentials:
   - Go to kaggle.com → Account → Create API Token
   - Download `kaggle.json`
   - Place it at `~/.kaggle/kaggle.json` (Linux/Mac) or `C:\Users\YourName\.kaggle\kaggle.json` (Windows)

3. Run the script:
```bash
cd e:\Projects\Comparison
python scripts/import_phones.py
```

## What it does

- Downloads `rkiattisak/mobile-phone-price` from Kaggle
- Converts USD prices to INR (rate: 1 USD = ₹84)
- Maps specs to the Phone interface
- Auto-scores Display / Camera / Battery / Performance / Value (1–10)
- Writes `src/data/kaggle-phones.ts`

## After running

The file `src/data/kaggle-phones.ts` will be created. It is already imported via `src/data/phones.ts` — no extra steps needed.

## Changing the USD→INR rate

Edit line 18 in `import_phones.py`:
```python
USD_TO_INR = 84.0   # change this
```
