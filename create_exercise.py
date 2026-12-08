
from pathlib import Path

# Change this to your target directory
ROOT_DIR = Path("./src/exercises")

COMPONENT = """export default function Exercise() {
    return (
        <div>
            <h2>Todo App</h2>
        </div>
    );
}
"""

for folder in ROOT_DIR.iterdir():
    if folder.is_dir():
        file_path = folder / "Exercise.jsx"

        if not file_path.exists():
            file_path.write_text(COMPONENT, encoding="utf-8")
            print(f"Created: {file_path}")
        else:
            print(f"Skipped (already exists): {file_path}")

print("Done!")
