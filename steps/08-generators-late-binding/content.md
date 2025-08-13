# Step 8 - For-generators and late binding

- Generate elements and entries with `for`.
- Late binding: generated values update when sources change.
- The example shows a base listing, an amended listing, and two generated views.

### Tips
- Listings are late bound; prefer `for` over eager `List()` APIs to preserve this behavior.
- Optional: spread listing elements with `...paths` into another listing.

### Try it yourself
- Change `env` to `prod` and render (ports update).
- Add another offset to the amended listing (e.g., `4`) and see `portsV2` update.
