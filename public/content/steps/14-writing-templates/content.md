# Writing Templates

Templates are reusable configuration patterns. Provide required inputs, get computed outputs.

Key pattern: required inputs (`name`, `environment`) have no defaults. Computed properties (`port`, `memory`) use logic to calculate defaults. This keeps inputs clean and outputs flexible.

The `open` keyword allows extending the template.

Try creating new service instances, or experiment with overriding computed properties like `port`.
