import fitz # PyMuPDF

def parse_resume(file_bytes: bytes, filename: str) -> str:
    text = ""
    try:
        if filename.endswith('.pdf'):
            doc = fitz.open("pdf", file_bytes)
            for page in doc:
                text += page.get_text() + "\n"
        else:
            text = file_bytes.decode('utf-8', errors='ignore')
    except Exception as e:
        print(f"Resume parse error: {e}")
    return text[:10000]
