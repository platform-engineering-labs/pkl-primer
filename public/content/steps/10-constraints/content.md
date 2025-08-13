# Constraints

Constraints add validation rules to types using predicates in parentheses.

The code shows `Int(isBetween(1024, 65535))` for valid port ranges and `String(matches(Regex()))` for name patterns. The `this` keyword refers to the value being validated.

Constraints catch configuration errors early and provide clear feedback about what went wrong.

Try setting `servicePort = 80` (privileged port) or `serviceName = "Invalid-Name"` (uppercase not allowed) to see constraint violations.
