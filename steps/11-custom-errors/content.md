# Step 11 - Custom validation and readable errors

- Use `throw("message")` to fail with a clear, actionable error.
- Keep constraint-style checks for common cases; use `throw` for domain rules.
- The example validates `port` and `serviceName` with readable messages.

### Tips
- Fail fast. Make messages specific (what failed, expected range/format).
- Keep checks close to the values they validate.

### Try it yourself
- Set `port = -1` and render (see error).
- Set `serviceName = "!bad"` and render (see error). Then fix both.
