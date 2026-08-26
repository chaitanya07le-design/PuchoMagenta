# Pucho Complex Logic - Routing & Loops

## 1. Router Node (`ROUTER`)
- **Branches**: Array of branch objects.
- **Condition Nesting**: Must be `[[ { "operator": "...", ... } ]]`.
- **Children**: Array of starting nodes for each branch.
- **Fallback**: The last branch MUST be type `FALLBACK`. Its `children` entry is usually `null` unless a specific chain follows.

### Example Router Condition
```json
"conditions": [[
  {
    "operator": "TEXT_CONTAINS",
    "firstValue": "{{step_1['output']}}",
    "secondValue": "urgent",
    "caseSensitive": false
  }
]]
```

## 2. Loop Node (`LOOP_ON_ITEMS`)
- **Items**: Reference to an array (e.g., `{{step_1['rows']}}`).
- **First Action**: The ID of the first node inside the loop (`firstLoopAction`).
- **Next Action**: The ID of the node to run AFTER the loop finishes.
- **Referencing Item**: Use `{{step_LOOP_NAME['item']}}` to access the current object in the loop.

## 3. Code Node (`CODE`)
- **Structure**: Requires `sourceCode` with `code` (string) and `packageJson` (string).
- **Execution**: The exported function must be `export const code = async (inputs) => { ... }`.
