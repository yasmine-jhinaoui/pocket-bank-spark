from docx import Document
import sys

def extract_docx_content(file_path):
    try:
        doc = Document(file_path)

        print("=" * 80)
        print("DOCUMENT CONTENT")
        print("=" * 80)

        for i, para in enumerate(doc.paragraphs):
            if para.text.strip():
                print(f"\n{para.text}")

        # Extract tables if any
        if doc.tables:
            print("\n" + "=" * 80)
            print("TABLES")
            print("=" * 80)
            for table_idx, table in enumerate(doc.tables):
                print(f"\n--- Table {table_idx + 1} ---")
                for row in table.rows:
                    row_data = [cell.text.strip() for cell in row.cells]
                    print(" | ".join(row_data))

    except Exception as e:
        print(f"Error reading document: {e}")
        sys.exit(1)

if __name__ == "__main__":
    if len(sys.argv) < 2:
        print("Usage: python3 extract_docx_content.py <file_path>")
        sys.exit(1)

    extract_docx_content(sys.argv[1])
