# Step 9 - Types and nullability

- Add type annotations to document and validate values.
- Use `T?` for nullable types.
- Use null propagation `?.` and null coalescing `??`.
- The example annotates env, host, port, and builds a URL from an optional baseUrl.

### Tips
- String literal unions (e.g. `"dev"|"prod"`) constrain allowed values.
- Types are validated at runtime when values are read.

### Try it yourself
- Set `baseUrl = #"https://example.org"#` and render (url updates).
- Change `env` to `"prod"` and render.
