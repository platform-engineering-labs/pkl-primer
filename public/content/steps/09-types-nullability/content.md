# Types and Nullability

Type annotations validate configuration at evaluation time.

The code shows type constraints like `baseName: String` and union types like `env: "dev"|"staging"|"prod"`. These ensure only valid values are accepted.

Type checking happens when the configuration is evaluated, not when it's written.

Try changing `env` to an invalid value like `"test"` and see the validation error when you render.
