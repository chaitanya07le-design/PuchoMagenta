# Pucho Property Settings - Complete Reference Per Tool

This file provides the EXACT `propertySettings` block required for each high-frequency tool. Copy these directly into your workflow JSON.

## 1. Webhook Trigger
```json
"propertySettings": {
  "authType": { "type": "MANUAL" },
  "authFields": { "type": "MANUAL", "schema": {} }
}
```

## 2. Schedule Trigger
```json
"propertySettings": {
  "timezone": { "type": "MANUAL" },
  "hour_of_the_day": { "type": "MANUAL" },
  "run_on_weekends": { "type": "MANUAL" }
}
```

## 3. LLM AI (`askLlm`)
```json
"propertySettings": {
  "model": { "type": "MANUAL" },
  "query": { "type": "MANUAL" },
  "temperature": { "type": "MANUAL" },
  "maxTokens": { "type": "MANUAL" }
}
```

## 4. Image AI (`generateImage`)
```json
"propertySettings": {
  "model": { "type": "MANUAL" },
  "query": { "type": "MANUAL" },
  "aspect_ratio": { "type": "MANUAL" },
  "puchoModelKey": { "type": "MANUAL" },
  "puchoProviderName": { "type": "MANUAL" }
}
```

## 5. OCR Analytics (`askImage`)
```json
"propertySettings": {
  "model": { "type": "MANUAL" },
  "query": { "type": "MANUAL" },
  "url": { "type": "MANUAL" },
  "puchoModelKey": { "type": "MANUAL" },
  "puchoProviderName": { "type": "MANUAL" }
}
```

## 6. HTTP Request (`send_request`)
```json
"propertySettings": {
  "url": { "type": "MANUAL" },
  "method": { "type": "MANUAL" },
  "headers": { "type": "MANUAL", "schema": {} },
  "queryParams": { "type": "MANUAL", "schema": {} },
  "body": { "type": "MANUAL", "schema": {} },
  "body_type": { "type": "MANUAL" },
  "authType": { "type": "MANUAL" },
  "authFields": { "type": "MANUAL", "schema": {} },
  "timeout": { "type": "MANUAL" },
  "stopFlow": { "type": "MANUAL" },
  "failureMode": { "type": "MANUAL" },
  "use_proxy": { "type": "MANUAL" },
  "proxy_settings": { "type": "MANUAL", "schema": {} },
  "response_is_binary": { "type": "MANUAL" }
}
```

## 7. Gmail (`send_email`)
```json
"propertySettings": {
  "auth": { "type": "MANUAL" },
  "receiver": { "type": "MANUAL" },
  "subject": { "type": "MANUAL" },
  "body": { "type": "MANUAL" },
  "body_type": { "type": "MANUAL" },
  "cc": { "type": "MANUAL" },
  "bcc": { "type": "MANUAL" },
  "reply_to": { "type": "MANUAL" },
  "from": { "type": "MANUAL" },
  "sender_name": { "type": "MANUAL" },
  "attachment": { "type": "MANUAL" },
  "attachment_name": { "type": "MANUAL" },
  "draft": { "type": "MANUAL" }
}
```

## 8. Google Sheets (`insert_row`)
```json
"propertySettings": {
  "auth": { "type": "MANUAL" },
  "spreadsheetId": { "type": "MANUAL" },
  "sheetId": { "type": "MANUAL" },
  "values": { "type": "MANUAL", "schema": {} },
  "first_row_headers": { "type": "MANUAL" },
  "includeTeamDrives": { "type": "MANUAL" },
  "as_string": { "type": "MANUAL" }
}
```

## 9. Google Sheets (`update_row`)
```json
"propertySettings": {
  "auth": { "type": "MANUAL" },
  "spreadsheetId": { "type": "MANUAL" },
  "sheetId": { "type": "MANUAL" },
  "row_id": { "type": "MANUAL" },
  "values": { "type": "MANUAL", "schema": {} },
  "first_row_headers": { "type": "MANUAL" },
  "includeTeamDrives": { "type": "MANUAL" }
}
```

## 10. Google Sheets (`get_all_rows`)
```json
"propertySettings": {
  "auth": { "type": "MANUAL" },
  "spreadsheetId": { "type": "MANUAL" },
  "sheetId": { "type": "MANUAL" },
  "memKey": { "type": "MANUAL" },
  "startRow": { "type": "MANUAL" },
  "groupSize": { "type": "MANUAL" },
  "markdown": { "type": "MANUAL" },
  "includeTeamDrives": { "type": "MANUAL" }
}
```

## 11. Telegram Bot (`send_text_message`)
```json
"propertySettings": {
  "auth": { "type": "MANUAL" },
  "chat_id": { "type": "MANUAL" },
  "message": { "type": "MANUAL" },
  "format": { "type": "MANUAL" },
  "web_page_preview": { "type": "MANUAL" }
}
```

## 12. Telegram Bot Trigger (`new_telegram_message`)
```json
"propertySettings": {
  "auth": { "type": "MANUAL" }
}
```

## 13. Store (`put`)
```json
"propertySettings": {
  "key": { "type": "MANUAL" },
  "value": { "type": "MANUAL" },
  "store_scope": { "type": "MANUAL" }
}
```

## 14. Store (`get`)
```json
"propertySettings": {
  "key": { "type": "MANUAL" },
  "store_scope": { "type": "MANUAL" },
  "defaultValue": { "type": "MANUAL" }
}
```

## 15. Store (`append`)
```json
"propertySettings": {
  "key": { "type": "MANUAL" },
  "value": { "type": "MANUAL" },
  "separator": { "type": "MANUAL" },
  "store_scope": { "type": "MANUAL" }
}
```

## 16. Microsoft OneDrive (`list_files`)
```json
"propertySettings": {
  "auth": { "type": "MANUAL" },
  "folder": { "type": "MANUAL" }
}
```

## 17. Slack (`send_message`)
```json
"propertySettings": {
  "auth": { "type": "MANUAL" },
  "channel": { "type": "MANUAL" },
  "text": { "type": "MANUAL" }
}
```

## 18. WhatsApp (`send_text_message`)
```json
"propertySettings": {
  "auth": { "type": "MANUAL" },
  "receiver": { "type": "MANUAL" },
  "message": { "type": "MANUAL" }
}
```
