# Strings

String interpolation embeds expressions inside strings using `\()` syntax.

The code shows `image = "apple:\(version)"` and `repository = "github.com/foo-org/\(name)"`. The expressions inside `\()` are evaluated and inserted into the string.

Custom delimiters avoid escaping conflicts. The `serviceUrl` uses `#""#` delimiters so you can include quotes and backslashes without escaping.

Try changing the version to `"4.0"` and see how it updates the image tag and service URL.
