# Amends vs Extends

Amendment modifies existing configuration by overriding specific values.

The code defines a `baseService` then creates `prodService` by amending it. The `(baseService)` syntax takes the base configuration and applies changes - `env = "prod"` overrides the original `"dev"` value.

This pattern is perfect for environment-specific configurations where most settings stay the same but a few values change.

Try changing the production port to `9000` or adding new properties like `debug = false` to the production service.
