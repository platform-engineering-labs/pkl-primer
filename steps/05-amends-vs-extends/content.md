# Step 5 - Amends and extends (preview)

- amends: fill in or override values of another value. Same type. No new members.
- extends (class): author adds members. Creates a new subtype.
- Use amends as a consumer (filling a template). Use extends when authoring reusable types.
- We will cover templates and module-level patterns later.

### Tips
- Amending syntax: `(base) { /* overrides */ }`.
- Instantiate a class with `new ClassName { /* values */ }`.

### Try it yourself
- Change `prodService.port` and `prodService.replicas`.
- Create a new subclass that adds a property (for example, `role: String`).
