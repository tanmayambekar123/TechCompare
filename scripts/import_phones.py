"""
TechCompare — Kaggle Mobile Phone Dataset Importer
====================================================
Downloads: rkiattisak/mobile-phone-price
Converts:  USD → INR
Outputs:   src/data/kaggle-phones.ts  (ready to import in Next.js)

Run:
    pip install kagglehub pandas
    python scripts/import_phones.py
"""

import kagglehub
import pandas as pd
import json
import re
import os
from datetime import datetime

# ── Config ─────────────────────────────────────────────────────────────────
USD_TO_INR = 84.0          # update if needed
OUTPUT_FILE = os.path.join(os.path.dirname(__file__), "..", "src", "data", "kaggle-phones.ts")
DATASET    = "rkiattisak/mobile-phone-price"

# Brands already in our manual dataset — skip to avoid duplicates
SKIP_BRANDS = set()  # leave empty to import everything, or add e.g. {"Apple", "Samsung"}

# ── Helpers ────────────────────────────────────────────────────────────────
def slugify(text: str) -> str:
    text = str(text).lower().strip()
    text = re.sub(r"[^a-z0-9]+", "-", text)
    return text.strip("-")

def parse_int(val, default=0) -> int:
    try:
        return int(re.sub(r"[^\d]", "", str(val)))
    except Exception:
        return default

def parse_float(val, default=0.0) -> float:
    try:
        return float(re.sub(r"[^\d.]", "", str(val)))
    except Exception:
        return default

def usd_to_inr(usd: float) -> int:
    return int(round(usd * USD_TO_INR / 100) * 100)   # round to nearest ₹100

def score(val: float, low: float, high: float) -> int:
    """Map val in [low, high] to 1-10."""
    if high == low:
        return 5
    s = (val - low) / (high - low) * 9 + 1
    return int(max(1, min(10, round(s))))

def infer_best_for(row: pd.Series) -> str:
    price_usd = parse_float(row.get("Price (USD)", 0))
    if price_usd < 200:
        return "Budget daily driver"
    elif price_usd < 400:
        return "Value mid-range pick"
    elif price_usd < 700:
        return "Premium mid-range"
    else:
        return "Flagship performance"

def safe_str(val, default="N/A") -> str:
    if pd.isna(val) or str(val).strip() in ("", "nan", "None"):
        return default
    return str(val).strip()

# ── Download dataset ────────────────────────────────────────────────────────
print("📥 Downloading Kaggle dataset...")
path = kagglehub.dataset_download(DATASET)
print(f"✅ Dataset downloaded to: {path}")

# Find the CSV file
csv_files = [f for f in os.listdir(path) if f.endswith(".csv")]
if not csv_files:
    raise FileNotFoundError(f"No CSV found in {path}. Files: {os.listdir(path)}")

csv_path = os.path.join(path, csv_files[0])
print(f"📄 Reading: {csv_path}")

df = pd.read_csv(csv_path)
print(f"📊 Loaded {len(df)} rows. Columns: {list(df.columns)}")

# ── Normalise column names ─────────────────────────────────────────────────
# The dataset may have slightly different column names — map them
COL_MAP = {
    "brand":            ["Brand", "brand", "Company", "Manufacturer"],
    "model":            ["Model", "model", "Phone Model", "Name"],
    "storage":          ["Storage", "storage", "Internal Storage", "ROM", "Storage (GB)"],
    "ram":              ["RAM", "ram", "RAM (GB)", "Memory"],
    "screen_size":      ["Screen Size", "Screen Size (inches)", "Display Size", "Screen"],
    "camera":           ["Camera", "Camera (MP)", "Main Camera", "Rear Camera", "Back Camera"],
    "battery":          ["Battery", "Battery Capacity", "Battery (mAh)", "Battery Capacity (mAh)"],
    "price_usd":        ["Price (USD)", "Price", "price", "Price ($)", "Cost (USD)"],
    "os":               ["OS", "Operating System", "Android Version"],
    "processor":        ["Processor", "Chipset", "CPU", "SoC"],
    "front_camera":     ["Front Camera", "Selfie Camera", "Front Camera (MP)"],
    "network":          ["5G", "Network", "Connectivity"],
}

