# Step 13 - Classes and type aliases

- Model reusable shapes with classes.
- Use type aliases to name or refine types.
- Instantiate with `new ClassName { ... }`.
- The example defines `Service`, aliases `Port` and `Env`, and instantiates both `Service` and a subclass.

### Tips
- Name classes in PascalCase.
- Keep classes small; use string literal unions for enums.
- Put derived/computed members on the class to avoid duplication.

### Try it yourself
- Change `env` on the instances and render.
- Optional: add a property to the subclass (for example, `owner: String`).
