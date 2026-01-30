# Amends vs Extends

Amendment modifies configuration by overriding specific values.

The `(baseService) { ... }` syntax creates a new object based on `baseService`, applying your overrides. Change `env` to `"prod"` and it replaces `"dev"` while keeping everything else.

Note: Real Pkl projects typically use separate files with `amends "base.pkl"` at the top, but the concept is the same - start with a base, override what you need.

Try changing the production port to `9000` or adding `debug = false` to see amending in action.