def find_col(df_cols, candidates):
    for c in candidates:
        if c in df_cols:
            return c
    return None

col = {}
for key, candidates in COL_MAP.items():
    col[key] = find_col(df.columns, candidates)

print("\n🗺  Column mapping:")
for k, v in col.items():
    print(f"   {k:15} → {v or 'NOT FOUND'}")

# ── Compute score ranges for normalization ──────────────────────────────────
prices_usd = df[col["price_usd"]].apply(parse_float) if col["price_usd"] else pd.Series([300]*len(df))
batteries  = df[col["battery"]].apply(parse_int)    if col["battery"]   else pd.Series([4000]*len(df))
cameras    = df[col["camera"]].apply(parse_int)      if col["camera"]    else pd.Series([50]*len(df))
rams       = df[col["ram"]].apply(parse_int)         if col["ram"]       else pd.Series([8]*len(df))

p_min, p_max = prices_usd.min(), prices_usd.max()
b_min, b_max = batteries.min(),  batteries.max()
c_min, c_max = cameras.min(),    cameras.max()
r_min, r_max = rams.min(),       rams.max()

# ── Build phone objects ─────────────────────────────────────────────────────
phones = []
seen_ids = set()

for idx, row in df.iterrows():
    brand = safe_str(row.get(col["brand"]) if col["brand"] else "Unknown")
    model = safe_str(row.get(col["model"]) if col["model"] else f"Phone {idx}")

    if brand in SKIP_BRANDS:
        continue
    if brand == "N/A" or model == "N/A":
        continue

    price_usd = parse_float(row.get(col["price_usd"]) if col["price_usd"] else 0)
    if price_usd <= 0:
        continue

    price_inr = usd_to_inr(price_usd)

    # Unique ID
    raw_id = slugify(f"{brand}-{model}")
    uid = raw_id
    counter = 1
    while uid in seen_ids:
        uid = f"{raw_id}-{counter}"
        counter += 1
    seen_ids.add(uid)

    storage_val  = safe_str(row.get(col["storage"]) if col["storage"] else "128GB")
    ram_val      = safe_str(row.get(col["ram"])     if col["ram"]     else "8 GB")
    screen_val   = safe_str(row.get(col["screen_size"]) if col["screen_size"] else "6.5-inch")
    camera_val   = safe_str(row.get(col["camera"])  if col["camera"]  else "50MP")
    battery_val  = safe_str(row.get(col["battery"]) if col["battery"] else "4500 mAh")
    os_val       = safe_str(row.get(col["os"])      if col["os"]      else "Android")
    proc_val     = safe_str(row.get(col["processor"]) if col["processor"] else "N/A")
    front_val    = safe_str(row.get(col["front_camera"]) if col["front_camera"] else "16MP")

    # Format fields
    if not storage_val.upper().endswith("GB") and not storage_val.upper().endswith("TB"):
        storage_val = f"{storage_val}GB"
    if not ram_val.upper().endswith("GB"):
        ram_val = f"{ram_val} GB"
    if not str(battery_val).endswith("mAh") and parse_int(battery_val) > 0:
        battery_val = f"{parse_int(battery_val)} mAh"
    if not str(camera_val).endswith("MP") and parse_int(camera_val) > 0:
        camera_val = f"{parse_int(camera_val)}MP main"
    if not str(front_val).endswith("MP") and parse_int(front_val) > 0:
        front_val = f"{parse_int(front_val)}MP"
    if not str(screen_val).startswith(tuple("0123456789")):
        screen_val = "6.5-inch display"
    elif not "inch" in screen_val.lower():
        screen_val = f"{screen_val}-inch display"

    # Scores
    bat_int = parse_int(battery_val)
    cam_int = parse_int(camera_val)
    ram_int = parse_int(ram_val)

    perf_score = score(ram_int,      r_min, r_max)
    bat_score  = score(bat_int,      b_min, b_max)
    cam_score  = score(cam_int,      c_min, c_max)
    # value = inverse of price (cheaper = better value)
    val_score  = score(p_max - price_usd + p_min, p_min, p_max)
    disp_score = 6  # default, no display quality data in dataset

    phone = {
        "id":              uid,
        "brand":           brand,
        "model":           model,
        "price":           price_inr,
        "image":           f"https://placehold.co/120x160/4f46e5/ffffff?text={brand[0]}",
        "display":         screen_val if "inch" in screen_val.lower() else f"{screen_val}-inch display",
        "chipset":         proc_val if proc_val != "N/A" else "Mediatek / Snapdragon",
        "ram":             ram_val,
        "storage":         storage_val,
        "battery":         battery_val,
        "mainCamera":      camera_val,
        "frontCamera":     front_val,
        "os":              os_val if os_val != "N/A" else "Android",
        "weight":          "180g",
        "charging":        "18W wired",
        "network":         "5G" if "5G" in str(row.get(col["network"], "")) or price_inr > 25000 else "4G",
        "nfc":             price_inr > 15000,
        "waterResistance": "IP54" if price_inr > 30000 else "None",
        "scores": {
            "display":     disp_score,
            "camera":      cam_score,
            "battery":     bat_score,
            "performance": perf_score,
            "value":       val_score,
        },
        "bestFor":    infer_best_for(row),
        "launchDate": "2024",
        "buyLinks": [
            {"name": "Amazon", "url": f"https://www.amazon.in/s?k={brand}+{model}".replace(" ", "+")},
            {"name": "Flipkart", "url": f"https://www.flipkart.com/search?q={brand}+{model}".replace(" ", "+")},
        ],
        "features": [
            f"{camera_val} camera",
            f"{battery_val} battery",
            f"{ram_val} RAM",
            f"{storage_val} storage",
            f"{screen_val}",
        ],
    }
    phones.append(phone)

