# Generators and Late Binding

Generators create collections using `for` loops. Late binding lets you reference collections defined after their use.

The code uses `for (offset in portOffsets)` to generate multiple ports and `for (path in apiPaths)` to create API endpoints. Notice `portOffsets` and `apiPaths` are defined at the bottom but used at the top.

Generators can iterate over ranges, collections, or key-value pairs using different syntax patterns.

Try adding `"admin"` to the `apiPaths` collection or changing the `portOffsets` values.
