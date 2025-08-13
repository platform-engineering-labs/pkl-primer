# Step 7 - Control: if and let (with when)

- Choose values with `if`.
- Name intermediates with `let`.
- Generate members conditionally with `when`.
- The example sets port and tags based on `env`, and adds a header only in non-prod.

### Tips
- `if` is an expression. Every `if` has an `else`.
- Keep `let` bindings close to use.
- `when` can generate properties, elements, and entries.

### Try it yourself
- Change `env` to `prod` and render.
- Optional: add another `when` to generate an endpoint only in `dev`.
