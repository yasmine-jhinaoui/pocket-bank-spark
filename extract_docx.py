from docx import Document

# Read the .docx file
doc = Document('/vercel/sandbox/uploads/P1_Incident Response Ecosystem-Banking (1).docx')

# Extract all text
full_text = []
for para in doc.paragraphs:
    if para.text.strip():
        full_text.append(para.text)

# Print the content
for text in full_text:
    print(text)
