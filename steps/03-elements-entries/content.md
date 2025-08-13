
# Step 3 — Collections, Elements, and Entries

- Elements are unnamed items inside braces. They form a listing.
- Entries are keyed items inside braces. They form a mapping.
- A listing is a lazy, ordered collection defined by elements inside braces; distinct from `List()`, which is eager.
- The example adds service.endpoints and service.headers. It also adds top-level routes and env.

### Try it yourself
- Add an endpoint, for example /metrics.
- Add a header with a custom key, for example "X-Trace-Id".
- Add /debug to top-level routes.
- In env, add FEATURE_FLAG = "on".

### Tips
- Bracket-quote complex keys: `["X-Foo"] = "bar"`.
- Keep lists/mappings small and focused; one concept per edit.
- Use newlines or semicolons to separate items. No commas.
 

