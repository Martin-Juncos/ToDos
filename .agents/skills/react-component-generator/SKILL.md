---
name: react-component-generator
description: >
  Generate a React functional component (Vite) with CSS Modules and sensible defaults.
  Trigger when the user asks to create a new React component. Do NOT trigger for backend,
  Node/Express, database, or non-React tasks.
---

## Goal
Create a production-ready React component file with a matching CSS Module file.

## Inputs you must ask for (only if missing)
- Component name (PascalCase). Example: UserCard
- Destination folder (relative path). Example: src/components
- Whether the component needs props and what props (optional)

## Output
Create exactly these files:
1) `<Destination>/<ComponentName>.jsx`
2) `<Destination>/<ComponentName>.module.css`

## React conventions
- Use function components
- `export default ComponentName`
- Use CSS Modules: `import styles from "./<ComponentName>.module.css"`
- Use `className={styles.root}` on the top-level element
- Keep markup minimal and semantic
- No external libraries
- No TypeScript unless explicitly requested

## Component template
- Include a short JSDoc header describing purpose and props (if any)
- If props are provided, destructure props in the function signature
- Provide safe defaults in UI (fallback text) when relevant

## Example (shape only)
- Component file should import its css module
- CSS module should include `.root {}` and a couple of common utility classes if needed

## Non-goals
- Do not modify unrelated files
- Do not add routing, state management, or API calls unless explicitly requested
