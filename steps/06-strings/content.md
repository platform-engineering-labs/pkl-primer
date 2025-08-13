# Step 6 - Strings: interpolation and custom delimiters

- Build strings from values.
- Use interpolation: "\(expr)".
- Use custom delimiters (#"..."#) to avoid escaping.
- The example builds an image tag and a URL from service fields.

### Tips
- Prefer interpolation over concatenation.
- Keep paths readable with custom delimiters.

### Try it yourself
- Change `version` and render updated `image` and `url`.
- Add a registry prefix (for example, `registry = "registry.example.com"`) and use it in `image`.
