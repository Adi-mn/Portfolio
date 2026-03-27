import sys

def read_pdf(file_path):
    import PyPDF2
    with open(file_path, "rb") as f:
        reader = PyPDF2.PdfReader(f)
        text = ""
        for page in reader.pages:
            text += page.extract_text() + "\n"
        with open("resume.txt", "w", encoding="utf-8") as out:
            out.write(text)

if __name__ == "__main__":
    if len(sys.argv) > 1:
        read_pdf(sys.argv[1])
