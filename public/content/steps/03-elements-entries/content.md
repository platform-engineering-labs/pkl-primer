# Elements and Entries

Elements create lists. Entries create key-value mappings.

The `endpoints` object contains elements - unnamed values that form a list. The `headers` object contains entries - key-value pairs using `=`.

Notice `["X-Service"] = name` uses bracket notation for keys with special characters. The value `name` references the service name property.

Try adding `"/debug"` to the endpoints list, or add `["X-Version"] = "1.0"` to the headers mapping.
