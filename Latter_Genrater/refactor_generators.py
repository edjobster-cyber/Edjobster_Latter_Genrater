import os
import re
import glob

files = glob.glob('/mnt/bac58a27-cbda-474f-ad94-75e91adbb52f/Edjobster_Latter_Genrater/src/pages/tools/*.tsx')

# Regex to match the fetch block
pattern = re.compile(
    r"const baseUrl = import\.meta\.env\.VITE_API_URL.*?fetch\(`\$\{baseUrl\}(/[^`]+)`.*?const data = await response\.json\(\);\s+let [a-zA-Z0-9_]+ = data\.([a-zA-Z0-9_]+) \|\| '';.*?return [a-zA-Z0-9_]+\.trim\(\);",
    re.DOTALL
)

for file in files:
    with open(file, 'r', encoding='utf-8') as f:
        content = f.read()

    # See if it matches
    match = pattern.search(content)
    if match:
        endpoint = match.group(1)
        response_key = match.group(2)
        
        replacement = f"return await generateDocument('{endpoint}', formData, '{response_key}');"
        new_content = pattern.sub(replacement, content)
        
        # Add import if missing
        if "generateDocument" not in new_content[:1000]: # check start of file
            # Insert after the first import or at top
            import_statement = "import { generateDocument } from '@/lib/api';\n"
            first_import_idx = new_content.find("import ")
            if first_import_idx != -1:
                # Find the end of the first import group roughly, or just prepend
                new_content = import_statement + new_content
            else:
                new_content = import_statement + new_content

        with open(file, 'w', encoding='utf-8') as f:
            f.write(new_content)
        print(f"Updated {os.path.basename(file)} with endpoint {endpoint} and key {response_key}")
    else:
        print(f"Pattern not found in {os.path.basename(file)}")
