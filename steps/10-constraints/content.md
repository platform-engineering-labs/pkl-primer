# Step 10 - Constraints and refined types

- Add constraints to types to validate values at runtime.
- Examples: numeric ranges, string length, regex matches.
- The example constrains `port`, `name`, and `host`, then builds a URL.

### Tips
- Use `Int(isBetween(min, max))` for ranges.
- Use `String(length >= n)` for minimum length.
- Use `String(matches(Regex(#"..."#)))` for patterns.

### Try it yourself
- Set `port = -1` and render (expect a constraint error).
- Set `name = "ab"` and render (expect a constraint error).
- Optional: make `host` invalid and render (e.g., `"not_a_host"`).
