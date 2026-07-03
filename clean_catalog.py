import json

input_file = "data/catalog.json"
output_file = "data/catalog_clean.json"

with open(input_file, "r", encoding="utf-8-sig") as f:
    raw = f.read()
    data = json.loads(raw, strict=False)

with open(output_file, "w", encoding="utf-8") as f:
    json.dump(data, f, indent=2)

print("Cleaned catalog saved to", output_file)