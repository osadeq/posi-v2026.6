from pypdf import PdfReader
import sys
import os

pdf_path = sys.argv[1]
reader = PdfReader(pdf_path)

output_dir = os.path.join(os.path.dirname(__file__), '..', 'temp')
os.makedirs(output_dir, exist_ok=True)

output_file = os.path.join(output_dir, os.path.basename(pdf_path) + '.txt')
with open(output_file, 'w', encoding='utf-8') as f:
    for i, page in enumerate(reader.pages):
        text = page.extract_text()
        f.write(f"=== Page {i+1} ===\n")
        f.write(text)
        f.write("\n\n")

print(f"Extracted to {output_file}")
