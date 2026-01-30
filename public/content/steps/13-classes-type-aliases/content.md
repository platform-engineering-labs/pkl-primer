# Classes and Type Aliases

Classes define reusable configuration templates. Type aliases make complex types readable.

The `typealias` declarations turn ugly regex patterns into friendly names like `ServiceName`. Classes provide structure, inheritance, and computed properties.

The `open` keyword means a class can be extended. `extends` creates specialized versions (like `WebService extends Service`). Required fields have no defaults, computed properties do the logic.

Try creating an instance with missing required fields or invalid values to see type checking in action.
