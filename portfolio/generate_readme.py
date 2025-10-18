import os

# Define the output README file
output_file = "README.md"

# List of files to include (components, page.tsx, layout.tsx)
files_to_include = [
    "src/app/components/AboutSection.tsx",
    "src/app/components/AnimatedComputer.tsx",
    "src/app/components/AppLayout.tsx",
    "src/app/components/AvailabilitySection.tsx",
    "src/app/components/ContactSection.tsx",
    "src/app/components/EducationSection.tsx",
    "src/app/components/ExperienceSection.tsx",
    "src/app/components/HeroSection.tsx",
    "src/app/components/ProjectsSection.tsx",
    "src/app/components/TechnologiesSection.tsx",
    "src/app/layout.tsx",
    "src/app/page.tsx"
]

# Start the README content
readme_content = "# Portfolio Code\n\nBelow is the code for the components, `page.tsx`, and `layout.tsx` from my Next.js portfolio.\n\n"

# Function to read file content or return placeholder if file doesn't exist
def get_file_content(filepath):
    try:
        with open(filepath, 'r', encoding='utf-8') as f:
            return f.read()
    except FileNotFoundError:
        return f"// Placeholder for {filepath}\n// Add your code here"

# Append each file's content to the README
for filepath in files_to_include:
    content = get_file_content(filepath)
    readme_content += f"## {filepath}\n\n```tsx\n{content}\n```\n\n"

# Write to README.md
with open(output_file, 'w', encoding='utf-8') as f:
    f.write(readme_content)

print(f"README.md has been generated with the code from the specified files.")