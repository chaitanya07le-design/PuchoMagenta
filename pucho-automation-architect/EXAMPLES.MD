# Pucho Workflow Examples

> **These are COMPLETE, IMPORTABLE workflows.** Copy the structure exactly. Refer to `TRIGGERS.MD` for all available propertySettings per tool.

## Example 1: Webhook → Ask LLM → Send Gmail → Insert Row (Complete Flow)

```json
{
  "created": "1777355490604",
  "updated": "1777355490604",
  "name": "Lead Processor",
  "description": "Receives lead via webhook, generates AI response, emails customer, logs to sheet",
  "tags": [],
  "pieces": [
    "@puchoaistudio/tool-webhook",
    "@puchoaistudio/tool-llm-ai",
    "@puchoaistudio/tool-gmail",
    "@puchoaistudio/tool-google-sheets"
  ],
  "template": {
    "displayName": "Lead Processor",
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
            "query": "You are a sales assistant. Generate a professional quotation response for this lead:\n\nName: {{trigger['body']['name']}}\nRequirement: {{trigger['body']['requirement']}}\nBudget: {{trigger['body']['budget']}}",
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
        "nextAction": {
          "name": "step_2",
          "skip": false,
          "type": "PIECE",
          "valid": false,
          "displayName": "Send Email",
          "settings": {
            "pieceName": "@puchoaistudio/tool-gmail",
            "actionName": "send_email",
            "pieceVersion": "^2.0.1",
            "input": {
              "auth": "",
              "receiver": ["{{trigger['body']['email']}}"],
              "subject": "Your Quotation from Our Company",
              "body": "{{step_1}}",
              "body_type": "plain_text",
              "cc": [],
              "bcc": [],
              "draft": false,
              "reply_to": []
            },
            "propertySettings": {
              "cc": { "type": "MANUAL" },
              "bcc": { "type": "MANUAL" },
              "auth": { "type": "MANUAL" },
              "body": { "type": "MANUAL" },
              "from": { "type": "MANUAL" },
              "draft": { "type": "MANUAL" },
              "subject": { "type": "MANUAL" },
              "receiver": { "type": "MANUAL" },
              "reply_to": { "type": "MANUAL" },
              "body_type": { "type": "MANUAL" },
              "attachment": { "type": "MANUAL" },
              "in_reply_to": { "type": "MANUAL" },
              "sender_name": { "type": "MANUAL" },
              "attachment_name": { "type": "MANUAL" }
            },
            "sampleData": {},
            "errorHandlingOptions": {
              "retryOnFailure": { "value": false },
              "continueOnFailure": { "value": false }
            }
          },
          "nextAction": {
            "name": "step_3",
            "skip": false,
            "type": "PIECE",
            "valid": false,
            "displayName": "Insert Row",
            "settings": {
              "pieceName": "@puchoaistudio/tool-google-sheets",
              "actionName": "insert_row",
              "pieceVersion": "^2.0.0",
              "input": {
                "auth": "",
                "values": {
                  "0": "{{trigger['body']['name']}}",
                  "1": "{{trigger['body']['email']}}",
                  "2": "{{trigger['body']['budget']}}",
                  "3": "{{step_1}}"
                },
                "sheetId": 0,
                "as_string": false,
                "spreadsheetId": "",
                "first_row_headers": true,
                "includeTeamDrives": false
              },
              "propertySettings": {
                "auth": { "type": "MANUAL" },
                "values": { "type": "MANUAL", "schema": {} },
                "sheetId": { "type": "MANUAL" },
                "as_string": { "type": "MANUAL" },
                "spreadsheetId": { "type": "MANUAL" },
                "first_row_headers": { "type": "MANUAL" },
                "includeTeamDrives": { "type": "MANUAL" }
              },
              "sampleData": {},
              "errorHandlingOptions": {
                "retryOnFailure": { "value": false },
                "continueOnFailure": { "value": false }
              }
            },
            "nextAction": null
          }
        }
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

## Example 2: Router Pattern (Branching Logic)

```json
{
  "name": "step_2",
  "type": "ROUTER",
  "displayName": "Route by Amount",
  "valid": true,
  "skip": false,
  "settings": {
    "branches": [
      {
        "branchName": "High Value",
        "branchType": "CONDITION",
        "conditions": [[
          {
            "operator": "NUMBER_GREATER_THAN_OR_EQUAL",
            "firstValue": "{{trigger['body']['amount']}}",
            "secondValue": "50000",
            "caseSensitive": false
          }
        ]]
      },
      {
        "branchName": "Normal",
        "branchType": "FALLBACK"
      }
    ],
    "executionType": "EXECUTE_FIRST_MATCH",
    "sampleData": {}
  },
  "children": [
    {
      "name": "step_3",
      "type": "PIECE",
      "displayName": "Notify Manager",
      "valid": false,
      "skip": false,
      "settings": { "...": "High value chain action" },
      "nextAction": null
    },
    null
  ],
  "nextAction": null
}
```

## Example 3: Loop Pattern

```json
{
  "name": "step_5",
  "type": "LOOP_ON_ITEMS",
  "displayName": "Loop on Items",
  "valid": true,
  "skip": false,
  "settings": {
    "items": "{{step_4}}",
    "sampleData": {}
  },
  "firstLoopAction": {
    "name": "step_6",
    "type": "PIECE",
    "displayName": "Process Item",
    "valid": false,
    "skip": false,
    "settings": {
      "pieceName": "@puchoaistudio/tool-llm-ai",
      "actionName": "askLlm",
      "pieceVersion": "^2.0.11",
      "input": {
        "model": "{\"modelValue\":\"openai/gpt-5-mini\",\"providerName\":\"OpenRouter\"}",
        "query": "Analyze: {{step_5['item']}}",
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
  },
  "nextAction": null
}
```

## Example 4: Schedule Trigger (Every Day at 6 PM)

```json
"trigger": {
  "name": "trigger",
  "valid": true,
  "displayName": "Every Day",
  "type": "PIECE_TRIGGER",
  "settings": {
    "pieceName": "@puchoaistudio/tool-schedule",
    "pieceVersion": "^2.0.0",
    "triggerName": "every_day",
    "input": {
      "timezone": "Asia/Kolkata",
      "hour_of_the_day": 18,
      "run_on_weekends": false
    },
    "propertySettings": {
      "timezone": { "type": "MANUAL" },
      "hour_of_the_day": { "type": "MANUAL" },
      "run_on_weekends": { "type": "MANUAL" }
    },
    "sampleData": {}
  },
  "nextAction": { "...": "first action step" }
}
```
