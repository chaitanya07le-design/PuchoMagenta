# Pucho Workflow JSON Template

> ⚠️ **CRITICAL:** Every workflow JSON you generate MUST follow THIS EXACT STRUCTURE. Do NOT invent your own format with "nodes" and "edges". Pucho uses a NESTED structure where each action contains its `nextAction` inside it.

## Complete Base Template — Copy This EXACTLY

```json
{
  "created": "1777355490604",
  "updated": "1777355490604",
  "name": "Workflow Name",
  "description": "What this workflow does",
  "tags": [],
  "pieces": [
    "@puchoaistudio/tool-webhook",
    "@puchoaistudio/tool-llm-ai"
  ],
  "template": {
    "displayName": "Workflow Name",
    "trigger": {
      "name": "trigger",
      "valid": true,
      "displayName": "Catch Webhook",
      "type": "PIECE_TRIGGER",
      "settings": {
        "pieceName": "@puchoaistudio/tool-webhook",
        "pieceVersion": "^2.0.4",
        "triggerName": "catch_webhook",
        "input": { "authType": "none", "authFields": {} },
        "propertySettings": {
          "authType": { "type": "MANUAL" },
          "authFields": { "type": "MANUAL", "schema": {} },
          "liveMarkdown": { "type": "MANUAL" },
          "syncMarkdown": { "type": "MANUAL" },
          "testMarkdown": { "type": "MANUAL" }
        },
        "sampleData": {}
      },
      "nextAction": {
        "name": "step_1",
        "skip": false,
        "type": "PIECE",
        "valid": false,
        "displayName": "Ask LLM",
        "settings": {
          "pieceName": "@puchoaistudio/tool-llm-ai",
          "actionName": "askLlm",
          "pieceVersion": "^2.0.11",
          "input": {
            "model": "{\"modelValue\":\"openai/gpt-5-mini\",\"providerName\":\"OpenRouter\"}",
            "query": "Your prompt here: {{trigger['body']['message']}}",
            "temperature": 0.7,
            "puchoModelKey": "openai/gpt-5-mini",
            "puchoProviderName": "OpenRouter"
          },
          "propertySettings": {
            "model": { "type": "MANUAL" },
            "query": { "type": "MANUAL" },
            "maxTokens": { "type": "MANUAL" },
            "temperature": { "type": "MANUAL" },
            "maxTokensNote": { "type": "MANUAL" },
            "puchoModelKey": { "type": "MANUAL" },
            "puchoProviderName": { "type": "MANUAL" }
          },
          "sampleData": {},
          "errorHandlingOptions": {
            "retryOnFailure": { "value": false },
            "continueOnFailure": { "value": false }
          }
        },
        "nextAction": null
      }
    },
    "valid": false,
    "agentIds": [],
    "connectionIds": [],
    "schemaVersion": "7"
  },
  "blogUrl": ""
}
```

## ⛔ STRUCTURE RULES — READ CAREFULLY

1. **NESTED, NOT FLAT:** Actions are NESTED inside each other via `nextAction`. There are NO "nodes" arrays, NO "edges" arrays. Each step contains the next step inside it.

2. **Correct nesting pattern:**
```
trigger → nextAction: step_1 → nextAction: step_2 → nextAction: step_3 → nextAction: null
```

3. **WRONG (DO NOT DO THIS):**
```json
"nodes": [{ "id": "step1" }, { "id": "step2" }],
"edges": [{ "from": "step1", "to": "step2" }]
```

4. **`pieces` array:** Must list EVERY package used in the workflow. If you use `tool-gmail` AND `tool-google-sheets`, BOTH must be in the `pieces` array.

5. **`pieceVersion`:** Always use caret `^` — e.g., `"^2.0.0"`. NEVER use tilde `~`.

6. **`connectionIds`:** Always `[]` empty array. User connects after import.

7. **`auth` in input:** Always `""` empty string. NEVER hardcode connection IDs.

8. **`schemaVersion`:** Always `"7"`.

9. **Step naming:** Trigger is always `"name": "trigger"`. Actions are `step_1`, `step_2`, `step_3`, etc.

10. **Last action:** Must have `"nextAction": null` to end the chain.
