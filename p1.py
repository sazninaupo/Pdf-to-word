import sys
from pdf2docx import Converter

def convert_pdf(pdf_file, docx_file):
    try:
        cv = Converter(pdf_file)
        cv.convert(docx_file, start=0, end=None)
        cv.close()
    except Exception as e:
        print(f"Error: {e}")

if __name__ == "__main__":
    # Command line arguments check kora (Node.js backend theke ashbe)
    if len(sys.argv) > 2:
        input_pdf = sys.argv[1]
        output_docx = sys.argv[2]
        
        # Function-ti call kora hocche file conversion er jonno
        convert_pdf(input_pdf, output_docx)
    else:
        # Jodi manually terminal theke run korte chan
        print("Usage: python p1.py input.pdf output.docx")