print(f"\n✅ Processed {len(phones)} phones (skipped {len(df) - len(phones)} invalid rows)")

# ── Generate TypeScript ────────────────────────────────────────────────────
def py_to_ts(obj, indent=2) -> str:
    """Convert Python dict/list to TypeScript object literal."""
    if isinstance(obj, bool):
        return "true" if obj else "false"
    if isinstance(obj, str):
        escaped = obj.replace("\\", "\\\\").replace('"', '\\"').replace("\n", "\\n")
        return f'"{escaped}"'
    if isinstance(obj, (int, float)):
        return str(obj)
    if isinstance(obj, list):
        if not obj:
            return "[]"
        items = [py_to_ts(i, indent + 2) for i in obj]
        inner = (",\n" + " " * (indent + 2)).join(items)
        return f"[\n{' ' * (indent + 2)}{inner},\n{' ' * indent}]"
    if isinstance(obj, dict):
        lines = []
        for k, v in obj.items():
            lines.append(f"{' ' * (indent + 2)}{k}: {py_to_ts(v, indent + 2)},")
        inner = "\n".join(lines)
        return f"{{\n{inner}\n{' ' * indent}}}"
    return f'"{obj}"'

ts_entries = []
for p in phones:
    entry = py_to_ts(p, indent=2)
    ts_entries.append(entry)

ts_content = f"""// AUTO-GENERATED by scripts/import_phones.py
// Dataset: {DATASET}
// Generated: {datetime.now().strftime("%Y-%m-%d %H:%M")}
// Total phones: {len(phones)}
// USD→INR rate used: {USD_TO_INR}
//
// Import this in your page:
//   import {{ kagglePhones }} from "@/data/kaggle-phones";

import {{ Phone }} from "@/data/phones";

export const kagglePhones: Phone[] = [
  {(",\n  ").join(ts_entries)},
];
"""

output_path = os.path.normpath(OUTPUT_FILE)
os.makedirs(os.path.dirname(output_path), exist_ok=True)

with open(output_path, "w", encoding="utf-8") as f:
    f.write(ts_content)

print(f"\n🎉 Done! TypeScript file written to:")
print(f"   {output_path}")
print(f"\n📌 Next steps:")
print(f"   1. Open src/data/kaggle-phones.ts and review the data")
print(f"   2. Add images manually or replace placeholder URLs")
print(f"   3. In your page, merge the lists:")
print(f"      import {{ kagglePhones }} from '@/data/kaggle-phones';")
print(f"      const allPhones = [...phones, ...kagglePhones];")
print(f"   4. Run: npm run build")
