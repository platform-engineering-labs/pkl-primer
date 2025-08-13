# Control Flow: if and let

Conditional logic adapts configuration based on values using `if` expressions and `let` bindings.

The code shows `port = if (env == "prod") basePort else 3000` and `let (basePort = 8080)` to define local variables. The `when` clause conditionally adds headers only for non-production environments.

All of these are expressions that return values, not statements that execute commands.

Try changing the environment to `"staging"` and see how the conditional logic affects the port, replicas, and headers.
