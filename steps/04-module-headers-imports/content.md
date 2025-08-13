# Step 4 - Module headers and imports

- Every .pkl file is a module.
- A header may include: module, amends or extends, and import.
- This example declares module app.service and imports a stdlib module `pkl:math`.
- The import creates a const local binding `math` used below.

### When to use what
- import: bring another module into scope to use its values (e.g., `pkl:math`).
- amends: fill in or override values of another module (consumer of a template - we'll discuss templates later).
- extends: add new members to an open module (authoring for reuse).

### Tips
- Triple-dot module URIs (".../") refer to an ancestor path.
- Use `as` to rename an import when needed.
- Module names are optional unless you publish the module.

### Try it yourself
- Change the module name.
- Add a derived value using `math.pi` (for example, `twoPi = math.pi * 2`).
- Optional: sketch an amends header in a comment for a future template.
