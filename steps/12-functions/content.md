# Step 12 - Functions and computed members

- Define functions to reuse logic.
- Use computed members to derive values from other values.
- The example defines `imageTag(name, version)` and computes `service.image` and `service.port`.

### Tips
- Prefer small, pure functions.
- Use computed members to avoid duplication.

### Try it yourself
- Change `version` and render (image updates).
- Optional: add a function `major(version)` that returns the major part, and compute `service.channel`.
