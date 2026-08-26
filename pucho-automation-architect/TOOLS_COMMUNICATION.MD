# Communication Tools — Complete Reference

Email, messaging, chat, and notification tools including Gmail, Telegram, WhatsApp, Slack, Discord, Microsoft Teams, Twilio, and more.

| Stat | Count |
|------|-------|
| Tools | 16 |
| Actions | 163 |
| Triggers | 72 |
| Total Parameters | 849 |

---

## Table of Contents

1. **Crisp** (v2.0.0) — 7 actions, 2 triggers
2. **Discord** (v2.0.0) — 16 actions, 2 triggers
3. **Gmail** (v2.0.1) — 13 actions, 6 triggers
4. **IMAP** (v2.0.0) — 0 actions, 1 triggers
5. **Intercom** (v2.0.0) — 21 actions, 20 triggers
6. **Mailchimp** (v2.0.0) — 14 actions, 9 triggers
7. **Microsoft Outlook** (v2.0.2) — 17 actions, 6 triggers
8. **Microsoft Teams** (v2.0.0) — 11 actions, 4 triggers
9. **SMTP** (v2.0.0) — 1 actions, 0 triggers
10. **SendGrid** (v2.0.0) — 3 actions, 0 triggers
11. **Slack** (v2.0.3) — 35 actions, 16 triggers
12. **Telegram Bot** (v2.0.0) — 5 actions, 1 triggers
13. **Twilio** (v2.0.0) — 3 actions, 1 triggers
14. **WhatsApp Business** (v2.0.11) — 4 actions, 0 triggers
15. **Zoho Mail** (v2.0.2) — 10 actions, 3 triggers
16. **seven** (v2.0.0) — 3 actions, 1 triggers

---

## Crisp (v2.0.0)

- **Package:** `@puchoaistudio/tool-crisp`
- **Version:** `2.0.0`
- **Categories:** CUSTOMER_SUPPORT
- **Description:** Improve customer support with Crisp. Manage conversations, update contacts, add notes, and track new user interactions.

**Authentication:** `CUSTOM_AUTH` (Required: True)

### Actions (7)

#### 1. `add_note` — Add Note to Conversation

> Adds an internal note to a conversation.

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `websiteId` | Website ID | `SHORT_TEXT` | True | You can obtain website ID by navigating to Settings -> Workspace Settings -> Setup & Integrations. |
| 2 | `sessionId` | Conversation ID (session_id) | `SHORT_TEXT` | True | You can obtain session from URL address bar.It starts with 'session_'. |
| 3 | `content` | Note Content | `LONG_TEXT` | True | — |

**propertySettings for `add_note`:**
```json
"propertySettings": {
  "websiteId": { "type": "MANUAL" },
  "sessionId": { "type": "MANUAL" },
  "content": { "type": "MANUAL" }
}
```

#### 2. `create_conversation` — Create Conversation

> Creates a new conversation.

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `websiteId` | Website ID | `SHORT_TEXT` | True | You can obtain website ID by navigating to Settings -> Workspace Settings -> Setup & Integrations. |
| 2 | `email` | Customer Email | `SHORT_TEXT` | True | — |
| 3 | `username` | Customer Username | `SHORT_TEXT` | True | — |
| 4 | `messageFrom` | Message From | `STATIC_DROPDOWN` | True | — |
| 5 | `message` | Message | `LONG_TEXT` | True | — |

**propertySettings for `create_conversation`:**
```json
"propertySettings": {
  "websiteId": { "type": "MANUAL" },
  "email": { "type": "MANUAL" },
  "username": { "type": "MANUAL" },
  "messageFrom": { "type": "MANUAL" },
  "message": { "type": "MANUAL" }
}
```

#### 3. `create_update_contact` — Create/Update Contact

> Creates a new contact or updates an existing contact.

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `websiteId` | Website ID | `SHORT_TEXT` | True | You can obtain website ID by navigating to Settings -> Workspace Settings -> Setup & Integrations. |
| 2 | `email` | Email | `SHORT_TEXT` | True | — |
| 3 | `name` | Name | `SHORT_TEXT` | True | — |
| 4 | `phone` | Phone Number | `SHORT_TEXT` | False | — |
| 5 | `address` | Address | `LONG_TEXT` | False | — |
| 6 | `company` | Company | `SHORT_TEXT` | False | — |
| 7 | `website` | Contact Website | `SHORT_TEXT` | False | — |
| 8 | `notepad` | Notepad | `LONG_TEXT` | False | — |

**propertySettings for `create_update_contact`:**
```json
"propertySettings": {
  "websiteId": { "type": "MANUAL" },
  "email": { "type": "MANUAL" },
  "name": { "type": "MANUAL" },
  "phone": { "type": "MANUAL" },
  "address": { "type": "MANUAL" },
  "company": { "type": "MANUAL" },
  "website": { "type": "MANUAL" },
  "notepad": { "type": "MANUAL" }
}
```

#### 4. `change_state` — Change Conversation State

> Updates the state of a conversation.

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `websiteId` | Website ID | `SHORT_TEXT` | True | You can obtain website ID by navigating to Settings -> Workspace Settings -> Setup & Integrations. |
| 2 | `sessionId` | Conversation ID (session_id) | `SHORT_TEXT` | True | You can obtain session from URL address bar.It starts with 'session_'. |
| 3 | `state` | State | `STATIC_DROPDOWN` | True | — |

**propertySettings for `change_state`:**
```json
"propertySettings": {
  "websiteId": { "type": "MANUAL" },
  "sessionId": { "type": "MANUAL" },
  "state": { "type": "MANUAL" }
}
```

#### 5. `find_conversation` — Find Conversation

> Searches for conversations matching the specified criteria.

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `websiteId` | Website ID | `SHORT_TEXT` | True | You can obtain website ID by navigating to Settings -> Workspace Settings -> Setup & Integrations. |
| 2 | `searchQuery` | Search Query | `SHORT_TEXT` | True | — |

**propertySettings for `find_conversation`:**
```json
"propertySettings": {
  "websiteId": { "type": "MANUAL" },
  "searchQuery": { "type": "MANUAL" }
}
```

#### 6. `find_user_profile` — Find User Profile

> Finds a user profile by email address.

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `websiteId` | Website ID | `SHORT_TEXT` | True | You can obtain website ID by navigating to Settings -> Workspace Settings -> Setup & Integrations. |
| 2 | `email` | Email Address | `SHORT_TEXT` | True | The email address of the user to find. |

**propertySettings for `find_user_profile`:**
```json
"propertySettings": {
  "websiteId": { "type": "MANUAL" },
  "email": { "type": "MANUAL" }
}
```

#### 7. `custom_api_call` — Custom API Call

> Make a custom API call to a specific endpoint

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `url` |  | `DYNAMIC` | True | — |
| 2 | `method` | Method | `STATIC_DROPDOWN` | True | — |
| 3 | `headers` | Headers | `OBJECT` | True | Authorization headers are injected automatically from your connection. |
| 4 | `queryParams` | Query Parameters | `OBJECT` | True | — |
| 5 | `body` | Body | `JSON` | False | — |
| 6 | `response_is_binary` | Response is Binary ? | `CHECKBOX` | False | Enable for files like PDFs, images, etc.. |
| 7 | `failsafe` | No Error on Failure | `CHECKBOX` | False | — |
| 8 | `timeout` | Timeout (in seconds) | `NUMBER` | False | — |

**propertySettings for `custom_api_call`:**
```json
"propertySettings": {
  "url": { "type": "MANUAL", "schema": {} },
  "method": { "type": "MANUAL" },
  "headers": { "type": "MANUAL", "schema": {} },
  "queryParams": { "type": "MANUAL", "schema": {} },
  "body": { "type": "MANUAL", "schema": {} },
  "response_is_binary": { "type": "MANUAL" },
  "failsafe": { "type": "MANUAL" },
  "timeout": { "type": "MANUAL" }
}
```

### Triggers (2)

#### 1. 🔔 `new_contact` — New Contact Created

- **Trigger Type:** `POLLING`
- **Description:** Triggers when a new contact is added.

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `websiteId` | Website ID | `SHORT_TEXT` | True | You can obtain website ID by navigating to Settings -> Workspace Settings -> Setup & Integrations. |

#### 2. 🔔 `new_conversation` — New Conversation Created

- **Trigger Type:** `POLLING`
- **Description:** Triggers when a new conversation is started.

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `websiteId` | Website ID | `SHORT_TEXT` | True | You can obtain website ID by navigating to Settings -> Workspace Settings -> Setup & Integrations. |

---

## Discord (v2.0.0)

- **Package:** `@puchoaistudio/tool-discord`
- **Version:** `2.0.0`
- **Categories:** COMMUNICATION
- **Description:** Instant messaging and VoIP social platform

**Authentication:** `SECRET_TEXT` (Required: True)

### Actions (16)

#### 1. `sendMessageWithBot` — Send Message with Bot

> Send messages via bot to any channel or thread you want, with an optional file attachment.

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `channel_id` | Channel | `DROPDOWN` | True | List of channels |
| 2 | `message` | Message | `LONG_TEXT` | False | Message content to send. |
| 3 | `files` | Attachments | `ARRAY` | False | — |

**propertySettings for `sendMessageWithBot`:**
```json
"propertySettings": {
  "channel_id": { "type": "MANUAL" },
  "message": { "type": "MANUAL" },
  "files": { "type": "MANUAL" }
}
```

#### 2. `send_message_webhook` — Send Message Webhook

> Send a discord message via webhook

- **Requires Auth:** False

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `webhook_url` | Webhook URL | `SHORT_TEXT` | True | — |
| 2 | `username` | Name | `SHORT_TEXT` | False | — |
| 3 | `content` | Message | `LONG_TEXT` | True | — |
| 4 | `avatar_url` | Avatar URL | `SHORT_TEXT` | False | The avatar url for webhook |
| 5 | `embeds` | embeds | `JSON` | False | Embeds to send along with the message |
| 6 | `tts` | Text to speech | `CHECKBOX` | False | Robot reads the message |

**propertySettings for `send_message_webhook`:**
```json
"propertySettings": {
  "webhook_url": { "type": "MANUAL" },
  "username": { "type": "MANUAL" },
  "content": { "type": "MANUAL" },
  "avatar_url": { "type": "MANUAL" },
  "embeds": { "type": "MANUAL" },
  "tts": { "type": "MANUAL" }
}
```

#### 3. `request_approval_message` — Request Approval in a Channel

> send a message to a channel asking for approval and wait for a response

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `content` | Message | `LONG_TEXT` | True | The message you want to send |
| 2 | `channel` | Channel | `DROPDOWN` | True | List of channels |

**propertySettings for `request_approval_message`:**
```json
"propertySettings": {
  "content": { "type": "MANUAL" },
  "channel": { "type": "MANUAL" }
}
```

#### 4. `add_role_to_member` — Add role to member

> Add Guild Member Role

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `guild_id` | Guilds | `DROPDOWN` | True | List of guilds |
| 2 | `user_id` | User ID | `SHORT_TEXT` | True | The user id of the member |
| 3 | `role_id` | Roles | `DROPDOWN` | True | List of roles |

**propertySettings for `add_role_to_member`:**
```json
"propertySettings": {
  "guild_id": { "type": "MANUAL" },
  "user_id": { "type": "MANUAL" },
  "role_id": { "type": "MANUAL" }
}
```

#### 5. `remove_role_from_member` — Remove role from member

> Remove Guild Member Role

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `guild_id` | Guilds | `DROPDOWN` | True | List of guilds |
| 2 | `user_id` | User ID | `SHORT_TEXT` | True | The user id of the member |
| 3 | `role_id` | Roles | `DROPDOWN` | True | List of roles |

**propertySettings for `remove_role_from_member`:**
```json
"propertySettings": {
  "guild_id": { "type": "MANUAL" },
  "user_id": { "type": "MANUAL" },
  "role_id": { "type": "MANUAL" }
}
```

#### 6. `remove_member_from_guild` — Remove member from guild

> Remove Guild Member

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `guild_id` | Guilds | `DROPDOWN` | True | List of guilds |
| 2 | `user_id` | User ID | `SHORT_TEXT` | True | The user id of the member |

**propertySettings for `remove_member_from_guild`:**
```json
"propertySettings": {
  "guild_id": { "type": "MANUAL" },
  "user_id": { "type": "MANUAL" }
}
```

#### 7. `list_guild_members` — List guild members

> List Guild Members

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `guild_id` | Guilds | `DROPDOWN` | True | List of guilds |
| 2 | `shortText` | Search | `SHORT_TEXT` | True | Search for a member |

**propertySettings for `list_guild_members`:**
```json
"propertySettings": {
  "guild_id": { "type": "MANUAL" },
  "shortText": { "type": "MANUAL" }
}
```

#### 8. `rename_channel` — Rename channel

> rename a channel

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `channel_id` | Channel | `DROPDOWN` | True | List of channels |
| 2 | `name` | Name | `SHORT_TEXT` | True | The new name of the channel |

**propertySettings for `rename_channel`:**
```json
"propertySettings": {
  "channel_id": { "type": "MANUAL" },
  "name": { "type": "MANUAL" }
}
```

#### 9. `create_channel` — Create channel

> create a channel

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `guild_id` | Guilds | `DROPDOWN` | True | List of guilds |
| 2 | `name` | Name | `SHORT_TEXT` | True | The name of the new channel |

**propertySettings for `create_channel`:**
```json
"propertySettings": {
  "guild_id": { "type": "MANUAL" },
  "name": { "type": "MANUAL" }
}
```

#### 10. `delete_channel` — Delete channel

> delete a channel

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `channel_id` | Channel | `DROPDOWN` | True | List of channels |

**propertySettings for `delete_channel`:**
```json
"propertySettings": {
  "channel_id": { "type": "MANUAL" }
}
```

#### 11. `find_channel` — Find channel

> find a channel by name

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `guild_id` | Guilds | `DROPDOWN` | True | List of guilds |
| 2 | `name` | Name | `SHORT_TEXT` | True | The name of the channel |

**propertySettings for `find_channel`:**
```json
"propertySettings": {
  "guild_id": { "type": "MANUAL" },
  "name": { "type": "MANUAL" }
}
```

#### 12. `remove_ban_from_user` — Remove ban from user

> Removes the guild ban from a user

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `guild_id` | Guilds | `DROPDOWN` | True | List of guilds |
| 2 | `user_id` | User ID | `SHORT_TEXT` | True | The ID of the user |
| 3 | `unban_reason` | Unban Reason | `SHORT_TEXT` | False | The reason for unbanning the user |

**propertySettings for `remove_ban_from_user`:**
```json
"propertySettings": {
  "guild_id": { "type": "MANUAL" },
  "user_id": { "type": "MANUAL" },
  "unban_reason": { "type": "MANUAL" }
}
```

#### 13. `createGuildRole` — Create guild role

> Creates a new role on the specified guild

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `guild_id` | Guilds | `DROPDOWN` | True | List of guilds |
| 2 | `role_name` | Role Name | `SHORT_TEXT` | True | The name of the role |
| 3 | `role_color` | Role Color | `SHORT_TEXT` | False | The RGB color of the role (may be better to set manually on the server) |
| 4 | `display_separated` | Display Separated | `CHECKBOX` | False | Whether the role should be displayed separately in the sidebar |
| 5 | `role_mentionable` | Mentionable | `CHECKBOX` | False | Whether the role can be mentioned by other users |
| 6 | `creation_reason` | Creation Reason | `SHORT_TEXT` | False | The reason for creating the role |

**propertySettings for `createGuildRole`:**
```json
"propertySettings": {
  "guild_id": { "type": "MANUAL" },
  "role_name": { "type": "MANUAL" },
  "role_color": { "type": "MANUAL" },
  "display_separated": { "type": "MANUAL" },
  "role_mentionable": { "type": "MANUAL" },
  "creation_reason": { "type": "MANUAL" }
}
```

#### 14. `deleteGuildRole` — Delete guild role

> Deletes the specified role from the specified guild

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `guild_id` | Guilds | `DROPDOWN` | True | List of guilds |
| 2 | `role_id` | Roles | `DROPDOWN` | True | List of roles |
| 3 | `deletion_reason` | Deletion reason | `SHORT_TEXT` | False | The reason for deleting the role |

**propertySettings for `deleteGuildRole`:**
```json
"propertySettings": {
  "guild_id": { "type": "MANUAL" },
  "role_id": { "type": "MANUAL" },
  "deletion_reason": { "type": "MANUAL" }
}
```

#### 15. `ban_guild_member` — Ban guild member

> Bans a guild member

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `guild_id` | Guilds | `DROPDOWN` | True | List of guilds |
| 2 | `user_id` | User ID | `SHORT_TEXT` | True | The user id of the member |
| 3 | `ban_reason` | Ban Reason | `SHORT_TEXT` | False | The reason for banning the member |

**propertySettings for `ban_guild_member`:**
```json
"propertySettings": {
  "guild_id": { "type": "MANUAL" },
  "user_id": { "type": "MANUAL" },
  "ban_reason": { "type": "MANUAL" }
}
```

#### 16. `custom_api_call` — Custom API Call

> Make a custom API call to a specific endpoint

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `url` |  | `DYNAMIC` | True | — |
| 2 | `method` | Method | `STATIC_DROPDOWN` | True | — |
| 3 | `headers` | Headers | `OBJECT` | True | Authorization headers are injected automatically from your connection. |
| 4 | `queryParams` | Query Parameters | `OBJECT` | True | — |
| 5 | `body` | Body | `JSON` | False | — |
| 6 | `response_is_binary` | Response is Binary ? | `CHECKBOX` | False | Enable for files like PDFs, images, etc.. |
| 7 | `failsafe` | No Error on Failure | `CHECKBOX` | False | — |
| 8 | `timeout` | Timeout (in seconds) | `NUMBER` | False | — |

**propertySettings for `custom_api_call`:**
```json
"propertySettings": {
  "url": { "type": "MANUAL", "schema": {} },
  "method": { "type": "MANUAL" },
  "headers": { "type": "MANUAL", "schema": {} },
  "queryParams": { "type": "MANUAL", "schema": {} },
  "body": { "type": "MANUAL", "schema": {} },
  "response_is_binary": { "type": "MANUAL" },
  "failsafe": { "type": "MANUAL" },
  "timeout": { "type": "MANUAL" }
}
```

### Triggers (2)

#### 1. 🔔 `new_message` — New message

- **Trigger Type:** `POLLING`
- **Description:** Triggers when a message is sent in a channel

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `limit` | Limit | `NUMBER` | False | The number of messages to fetch |
| 2 | `channel` | Channel | `DROPDOWN` | True | List of channels |

#### 2. 🔔 `new_member` — New Member

- **Trigger Type:** `POLLING`
- **Description:** Triggers when a new member joins a guild

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `limit` | Limit | `NUMBER` | False | The number of members to fetch (max 1000) |
| 2 | `guildId` | Guild ID | `SHORT_TEXT` | True | The ID of the Discord guild (server) |

---

## Gmail (v2.0.1)

- **Package:** `@puchoaistudio/tool-gmail`
- **Version:** `2.0.1`
- **Categories:** COMMUNICATION, BUSINESS_INTELLIGENCE
- **Description:** Email service by Google

**Authentication:** `OAUTH2` (Required: True)

**Scopes:** https://www.googleapis.com/auth/gmail.send, email, https://www.googleapis.com/auth/gmail.readonly, https://www.googleapis.com/auth/gmail.compose, https://www.googleapis.com/auth/gmail.modify

### Actions (13)

#### 1. `send_email` — Send Email

> Send an email through a Gmail account

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `receiver` | Receiver Email (To) | `ARRAY` | True | — |
| 2 | `cc` | CC Email | `ARRAY` | False | — |
| 3 | `bcc` | BCC Email | `ARRAY` | False | — |
| 4 | `subject` | Subject | `SHORT_TEXT` | True | — |
| 5 | `body_type` | Body Type | `STATIC_DROPDOWN` | True | — |
| 6 | `body` | Body | `SHORT_TEXT` | True | Body for the email you want to send |
| 7 | `reply_to` | Reply-To Email | `ARRAY` | False | Email address to set as the "Reply-To" header |
| 8 | `sender_name` | Sender Name | `SHORT_TEXT` | False | — |
| 9 | `from` | Sender Email | `SHORT_TEXT` | False | The address must be listed in your GMail account's settings |
| 10 | `attachment` | Attachment | `FILE` | False | File to attach to the email you want to send |
| 11 | `attachment_name` | Attachment Name | `SHORT_TEXT` | False | In case you want to change the name of the attachment |
| 12 | `in_reply_to` | In reply to | `SHORT_TEXT` | False | Reply to this Message-ID |
| 13 | `draft` | Create draft | `CHECKBOX` | False | Create draft without sending the actual email |

**propertySettings for `send_email`:**
```json
"propertySettings": {
  "receiver": { "type": "MANUAL" },
  "cc": { "type": "MANUAL" },
  "bcc": { "type": "MANUAL" },
  "subject": { "type": "MANUAL" },
  "body_type": { "type": "MANUAL" },
  "body": { "type": "MANUAL", "schema": {} },
  "reply_to": { "type": "MANUAL" },
  "sender_name": { "type": "MANUAL" },
  "from": { "type": "MANUAL" },
  "attachment": { "type": "MANUAL" },
  "attachment_name": { "type": "MANUAL" },
  "in_reply_to": { "type": "MANUAL" },
  "draft": { "type": "MANUAL" }
}
```

#### 2. `gmail_get_mail` — Get Email

> Get an email from your Gmail account via Id

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `message_id` | Message ID | `SHORT_TEXT` | True | The messageId of the mail to read |
| 2 | `format` | Format | `STATIC_DROPDOWN` | False | Format of the mail |

**propertySettings for `gmail_get_mail`:**
```json
"propertySettings": {
  "message_id": { "type": "MANUAL" },
  "format": { "type": "MANUAL" }
}
```

#### 3. `gmail_search_mail` — Find Email

> Find for an email in your Gmail account

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `subject` | Email subject | `SHORT_TEXT` | False | The email subject |
| 2 | `from` | Email sender | `SHORT_TEXT` | False | Optional filteration, leave empty to filter based on the email sender |
| 3 | `to` | Email recipient | `SHORT_TEXT` | False | Optional filteration, leave empty to filter based on the email recipient |
| 4 | `label` | Label | `DROPDOWN` | False | Optional filteration, leave unselected to filter based on the email label |
| 5 | `category` | Category | `STATIC_DROPDOWN` | False | Optional filteration, leave unselected to filter based on the email category |

**propertySettings for `gmail_search_mail`:**
```json
"propertySettings": {
  "subject": { "type": "MANUAL" },
  "from": { "type": "MANUAL" },
  "to": { "type": "MANUAL" },
  "label": { "type": "MANUAL" },
  "category": { "type": "MANUAL" }
}
```

#### 4. `gmail_get_thread` — Get Thread

> Get a thread from your Gmail account via Id

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `thread_id` | Thread ID | `SHORT_TEXT` | True | The thread Id of the mail to read |
| 2 | `format` | Format | `STATIC_DROPDOWN` | False | Format of the mail |

**propertySettings for `gmail_get_thread`:**
```json
"propertySettings": {
  "thread_id": { "type": "MANUAL" },
  "format": { "type": "MANUAL" }
}
```

#### 5. `create_draft` — Create Draft

> Create a draft email in Gmail

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `receiver` | Receiver Email (To) | `ARRAY` | True | — |
| 2 | `cc` | CC Email | `ARRAY` | False | — |
| 3 | `bcc` | BCC Email | `ARRAY` | False | — |
| 4 | `subject` | Subject | `SHORT_TEXT` | True | — |
| 5 | `body_type` | Body Type | `STATIC_DROPDOWN` | True | — |
| 6 | `body` | Body | `SHORT_TEXT` | True | Body for the email you want to draft |
| 7 | `reply_to` | Reply-To Email | `ARRAY` | False | Email address to set as the "Reply-To" header |
| 8 | `sender_name` | Sender Name | `SHORT_TEXT` | False | — |
| 9 | `from` | Sender Email | `SHORT_TEXT` | False | The address must be listed in your GMail account's settings |
| 10 | `attachment` | Attachment | `FILE` | False | File to attach to the draft email |
| 11 | `attachment_name` | Attachment Name | `SHORT_TEXT` | False | In case you want to change the name of the attachment |
| 12 | `in_reply_to` | In reply to | `SHORT_TEXT` | False | Reply to this Message-ID |

**propertySettings for `create_draft`:**
```json
"propertySettings": {
  "receiver": { "type": "MANUAL" },
  "cc": { "type": "MANUAL" },
  "bcc": { "type": "MANUAL" },
  "subject": { "type": "MANUAL" },
  "body_type": { "type": "MANUAL" },
  "body": { "type": "MANUAL", "schema": {} },
  "reply_to": { "type": "MANUAL" },
  "sender_name": { "type": "MANUAL" },
  "from": { "type": "MANUAL" },
  "attachment": { "type": "MANUAL" },
  "attachment_name": { "type": "MANUAL" },
  "in_reply_to": { "type": "MANUAL" }
}
```

#### 6. `add_label_to_email` — Add Label to Email

> Add a Gmail label to an email by message ID

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `message_id` | Thread ID | `SHORT_TEXT` | True | The ID of the Gmail message to apply the label to |
| 2 | `label` | Label | `DROPDOWN` | True | Select a Gmail label to apply |

**propertySettings for `add_label_to_email`:**
```json
"propertySettings": {
  "message_id": { "type": "MANUAL" },
  "label": { "type": "MANUAL" }
}
```

#### 7. `reply_to_email` — Reply to Email

> Reply to an email in Gmail

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `thread_id` | Thread | `SHORT_TEXT` | True | The threadId of the email thread to reply to |
| 2 | `to` | To | `SHORT_TEXT` | False | Recipient email address (optional, auto-filled for reply) |
| 3 | `cc` | Cc | `ARRAY` | False | — |
| 4 | `bcc` | Bcc | `ARRAY` | False | — |
| 5 | `body_type` | Body Type | `STATIC_DROPDOWN` | True | — |
| 6 | `body` | Body | `SHORT_TEXT` | True | Body for the reply email |
| 7 | `add_signature` | Add signature (default) | `CHECKBOX` | False | — |
| 8 | `label` | Label or mailbox | `DROPDOWN` | False | Select a Gmail label to apply to the sent message |
| 9 | `attachment` | Attachments | `FILE` | False | File to attach to the reply email |
| 10 | `attachment_name` | Attachment Name | `SHORT_TEXT` | False | In case you want to change the name of the attachment |

**propertySettings for `reply_to_email`:**
```json
"propertySettings": {
  "thread_id": { "type": "MANUAL" },
  "to": { "type": "MANUAL" },
  "cc": { "type": "MANUAL" },
  "bcc": { "type": "MANUAL" },
  "body_type": { "type": "MANUAL" },
  "body": { "type": "MANUAL", "schema": {} },
  "add_signature": { "type": "MANUAL" },
  "label": { "type": "MANUAL" },
  "attachment": { "type": "MANUAL" },
  "attachment_name": { "type": "MANUAL" }
}
```

#### 8. `create_draft_reply` — Create Draft Reply

> Create a draft reply to an email in Gmail

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `message_id` | Message ID | `SHORT_TEXT` | True | The messageId of the email to reply to |
| 2 | `subject` | Subject | `SHORT_TEXT` | False | — |
| 3 | `body_type` | Body Type | `STATIC_DROPDOWN` | True | — |
| 4 | `body` | Body | `SHORT_TEXT` | True | Body for the draft reply email |
| 5 | `cc` | CC Email | `ARRAY` | False | — |
| 6 | `bcc` | BCC Email | `ARRAY` | False | — |
| 7 | `attachment` | Attachment | `FILE` | False | File to attach to the draft reply email |
| 8 | `attachment_name` | Attachment Name | `SHORT_TEXT` | False | In case you want to change the name of the attachment |

**propertySettings for `create_draft_reply`:**
```json
"propertySettings": {
  "message_id": { "type": "MANUAL" },
  "subject": { "type": "MANUAL" },
  "body_type": { "type": "MANUAL" },
  "body": { "type": "MANUAL", "schema": {} },
  "cc": { "type": "MANUAL" },
  "bcc": { "type": "MANUAL" },
  "attachment": { "type": "MANUAL" },
  "attachment_name": { "type": "MANUAL" }
}
```

#### 9. `create_label` — Create Label

> Create a label in Gmail

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `label_name` | Label Name | `SHORT_TEXT` | True | The name of the label to create |
| 2 | `label_color` | Label Color (hex) | `SHORT_TEXT` | False | Optional hex color for the label (e.g., #FF0000) |

**propertySettings for `create_label`:**
```json
"propertySettings": {
  "label_name": { "type": "MANUAL" },
  "label_color": { "type": "MANUAL" }
}
```

#### 10. `remove_label_from_email` — Remove Label From Email

> Remove a label from an email in Gmail

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `message_id` | Thread ID | `SHORT_TEXT` | True | The messageId of the email to remove the label from |
| 2 | `label` | Label | `DROPDOWN` | True | Select a Gmail label to remove |

**propertySettings for `remove_label_from_email`:**
```json
"propertySettings": {
  "message_id": { "type": "MANUAL" },
  "label": { "type": "MANUAL" }
}
```

#### 11. `remove_label_from_thread` — Remove Label From Thread

> Remove a label from a thread in Gmail

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `thread_id` | Thread ID | `SHORT_TEXT` | True | The threadId of the thread to remove the label from |
| 2 | `label` | Label | `DROPDOWN` | True | Select a Gmail label to remove |

**propertySettings for `remove_label_from_thread`:**
```json
"propertySettings": {
  "thread_id": { "type": "MANUAL" },
  "label": { "type": "MANUAL" }
}
```

#### 12. `gmail_find_email` — Find Email

> Find an email in your Gmail account

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `subject` | Email subject | `SHORT_TEXT` | False | The email subject |
| 2 | `from` | Email sender | `SHORT_TEXT` | False | Optional filteration, leave empty to filter based on the email sender |
| 3 | `to` | Email recipient | `SHORT_TEXT` | False | Optional filteration, leave empty to filter based on the email recipient |
| 4 | `label` | Label | `DROPDOWN` | False | Optional filteration, leave unselected to filter based on the email label |
| 5 | `category` | Category | `STATIC_DROPDOWN` | False | Optional filteration, leave unselected to filter based on the email category |

**propertySettings for `gmail_find_email`:**
```json
"propertySettings": {
  "subject": { "type": "MANUAL" },
  "from": { "type": "MANUAL" },
  "to": { "type": "MANUAL" },
  "label": { "type": "MANUAL" },
  "category": { "type": "MANUAL" }
}
```

#### 13. `custom_api_call` — Custom API Call

> Make a custom API call to a specific endpoint

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `url` |  | `DYNAMIC` | True | — |
| 2 | `method` | Method | `STATIC_DROPDOWN` | True | — |
| 3 | `headers` | Headers | `OBJECT` | True | Authorization headers are injected automatically from your connection. |
| 4 | `queryParams` | Query Parameters | `OBJECT` | True | — |
| 5 | `body` | Body | `JSON` | False | — |
| 6 | `response_is_binary` | Response is Binary ? | `CHECKBOX` | False | Enable for files like PDFs, images, etc.. |
| 7 | `failsafe` | No Error on Failure | `CHECKBOX` | False | — |
| 8 | `timeout` | Timeout (in seconds) | `NUMBER` | False | — |

**propertySettings for `custom_api_call`:**
```json
"propertySettings": {
  "url": { "type": "MANUAL", "schema": {} },
  "method": { "type": "MANUAL" },
  "headers": { "type": "MANUAL", "schema": {} },
  "queryParams": { "type": "MANUAL", "schema": {} },
  "body": { "type": "MANUAL", "schema": {} },
  "response_is_binary": { "type": "MANUAL" },
  "failsafe": { "type": "MANUAL" },
  "timeout": { "type": "MANUAL" }
}
```

### Triggers (6)

#### 1. 🔔 `gmail_new_email_received` — New Email

- **Trigger Type:** `POLLING`
- **Description:** Triggers when new mail is found in your Gmail inbox

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `subject` | Email subject | `SHORT_TEXT` | False | The email subject |
| 2 | `from` | Email sender | `SHORT_TEXT` | False | Optional filteration, leave empty to filter based on the email sender |
| 3 | `to` | Email recipient | `SHORT_TEXT` | False | Optional filteration, leave empty to filter based on the email recipient |
| 4 | `label` | Label | `DROPDOWN` | False | Optional filteration, leave unselected to filter based on the email label |
| 5 | `category` | Category | `STATIC_DROPDOWN` | False | Optional filteration, leave unselected to filter based on the email category |

#### 2. 🔔 `new_labeled_email` — New Labeled Email

- **Trigger Type:** `POLLING`
- **Description:** Triggers when a label is added to an email

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `label` | Label | `DROPDOWN` | True | Optional filteration, leave unselected to filter based on the email label |

#### 3. 🔔 `gmail_new_attachment` — New Attachment

- **Trigger Type:** `POLLING`
- **Description:** Triggers when a new email with attachments is received in Gmail

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `subject` | Email subject | `SHORT_TEXT` | False | The email subject |
| 2 | `from` | Email sender | `SHORT_TEXT` | False | Optional filteration, leave empty to filter based on the email sender |
| 3 | `to` | Email recipient | `SHORT_TEXT` | False | Optional filteration, leave empty to filter based on the email recipient |
| 4 | `label` | Label | `DROPDOWN` | False | Optional filteration, leave unselected to filter based on the email label |
| 5 | `category` | Category | `STATIC_DROPDOWN` | False | Optional filteration, leave unselected to filter based on the email category |

#### 4. 🔔 `gmail_new_thread` — New Thread

- **Trigger Type:** `POLLING`
- **Description:** Triggers when a new conversation thread is started in Gmail

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `subject` | Email subject | `SHORT_TEXT` | False | The email subject |
| 2 | `from` | Email sender | `SHORT_TEXT` | False | Optional filteration, leave empty to filter based on the email sender |
| 3 | `to` | Email recipient | `SHORT_TEXT` | False | Optional filteration, leave empty to filter based on the email recipient |
| 4 | `label` | Label | `DROPDOWN` | False | Optional filteration, leave unselected to filter based on the email label |
| 5 | `category` | Category | `STATIC_DROPDOWN` | False | Optional filteration, leave unselected to filter based on the email category |

#### 5. 🔔 `gmail_new_email_matching` — New Email Matching

- **Trigger Type:** `POLLING`
- **Description:** Triggers when a new email matches specific search criteria

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `searchQuery` | Search Query | `LONG_TEXT` | True | Gmail search query to match emails (e.g., "is:important" or "from:support@example.com") |
| 2 | `subject` | Email subject | `SHORT_TEXT` | False | The email subject |
| 3 | `from` | Email sender | `SHORT_TEXT` | False | Optional filteration, leave empty to filter based on the email sender |
| 4 | `to` | Email recipient | `SHORT_TEXT` | False | Optional filteration, leave empty to filter based on the email recipient |
| 5 | `label` | Label | `DROPDOWN` | False | Optional filteration, leave unselected to filter based on the email label |
| 6 | `category` | Category | `STATIC_DROPDOWN` | False | Optional filteration, leave unselected to filter based on the email category |

#### 6. 🔔 `gmail_new_starred_email` — New Starred Email

- **Trigger Type:** `POLLING`
- **Description:** Triggers when a new email is starred in Gmail

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `subject` | Email subject | `SHORT_TEXT` | False | The email subject |
| 2 | `from` | Email sender | `SHORT_TEXT` | False | Optional filteration, leave empty to filter based on the email sender |
| 3 | `to` | Email recipient | `SHORT_TEXT` | False | Optional filteration, leave empty to filter based on the email recipient |
| 4 | `label` | Label | `DROPDOWN` | False | Optional filteration, leave unselected to filter based on the email label |
| 5 | `category` | Category | `STATIC_DROPDOWN` | False | Optional filteration, leave unselected to filter based on the email category |

---

## IMAP (v2.0.0)

- **Package:** `@puchoaistudio/tool-imap`
- **Version:** `2.0.0`
- **Categories:** BUSINESS_INTELLIGENCE
- **Description:** Receive new email trigger

**Authentication:** `CUSTOM_AUTH` (Required: True)

### Triggers (1)

#### 1. 🔔 `new_email` — New Email

- **Trigger Type:** `POLLING`
- **Description:** Trigger when a new email is received.

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `mailbox` | Mailbox | `DROPDOWN` | True | Select the mailbox to search |
| 2 | `filterInstructions` | Markdown | `MARKDOWN` | False |  **Filter Emails:**  You can add Branch Piece to filter emails based on the subject, to, from, cc or other fields.  |

---

## Intercom (v2.0.0)

- **Package:** `@puchoaistudio/tool-intercom`
- **Version:** `2.0.0`
- **Categories:** CUSTOMER_SUPPORT
- **Description:** Customer messaging platform for sales, marketing, and support

**Authentication:** `OAUTH2` (Required: True)

### Actions (21)

#### 1. `add-note-to-user` — Add Note

> Add a note to a user

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `email` | Email | `SHORT_TEXT` | True | — |
| 2 | `body` | Note Text | `LONG_TEXT` | True | — |

**propertySettings for `add-note-to-user`:**
```json
"propertySettings": {
  "email": { "type": "MANUAL" },
  "body": { "type": "MANUAL", "schema": {} }
}
```

#### 2. `addNoteToConversation` — Add note to conversation

> Add a note (for other admins) to an existing conversation

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `from` | From (Admin) | `DROPDOWN` | True | — |
| 2 | `conversationId` | Conversation ID | `DROPDOWN` | True | — |
| 3 | `body` | Message Body | `SHORT_TEXT` | True | — |

**propertySettings for `addNoteToConversation`:**
```json
"propertySettings": {
  "from": { "type": "MANUAL" },
  "conversationId": { "type": "MANUAL" },
  "body": { "type": "MANUAL", "schema": {} }
}
```

#### 3. `add-or-remove-tag-on-contact` — Add/Remove Tag on Contact

> Attach or remove a tag from a specific contact.

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `contactId` | Contact ID | `DROPDOWN` | True | — |
| 2 | `tagId` | Tag Name | `DROPDOWN` | True | — |
| 3 | `untag` | Untag ? | `CHECKBOX` | False | — |

**propertySettings for `add-or-remove-tag-on-contact`:**
```json
"propertySettings": {
  "contactId": { "type": "MANUAL" },
  "tagId": { "type": "MANUAL" },
  "untag": { "type": "MANUAL" }
}
```

#### 4. `add-or-remove-tag-on-company` — Add/Remove Tag on Company

> Attach or remove a tag from a specific company.

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `companyId` | Company ID | `DROPDOWN` | True | — |
| 2 | `tagName` | Tag Name | `SHORT_TEXT` | True | — |
| 3 | `untag` | Untag ? | `CHECKBOX` | False | — |

**propertySettings for `add-or-remove-tag-on-company`:**
```json
"propertySettings": {
  "companyId": { "type": "MANUAL" },
  "tagName": { "type": "MANUAL" },
  "untag": { "type": "MANUAL" }
}
```

#### 5. `add-or-remove-tag-on-conversation` — Add/Remove Tag on Conversation

> Attach or remove a tag from a specific conversation.

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `conversationId` | Conversation ID | `DROPDOWN` | True | — |
| 2 | `tagId` | Tag | `DROPDOWN` | True | — |
| 3 | `untag` | Untag ? | `CHECKBOX` | False | — |

**propertySettings for `add-or-remove-tag-on-conversation`:**
```json
"propertySettings": {
  "conversationId": { "type": "MANUAL" },
  "tagId": { "type": "MANUAL" },
  "untag": { "type": "MANUAL" }
}
```

#### 6. `create-article` — Create Article

> Creates a new article in your Help Center.

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `title` | Title | `LONG_TEXT` | True | — |
| 2 | `description` | Description | `SHORT_TEXT` | False | — |
| 3 | `body` | Body | `LONG_TEXT` | False | — |
| 4 | `authorId` | Author | `DROPDOWN` | True | — |
| 5 | `state` | State | `STATIC_DROPDOWN` | True | — |
| 6 | `collectionId` | Parent Collection | `DROPDOWN` | False | — |

**propertySettings for `create-article`:**
```json
"propertySettings": {
  "title": { "type": "MANUAL" },
  "description": { "type": "MANUAL" },
  "body": { "type": "MANUAL", "schema": {} },
  "authorId": { "type": "MANUAL" },
  "state": { "type": "MANUAL" },
  "collectionId": { "type": "MANUAL" }
}
```

#### 7. `create-conversation` — Create Conversation

> Creates a new conversation from a contact.

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `contactType` | Contact Type | `STATIC_DROPDOWN` | True | — |
| 2 | `contactId` | Contact ID | `DROPDOWN` | True | — |
| 3 | `body` | Message Body | `LONG_TEXT` | True | — |

**propertySettings for `create-conversation`:**
```json
"propertySettings": {
  "contactType": { "type": "MANUAL" },
  "contactId": { "type": "MANUAL" },
  "body": { "type": "MANUAL", "schema": {} }
}
```

#### 8. `create-ticket` — Create Ticket

> Creates a new ticket.

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `ticketTypeId` | Ticket Type | `DROPDOWN` | True | — |
| 2 | `contactId` | Contact ID | `DROPDOWN` | True | — |
| 3 | `companyId` | Company ID | `DROPDOWN` | False | — |
| 4 | `ticketProperties` | Ticket Properties | `DYNAMIC` | True | — |

**propertySettings for `create-ticket`:**
```json
"propertySettings": {
  "ticketTypeId": { "type": "MANUAL" },
  "contactId": { "type": "MANUAL" },
  "companyId": { "type": "MANUAL" },
  "ticketProperties": { "type": "MANUAL", "schema": {} }
}
```

#### 9. `create-user` — Create User

> Creates a new user.

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `email` | Email | `SHORT_TEXT` | True | — |
| 2 | `createdAt` | Created At | `DATE_TIME` | False | — |
| 3 | `userId` | User ID | `SHORT_TEXT` | False | — |
| 4 | `name` | Full Name | `SHORT_TEXT` | False | — |
| 5 | `customAttributes` | Custom Attributes | `OBJECT` | False | — |

**propertySettings for `create-user`:**
```json
"propertySettings": {
  "email": { "type": "MANUAL" },
  "createdAt": { "type": "MANUAL" },
  "userId": { "type": "MANUAL" },
  "name": { "type": "MANUAL" },
  "customAttributes": { "type": "MANUAL", "schema": {} }
}
```

#### 10. `create-or-update-lead` — Create or Update Lead

> Create or update an Intercom lead.If an ID is provided, the lead will be updated.

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `leadId` | Lead ID | `SHORT_TEXT` | False | — |
| 2 | `name` | Full Name | `SHORT_TEXT` | False | — |
| 3 | `email` | Email | `SHORT_TEXT` | False | — |
| 4 | `phone` | Phone | `SHORT_TEXT` | False | — |
| 5 | `unsubscribe` | Unsubscribed From Emails | `CHECKBOX` | False | — |
| 6 | `createdAt` | Created At | `DATE_TIME` | False | — |
| 7 | `customAttributes` | Custom Attributes | `OBJECT` | False | — |

**propertySettings for `create-or-update-lead`:**
```json
"propertySettings": {
  "leadId": { "type": "MANUAL" },
  "name": { "type": "MANUAL" },
  "email": { "type": "MANUAL" },
  "phone": { "type": "MANUAL" },
  "unsubscribe": { "type": "MANUAL" },
  "createdAt": { "type": "MANUAL" },
  "customAttributes": { "type": "MANUAL", "schema": {} }
}
```

#### 11. `create-or-update-user` — Create/Update User

> Update a user within intercom given an email address.

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `email` | Lookup Email | `SHORT_TEXT` | True | — |
| 2 | `name` | Full Name | `SHORT_TEXT` | False | — |
| 3 | `userId` | User ID | `SHORT_TEXT` | False | — |
| 4 | `phone` | Phone | `SHORT_TEXT` | False | — |
| 5 | `createdAt` | Created At | `DATE_TIME` | False | — |
| 6 | `customAttributes` | Custom Attributes | `OBJECT` | False | — |

**propertySettings for `create-or-update-user`:**
```json
"propertySettings": {
  "email": { "type": "MANUAL" },
  "name": { "type": "MANUAL" },
  "userId": { "type": "MANUAL" },
  "phone": { "type": "MANUAL" },
  "createdAt": { "type": "MANUAL" },
  "customAttributes": { "type": "MANUAL", "schema": {} }
}
```

#### 12. `replyToConversation` — Reply to conversation

> Reply (as an admin) to a conversation with a contact

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `from` | From (Admin) | `DROPDOWN` | True | — |
| 2 | `conversationId` | Conversation ID | `DROPDOWN` | True | — |
| 3 | `body` | Message Body | `SHORT_TEXT` | True | — |

**propertySettings for `replyToConversation`:**
```json
"propertySettings": {
  "from": { "type": "MANUAL" },
  "conversationId": { "type": "MANUAL" },
  "body": { "type": "MANUAL", "schema": {} }
}
```

#### 13. `send_message` — Send Message

> Send a message to a contact (only allowed by admins)

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `message_type` | Message Type | `STATIC_DROPDOWN` | True | — |
| 2 | `email_required_fields` | Email Required Fields | `DYNAMIC` | True | — |
| 3 | `from` | From (Admin) | `DROPDOWN` | True | — |
| 4 | `to` | To | `DROPDOWN` | True | — |
| 5 | `body` | Message Body | `SHORT_TEXT` | True | — |
| 6 | `create_conversation_without_contact_reply` | Create Conversation Without Contact Reply | `CHECKBOX` | False | Whether a conversation should be opened in the inbox for the message without the contact replying. Defaults to false ... |

**propertySettings for `send_message`:**
```json
"propertySettings": {
  "message_type": { "type": "MANUAL" },
  "email_required_fields": { "type": "MANUAL", "schema": {} },
  "from": { "type": "MANUAL" },
  "to": { "type": "MANUAL" },
  "body": { "type": "MANUAL", "schema": {} },
  "create_conversation_without_contact_reply": { "type": "MANUAL" }
}
```

#### 14. `update-ticket` — Update Ticket

> Updates an existing ticket.

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `ticketTypeId` | Ticket Type | `DROPDOWN` | True | — |
| 2 | `ticketId` | Ticket | `DROPDOWN` | True | — |
| 3 | `ticketProperties` | Ticket Properties | `DYNAMIC` | True | — |
| 4 | `isOpen` | Is Open | `CHECKBOX` | False | — |
| 5 | `state` | State | `STATIC_DROPDOWN` | False | — |
| 6 | `snoozedTill` | Snoozed Until | `DATE_TIME` | False | — |
| 7 | `assignedAdminId` | Assigned Admin | `DROPDOWN` | False | — |

**propertySettings for `update-ticket`:**
```json
"propertySettings": {
  "ticketTypeId": { "type": "MANUAL" },
  "ticketId": { "type": "MANUAL" },
  "ticketProperties": { "type": "MANUAL", "schema": {} },
  "isOpen": { "type": "MANUAL" },
  "state": { "type": "MANUAL" },
  "snoozedTill": { "type": "MANUAL" },
  "assignedAdminId": { "type": "MANUAL" }
}
```

#### 15. `find-company` — Find Company

> Finds an existing company.

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `searchField` | Search Field | `STATIC_DROPDOWN` | True | — |
| 2 | `searchValue` | Search Value | `SHORT_TEXT` | True | — |

**propertySettings for `find-company`:**
```json
"propertySettings": {
  "searchField": { "type": "MANUAL" },
  "searchValue": { "type": "MANUAL" }
}
```

#### 16. `find-conversation` — Find Conversation

> Searches for conversations using various criteria

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `searchField` | Search Field | `STATIC_DROPDOWN` | True | — |
| 2 | `matchType` | Match Type | `STATIC_DROPDOWN` | True | — |
| 3 | `searchTerm` | Search Term | `SHORT_TEXT` | True | — |
| 4 | `status` | Status | `STATIC_DROPDOWN` | False | — |
| 5 | `updateAfter` | Update After | `DATE_TIME` | False | — |
| 6 | `updateBefore` | Update Before | `DATE_TIME` | False | — |

**propertySettings for `find-conversation`:**
```json
"propertySettings": {
  "searchField": { "type": "MANUAL" },
  "matchType": { "type": "MANUAL" },
  "searchTerm": { "type": "MANUAL" },
  "status": { "type": "MANUAL" },
  "updateAfter": { "type": "MANUAL" },
  "updateBefore": { "type": "MANUAL" }
}
```

#### 17. `find-lead` — Find Lead

> Finds an existing lead.

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `searchField` | Search Field | `STATIC_DROPDOWN` | True | — |
| 2 | `searchValue` | Search Value | `SHORT_TEXT` | True | — |

**propertySettings for `find-lead`:**
```json
"propertySettings": {
  "searchField": { "type": "MANUAL" },
  "searchValue": { "type": "MANUAL" }
}
```

#### 18. `find-user` — Find User

> Finds an existing user.

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `searchField` | Search Field | `STATIC_DROPDOWN` | True | — |
| 2 | `searchValue` | Search Value | `SHORT_TEXT` | True | — |

**propertySettings for `find-user`:**
```json
"propertySettings": {
  "searchField": { "type": "MANUAL" },
  "searchValue": { "type": "MANUAL" }
}
```

#### 19. `list-all-tags` — List Tags

> List all tags.

- **Requires Auth:** True

**Parameters:** None

#### 20. `get-conversation` — Retrieve a Conversation

> Retrieves a specific conversation by ID.

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `conversationId` | Conversation ID | `DROPDOWN` | True | — |

**propertySettings for `get-conversation`:**
```json
"propertySettings": {
  "conversationId": { "type": "MANUAL" }
}
```

#### 21. `custom_api_call` — Custom API Call

> Make a custom API call to a specific endpoint

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `url` |  | `DYNAMIC` | True | — |
| 2 | `method` | Method | `STATIC_DROPDOWN` | True | — |
| 3 | `headers` | Headers | `OBJECT` | True | Authorization headers are injected automatically from your connection. |
| 4 | `queryParams` | Query Parameters | `OBJECT` | True | — |
| 5 | `body` | Body | `JSON` | False | — |
| 6 | `response_is_binary` | Response is Binary ? | `CHECKBOX` | False | Enable for files like PDFs, images, etc.. |
| 7 | `failsafe` | No Error on Failure | `CHECKBOX` | False | — |
| 8 | `timeout` | Timeout (in seconds) | `NUMBER` | False | — |

**propertySettings for `custom_api_call`:**
```json
"propertySettings": {
  "url": { "type": "MANUAL", "schema": {} },
  "method": { "type": "MANUAL" },
  "headers": { "type": "MANUAL", "schema": {} },
  "queryParams": { "type": "MANUAL", "schema": {} },
  "body": { "type": "MANUAL", "schema": {} },
  "response_is_binary": { "type": "MANUAL" },
  "failsafe": { "type": "MANUAL" },
  "timeout": { "type": "MANUAL" }
}
```

### Triggers (20)

#### 1. 🔔 `contactReplied` — Contact Replied

- **Trigger Type:** `APP_WEBHOOK`
- **Description:** Triggers when a contact replies to a Conversation in Intercom.

**Parameters:** None — this trigger fires automatically.

#### 2. 🔔 `lead-added-email` — Lead Added Email

- **Trigger Type:** `APP_WEBHOOK`
- **Description:** Triggers when a lead enters an email address.

**Parameters:** None — this trigger fires automatically.

#### 3. 🔔 `lead-converted-to-user` — Lead Converted To User

- **Trigger Type:** `APP_WEBHOOK`
- **Description:** Triggers when a lead is converted to a user.

**Parameters:** None — this trigger fires automatically.

#### 4. 🔔 `conversationClosed` — Conversation Closed

- **Trigger Type:** `APP_WEBHOOK`
- **Description:** Triggers when a conversation is closed.

**Parameters:** None — this trigger fires automatically.

#### 5. 🔔 `conversationAssigned` — Conversation assigned to any Intercom admin

- **Trigger Type:** `APP_WEBHOOK`
- **Description:** Triggers when a conversation is assigned to an admin

**Parameters:** None — this trigger fires automatically.

#### 6. 🔔 `conversationSnoozed` — Conversation snoozed

- **Trigger Type:** `APP_WEBHOOK`
- **Description:** Triggers when a conversation is snoozed

**Parameters:** None — this trigger fires automatically.

#### 7. 🔔 `conversationUnsnoozed` — Conversation unsnoozed

- **Trigger Type:** `APP_WEBHOOK`
- **Description:** Triggers when a conversation is unsnoozed

**Parameters:** None — this trigger fires automatically.

#### 8. 🔔 `new-company` — New Company

- **Trigger Type:** `APP_WEBHOOK`
- **Description:** Triggers when a new company is created.

**Parameters:** None — this trigger fires automatically.

#### 9. 🔔 `newConversationFromUser` — New Conversation

- **Trigger Type:** `APP_WEBHOOK`
- **Description:** Triggers when a conversation is created by a user or lead (not an admin).

**Parameters:** None — this trigger fires automatically.

#### 10. 🔔 `conversationRated` — Conversation was rated

- **Trigger Type:** `APP_WEBHOOK`
- **Description:** Triggers when a conversation is rated

**Parameters:** None — this trigger fires automatically.

#### 11. 🔔 `new-lead` — New Lead

- **Trigger Type:** `APP_WEBHOOK`
- **Description:** Triggers when a new lead is created.

**Parameters:** None — this trigger fires automatically.

#### 12. 🔔 `new-ticket` — New Ticket

- **Trigger Type:** `APP_WEBHOOK`
- **Description:** Triggers when a new ticket is created.

**Parameters:** None — this trigger fires automatically.

#### 13. 🔔 `new-user` — New User

- **Trigger Type:** `APP_WEBHOOK`
- **Description:** Triggers when a new user is created.

**Parameters:** None — this trigger fires automatically.

#### 14. 🔔 `conversationPartTagged` — Tag added to a conversation part

- **Trigger Type:** `APP_WEBHOOK`
- **Description:** Triggers when a conversation part is tagged.

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `tagId` | Tag | `DROPDOWN` | False | — |

#### 15. 🔔 `tag-added-to-lead` — Tag Added to Lead

- **Trigger Type:** `APP_WEBHOOK`
- **Description:** Triggers when a tag is added to a lead.

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `tagId` | Tag | `DROPDOWN` | False | — |

#### 16. 🔔 `tag-added-to-user` — Tag Added to User

- **Trigger Type:** `APP_WEBHOOK`
- **Description:** Triggers when a tag is added to a user.

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `tagId` | Tag | `DROPDOWN` | False | — |

#### 17. 🔔 `contact-updated` — Updated Contact

- **Trigger Type:** `APP_WEBHOOK`
- **Description:** Triggers when a contact is updated.

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `type` | Type | `STATIC_DROPDOWN` | True | — |

#### 18. 🔔 `replyFromUser` — Reply from a user or lead

- **Trigger Type:** `APP_WEBHOOK`
- **Description:** Triggers when a reply is received from a user or lead (not an admin)

**Parameters:** None — this trigger fires automatically.

#### 19. 🔔 `replyFromAdmin` — Reply from an Intercom admin

- **Trigger Type:** `APP_WEBHOOK`
- **Description:** Triggers when a reply is received from an Intercom admin (not a user or lead)

**Parameters:** None — this trigger fires automatically.

#### 20. 🔔 `noteAddedToConversation` — Note added to conversation

- **Trigger Type:** `APP_WEBHOOK`
- **Description:** Triggers when a note is added to a conversation

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `keyword` | Keyword (optional) | `SHORT_TEXT` | False | — |

---

## Mailchimp (v2.0.0)

- **Package:** `@puchoaistudio/tool-mailchimp`
- **Version:** `2.0.0`
- **Categories:** MARKETING
- **Description:** All-in-One integrated marketing platform for managing audiences, sending campaigns, tracking engagement, and automating lifecycle communications.

**Authentication:** `OAUTH2` (Required: True)

### Actions (14)

#### 1. `add_member_to_list` — Add or Update Subscriber

> Add a new subscriber to an audience or update existing subscriber

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `list_id` | Audience | `DROPDOWN` | True | Audience you want to add the contact to |
| 2 | `email_address` | Email Address | `SHORT_TEXT` | True | Email address for the subscriber |
| 3 | `status_if_new` | Status if New | `STATIC_DROPDOWN` | True | Status for new subscribers |
| 4 | `email_type` | Email Type | `STATIC_DROPDOWN` | False | Type of email this member wants to receive |
| 5 | `status` | Status | `STATIC_DROPDOWN` | False | Current status of subscriber (for updates) |
| 6 | `first_name` | First Name | `SHORT_TEXT` | False | First name of the subscriber |
| 7 | `last_name` | Last Name | `SHORT_TEXT` | False | Last name of the subscriber |
| 8 | `language` | Language | `SHORT_TEXT` | False | Subscriber language (e.g., "en", "es", "fr") |
| 9 | `vip` | VIP | `CHECKBOX` | False | VIP status for subscriber |
| 10 | `skip_merge_validation` | Skip Merge Validation | `CHECKBOX` | False | Accept member data without merge field values even if required |

**propertySettings for `add_member_to_list`:**
```json
"propertySettings": {
  "list_id": { "type": "MANUAL" },
  "email_address": { "type": "MANUAL" },
  "status_if_new": { "type": "MANUAL" },
  "email_type": { "type": "MANUAL" },
  "status": { "type": "MANUAL" },
  "first_name": { "type": "MANUAL" },
  "last_name": { "type": "MANUAL" },
  "language": { "type": "MANUAL" },
  "vip": { "type": "MANUAL" },
  "skip_merge_validation": { "type": "MANUAL" }
}
```

#### 2. `add_note_to_subscriber` — Add Note to Subscriber

> Add a note to a subscriber in your Mailchimp audience.

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `list_id` | Audience | `DROPDOWN` | True | Audience you want to add the contact to |
| 2 | `email` | Email Address | `SHORT_TEXT` | True | The email address of the subscriber to add a note to |
| 3 | `note` | Note Content | `LONG_TEXT` | True | The note content to add to the subscriber |

**propertySettings for `add_note_to_subscriber`:**
```json
"propertySettings": {
  "list_id": { "type": "MANUAL" },
  "email": { "type": "MANUAL" },
  "note": { "type": "MANUAL" }
}
```

#### 3. `add_subscriber_to_tag` — Add Subscriber to Tag

> Add a subscriber to a specific tag in your Mailchimp audience.

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `list_id` | Audience | `DROPDOWN` | True | Audience you want to add the contact to |
| 2 | `email` | Email Address | `SHORT_TEXT` | True | The email address of the subscriber to add to the tag |
| 3 | `tag_name` | Tag Name | `SHORT_TEXT` | True | The name of the tag to add the subscriber to |

**propertySettings for `add_subscriber_to_tag`:**
```json
"propertySettings": {
  "list_id": { "type": "MANUAL" },
  "email": { "type": "MANUAL" },
  "tag_name": { "type": "MANUAL" }
}
```

#### 4. `remove_subscriber_from_tag` — Remove Subscriber from Tag

> Remove a subscriber from a specific tag in your Mailchimp audience.

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `list_id` | Audience | `DROPDOWN` | True | Audience you want to add the contact to |
| 2 | `email` | Email Address | `SHORT_TEXT` | True | The email address of the subscriber to remove from the tag |
| 3 | `tag_name` | Tag Name | `SHORT_TEXT` | True | The name of the tag to remove the subscriber from |

**propertySettings for `remove_subscriber_from_tag`:**
```json
"propertySettings": {
  "list_id": { "type": "MANUAL" },
  "email": { "type": "MANUAL" },
  "tag_name": { "type": "MANUAL" }
}
```

#### 5. `update_member_in_list` — Update Member in an Audience (List)

> Update a member in an existing Mailchimp audience (list)

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `email` | Email | `SHORT_TEXT` | True | Email of the new contact |
| 2 | `list_id` | Audience | `DROPDOWN` | True | Audience you want to add the contact to |
| 3 | `status` | Status | `STATIC_DROPDOWN` | True | — |

**propertySettings for `update_member_in_list`:**
```json
"propertySettings": {
  "email": { "type": "MANUAL" },
  "list_id": { "type": "MANUAL" },
  "status": { "type": "MANUAL" }
}
```

#### 6. `create_campaign` — Create Campaign

> Create a new Mailchimp campaign

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `campaign_type` | Campaign Type | `STATIC_DROPDOWN` | True | The type of campaign to create |
| 2 | `list_id` | Audience | `DROPDOWN` | True | Audience you want to add the contact to |
| 3 | `subject_line` | Subject Line | `SHORT_TEXT` | True | The subject line for the campaign |
| 4 | `title` | Campaign Title | `SHORT_TEXT` | True | The title of the campaign |
| 5 | `from_name` | From Name | `SHORT_TEXT` | True | The name that will appear in the "From" field |
| 6 | `from_email` | From Email | `SHORT_TEXT` | True | The email address that will appear in the "From" field |
| 7 | `reply_to` | Reply To Email | `SHORT_TEXT` | True | The email address that will receive replies |
| 8 | `to_name` | To Name | `SHORT_TEXT` | False | The name that will appear in the "To" field (e.g., *\|FNAME\|*) |
| 9 | `content_type` | Content Type | `STATIC_DROPDOWN` | True | How the campaign content is put together |
| 10 | `content_url` | Content URL | `SHORT_TEXT` | False | The URL where the campaign content is hosted (required if content_type is "url") |
| 11 | `template_id` | Template ID | `SHORT_TEXT` | False | The ID of the template to use (required if content_type is "template") |
| 12 | `html_content` | HTML Content | `LONG_TEXT` | False | The HTML content for the campaign (required if content_type is "html") |

**propertySettings for `create_campaign`:**
```json
"propertySettings": {
  "campaign_type": { "type": "MANUAL" },
  "list_id": { "type": "MANUAL" },
  "subject_line": { "type": "MANUAL" },
  "title": { "type": "MANUAL" },
  "from_name": { "type": "MANUAL" },
  "from_email": { "type": "MANUAL" },
  "reply_to": { "type": "MANUAL" },
  "to_name": { "type": "MANUAL" },
  "content_type": { "type": "MANUAL" },
  "content_url": { "type": "MANUAL" },
  "template_id": { "type": "MANUAL" },
  "html_content": { "type": "MANUAL" }
}
```

#### 7. `get_campaign_report` — Get Campaign Report

> Get comprehensive report details for a specific sent campaign including opens, clicks, bounces, and performance metrics

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `campaign_id` | Campaign | `DROPDOWN` | True | Select the campaign to get information for |
| 2 | `fields` | Include Fields | `LONG_TEXT` | False | Comma-separated list of fields to return (e.g., "opens.unique_opens,clicks.click_rate") |
| 3 | `exclude_fields` | Exclude Fields | `LONG_TEXT` | False | Comma-separated list of fields to exclude (e.g., "timeseries,_links") |

**propertySettings for `get_campaign_report`:**
```json
"propertySettings": {
  "campaign_id": { "type": "MANUAL" },
  "fields": { "type": "MANUAL" },
  "exclude_fields": { "type": "MANUAL" }
}
```

#### 8. `create_audience` — Create Audience

> Create a new audience (list) in your Mailchimp account

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `name` | List Name | `SHORT_TEXT` | True | The name of the list |
| 2 | `company` | Company | `SHORT_TEXT` | True | Company name for list contact information |
| 3 | `address1` | Address Line 1 | `SHORT_TEXT` | True | Street address for list contact information |
| 4 | `address2` | Address Line 2 | `SHORT_TEXT` | False | Additional address information (optional) |
| 5 | `city` | City | `SHORT_TEXT` | True | City for list contact information |
| 6 | `state` | State/Province | `SHORT_TEXT` | False | State or province for list contact information |
| 7 | `zip` | ZIP/Postal Code | `SHORT_TEXT` | False | ZIP or postal code for list contact information |
| 8 | `country` | Country | `SHORT_TEXT` | True | Country for list contact information |
| 9 | `phone` | Phone | `SHORT_TEXT` | False | Phone number for list contact information (optional) |
| 10 | `permission_reminder` | Permission Reminder | `LONG_TEXT` | True | The permission reminder for the list |
| 11 | `from_name` | Default From Name | `SHORT_TEXT` | True | Default from name for campaigns |
| 12 | `from_email` | Default From Email | `SHORT_TEXT` | True | Default from email address for campaigns |
| 13 | `subject` | Default Subject | `SHORT_TEXT` | True | Default subject line for campaigns |
| 14 | `language` | Language | `SHORT_TEXT` | True | Default language for campaigns (e.g., "en", "es", "fr") |
| 15 | `email_type_option` | Email Type Option | `CHECKBOX` | False | Whether the list supports multiple email formats (HTML/plain text) |
| 16 | `use_archive_bar` | Use Archive Bar | `CHECKBOX` | False | Whether campaigns use the Archive Bar in archives by default |
| 17 | `notify_on_subscribe` | Notify on Subscribe | `SHORT_TEXT` | False | Email address to send subscribe notifications to (optional) |
| 18 | `notify_on_unsubscribe` | Notify on Unsubscribe | `SHORT_TEXT` | False | Email address to send unsubscribe notifications to (optional) |
| 19 | `double_optin` | Double Opt-in | `CHECKBOX` | False | Whether to require subscriber confirmation via email |
| 20 | `marketing_permissions` | Marketing Permissions | `CHECKBOX` | False | Whether the list has marketing permissions (GDPR) enabled |

**propertySettings for `create_audience`:**
```json
"propertySettings": {
  "name": { "type": "MANUAL" },
  "company": { "type": "MANUAL" },
  "address1": { "type": "MANUAL" },
  "address2": { "type": "MANUAL" },
  "city": { "type": "MANUAL" },
  "state": { "type": "MANUAL" },
  "zip": { "type": "MANUAL" },
  "country": { "type": "MANUAL" },
  "phone": { "type": "MANUAL" },
  "permission_reminder": { "type": "MANUAL" },
  "from_name": { "type": "MANUAL" },
  "from_email": { "type": "MANUAL" },
  "subject": { "type": "MANUAL" },
  "language": { "type": "MANUAL" },
  "email_type_option": { "type": "MANUAL" },
  "use_archive_bar": { "type": "MANUAL" },
  "notify_on_subscribe": { "type": "MANUAL" },
  "notify_on_unsubscribe": { "type": "MANUAL" },
  "double_optin": { "type": "MANUAL" },
  "marketing_permissions": { "type": "MANUAL" }
}
```

#### 9. `archive_subscriber` — Archive Subscriber

> Archive an existing audience member

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `list_id` | Audience | `DROPDOWN` | True | Audience you want to add the contact to |
| 2 | `subscriber_hash` | Subscriber Hash or Email | `SHORT_TEXT` | True | MD5 hash of the lowercase email address, email address, or contact_id |

**propertySettings for `archive_subscriber`:**
```json
"propertySettings": {
  "list_id": { "type": "MANUAL" },
  "subscriber_hash": { "type": "MANUAL" }
}
```

#### 10. `unsubscribe_email` — Unsubscribe Email

> Unsubscribe an email address from an audience

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `list_id` | Audience | `DROPDOWN` | True | Audience you want to add the contact to |
| 2 | `email_address` | Email Address | `SHORT_TEXT` | True | Email address to unsubscribe |
| 3 | `skip_merge_validation` | Skip Merge Validation | `CHECKBOX` | False | Accept member data without merge field values even if required |
| 4 | `skip_duplicate_check` | Skip Duplicate Check | `CHECKBOX` | False | Ignore duplicates in the request |
| 5 | `update_existing` | Update Existing | `CHECKBOX` | False | Change existing members subscription status |

**propertySettings for `unsubscribe_email`:**
```json
"propertySettings": {
  "list_id": { "type": "MANUAL" },
  "email_address": { "type": "MANUAL" },
  "skip_merge_validation": { "type": "MANUAL" },
  "skip_duplicate_check": { "type": "MANUAL" },
  "update_existing": { "type": "MANUAL" }
}
```

#### 11. `find_campaign` — Find Campaign

> Search all campaigns for the specified query terms

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `query` | Search Query | `SHORT_TEXT` | True | Search terms to find campaigns |
| 2 | `fields` | Fields | `LONG_TEXT` | False | Comma-separated list of fields to return |
| 3 | `exclude_fields` | Exclude Fields | `LONG_TEXT` | False | Comma-separated list of fields to exclude |

**propertySettings for `find_campaign`:**
```json
"propertySettings": {
  "query": { "type": "MANUAL" },
  "fields": { "type": "MANUAL" },
  "exclude_fields": { "type": "MANUAL" }
}
```

#### 12. `find_customer` — Find Customer

> Find a customer by email address in a store

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `store_id` | Store | `DROPDOWN` | True | Select the e-commerce store |
| 2 | `email_address` | Email Address | `SHORT_TEXT` | True | Email address to search for |
| 3 | `fields` | Include Fields | `LONG_TEXT` | False | Comma-separated list of fields to return |
| 4 | `exclude_fields` | Exclude Fields | `LONG_TEXT` | False | Comma-separated list of fields to exclude |
| 5 | `count` | Count | `NUMBER` | False | Number of records to return (max 1000) |
| 6 | `offset` | Offset | `NUMBER` | False | Number of records to skip for pagination |

**propertySettings for `find_customer`:**
```json
"propertySettings": {
  "store_id": { "type": "MANUAL" },
  "email_address": { "type": "MANUAL" },
  "fields": { "type": "MANUAL" },
  "exclude_fields": { "type": "MANUAL" },
  "count": { "type": "MANUAL" },
  "offset": { "type": "MANUAL" }
}
```

#### 13. `find_tag` — Find Tag

> Search for tags on a list by name

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `list_id` | Audience | `DROPDOWN` | True | Audience you want to add the contact to |
| 2 | `name` | Tag Name | `SHORT_TEXT` | False | Search query to filter tags (optional - if empty, returns all tags) |

**propertySettings for `find_tag`:**
```json
"propertySettings": {
  "list_id": { "type": "MANUAL" },
  "name": { "type": "MANUAL" }
}
```

#### 14. `find_subscriber` — Find Subscriber

> Search for subscribers across all lists or within a specific list. This action provides comprehensive subscriber information including merge fields, interests, and activity data.

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `list_id` | Audience | `DROPDOWN` | True | Audience you want to add the contact to |
| 2 | `email` | Email Address | `SHORT_TEXT` | True | Email address of the subscriber to search for |
| 3 | `include_fields` | Include Fields | `ARRAY` | False | Fields to include in the response (leave empty for all fields). Use dot notation for nested fields (e.g., "merge_fiel... |
| 4 | `exclude_fields` | Exclude Fields | `ARRAY` | False | Fields to exclude from the response. Use dot notation for nested fields |

**propertySettings for `find_subscriber`:**
```json
"propertySettings": {
  "list_id": { "type": "MANUAL" },
  "email": { "type": "MANUAL" },
  "include_fields": { "type": "MANUAL" },
  "exclude_fields": { "type": "MANUAL" }
}
```

### Triggers (9)

#### 1. 🔔 `subscribe` — Member Subscribed to Audience

- **Trigger Type:** `WEBHOOK`
- **Description:** Fires when a new subscriber joins your Mailchimp audience. This trigger captures new subscriptions, opt-ins, and audience growth events with comprehensive subscriber information.

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `list_id` | Audience | `DROPDOWN` | True | Audience you want to add the contact to |

#### 2. 🔔 `unsubscribe` — Member Unsubscribed from Audience

- **Trigger Type:** `WEBHOOK`
- **Description:** Fires when a subscriber unsubscribes from your Mailchimp audience. This trigger captures unsubscribe events, opt-outs, and audience churn with comprehensive subscriber information for retention analysis.

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `list_id` | Audience | `DROPDOWN` | True | Audience you want to add the contact to |

#### 3. 🔔 `new_campaign` — New Campaign

- **Trigger Type:** `WEBHOOK`
- **Description:** Fires when a new campaign is created or sent

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `list_id` | Audience | `DROPDOWN` | True | Audience you want to add the contact to |

#### 4. 🔔 `link_clicked` — Link Clicked

- **Trigger Type:** `WEBHOOK`
- **Description:** Fires when a recipient clicks a specified link in a campaign

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `list_id` | Audience | `DROPDOWN` | True | Audience you want to add the contact to |

#### 5. 🔔 `email_opened` — Email Opened

- **Trigger Type:** `WEBHOOK`
- **Description:** Fires when a recipient opens a an email in a specific campaign

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `list_id` | Audience | `DROPDOWN` | True | Audience you want to add the contact to |

#### 6. 🔔 `subscriber_updated` — Subscriber Updated

- **Trigger Type:** `WEBHOOK`
- **Description:** Fires when a subscriber profile is updated, including changes to merge fields, interests, or contact information. This trigger captures profile updates, new subscriptions, and subscriber modifications.

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `list_id` | Audience | `DROPDOWN` | True | Audience you want to add the contact to |

#### 7. 🔔 `new_customer` — New Customer

- **Trigger Type:** `WEBHOOK`
- **Description:** Fires when a new customer is added to a connected store

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `list_id` | Audience | `DROPDOWN` | True | Audience you want to add the contact to |

#### 8. 🔔 `new_order` — New Order

- **Trigger Type:** `WEBHOOK`
- **Description:** Fires when a new order is created in the connected store

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `store_id` | Store | `DROPDOWN` | True | Select the e-commerce store |

#### 9. 🔔 `new_segment_tag_subscriber` — New Segment Tag Subscriber

- **Trigger Type:** `WEBHOOK`
- **Description:** Fires when a subscriber joins a specific segment or tag

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `list_id` | Audience | `DROPDOWN` | True | Audience you want to add the contact to |
| 2 | `segment_id` | Segment ID (Optional) | `SHORT_TEXT` | False | The specific segment ID to monitor. Leave empty to monitor all segments. |
| 3 | `tag_name` | Tag Name (Optional) | `SHORT_TEXT` | False | The specific tag name to monitor. Leave empty to monitor all tags. |

---

## Microsoft Outlook (v2.0.2)

- **Package:** `@puchoaistudio/tool-microsoft-outlook`
- **Version:** `2.0.2`
- **Categories:** PRODUCTIVITY
- **Description:** Manage your emails and attachments with Microsoft Outlook. Send emails, reply to messages, manage folders, and track new incoming emails or attachments.

**Authentication:** `OAUTH2` (Required: True)

**Scopes:** Mail.ReadWrite, Mail.Send, Calendars.Read, offline_access, User.Read

### Actions (17)

#### 1. `send-email` — Send Email

> Sends an email using Microsoft Outlook.

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `recipients` | To Email(s) | `ARRAY` | True | — |
| 2 | `ccRecipients` | CC Email(s) | `ARRAY` | False | — |
| 3 | `bccRecipients` | BCC Email(s) | `ARRAY` | False | — |
| 4 | `subject` | Subject | `SHORT_TEXT` | True | — |
| 5 | `bodyFormat` | Body Format | `STATIC_DROPDOWN` | True | — |
| 6 | `body` | Body | `LONG_TEXT` | True | — |
| 7 | `attachments` | Attachments | `ARRAY` | False | — |

**propertySettings for `send-email`:**
```json
"propertySettings": {
  "recipients": { "type": "MANUAL" },
  "ccRecipients": { "type": "MANUAL" },
  "bccRecipients": { "type": "MANUAL" },
  "subject": { "type": "MANUAL" },
  "bodyFormat": { "type": "MANUAL" },
  "body": { "type": "MANUAL", "schema": {} },
  "attachments": { "type": "MANUAL" }
}
```

#### 2. `downloadAttachment` — Download Attachment

> Download attachments from a specific email message.

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `messageId` | Message ID | `SHORT_TEXT` | True | The ID of the email message containing the attachment. |

**propertySettings for `downloadAttachment`:**
```json
"propertySettings": {
  "messageId": { "type": "MANUAL" }
}
```

#### 3. `reply-email` — Reply to Email

> Reply to an outlook email.

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `messageId` | Email | `DROPDOWN` | True | Select the email message to reply to. |
| 2 | `bodyFormat` | Body Format | `STATIC_DROPDOWN` | True | — |
| 3 | `replyBody` | Reply Body | `LONG_TEXT` | True | — |
| 4 | `ccRecipients` | CC Recipients | `ARRAY` | False | — |
| 5 | `bccRecipients` | BCC Recipients | `ARRAY` | False | — |
| 6 | `attachments` | Attachments | `ARRAY` | False | — |
| 7 | `draft` | Create Draft | `CHECKBOX` | True | If enabled, creates draft without sending. |

**propertySettings for `reply-email`:**
```json
"propertySettings": {
  "messageId": { "type": "MANUAL" },
  "bodyFormat": { "type": "MANUAL" },
  "replyBody": { "type": "MANUAL" },
  "ccRecipients": { "type": "MANUAL" },
  "bccRecipients": { "type": "MANUAL" },
  "attachments": { "type": "MANUAL" },
  "draft": { "type": "MANUAL" }
}
```

#### 4. `createDraftEmail` — Create Draft Email

> Creates a draft email message.

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `recipients` | To Email(s) | `ARRAY` | True | — |
| 2 | `ccRecipients` | CC Email(s) | `ARRAY` | False | — |
| 3 | `bccRecipients` | BCC Email(s) | `ARRAY` | False | — |
| 4 | `subject` | Subject | `SHORT_TEXT` | True | — |
| 5 | `bodyFormat` | Body Format | `STATIC_DROPDOWN` | True | — |
| 6 | `body` | Body | `LONG_TEXT` | True | — |
| 7 | `attachments` | Attachments | `ARRAY` | False | — |

**propertySettings for `createDraftEmail`:**
```json
"propertySettings": {
  "recipients": { "type": "MANUAL" },
  "ccRecipients": { "type": "MANUAL" },
  "bccRecipients": { "type": "MANUAL" },
  "subject": { "type": "MANUAL" },
  "bodyFormat": { "type": "MANUAL" },
  "body": { "type": "MANUAL", "schema": {} },
  "attachments": { "type": "MANUAL" }
}
```

#### 5. `addLabelToEmail` — Add Label to Email

> Adds a category (label) to an email message.

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `messageId` | Email | `DROPDOWN` | True | Select the email message to add the label to. |
| 2 | `categories` | Categories | `ARRAY` | True | Categories to add to the email. |

**propertySettings for `addLabelToEmail`:**
```json
"propertySettings": {
  "messageId": { "type": "MANUAL" },
  "categories": { "type": "MANUAL" }
}
```

#### 6. `removeLabelFromEmail` — Remove Label from Email

> Removes a category (label) from an email message.

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `messageId` | Email | `DROPDOWN` | True | Select the email message to remove the label from. |
| 2 | `categories` | Categories to Remove | `ARRAY` | True | Categories to remove from the email. |

**propertySettings for `removeLabelFromEmail`:**
```json
"propertySettings": {
  "messageId": { "type": "MANUAL" },
  "categories": { "type": "MANUAL" }
}
```

#### 7. `moveEmailToFolder` — Move Email to Folder

> Moves an email message to a specific folder.

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `messageId` | Email | `DROPDOWN` | True | Select the email message to move. |
| 2 | `destinationFolderId` | Destination Folder | `DROPDOWN` | True | The folder to move the email to. |

**propertySettings for `moveEmailToFolder`:**
```json
"propertySettings": {
  "messageId": { "type": "MANUAL" },
  "destinationFolderId": { "type": "MANUAL" }
}
```

#### 8. `sendDraftEmail` — Send Draft Email

> Sends a draft email message.

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `messageId` | Draft Email | `DROPDOWN` | True | Select the draft email message to send. |

**propertySettings for `sendDraftEmail`:**
```json
"propertySettings": {
  "messageId": { "type": "MANUAL" }
}
```

#### 9. `forwardEmail` — Forward Email

> Forwards an email message.

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `messageId` | Email | `DROPDOWN` | True | Select the email message to forward. |
| 2 | `recipients` | To Email(s) | `ARRAY` | True | — |
| 3 | `comment` | Comment | `LONG_TEXT` | False | Optional comment to include with the forwarded message. |

**propertySettings for `forwardEmail`:**
```json
"propertySettings": {
  "messageId": { "type": "MANUAL" },
  "recipients": { "type": "MANUAL" },
  "comment": { "type": "MANUAL" }
}
```

#### 10. `findEmail` — Find Email

> Searches for emails using full-text search.

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `searchQuery` | Search Query | `SHORT_TEXT` | True | Search terms to find emails (e.g., "from:john@example.com", "subject:urgent", "hasAttachments:true") |
| 2 | `folderId` | Folder | `DROPDOWN` | False | Search in a specific folder. Leave empty to search all folders. |
| 3 | `top` | Max Results | `NUMBER` | False | Maximum number of results to return (1-1000). |

**propertySettings for `findEmail`:**
```json
"propertySettings": {
  "searchQuery": { "type": "MANUAL" },
  "folderId": { "type": "MANUAL" },
  "top": { "type": "MANUAL" }
}
```

#### 11. `delete_email` — Delete Email

> Delete an email from a shared or own mailbox.

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `messageId` | Email | `DROPDOWN` | True | Select the email message to delete. |

**propertySettings for `delete_email`:**
```json
"propertySettings": {
  "messageId": { "type": "MANUAL" }
}
```

#### 12. `copy_email` — Copy Email

> Create a duplicate of an email in a different folder.

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `messageId` | Email | `DROPDOWN` | True | Select the email message to copy. |
| 2 | `destinationFolderId` | Destination Folder | `DROPDOWN` | True | Folder where the copied email will be placed. |

**propertySettings for `copy_email`:**
```json
"propertySettings": {
  "messageId": { "type": "MANUAL" },
  "destinationFolderId": { "type": "MANUAL" }
}
```

#### 13. `flag_email` — Flag / Unflag Email

> Update the follow-up flag on an email.

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `messageId` | Email | `DROPDOWN` | True | Select the email message to flag or unflag. |
| 2 | `flagStatus` | Flag Status | `STATIC_DROPDOWN` | True | Choose whether to flag, complete, or clear the flag. |

**propertySettings for `flag_email`:**
```json
"propertySettings": {
  "messageId": { "type": "MANUAL" },
  "flagStatus": { "type": "MANUAL" }
}
```

#### 14. `mark_email_read_unread` — Mark Email as Read/Unread

> Update the read status of an email.

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `messageId` | Email | `DROPDOWN` | True | Select the email message to update. |
| 2 | `isRead` | Read Status | `STATIC_DROPDOWN` | True | — |

**propertySettings for `mark_email_read_unread`:**
```json
"propertySettings": {
  "messageId": { "type": "MANUAL" },
  "isRead": { "type": "MANUAL" }
}
```

#### 15. `set_email_importance` — Set Email Importance

> Update an email's importance level.

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `messageId` | Email | `DROPDOWN` | True | Select the email message to update. |
| 2 | `importance` | Importance | `STATIC_DROPDOWN` | True | — |

**propertySettings for `set_email_importance`:**
```json
"propertySettings": {
  "messageId": { "type": "MANUAL" },
  "importance": { "type": "MANUAL" }
}
```

#### 16. `create_folder` — Create Folder

> Create a new mail folder in your mailbox.

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `displayName` | Folder Name | `SHORT_TEXT` | True | — |
| 2 | `parentFolderId` | Parent Folder ID | `SHORT_TEXT` | False | Optional. ID of the parent folder. Leave empty to create in the root of your mailbox. |

**propertySettings for `create_folder`:**
```json
"propertySettings": {
  "displayName": { "type": "MANUAL" },
  "parentFolderId": { "type": "MANUAL" }
}
```

#### 17. `custom_api_call` — Custom API Call

> Make a custom API call to a specific endpoint

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `url` |  | `DYNAMIC` | True | — |
| 2 | `method` | Method | `STATIC_DROPDOWN` | True | — |
| 3 | `headers` | Headers | `OBJECT` | True | Authorization headers are injected automatically from your connection. |
| 4 | `queryParams` | Query Parameters | `OBJECT` | True | — |
| 5 | `body` | Body | `JSON` | False | — |
| 6 | `response_is_binary` | Response is Binary ? | `CHECKBOX` | False | Enable for files like PDFs, images, etc.. |
| 7 | `failsafe` | No Error on Failure | `CHECKBOX` | False | — |
| 8 | `timeout` | Timeout (in seconds) | `NUMBER` | False | — |

**propertySettings for `custom_api_call`:**
```json
"propertySettings": {
  "url": { "type": "MANUAL", "schema": {} },
  "method": { "type": "MANUAL" },
  "headers": { "type": "MANUAL", "schema": {} },
  "queryParams": { "type": "MANUAL", "schema": {} },
  "body": { "type": "MANUAL", "schema": {} },
  "response_is_binary": { "type": "MANUAL" },
  "failsafe": { "type": "MANUAL" },
  "timeout": { "type": "MANUAL" }
}
```

### Triggers (6)

#### 1. 🔔 `newEmail` — New Email

- **Trigger Type:** `POLLING`
- **Description:** Triggers when a new email is received in the inbox.

**Parameters:** None — this trigger fires automatically.

#### 2. 🔔 `newEmailInFolder` — New Email in Folder

- **Trigger Type:** `POLLING`
- **Description:** Triggers when a new email is delivered into the specified folder.

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `folderId` | Folder | `DROPDOWN` | True | — |

#### 3. 🔔 `newAttachment` — New Attachment

- **Trigger Type:** `POLLING`
- **Description:** Triggers when a new email containing one or more attachments arrives.

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `folderId` | Folder | `DROPDOWN` | False | Monitor attachments in a specific folder. Leave empty to monitor all folders. |

#### 4. 🔔 `newEmailMatchingSearch` — New Email Matching Search

- **Trigger Type:** `POLLING`
- **Description:** Triggers when a new email arrives in your mailbox that matches a search query (subject, body, or sender).

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `searchQuery` | Search Query | `SHORT_TEXT` | True | Search text to match in subject, body, or sender (same syntax as Outlook search). |

#### 5. 🔔 `newEmailInSharedMailbox` — New Email in Shared Mailbox

- **Trigger Type:** `POLLING`
- **Description:** Triggers when a new email is received in the inbox of a shared mailbox you have access to.

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `mailboxUserPrincipalName` | Shared Mailbox Address | `SHORT_TEXT` | True | User principal name (email address) of the shared mailbox (for example, shared@contoso.com). |

#### 6. 🔔 `newFlaggedEmail` — New Flagged Email

- **Trigger Type:** `POLLING`
- **Description:** Triggers when an email in your mailbox is flagged for follow-up.

**Parameters:** None — this trigger fires automatically.

---

## Microsoft Teams (v2.0.0)

- **Package:** `@puchoaistudio/tool-microsoft-teams`
- **Version:** `2.0.0`
- **Categories:** BUSINESS_INTELLIGENCE, COMMUNICATION
- **Description:** Communicate and collaborate with your team using Microsoft Teams. Send messages to channels and chats, create channels, and track new team interactions.

**Authentication:** `OAUTH2` (Required: True)

**Scopes:** openid, email, profile, offline_access, User.Read, Channel.Create, Channel.ReadBasic.All, ChannelMessage.Send, Team.ReadBasic.All, Chat.ReadWrite, ChannelMessage.Read.All, TeamMember.Read.All, User.ReadBasic.All, Presence.Read.All

### Actions (11)

#### 1. `microsoft_teams_create_channel` — Create Channel

> Create a new channel in Microsoft Teams.

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `teamId` | Team ID | `DROPDOWN` | True | — |
| 2 | `channelDisplayName` | Channel Name | `SHORT_TEXT` | True | — |
| 3 | `channelDescription` | Channel Description | `LONG_TEXT` | False | — |

**propertySettings for `microsoft_teams_create_channel`:**
```json
"propertySettings": {
  "teamId": { "type": "MANUAL" },
  "channelDisplayName": { "type": "MANUAL" },
  "channelDescription": { "type": "MANUAL" }
}
```

#### 2. `microsoft_teams_send_channel_message` — Send Channel Message

> Sends a message to a teams's channel.

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `teamId` | Team ID | `DROPDOWN` | True | — |
| 2 | `channelId` | Channel ID | `DROPDOWN` | True | — |
| 3 | `contentType` | Content Type | `STATIC_DROPDOWN` | True | — |
| 4 | `content` | Message | `LONG_TEXT` | True | — |

**propertySettings for `microsoft_teams_send_channel_message`:**
```json
"propertySettings": {
  "teamId": { "type": "MANUAL" },
  "channelId": { "type": "MANUAL" },
  "contentType": { "type": "MANUAL" },
  "content": { "type": "MANUAL" }
}
```

#### 3. `microsoft_teams_send_chat_message` — Send Chat Message

> Sends a message in an existing chat.

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `chatId` | Chat ID | `DROPDOWN` | True | — |
| 2 | `contentType` | Content Type | `STATIC_DROPDOWN` | True | — |
| 3 | `content` | Message | `LONG_TEXT` | True | — |

**propertySettings for `microsoft_teams_send_chat_message`:**
```json
"propertySettings": {
  "chatId": { "type": "MANUAL" },
  "contentType": { "type": "MANUAL" },
  "content": { "type": "MANUAL" }
}
```

#### 4. `microsoft_teams_reply_to_channel_message` — Reply to Channel Message

> Post a reply to an existing channel message.

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `teamId` | Team ID | `DROPDOWN` | True | — |
| 2 | `channelId` | Channel ID | `DROPDOWN` | True | — |
| 3 | `messageId` | Message ID | `SHORT_TEXT` | True | ID of the parent message to reply to. |
| 4 | `contentType` | Content Type | `STATIC_DROPDOWN` | True | — |
| 5 | `content` | Message | `LONG_TEXT` | True | — |

**propertySettings for `microsoft_teams_reply_to_channel_message`:**
```json
"propertySettings": {
  "teamId": { "type": "MANUAL" },
  "channelId": { "type": "MANUAL" },
  "messageId": { "type": "MANUAL" },
  "contentType": { "type": "MANUAL" },
  "content": { "type": "MANUAL" }
}
```

#### 5. `microsoft_teams_create_chat_and_send_message` — Create Chat & Send Message

> Start a new chat and send an initial message.

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `teamId` | Team ID | `DROPDOWN` | True | — |
| 2 | `members` | Member | `MULTI_SELECT_DROPDOWN` | True | — |
| 3 | `contentType` | Message Content Type | `STATIC_DROPDOWN` | True | — |
| 4 | `content` | Initial Message | `LONG_TEXT` | True | — |

**propertySettings for `microsoft_teams_create_chat_and_send_message`:**
```json
"propertySettings": {
  "teamId": { "type": "MANUAL" },
  "members": { "type": "MANUAL" },
  "contentType": { "type": "MANUAL" },
  "content": { "type": "MANUAL" }
}
```

#### 6. `microsoft_teams_create_private_channel` — Create Private Channel

> Create a new private channel in a team.

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `teamId` | Team ID | `DROPDOWN` | True | — |
| 2 | `channelDisplayName` | Channel Name | `SHORT_TEXT` | True | — |
| 3 | `channelDescription` | Channel Description | `LONG_TEXT` | False | — |

**propertySettings for `microsoft_teams_create_private_channel`:**
```json
"propertySettings": {
  "teamId": { "type": "MANUAL" },
  "channelDisplayName": { "type": "MANUAL" },
  "channelDescription": { "type": "MANUAL" }
}
```

#### 7. `microsoft_teams_get_chat_message` — Get Chat Message

> Fetch a specific chat message by chat and message ID.

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `chatId` | Chat ID | `DROPDOWN` | True | — |
| 2 | `messageId` | Message ID | `SHORT_TEXT` | True | The ID of the message to retrieve. |

**propertySettings for `microsoft_teams_get_chat_message`:**
```json
"propertySettings": {
  "chatId": { "type": "MANUAL" },
  "messageId": { "type": "MANUAL" }
}
```

#### 8. `microsoft_teams_get_channel_message` — Get Channel Message

> Fetch a specific channel message by team, channel, and message ID (optionally a reply).

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `teamId` | Team ID | `DROPDOWN` | True | — |
| 2 | `channelId` | Channel ID | `DROPDOWN` | True | — |
| 3 | `messageId` | Message ID | `SHORT_TEXT` | True | The ID of the channel message to retrieve. |
| 4 | `replyId` | Reply ID (optional) | `SHORT_TEXT` | False | Provide to fetch a specific reply under the message. |

**propertySettings for `microsoft_teams_get_channel_message`:**
```json
"propertySettings": {
  "teamId": { "type": "MANUAL" },
  "channelId": { "type": "MANUAL" },
  "messageId": { "type": "MANUAL" },
  "replyId": { "type": "MANUAL" }
}
```

#### 9. `microsoft_teams_find_channel` — Find Channel

> Finds channels by name.

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `teamId` | Team ID | `DROPDOWN` | True | — |
| 2 | `channelName` | Channel Name | `SHORT_TEXT` | True | — |

**propertySettings for `microsoft_teams_find_channel`:**
```json
"propertySettings": {
  "teamId": { "type": "MANUAL" },
  "channelName": { "type": "MANUAL" }
}
```

#### 10. `microsoft_teams_find_team_member` — Find Team Member

> Finds a team member by email or display name.

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `teamId` | Team ID | `DROPDOWN` | True | — |
| 2 | `searchBy` | Search By | `STATIC_DROPDOWN` | True | — |
| 3 | `searchValue` | searchValue | `SHORT_TEXT` | True | Email address or name to search for. |

**propertySettings for `microsoft_teams_find_team_member`:**
```json
"propertySettings": {
  "teamId": { "type": "MANUAL" },
  "searchBy": { "type": "MANUAL" },
  "searchValue": { "type": "MANUAL" }
}
```

#### 11. `custom_api_call` — Custom API Call

> Make a custom API call to a specific endpoint

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `url` |  | `DYNAMIC` | True | — |
| 2 | `method` | Method | `STATIC_DROPDOWN` | True | — |
| 3 | `headers` | Headers | `OBJECT` | True | Authorization headers are injected automatically from your connection. |
| 4 | `queryParams` | Query Parameters | `OBJECT` | True | — |
| 5 | `body` | Body | `JSON` | False | — |
| 6 | `response_is_binary` | Response is Binary ? | `CHECKBOX` | False | Enable for files like PDFs, images, etc.. |
| 7 | `failsafe` | No Error on Failure | `CHECKBOX` | False | — |
| 8 | `timeout` | Timeout (in seconds) | `NUMBER` | False | — |

**propertySettings for `custom_api_call`:**
```json
"propertySettings": {
  "url": { "type": "MANUAL", "schema": {} },
  "method": { "type": "MANUAL" },
  "headers": { "type": "MANUAL", "schema": {} },
  "queryParams": { "type": "MANUAL", "schema": {} },
  "body": { "type": "MANUAL", "schema": {} },
  "response_is_binary": { "type": "MANUAL" },
  "failsafe": { "type": "MANUAL" },
  "timeout": { "type": "MANUAL" }
}
```

### Triggers (4)

#### 1. 🔔 `new-channel-message` — New Channel Message

- **Trigger Type:** `POLLING`
- **Description:** Triggers when a new message is posted in a channel.

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `teamId` | Team ID | `DROPDOWN` | True | — |
| 2 | `channelId` | Channel ID | `DROPDOWN` | True | — |

#### 2. 🔔 `new-channel` — New Channel

- **Trigger Type:** `POLLING`
- **Description:** Triggers when a new channel is created in a team.

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `teamId` | Team ID | `DROPDOWN` | True | — |

#### 3. 🔔 `new-chat` — New Chat

- **Trigger Type:** `POLLING`
- **Description:** Triggers when a new chat is created.

**Parameters:** None — this trigger fires automatically.

#### 4. 🔔 `new-chat-message` — New Chat Message

- **Trigger Type:** `POLLING`
- **Description:** Triggers when a new message is received in a chat.

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `chatId` | Chat ID | `DROPDOWN` | True | — |

---

## SMTP (v2.0.0)

- **Package:** `@puchoaistudio/tool-smtp`
- **Version:** `2.0.0`
- **Categories:** CORE
- **Description:** Send emails using Simple Mail Transfer Protocol

**Authentication:** `CUSTOM_AUTH` (Required: True)

### Actions (1)

#### 1. `send-email` — Send Email

> Send an email using a custom SMTP server.

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `from` | From Email | `SHORT_TEXT` | True | — |
| 2 | `senderName` | Sender Name | `SHORT_TEXT` | False | — |
| 3 | `to` | To | `ARRAY` | True | — |
| 4 | `cc` | CC | `ARRAY` | False | — |
| 5 | `replyTo` | Reply To | `SHORT_TEXT` | False | — |
| 6 | `bcc` | BCC | `ARRAY` | False | — |
| 7 | `subject` | Subject | `SHORT_TEXT` | True | — |
| 8 | `body_type` | Body Type | `STATIC_DROPDOWN` | True | — |
| 9 | `body` | Body | `LONG_TEXT` | True | — |
| 10 | `customHeaders` | Custom Headers | `OBJECT` | False | — |
| 11 | `attachments` | Attachments | `ARRAY` | False | — |

**propertySettings for `send-email`:**
```json
"propertySettings": {
  "from": { "type": "MANUAL" },
  "senderName": { "type": "MANUAL" },
  "to": { "type": "MANUAL" },
  "cc": { "type": "MANUAL" },
  "replyTo": { "type": "MANUAL" },
  "bcc": { "type": "MANUAL" },
  "subject": { "type": "MANUAL" },
  "body_type": { "type": "MANUAL" },
  "body": { "type": "MANUAL", "schema": {} },
  "customHeaders": { "type": "MANUAL", "schema": {} },
  "attachments": { "type": "MANUAL" }
}
```

---

## SendGrid (v2.0.0)

- **Package:** `@puchoaistudio/tool-sendgrid`
- **Version:** `2.0.0`
- **Categories:** COMMUNICATION, MARKETING
- **Description:** Email delivery service for sending transactional and marketing emails

**Authentication:** `SECRET_TEXT` (Required: True)

### Actions (3)

#### 1. `send_email` — Send Email

> Send a text or HTML email

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `to` | To | `ARRAY` | True | Emails of the recipients |
| 2 | `from` | From (Email) | `SHORT_TEXT` | True | Sender email, must be on your SendGrid |
| 3 | `from_name` | From (Name) | `SHORT_TEXT` | False | Sender name |
| 4 | `reply_to` | Reply To | `SHORT_TEXT` | False | Email to receive replies on (defaults to sender) |
| 5 | `subject` | Subject | `SHORT_TEXT` | True | — |
| 6 | `content_type` | Content Type | `DROPDOWN` | True | — |
| 7 | `content` | Content | `SHORT_TEXT` | True | HTML is only allowed if you selected HTML as type |

**propertySettings for `send_email`:**
```json
"propertySettings": {
  "to": { "type": "MANUAL" },
  "from": { "type": "MANUAL" },
  "from_name": { "type": "MANUAL" },
  "reply_to": { "type": "MANUAL" },
  "subject": { "type": "MANUAL" },
  "content_type": { "type": "MANUAL" },
  "content": { "type": "MANUAL" }
}
```

#### 2. `send_dynamic_template` — Send Dynamic Template

> Send an email using a dynamic template

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `to` | To | `ARRAY` | True | Emails of the recipients |
| 2 | `from_name` | From (Name) | `SHORT_TEXT` | False | Sender name |
| 3 | `from` | From (Email) | `SHORT_TEXT` | True | Sender email, must be on your SendGrid |
| 4 | `template_id` | Template Id | `SHORT_TEXT` | True | Dynamic template id |
| 5 | `template_data` | Template Data | `JSON` | True | Dynamic template data |
| 6 | `reply_to` | Reply To | `SHORT_TEXT` | False | Email to receive replies on (defaults to sender) |

**propertySettings for `send_dynamic_template`:**
```json
"propertySettings": {
  "to": { "type": "MANUAL" },
  "from_name": { "type": "MANUAL" },
  "from": { "type": "MANUAL" },
  "template_id": { "type": "MANUAL" },
  "template_data": { "type": "MANUAL" },
  "reply_to": { "type": "MANUAL" }
}
```

#### 3. `custom_api_call` — Custom API Call

> Make a custom API call to a specific endpoint

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `url` |  | `DYNAMIC` | True | — |
| 2 | `method` | Method | `STATIC_DROPDOWN` | True | — |
| 3 | `headers` | Headers | `OBJECT` | True | Authorization headers are injected automatically from your connection. |
| 4 | `queryParams` | Query Parameters | `OBJECT` | True | — |
| 5 | `body` | Body | `JSON` | False | — |
| 6 | `response_is_binary` | Response is Binary ? | `CHECKBOX` | False | Enable for files like PDFs, images, etc.. |
| 7 | `failsafe` | No Error on Failure | `CHECKBOX` | False | — |
| 8 | `timeout` | Timeout (in seconds) | `NUMBER` | False | — |

**propertySettings for `custom_api_call`:**
```json
"propertySettings": {
  "url": { "type": "MANUAL", "schema": {} },
  "method": { "type": "MANUAL" },
  "headers": { "type": "MANUAL", "schema": {} },
  "queryParams": { "type": "MANUAL", "schema": {} },
  "body": { "type": "MANUAL", "schema": {} },
  "response_is_binary": { "type": "MANUAL" },
  "failsafe": { "type": "MANUAL" },
  "timeout": { "type": "MANUAL" }
}
```

---

## Slack (v2.0.3)

- **Package:** `@puchoaistudio/tool-slack`
- **Version:** `2.0.3`
- **Categories:** COMMUNICATION
- **Description:** Channel-based messaging platform

**Authentication:** `OAUTH2` (Required: True)

**Scopes:** channels:read, channels:manage, channels:history, chat:write, groups:read, groups:write, groups:history, reactions:read, mpim:read, mpim:write, mpim:history, im:write, im:read, im:history, users:read, files:write, files:read, users:read.email, reactions:write, usergroups:read, chat:write.customize, links:read, links:write, emoji:read, users.profile:read, channels:write.invites, groups:write.invites, reminders:write

### Actions (35)

#### 1. `slack-add-reaction-to-message` — Add Reaction to Message

> Add an emoji reaction to a message.

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `info` | Markdown | `MARKDOWN` | False |  	Please make sure add the bot to the channel by following these steps: 	  1. Type /invite in the channel's chat. 	  ... |
| 2 | `channel` | Channel | `DROPDOWN` | True | You can get the Channel ID by right-clicking on the channel and selecting 'View Channel Details.' |
| 3 | `ts` | Message Timestamp | `SHORT_TEXT` | True | Please provide the timestamp of the message you wish to react, such as `1710304378.475129`. Alternatively, you can ea... |
| 4 | `reaction` | Reaction (emoji) name | `SHORT_TEXT` | True | e.g.`thumbsup` |

**propertySettings for `slack-add-reaction-to-message`:**
```json
"propertySettings": {
  "info": { "type": "MANUAL" },
  "channel": { "type": "MANUAL" },
  "ts": { "type": "MANUAL" },
  "reaction": { "type": "MANUAL" }
}
```

#### 2. `send_direct_message` — Send Message To A User

> Send message to a user

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `userId` | User | `DROPDOWN` | True | — |
| 2 | `text` | Message | `LONG_TEXT` | True | — |
| 3 | `username` | Username | `SHORT_TEXT` | False | The username of the bot |
| 4 | `profilePicture` | Profile Picture | `SHORT_TEXT` | False | The profile picture of the bot |
| 5 | `blocks` | Block Kit blocks | `JSON` | False | See https://api.slack.com/block-kit for specs |

**propertySettings for `send_direct_message`:**
```json
"propertySettings": {
  "userId": { "type": "MANUAL" },
  "text": { "type": "MANUAL" },
  "username": { "type": "MANUAL" },
  "profilePicture": { "type": "MANUAL" },
  "blocks": { "type": "MANUAL" }
}
```

#### 3. `send_channel_message` — Send Message To A Channel

> Send message to a channel

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `info` | Markdown | `MARKDOWN` | False |  	Please make sure add the bot to the channel by following these steps: 	  1. Type /invite in the channel's chat. 	  ... |
| 2 | `channel` | Channel | `DROPDOWN` | True | You can get the Channel ID by right-clicking on the channel and selecting 'View Channel Details.' |
| 3 | `text` | Message | `LONG_TEXT` | True | The text of your message |
| 4 | `username` | Username | `SHORT_TEXT` | False | The username of the bot |
| 5 | `profilePicture` | Profile Picture | `SHORT_TEXT` | False | The profile picture of the bot |
| 6 | `file` | Attachment | `FILE` | False | — |
| 7 | `threadTs` | Thread ts | `SHORT_TEXT` | False | Provide the ts (timestamp) value of the **parent** message to make this message a reply. Do not use the ts value of t... |
| 8 | `blocks` | Block Kit blocks | `JSON` | False | See https://api.slack.com/block-kit for specs |

**propertySettings for `send_channel_message`:**
```json
"propertySettings": {
  "info": { "type": "MANUAL" },
  "channel": { "type": "MANUAL" },
  "text": { "type": "MANUAL" },
  "username": { "type": "MANUAL" },
  "profilePicture": { "type": "MANUAL" },
  "file": { "type": "MANUAL" },
  "threadTs": { "type": "MANUAL" },
  "blocks": { "type": "MANUAL" }
}
```

#### 4. `request_approval_direct_message` — Request Approval from A User

> Send approval message to a user and then wait until the message is approved or disapproved

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `userId` | User | `DROPDOWN` | True | — |
| 2 | `text` | Message | `LONG_TEXT` | True | — |
| 3 | `username` | Username | `SHORT_TEXT` | False | The username of the bot |
| 4 | `profilePicture` | Profile Picture | `SHORT_TEXT` | False | The profile picture of the bot |

**propertySettings for `request_approval_direct_message`:**
```json
"propertySettings": {
  "userId": { "type": "MANUAL" },
  "text": { "type": "MANUAL" },
  "username": { "type": "MANUAL" },
  "profilePicture": { "type": "MANUAL" }
}
```

#### 5. `request_approval_message` — Request Approval in a Channel

> Send approval message to a channel and then wait until the message is approved or disapproved

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `info` | Markdown | `MARKDOWN` | False |  	Please make sure add the bot to the channel by following these steps: 	  1. Type /invite in the channel's chat. 	  ... |
| 2 | `channel` | Channel | `DROPDOWN` | True | You can get the Channel ID by right-clicking on the channel and selecting 'View Channel Details.' |
| 3 | `text` | Message | `LONG_TEXT` | True | — |
| 4 | `username` | Username | `SHORT_TEXT` | False | The username of the bot |
| 5 | `profilePicture` | Profile Picture | `SHORT_TEXT` | False | The profile picture of the bot |

**propertySettings for `request_approval_message`:**
```json
"propertySettings": {
  "info": { "type": "MANUAL" },
  "channel": { "type": "MANUAL" },
  "text": { "type": "MANUAL" },
  "username": { "type": "MANUAL" },
  "profilePicture": { "type": "MANUAL" }
}
```

#### 6. `request_action_direct_message` — Request Action from A User

> Send a message to a user and wait until the user selects an action

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `userId` | User | `DROPDOWN` | True | — |
| 2 | `text` | Message | `LONG_TEXT` | True | — |
| 3 | `actions` | Action Buttons | `ARRAY` | True | — |
| 4 | `username` | Username | `SHORT_TEXT` | False | The username of the bot |
| 5 | `profilePicture` | Profile Picture | `SHORT_TEXT` | False | The profile picture of the bot |

**propertySettings for `request_action_direct_message`:**
```json
"propertySettings": {
  "userId": { "type": "MANUAL" },
  "text": { "type": "MANUAL" },
  "actions": { "type": "MANUAL" },
  "username": { "type": "MANUAL" },
  "profilePicture": { "type": "MANUAL" }
}
```

#### 7. `request_action_message` — Request Action in A Channel

> Send a message in a channel and wait until an action is selected

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `info` | Markdown | `MARKDOWN` | False |  	Please make sure add the bot to the channel by following these steps: 	  1. Type /invite in the channel's chat. 	  ... |
| 2 | `channel` | Channel | `DROPDOWN` | True | You can get the Channel ID by right-clicking on the channel and selecting 'View Channel Details.' |
| 3 | `text` | Message | `LONG_TEXT` | True | — |
| 4 | `actions` | Action Buttons | `ARRAY` | True | — |
| 5 | `username` | Username | `SHORT_TEXT` | False | The username of the bot |
| 6 | `profilePicture` | Profile Picture | `SHORT_TEXT` | False | The profile picture of the bot |

**propertySettings for `request_action_message`:**
```json
"propertySettings": {
  "info": { "type": "MANUAL" },
  "channel": { "type": "MANUAL" },
  "text": { "type": "MANUAL" },
  "actions": { "type": "MANUAL" },
  "username": { "type": "MANUAL" },
  "profilePicture": { "type": "MANUAL" }
}
```

#### 8. `uploadFile` — Upload file

> Upload file without sharing it to a channel or user

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `file` | Attachment | `FILE` | True | — |
| 2 | `title` | Title | `SHORT_TEXT` | False | — |
| 3 | `filename` | Filename | `SHORT_TEXT` | False | — |
| 4 | `channel` | Channel | `DROPDOWN` | False | You can get the Channel ID by right-clicking on the channel and selecting 'View Channel Details.' |

**propertySettings for `uploadFile`:**
```json
"propertySettings": {
  "file": { "type": "MANUAL" },
  "title": { "type": "MANUAL" },
  "filename": { "type": "MANUAL" },
  "channel": { "type": "MANUAL" }
}
```

#### 9. `get-file` — Get File

> Return information about a given file ID.

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `fileId` | File ID | `SHORT_TEXT` | True | You can pass the file ID from the New Message Trigger payload. |

**propertySettings for `get-file`:**
```json
"propertySettings": {
  "fileId": { "type": "MANUAL" }
}
```

#### 10. `searchMessages` — Search messages

> Searches for messages matching a query

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `query` | Search query | `SHORT_TEXT` | True | — |

**propertySettings for `searchMessages`:**
```json
"propertySettings": {
  "query": { "type": "MANUAL" }
}
```

#### 11. `slack-find-user-by-email` — Find User by Email

> Finds a user by matching against their email address.

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `email` | Email | `SHORT_TEXT` | True | — |

**propertySettings for `slack-find-user-by-email`:**
```json
"propertySettings": {
  "email": { "type": "MANUAL" }
}
```

#### 12. `slack-find-user-by-handle` — Find User by Handle

> Finds a user by matching against their Slack handle.

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `handle` | Handle | `SHORT_TEXT` | True | User handle (display name), without the leading @ |

**propertySettings for `slack-find-user-by-handle`:**
```json
"propertySettings": {
  "handle": { "type": "MANUAL" }
}
```

#### 13. `find-user-by-id` — Find User by ID

> Finds a user by their ID.

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `id` | ID | `SHORT_TEXT` | True | — |

**propertySettings for `find-user-by-id`:**
```json
"propertySettings": {
  "id": { "type": "MANUAL" }
}
```

#### 14. `updateMessage` — Update message

> Update an existing message

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `info` | Markdown | `MARKDOWN` | False |  	Please make sure add the bot to the channel by following these steps: 	  1. Type /invite in the channel's chat. 	  ... |
| 2 | `channel` | Channel | `DROPDOWN` | True | You can get the Channel ID by right-clicking on the channel and selecting 'View Channel Details.' |
| 3 | `ts` | Message Timestamp | `SHORT_TEXT` | True | Please provide the timestamp of the message you wish to update, such as `1710304378.475129`. Alternatively, you can e... |
| 4 | `text` | Message | `LONG_TEXT` | True | The updated text of your message |
| 5 | `blocks` | Block Kit blocks | `JSON` | False | See https://api.slack.com/block-kit for specs |

**propertySettings for `updateMessage`:**
```json
"propertySettings": {
  "info": { "type": "MANUAL" },
  "channel": { "type": "MANUAL" },
  "ts": { "type": "MANUAL" },
  "text": { "type": "MANUAL" },
  "blocks": { "type": "MANUAL" }
}
```

#### 15. `slack-create-channel` — Create Channel

> Creates a new channel.

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `channelName` | Channel Name | `SHORT_TEXT` | True | — |
| 2 | `isPrivate` | Is Private? | `CHECKBOX` | False | — |

**propertySettings for `slack-create-channel`:**
```json
"propertySettings": {
  "channelName": { "type": "MANUAL" },
  "isPrivate": { "type": "MANUAL" }
}
```

#### 16. `slack-update-profile` — Update Profile

> Update basic profile field such as name or title.

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `firstName` | First Name | `SHORT_TEXT` | False | — |
| 2 | `lastName` | Last Name | `SHORT_TEXT` | False | — |
| 3 | `email` | Email | `SHORT_TEXT` | False | Changing a user's email address will send an email to both the old and new addresses, and also post a slackbot messag... |
| 4 | `userId` | User | `SHORT_TEXT` | False | ID of user to change. This argument may only be specified by admins on paid teams.You can use **Find User by Email** ... |

**propertySettings for `slack-update-profile`:**
```json
"propertySettings": {
  "firstName": { "type": "MANUAL" },
  "lastName": { "type": "MANUAL" },
  "email": { "type": "MANUAL" },
  "userId": { "type": "MANUAL" }
}
```

#### 17. `getChannelHistory` — Get channel history

> Retrieve all messages from a specific channel ("conversation") between specified timestamps

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `info` | Markdown | `MARKDOWN` | False |  	Please make sure add the bot to the channel by following these steps: 	  1. Type /invite in the channel's chat. 	  ... |
| 2 | `channel` | Channel | `DROPDOWN` | True | You can get the Channel ID by right-clicking on the channel and selecting 'View Channel Details.' |
| 3 | `oldest` | Oldest | `NUMBER` | False | Only messages after this timestamp will be included in results |
| 4 | `latest` | Latest | `NUMBER` | False | Only messages before this timestamp will be included in results. Default is the current time |
| 5 | `inclusive` | Inclusive | `CHECKBOX` | True | Include messages with oldest or latest timestamps in results. Ignored unless either timestamp is specified |
| 6 | `includeAllMetadata` | Include all metadata | `CHECKBOX` | True | Return all metadata associated with each message |

**propertySettings for `getChannelHistory`:**
```json
"propertySettings": {
  "info": { "type": "MANUAL" },
  "channel": { "type": "MANUAL" },
  "oldest": { "type": "MANUAL" },
  "latest": { "type": "MANUAL" },
  "inclusive": { "type": "MANUAL" },
  "includeAllMetadata": { "type": "MANUAL" }
}
```

#### 18. `slack-set-user-status` — Set User Status

> Sets a user's custom status

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `text` | Text | `SHORT_TEXT` | True | — |
| 2 | `emoji` | Emoji | `SHORT_TEXT` | False | Emoji shortname (standard or custom), e.g. :tada: or :train: |
| 3 | `expiration` | Expires at | `NUMBER` | False | Unix timestamp - if not set, the status will not expire |

**propertySettings for `slack-set-user-status`:**
```json
"propertySettings": {
  "text": { "type": "MANUAL" },
  "emoji": { "type": "MANUAL" },
  "expiration": { "type": "MANUAL" }
}
```

#### 19. `markdownToSlackFormat` — Markdown to Slack format

> Convert Markdown-formatted text to Slack's pseudo - markdown syntax

- **Requires Auth:** False

**Parameters:** None

#### 20. `retrieveThreadMessages` — Retrieve Thread Messages

> Retrieves thread messages by channel and thread timestamp.

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `channel` | Channel | `DROPDOWN` | True | You can get the Channel ID by right-clicking on the channel and selecting 'View Channel Details.' |
| 2 | `threadTs` | Thread ts | `SHORT_TEXT` | True | Provide the ts (timestamp) value of the **parent** message to retrieve replies of this message. Do not use the ts val... |

**propertySettings for `retrieveThreadMessages`:**
```json
"propertySettings": {
  "channel": { "type": "MANUAL" },
  "threadTs": { "type": "MANUAL" }
}
```

#### 21. `set-channel-topic` — Set Channel Topic

> Sets the topic on a selected channel.

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `info` | Markdown | `MARKDOWN` | False |  	Please make sure add the bot to the channel by following these steps: 	  1. Type /invite in the channel's chat. 	  ... |
| 2 | `channel` | Channel | `DROPDOWN` | True | You can get the Channel ID by right-clicking on the channel and selecting 'View Channel Details.' |
| 3 | `topic` | Topic | `LONG_TEXT` | True | — |

**propertySettings for `set-channel-topic`:**
```json
"propertySettings": {
  "info": { "type": "MANUAL" },
  "channel": { "type": "MANUAL" },
  "topic": { "type": "MANUAL" }
}
```

#### 22. `get-message` — Get Message by Timestamp

> Retrieves a specific message from a channel history using the message's timestamp.

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `info` | Markdown | `MARKDOWN` | False |  	Please make sure add the bot to the channel by following these steps: 	  1. Type /invite in the channel's chat. 	  ... |
| 2 | `channel` | Channel | `DROPDOWN` | True | You can get the Channel ID by right-clicking on the channel and selecting 'View Channel Details.' |
| 3 | `ts` | Message Timestamp | `SHORT_TEXT` | True | Please provide the timestamp of the message you wish to retrieve, such as `1710304378.475129`. Alternatively, you can... |

**propertySettings for `get-message`:**
```json
"propertySettings": {
  "info": { "type": "MANUAL" },
  "channel": { "type": "MANUAL" },
  "ts": { "type": "MANUAL" }
}
```

#### 23. `invite-user-to-channel` — Invite User to Channel

> Invites an existing User to an existing channel.

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `info` | Markdown | `MARKDOWN` | False |  	Please make sure add the bot to the channel by following these steps: 	  1. Type /invite in the channel's chat. 	  ... |
| 2 | `channel` | Channel | `DROPDOWN` | True | You can get the Channel ID by right-clicking on the channel and selecting 'View Channel Details.' |
| 3 | `userId` | User | `DROPDOWN` | True | — |

**propertySettings for `invite-user-to-channel`:**
```json
"propertySettings": {
  "info": { "type": "MANUAL" },
  "channel": { "type": "MANUAL" },
  "userId": { "type": "MANUAL" }
}
```

#### 24. `send-private-channel-message` — Send Private Channel Message

> Send a message to a specific private channel

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `privateChannel` | Private Channel | `DROPDOWN` | True | Select the private channel to send the message to |
| 2 | `text` | Message | `LONG_TEXT` | True | The text of your message |
| 3 | `username` | Username | `SHORT_TEXT` | False | The username to display for this message (optional) |
| 4 | `profilePicture` | Profile Picture URL | `SHORT_TEXT` | False | URL for the profile picture to display with this message (optional) |
| 5 | `threadTs` | Thread Timestamp | `SHORT_TEXT` | False | Provide the ts (timestamp) value of the parent message to make this message a reply. For example: 1710304378.475129. ... |
| 6 | `file` | File Attachment | `FILE` | False | Attach a file to the message |
| 7 | `blocks` | Blocks | `JSON` | False | Advanced message formatting using Slack blocks (optional) |
| 8 | `includeTextInBlocks` | Include Text in Blocks | `CHECKBOX` | True | Include the text message as the first block |

**propertySettings for `send-private-channel-message`:**
```json
"propertySettings": {
  "privateChannel": { "type": "MANUAL" },
  "text": { "type": "MANUAL" },
  "username": { "type": "MANUAL" },
  "profilePicture": { "type": "MANUAL" },
  "threadTs": { "type": "MANUAL" },
  "file": { "type": "MANUAL" },
  "blocks": { "type": "MANUAL" },
  "includeTextInBlocks": { "type": "MANUAL" }
}
```

#### 25. `delete-message` — Delete Message

> Delete a specific message from a channel

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `channel` | Channel | `DROPDOWN` | True | Select the channel where the message is located |
| 2 | `messageTimestamp` | Message Timestamp | `SHORT_TEXT` | True | The timestamp of the message to delete (e.g., 1710304378.475129). You can get this from the message link or by copyin... |
| 3 | `reason` | Reason (Optional) | `SHORT_TEXT` | False | Optional reason for deleting the message (for logging purposes) |
| 4 | `confirmDeletion` | Confirm Deletion | `CHECKBOX` | True | Check this box to confirm you want to delete the message. This action cannot be undone. |

**propertySettings for `delete-message`:**
```json
"propertySettings": {
  "channel": { "type": "MANUAL" },
  "messageTimestamp": { "type": "MANUAL" },
  "reason": { "type": "MANUAL" },
  "confirmDeletion": { "type": "MANUAL" }
}
```

#### 26. `remove-user-from-channel` — Remove User from Channel

> Remove a user from a specific channel

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `channel` | Channel | `DROPDOWN` | True | Select the channel to remove the user from |
| 2 | `user` | User | `DROPDOWN` | True | Select the user to remove from the channel |
| 3 | `reason` | Reason (Optional) | `SHORT_TEXT` | False | Optional reason for removing the user (for logging purposes) |
| 4 | `confirmRemoval` | Confirm Removal | `CHECKBOX` | True | Check this box to confirm you want to remove the user from the channel. This action cannot be undone. |
| 5 | `notifyUser` | Notify User | `CHECKBOX` | True | Send a notification to the user about being removed from the channel |

**propertySettings for `remove-user-from-channel`:**
```json
"propertySettings": {
  "channel": { "type": "MANUAL" },
  "user": { "type": "MANUAL" },
  "reason": { "type": "MANUAL" },
  "confirmRemoval": { "type": "MANUAL" },
  "notifyUser": { "type": "MANUAL" }
}
```

#### 27. `create-private-channel` — Create Private Channel

> Create a new private channel in Slack

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `channelName` | Channel Name | `SHORT_TEXT` | True | Name for the new private channel (without the # symbol) |
| 2 | `channelPurpose` | Channel Purpose | `LONG_TEXT` | False | Purpose or description of the private channel (optional) |
| 3 | `channelTopic` | Channel Topic | `SHORT_TEXT` | False | Topic for the private channel (optional) |
| 4 | `inviteUsers` | Invite Users | `MULTI_SELECT_DROPDOWN` | False | Select users to invite to the private channel (optional) |
| 5 | `isPrivate` | Make Channel Private | `CHECKBOX` | True | Create the channel as private (recommended for sensitive discussions) |
| 6 | `notifyChannel` | Send Welcome Message | `CHECKBOX` | True | Send a welcome message to the channel after creation |
| 7 | `welcomeMessage` | Welcome Message | `LONG_TEXT` | False | Custom welcome message to send to the channel (optional) |

**propertySettings for `create-private-channel`:**
```json
"propertySettings": {
  "channelName": { "type": "MANUAL" },
  "channelPurpose": { "type": "MANUAL" },
  "channelTopic": { "type": "MANUAL" },
  "inviteUsers": { "type": "MANUAL" },
  "isPrivate": { "type": "MANUAL" },
  "notifyChannel": { "type": "MANUAL" },
  "welcomeMessage": { "type": "MANUAL" }
}
```

#### 28. `add-reminder` — Add Reminder

> Create a reminder in Slack for yourself or another user

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `text` | Reminder Text | `LONG_TEXT` | True | What you want to be reminded about |
| 2 | `time` | Reminder Time | `SHORT_TEXT` | True | When to send the reminder. Examples: "in 30 minutes", "tomorrow at 9am", "next Monday at 2pm", "2024-03-15 14:30", "e... |
| 3 | `user` | User (Optional) | `DROPDOWN` | False | Select a user to set the reminder for (leave empty for yourself). Note: Only works for the authenticated user. |
| 4 | `channel` | Channel (Not Supported) | `DROPDOWN` | False | Channel reminders are not supported with user token. This option is disabled. |
| 5 | `recurring` | Recurring Reminder | `CHECKBOX` | True | Make this a recurring reminder |
| 6 | `recurrence` | Recurrence Pattern | `DROPDOWN` | False | How often should the reminder repeat (only used if recurring is enabled) |
| 7 | `priority` | Priority | `DROPDOWN` | True | Set the priority level for this reminder |
| 8 | `notes` | Additional Notes | `LONG_TEXT` | False | Any additional notes or context for the reminder (optional) |

**propertySettings for `add-reminder`:**
```json
"propertySettings": {
  "text": { "type": "MANUAL" },
  "time": { "type": "MANUAL" },
  "user": { "type": "MANUAL" },
  "channel": { "type": "MANUAL" },
  "recurring": { "type": "MANUAL" },
  "recurrence": { "type": "MANUAL" },
  "priority": { "type": "MANUAL" },
  "notes": { "type": "MANUAL" }
}
```

#### 29. `find-public-channel` — Find Public Channel

> Search for and find public channels in your Slack workspace

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `searchQuery` | Search Query | `SHORT_TEXT` | True | Search for channels by name or topic (e.g., "general", "project", "marketing") |
| 2 | `includeArchived` | Include Archived Channels | `CHECKBOX` | True | Include archived channels in the search results |
| 3 | `maxResults` | Maximum Results | `NUMBER` | True | Maximum number of channels to return (1-100) |
| 4 | `sortBy` | Sort By | `DROPDOWN` | True | How to sort the search results |
| 5 | `includeChannelDetails` | Include Channel Details | `CHECKBOX` | True | Include detailed information about each channel (topic, purpose, member count, etc.) |

**propertySettings for `find-public-channel`:**
```json
"propertySettings": {
  "searchQuery": { "type": "MANUAL" },
  "includeArchived": { "type": "MANUAL" },
  "maxResults": { "type": "MANUAL" },
  "sortBy": { "type": "MANUAL" },
  "includeChannelDetails": { "type": "MANUAL" }
}
```

#### 30. `edit-message` — Edit Message

> Edit an existing message in a Slack channel

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `channel` | Channel | `DROPDOWN` | True | Select the channel where the message is located |
| 2 | `messageTimestamp` | Message Timestamp | `SHORT_TEXT` | True | The timestamp of the message to edit (e.g., 1710304378.475129). You can get this from the message link or by copying ... |
| 3 | `newText` | New Message Text | `LONG_TEXT` | True | The new text content for the message |
| 4 | `blocks` | Message Blocks (Optional) | `JSON` | False | Slack blocks to replace the message content (optional). If provided, this will override the text content. |
| 5 | `includeTextInBlocks` | Include Text in Blocks | `CHECKBOX` | True | Automatically include the text as a section block when using custom blocks |
| 6 | `linkNames` | Link Names | `CHECKBOX` | True | Find and link channel names and usernames in the message |
| 7 | `parse` | Parse Mode | `DROPDOWN` | True | How to parse the message text |
| 8 | `confirmEdit` | Confirm Edit | `CHECKBOX` | True | Check this box to confirm you want to edit the message. This action will modify the original message. |

**propertySettings for `edit-message`:**
```json
"propertySettings": {
  "channel": { "type": "MANUAL" },
  "messageTimestamp": { "type": "MANUAL" },
  "newText": { "type": "MANUAL" },
  "blocks": { "type": "MANUAL" },
  "includeTextInBlocks": { "type": "MANUAL" },
  "linkNames": { "type": "MANUAL" },
  "parse": { "type": "MANUAL" },
  "confirmEdit": { "type": "MANUAL" }
}
```

#### 31. `find-user-by-name` — Find User by Name

> Search for Slack users by their display name or real name

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `searchQuery` | Search Query | `SHORT_TEXT` | True | Search for users by name (e.g., "john", "smith", "john smith") |
| 2 | `searchType` | Search Type | `DROPDOWN` | True | How to search for users |
| 3 | `caseSensitive` | Case Sensitive | `CHECKBOX` | True | Make the search case sensitive |
| 4 | `includeDeleted` | Include Deleted Users | `CHECKBOX` | True | Include deleted users in search results |
| 5 | `includeBots` | Include Bots | `CHECKBOX` | True | Include bot users in search results |
| 6 | `includeRestricted` | Include Restricted Users | `CHECKBOX` | True | Include restricted users in search results |
| 7 | `maxResults` | Maximum Results | `NUMBER` | True | Maximum number of users to return (1-100) |
| 8 | `sortBy` | Sort By | `DROPDOWN` | True | How to sort the search results |
| 9 | `includeProfileDetails` | Include Profile Details | `CHECKBOX` | True | Include detailed profile information (status, timezone, etc.) |

**propertySettings for `find-user-by-name`:**
```json
"propertySettings": {
  "searchQuery": { "type": "MANUAL" },
  "searchType": { "type": "MANUAL" },
  "caseSensitive": { "type": "MANUAL" },
  "includeDeleted": { "type": "MANUAL" },
  "includeBots": { "type": "MANUAL" },
  "includeRestricted": { "type": "MANUAL" },
  "maxResults": { "type": "MANUAL" },
  "sortBy": { "type": "MANUAL" },
  "includeProfileDetails": { "type": "MANUAL" }
}
```

#### 32. `find-user-by-username` — Find User by Username

> Search for Slack users by their username (handle)

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `username` | Username | `SHORT_TEXT` | True | Search for users by username (e.g., "john_doe", "jane.smith") |
| 2 | `caseSensitive` | Case Sensitive | `CHECKBOX` | True | Make the search case sensitive |
| 3 | `exactMatch` | Exact Match | `CHECKBOX` | True | Find only users with exact username match (not partial) |
| 4 | `includeDeleted` | Include Deleted Users | `CHECKBOX` | True | Include deleted users in search results |
| 5 | `includeBots` | Include Bots | `CHECKBOX` | True | Include bot users in search results |
| 6 | `includeRestricted` | Include Restricted Users | `CHECKBOX` | True | Include restricted users in search results |
| 7 | `maxResults` | Maximum Results | `NUMBER` | True | Maximum number of users to return (1-100) |
| 8 | `sortBy` | Sort By | `DROPDOWN` | True | How to sort the search results |
| 9 | `includeProfileDetails` | Include Profile Details | `CHECKBOX` | True | Include detailed profile information (status, timezone, etc.) |

**propertySettings for `find-user-by-username`:**
```json
"propertySettings": {
  "username": { "type": "MANUAL" },
  "caseSensitive": { "type": "MANUAL" },
  "exactMatch": { "type": "MANUAL" },
  "includeDeleted": { "type": "MANUAL" },
  "includeBots": { "type": "MANUAL" },
  "includeRestricted": { "type": "MANUAL" },
  "maxResults": { "type": "MANUAL" },
  "sortBy": { "type": "MANUAL" },
  "includeProfileDetails": { "type": "MANUAL" }
}
```

#### 33. `find-message` — Find Message

> Search for messages in Slack using various criteria.

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `query` | Search Query | `SHORT_TEXT` | True | Enter keywords, phrases, or search terms. Use Slack search syntax like "from:@username" or "in:#channel" |
| 2 | `channels` | Channels to Search | `MULTI_SELECT_DROPDOWN` | False | Leave empty to search all channels. You can also specify channels in the query using "in:#channel" |
| 3 | `users` | Users to Search | `MULTI_SELECT_DROPDOWN` | False | Leave empty to search all users. You can also specify users in the query using "from:@username" |
| 4 | `maxResults` | Maximum Results | `NUMBER` | True | Maximum number of messages to return (1-100) |
| 5 | `sortBy` | Sort By | `DROPDOWN` | True | How to sort the search results |
| 6 | `includeFiles` | Include File Messages | `CHECKBOX` | True | Include messages that contain files |
| 7 | `includeLinks` | Include Link Messages | `CHECKBOX` | True | Include messages that contain links |
| 8 | `includeThreads` | Include Thread Messages | `CHECKBOX` | True | Include messages from threads |
| 9 | `highlight` | Highlight Matches | `CHECKBOX` | True | Highlight the matching terms in the results |

**propertySettings for `find-message`:**
```json
"propertySettings": {
  "query": { "type": "MANUAL" },
  "channels": { "type": "MANUAL" },
  "users": { "type": "MANUAL" },
  "maxResults": { "type": "MANUAL" },
  "sortBy": { "type": "MANUAL" },
  "includeFiles": { "type": "MANUAL" },
  "includeLinks": { "type": "MANUAL" },
  "includeThreads": { "type": "MANUAL" },
  "highlight": { "type": "MANUAL" }
}
```

#### 34. `test_private_channel_access` — Test Private Channel Access

> Test access to private channels and list available channels

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `action` | Test Action | `STATIC_DROPDOWN` | True | — |
| 2 | `channelId` | Channel ID (for get info or send message) | `SHORT_TEXT` | False | Enter the channel ID (starts with G for private channels) |
| 3 | `testMessage` | Test Message | `SHORT_TEXT` | False | Message to send (for send message action) |
| 4 | `userId` | User ID (for get user info) | `SHORT_TEXT` | False | Enter the user ID (starts with U) |

**propertySettings for `test_private_channel_access`:**
```json
"propertySettings": {
  "action": { "type": "MANUAL" },
  "channelId": { "type": "MANUAL" },
  "testMessage": { "type": "MANUAL" },
  "userId": { "type": "MANUAL" }
}
```

#### 35. `custom_api_call` — Custom API Call

> Make a custom API call to a specific endpoint

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `url` |  | `DYNAMIC` | True | — |
| 2 | `method` | Method | `STATIC_DROPDOWN` | True | — |
| 3 | `headers` | Headers | `OBJECT` | True | Authorization headers are injected automatically from your connection. |
| 4 | `queryParams` | Query Parameters | `OBJECT` | True | — |
| 5 | `body` | Body | `JSON` | False | — |
| 6 | `response_is_binary` | Response is Binary ? | `CHECKBOX` | False | Enable for files like PDFs, images, etc.. |
| 7 | `failsafe` | No Error on Failure | `CHECKBOX` | False | — |
| 8 | `timeout` | Timeout (in seconds) | `NUMBER` | False | — |
| 9 | `useUserToken` | Use user token | `CHECKBOX` | True | Use user token instead of bot token |

**propertySettings for `custom_api_call`:**
```json
"propertySettings": {
  "url": { "type": "MANUAL", "schema": {} },
  "method": { "type": "MANUAL" },
  "headers": { "type": "MANUAL", "schema": {} },
  "queryParams": { "type": "MANUAL", "schema": {} },
  "body": { "type": "MANUAL", "schema": {} },
  "response_is_binary": { "type": "MANUAL" },
  "failsafe": { "type": "MANUAL" },
  "timeout": { "type": "MANUAL" },
  "useUserToken": { "type": "MANUAL" }
}
```

### Triggers (16)

#### 1. 🔔 `new-message` — New Public Message Posted Anywhere

- **Trigger Type:** `APP_WEBHOOK`
- **Description:** Triggers when a new message is posted to any channel.

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `ignoreBots` | Ignore Bot Messages ? | `CHECKBOX` | True | — |

#### 2. 🔔 `new-message-in-channel` — New Message Posted to Channel

- **Trigger Type:** `APP_WEBHOOK`
- **Description:** Triggers when a new message is posted to a specific #channel you choose.

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `info` | Markdown | `MARKDOWN` | False |  	Please make sure add the bot to the channel by following these steps: 	  1. Type /invite in the channel's chat. 	  ... |
| 2 | `channel` | Channel | `DROPDOWN` | True | You can get the Channel ID by right-clicking on the channel and selecting 'View Channel Details.' |
| 3 | `ignoreBots` | Ignore Bot Messages ? | `CHECKBOX` | True | — |

#### 3. 🔔 `new-direct-message` — New Direct Message

- **Trigger Type:** `APP_WEBHOOK`
- **Description:** Triggers when a message was posted in a direct message channel.

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `ignoreBots` | Ignore Bot Messages ? | `CHECKBOX` | True | — |
| 2 | `ignoreSelfMessages` | Ignore Message from Yourself ? | `CHECKBOX` | True | — |

#### 4. 🔔 `new_mention` — New Mention in Channel

- **Trigger Type:** `APP_WEBHOOK`
- **Description:** Triggers when a username is mentioned.

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `info` | Markdown | `MARKDOWN` | False |  	Please make sure add the bot to the channel by following these steps: 	  1. Type /invite in the channel's chat. 	  ... |
| 2 | `user` | User | `DROPDOWN` | True | — |
| 3 | `channels` | Channels | `MULTI_SELECT_DROPDOWN` | False | If no channel is selected, the flow will be triggered for username mentions in all channels |
| 4 | `ignoreBots` | Ignore Bot Messages ? | `CHECKBOX` | True | — |

#### 5. 🔔 `new-mention-in-direct-message` — New Mention in Direct Message

- **Trigger Type:** `APP_WEBHOOK`
- **Description:** Triggers when a username is mentioned in a direct message channel.

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `user` | User | `DROPDOWN` | True | — |
| 2 | `ignoreBots` | Ignore Bot Messages ? | `CHECKBOX` | True | — |
| 3 | `ignoreSelfMessages` | Ignore Message from Yourself ? | `CHECKBOX` | True | — |

#### 6. 🔔 `new_reaction_added` — New Reaction

- **Trigger Type:** `APP_WEBHOOK`
- **Description:** Triggers when a new reaction is added to a message

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `emojis` | Emojis (E.g fire, smile) | `ARRAY` | False | Select emojis to trigger on |
| 2 | `channel` | Channel | `DROPDOWN` | False | You can get the Channel ID by right-clicking on the channel and selecting 'View Channel Details.' |

#### 7. 🔔 `channel_created` — Channel created

- **Trigger Type:** `APP_WEBHOOK`
- **Description:** Triggers when a channel is created

**Parameters:** None — this trigger fires automatically.

#### 8. 🔔 `new_command` — New Command in Channel

- **Trigger Type:** `APP_WEBHOOK`
- **Description:** Triggers when a specific command is sent to the bot (e.g., @bot command arg1 arg2)

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `info` | Markdown | `MARKDOWN` | False |  	Please make sure add the bot to the channel by following these steps: 	  1. Type /invite in the channel's chat. 	  ... |
| 2 | `user` | User | `DROPDOWN` | True | — |
| 3 | `commands` | Commands | `ARRAY` | True | List of valid commands that the bot should respond to (e.g., help, ocr, remind) |
| 4 | `channels` | Channels | `MULTI_SELECT_DROPDOWN` | False | If no channel is selected, the flow will be triggered for commands in all channels |
| 5 | `ignoreBots` | Ignore Bot Messages ? | `CHECKBOX` | True | — |

#### 9. 🔔 `new-command-in-direct-message` — New Command in Direct Message

- **Trigger Type:** `APP_WEBHOOK`
- **Description:** Triggers when a specific command is sent to the bot (e.g., @bot command arg1 arg2) via Direct Message.

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `user` | User | `DROPDOWN` | True | — |
| 2 | `commands` | Commands | `ARRAY` | True | List of valid commands that the bot should respond to (e.g., help, ocr, remind) |
| 3 | `ignoreBots` | Ignore Bot Messages ? | `CHECKBOX` | True | — |
| 4 | `ignoreSelfMessages` | Ignore Message from Yourself ? | `CHECKBOX` | True | — |

#### 10. 🔔 `new-user` — New User

- **Trigger Type:** `APP_WEBHOOK`
- **Description:** Triggers when a new user is created / first joins your org.

**Parameters:** None — this trigger fires automatically.

#### 11. 🔔 `new-saved-message` — New Saved Message

- **Trigger Type:** `APP_WEBHOOK`
- **Description:** Triggers when you save a message.

**Parameters:** None — this trigger fires automatically.

#### 12. 🔔 `new-team-custom-emoji` — New Team Custom Emoji

- **Trigger Type:** `APP_WEBHOOK`
- **Description:** Triggers when a custom emoji has been added to a team.

**Parameters:** None — this trigger fires automatically.

#### 13. 🔔 `new-file` — New File Uploaded

- **Trigger Type:** `APP_WEBHOOK`
- **Description:** Triggers when a new file is uploaded to any channel.

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `ignoreBots` | Ignore Bot Uploads | `CHECKBOX` | True | Ignore files uploaded by bots |
| 2 | `fileTypes` | File Types to Monitor | `MULTI_SELECT_DROPDOWN` | False | Leave empty to monitor all file types |
| 3 | `channels` | Channels to Monitor | `MULTI_SELECT_DROPDOWN` | False | Leave empty to monitor all channels |
| 4 | `minFileSize` | Minimum File Size (bytes) | `NUMBER` | False | Only trigger for files larger than this size. Leave empty for no minimum. |
| 5 | `maxFileSize` | Maximum File Size (bytes) | `NUMBER` | False | Only trigger for files smaller than this size. Leave empty for no maximum. |

#### 14. 🔔 `new-message-from-query` — New Message From Query

- **Trigger Type:** `APP_WEBHOOK`
- **Description:** Triggers when a new message matches your search query.

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `query` | Search Query | `SHORT_TEXT` | True | Enter keywords, phrases, or search terms to match. Use Slack search syntax like "from:@username" or "in:#channel" |
| 2 | `ignoreBots` | Ignore Bot Messages | `CHECKBOX` | True | Ignore messages from bots |
| 3 | `channels` | Channels to Monitor | `MULTI_SELECT_DROPDOWN` | False | Leave empty to monitor all channels. You can also specify channels in the query using "in:#channel" |
| 4 | `users` | Users to Monitor | `MULTI_SELECT_DROPDOWN` | False | Leave empty to monitor all users. You can also specify users in the query using "from:@username" |
| 5 | `caseSensitive` | Case Sensitive | `CHECKBOX` | True | Make the search query case sensitive |
| 6 | `includeThreadReplies` | Include Thread Replies | `CHECKBOX` | True | Include messages that are replies in threads |
| 7 | `excludeSubtypes` | Exclude Message Types | `MULTI_SELECT_DROPDOWN` | False | Exclude certain types of messages from triggering |
| 8 | `debugMode` | Debug Mode | `CHECKBOX` | False | Enable debug mode to see all incoming data and bypass filters |

#### 15. 🔔 `new-message-in-private-channel` — New Message Posted to Private Channel

- **Trigger Type:** `APP_WEBHOOK`
- **Description:** Triggers when a new message is posted to any private channel.

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `ignoreBots` | Ignore Bot Messages | `CHECKBOX` | True | Ignore messages from bots |
| 2 | `privateChannels` | Private Channels to Monitor | `MULTI_SELECT_DROPDOWN` | False | Leave empty to monitor all private channels. Select specific private channels to monitor. |
| 3 | `includeThreadReplies` | Include Thread Replies | `CHECKBOX` | True | Include messages that are replies in threads |
| 4 | `excludeSubtypes` | Exclude Message Types | `MULTI_SELECT_DROPDOWN` | False | Exclude certain types of messages from triggering |
| 5 | `keywords` | Keywords Filter | `SHORT_TEXT` | False | Only trigger for messages containing these keywords (comma-separated). Leave empty to monitor all messages. |
| 6 | `caseSensitive` | Case Sensitive Keywords | `CHECKBOX` | True | Make the keywords filter case sensitive |

#### 16. 🔔 `new-pushed-message` — New Pushed Message

- **Trigger Type:** `APP_WEBHOOK`
- **Description:** Triggers when a new message is pushed via Slack API or mobile notifications.

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `ignoreBots` | Ignore Bot Messages | `CHECKBOX` | True | Ignore messages from bots |
| 2 | `channels` | Channels to Monitor | `MULTI_SELECT_DROPDOWN` | False | Leave empty to monitor all channels. Select specific channels to monitor. |
| 3 | `includeThreadReplies` | Include Thread Replies | `CHECKBOX` | True | Include messages that are replies in threads |
| 4 | `excludeSubtypes` | Exclude Message Types | `MULTI_SELECT_DROPDOWN` | False | Exclude certain types of messages from triggering |
| 5 | `keywords` | Keywords Filter | `SHORT_TEXT` | False | Only trigger for messages containing these keywords (comma-separated). Leave empty to monitor all messages. |
| 6 | `caseSensitive` | Case Sensitive Keywords | `CHECKBOX` | True | Make the keywords filter case sensitive |
| 7 | `includePushedMessages` | Include Pushed Messages Only | `CHECKBOX` | True | Only trigger for messages that were pushed via API or mobile notifications |
| 8 | `includeUrgentMessages` | Include Urgent Messages | `CHECKBOX` | True | Include messages marked as urgent or high priority |

---

## Telegram Bot (v2.0.0)

- **Package:** `@puchoaistudio/tool-telegram-bot`
- **Version:** `2.0.0`
- **Categories:** COMMUNICATION
- **Description:** Build chatbots for Telegram

**Authentication:** `SECRET_TEXT` (Required: True)

### Actions (5)

#### 1. `send_text_message` — Send Text Message

> Send a message through a Telegram bot

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `instructions` | Markdown | `MARKDOWN` | False |   **How to obtain Chat ID:** 1. Search for the bot "@getmyid_bot" in Telegram. 2. Start a conversation with the bot. ... |
| 2 | `chat_id` | Chat Id | `SHORT_TEXT` | True | — |
| 3 | `message_thread_id` | Message Thread Id | `SHORT_TEXT` | False | Unique identifier for the target message thread of the forums; for forums supergroups only |
| 4 | `format` | Format | `STATIC_DROPDOWN` | False | Choose format you want  |
| 5 | `instructions_format` | Markdown | `MARKDOWN` | False |  [Link example](https://core.telegram.org/bots/api#formatting-options)  |
| 6 | `web_page_preview` | Disable Web Page Preview | `CHECKBOX` | False | Disable link previews for links in this message |
| 7 | `message` | Message | `LONG_TEXT` | True | The message to be sent |
| 8 | `reply_markup` | Reply Markup | `JSON` | False | Additional interface options. A JSON-serialized object for an inline keyboard, custom reply keyboard, instructions to... |

**propertySettings for `send_text_message`:**
```json
"propertySettings": {
  "instructions": { "type": "MANUAL" },
  "chat_id": { "type": "MANUAL" },
  "message_thread_id": { "type": "MANUAL" },
  "format": { "type": "MANUAL" },
  "instructions_format": { "type": "MANUAL" },
  "web_page_preview": { "type": "MANUAL" },
  "message": { "type": "MANUAL" },
  "reply_markup": { "type": "MANUAL" }
}
```

#### 2. `send_media` — Send Media

> Send a media message through a Telegram bot

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `instructions` | Markdown | `MARKDOWN` | False |   **How to obtain Chat ID:** 1. Search for the bot "@getmyid_bot" in Telegram. 2. Start a conversation with the bot. ... |
| 2 | `chat_id` | Chat Id | `SHORT_TEXT` | True | — |
| 3 | `message_thread_id` | Message Thread Id | `SHORT_TEXT` | False | Unique identifier for the target message thread of the forums; for forums supergroups only |
| 4 | `media_type` | Media Type | `STATIC_DROPDOWN` | False | — |
| 5 | `media` | Media Properties | `DYNAMIC` | False | — |
| 6 | `format` | Format | `STATIC_DROPDOWN` | False | Choose format you want  |
| 7 | `instructions_format` | Markdown | `MARKDOWN` | False |  [Link example](https://core.telegram.org/bots/api#formatting-options)  |
| 8 | `message` | Message | `LONG_TEXT` | True | The message to be sent |
| 9 | `reply_markup` | Reply Markup | `JSON` | False | Additional interface options. A JSON-serialized object for an inline keyboard, custom reply keyboard, instructions to... |

**propertySettings for `send_media`:**
```json
"propertySettings": {
  "instructions": { "type": "MANUAL" },
  "chat_id": { "type": "MANUAL" },
  "message_thread_id": { "type": "MANUAL" },
  "media_type": { "type": "MANUAL" },
  "media": { "type": "MANUAL", "schema": {} },
  "format": { "type": "MANUAL" },
  "instructions_format": { "type": "MANUAL" },
  "message": { "type": "MANUAL" },
  "reply_markup": { "type": "MANUAL" }
}
```

#### 3. `get_chat_member` — Get Chat Member

> Get member info (or null) for provided chat id and user id

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `instructions` | Markdown | `MARKDOWN` | False |  **How to obtain Chat ID:** 1. Search for the bot "@getmyid_bot" in Telegram. 2. Start a conversation with the bot. 3... |
| 2 | `chat_id` | Chat Id | `SHORT_TEXT` | True | — |
| 3 | `user_id` | User Id | `SHORT_TEXT` | True | Unique identifier for the user |

**propertySettings for `get_chat_member`:**
```json
"propertySettings": {
  "instructions": { "type": "MANUAL" },
  "chat_id": { "type": "MANUAL" },
  "user_id": { "type": "MANUAL" }
}
```

#### 4. `create_invite_link` — Create Invite Link

> Create an invite link for a chat

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `instructions` | Markdown | `MARKDOWN` | False |  **How to obtain Chat ID:** 1. Search for the bot "@getmyid_bot" in Telegram. 2. Start a conversation with the bot. 3... |
| 2 | `chat_id` | Chat Id | `SHORT_TEXT` | True | — |
| 3 | `name` | Name | `SHORT_TEXT` | False | Name of the invite link (max 32 chars) |
| 4 | `expire_date` | Expire Date | `DATE_TIME` | False | Point in time when the link will expire |
| 5 | `member_limit` | Member Limit | `NUMBER` | False | Maximum number of users that can be members of the chat simultaneously after joining the chat via this invite link; 1... |

**propertySettings for `create_invite_link`:**
```json
"propertySettings": {
  "instructions": { "type": "MANUAL" },
  "chat_id": { "type": "MANUAL" },
  "name": { "type": "MANUAL" },
  "expire_date": { "type": "MANUAL" },
  "member_limit": { "type": "MANUAL" }
}
```

#### 5. `custom_api_call` — Custom API Call

> Make a custom API call to a specific endpoint

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `url` |  | `DYNAMIC` | True | — |
| 2 | `method` | Method | `STATIC_DROPDOWN` | True | — |
| 3 | `headers` | Headers | `OBJECT` | True | Authorization headers are injected automatically from your connection. |
| 4 | `queryParams` | Query Parameters | `OBJECT` | True | — |
| 5 | `body` | Body | `JSON` | False | — |
| 6 | `response_is_binary` | Response is Binary ? | `CHECKBOX` | False | Enable for files like PDFs, images, etc.. |
| 7 | `failsafe` | No Error on Failure | `CHECKBOX` | False | — |
| 8 | `timeout` | Timeout (in seconds) | `NUMBER` | False | — |

**propertySettings for `custom_api_call`:**
```json
"propertySettings": {
  "url": { "type": "MANUAL", "schema": {} },
  "method": { "type": "MANUAL" },
  "headers": { "type": "MANUAL", "schema": {} },
  "queryParams": { "type": "MANUAL", "schema": {} },
  "body": { "type": "MANUAL", "schema": {} },
  "response_is_binary": { "type": "MANUAL" },
  "failsafe": { "type": "MANUAL" },
  "timeout": { "type": "MANUAL" }
}
```

### Triggers (1)

#### 1. 🔔 `new_telegram_message` — New message

- **Trigger Type:** `WEBHOOK`
- **Description:** Triggers when Telegram receives a new message

**Parameters:** None — this trigger fires automatically.

---

## Twilio (v2.0.0)

- **Package:** `@puchoaistudio/tool-twilio`
- **Version:** `2.0.0`
- **Categories:** COMMUNICATION
- **Description:** Cloud communications platform for building SMS, Voice & Messaging applications

**Authentication:** `BASIC_AUTH` (Required: True)

### Actions (3)

#### 1. `send_sms` — Send SMS

> Send a new SMS message

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `from` | From | `DROPDOWN` | True | The phone number to send the message from |
| 2 | `body` | Message Body | `SHORT_TEXT` | True | The body of the message to send |
| 3 | `to` | To | `SHORT_TEXT` | True | The phone number to send the message to |

**propertySettings for `send_sms`:**
```json
"propertySettings": {
  "from": { "type": "MANUAL" },
  "body": { "type": "MANUAL", "schema": {} },
  "to": { "type": "MANUAL" }
}
```

#### 2. `call_phone` — Call Phone

> Make a phone call using Twilio

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `from` | From | `DROPDOWN` | True | The phone number to send the message from |
| 2 | `to` | To | `SHORT_TEXT` | True | The phone number to call |
| 3 | `message` | Message | `LONG_TEXT` | True | The message to say during the call |
| 4 | `voice` | Voice | `DROPDOWN` | False | Select the voice for the call |
| 5 | `language` | Language | `DROPDOWN` | False | Select the language for the call |
| 6 | `send_digits` | Send Digits | `SHORT_TEXT` | False | DTMF tones to send during the call (e.g., 1234 for keypad presses) |
| 7 | `status_callback` | Status Callback URL | `SHORT_TEXT` | False | URL to send status callbacks to (optional) |
| 8 | `status_callback_method` | Status Callback Method | `DROPDOWN` | False | HTTP method for status callbacks |

**propertySettings for `call_phone`:**
```json
"propertySettings": {
  "from": { "type": "MANUAL" },
  "to": { "type": "MANUAL" },
  "message": { "type": "MANUAL" },
  "voice": { "type": "MANUAL" },
  "language": { "type": "MANUAL" },
  "send_digits": { "type": "MANUAL" },
  "status_callback": { "type": "MANUAL" },
  "status_callback_method": { "type": "MANUAL" }
}
```

#### 3. `custom_api_call` — Custom API Call

> Make a custom API call to a specific endpoint

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `url` |  | `DYNAMIC` | True | — |
| 2 | `method` | Method | `STATIC_DROPDOWN` | True | — |
| 3 | `headers` | Headers | `OBJECT` | True | Authorization headers are injected automatically from your connection. |
| 4 | `queryParams` | Query Parameters | `OBJECT` | True | — |
| 5 | `body` | Body | `JSON` | False | — |
| 6 | `response_is_binary` | Response is Binary ? | `CHECKBOX` | False | Enable for files like PDFs, images, etc.. |
| 7 | `failsafe` | No Error on Failure | `CHECKBOX` | False | — |
| 8 | `timeout` | Timeout (in seconds) | `NUMBER` | False | — |

**propertySettings for `custom_api_call`:**
```json
"propertySettings": {
  "url": { "type": "MANUAL", "schema": {} },
  "method": { "type": "MANUAL" },
  "headers": { "type": "MANUAL", "schema": {} },
  "queryParams": { "type": "MANUAL", "schema": {} },
  "body": { "type": "MANUAL", "schema": {} },
  "response_is_binary": { "type": "MANUAL" },
  "failsafe": { "type": "MANUAL" },
  "timeout": { "type": "MANUAL" }
}
```

### Triggers (1)

#### 1. 🔔 `new_incoming_sms` — New Incoming SMS

- **Trigger Type:** `POLLING`
- **Description:** Triggers when a new SMS message is received

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `phone_number` | From | `DROPDOWN` | True | The phone number to send the message from |

---

## WhatsApp Business (v2.0.11)

- **Package:** `@puchoaistudio/tool-whatsapp`
- **Version:** `2.0.11`
- **Categories:** 
- **Description:** Manage your WhatsApp business account

**Authentication:** `CUSTOM_AUTH` (Required: True)

### Actions (4)

#### 1. `sendMessage` — Send Message

> Send a text message through WhatsApp

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `phone_number_id` | Phone Number ID | `DROPDOWN` | True | Phone number ID that will be used to send the message. |
| 2 | `to` | To | `SHORT_TEXT` | True | The recipient of the message |
| 3 | `text` | Message | `LONG_TEXT` | True | The message to send |

**propertySettings for `sendMessage`:**
```json
"propertySettings": {
  "phone_number_id": { "type": "MANUAL" },
  "to": { "type": "MANUAL" },
  "text": { "type": "MANUAL" }
}
```

#### 2. `sendMedia` — Send Media

> Send a media message through WhatsApp

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `phone_number_id` | Phone Number ID | `DROPDOWN` | True | Phone number ID that will be used to send the message. |
| 2 | `to` | To | `SHORT_TEXT` | True | The recipient of the message |
| 3 | `type` | Type | `DROPDOWN` | True | The type of media to send |
| 4 | `media` | Media URL | `SHORT_TEXT` | True | The URL of the media to send |
| 5 | `caption` | Caption | `LONG_TEXT` | False | A caption for the media |
| 6 | `filename` | Filename | `LONG_TEXT` | False | Filename of the document to send |

**propertySettings for `sendMedia`:**
```json
"propertySettings": {
  "phone_number_id": { "type": "MANUAL" },
  "to": { "type": "MANUAL" },
  "type": { "type": "MANUAL" },
  "media": { "type": "MANUAL" },
  "caption": { "type": "MANUAL" },
  "filename": { "type": "MANUAL" }
}
```

#### 3. `send-template-message` — Send Template Message

> Sends a template message.

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `phone_number_id` | Phone Number ID | `DROPDOWN` | True | Phone number ID that will be used to send the message. |
| 2 | `to` | To | `SHORT_TEXT` | True | Recipient phone number. |
| 3 | `message_template_id` | Message Template ID | `DROPDOWN` | True | — |
| 4 | `message_template_fields` | Template Fields | `DYNAMIC` | True | — |

**propertySettings for `send-template-message`:**
```json
"propertySettings": {
  "phone_number_id": { "type": "MANUAL" },
  "to": { "type": "MANUAL" },
  "message_template_id": { "type": "MANUAL" },
  "message_template_fields": { "type": "MANUAL", "schema": {} }
}
```

#### 4. `send-template-message-variable` — Send Template Message(variable)

> Select WhatsApp Connection

- **Requires Auth:** False

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `whatsappconnection` | WhatsApp Connection | `DROPDOWN` | True | Select WhatsApp Connection |
| 2 | `connectionDetails` | Connection Details | `DYNAMIC` | False | — |

**propertySettings for `send-template-message-variable`:**
```json
"propertySettings": {
  "whatsappconnection": { "type": "MANUAL" },
  "connectionDetails": { "type": "MANUAL", "schema": {} }
}
```

---

## Zoho Mail (v2.0.2)

- **Package:** `@puchoaistudio/tool-zoho-mail`
- **Version:** `2.0.2`
- **Categories:** COMMUNICATION
- **Description:** Zoho Mail is a powerful email service that allows you to manage your email, contacts, and calendars efficiently.

**Authentication:** `OAUTH2` (Required: True)

**Scopes:** ZohoMail.accounts.READ, ZohoMail.messages.ALL, ZohoMail.folders.ALL, ZohoMail.tasks.ALL, ZohoMail.notes.ALL, ZohoMail.tags.ALL, ZohoMail.organization.READ, ZohoMail.organization.accounts.READ, ZohoMail.organization.accounts.CREATE, ZohoMail.organization.accounts.ALL, ZohoMail.organization.domains.READ, ZohoMail.organization.domains.ALL

### Actions (10)

#### 1. `get_email_details` — Get Email Details

> Retrieves full content and metadata of a specific email.

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `accountId` | Account | `DROPDOWN` | True | — |
| 2 | `folderId` | Folder | `DROPDOWN` | True | — |
| 3 | `messageId` | Message ID | `DROPDOWN` | True | The ID of the email message to retrieve. |

**propertySettings for `get_email_details`:**
```json
"propertySettings": {
  "accountId": { "type": "MANUAL" },
  "folderId": { "type": "MANUAL" },
  "messageId": { "type": "MANUAL" }
}
```

#### 2. `mark_email_as_read` — Mark Email as Read

> Marks an email as read.

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `accountId` | Account | `DROPDOWN` | True | — |
| 2 | `folderId` | Folder | `DROPDOWN` | True | — |
| 3 | `messageId` | Message ID | `DROPDOWN` | True | The ID of the email message to mark as read. |

**propertySettings for `mark_email_as_read`:**
```json
"propertySettings": {
  "accountId": { "type": "MANUAL" },
  "folderId": { "type": "MANUAL" },
  "messageId": { "type": "MANUAL" }
}
```

#### 3. `mark_email_as_unread` — Mark Emai as Unread

> Marks an email as unread.

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `accountId` | Account | `DROPDOWN` | True | — |
| 2 | `folderId` | Folder | `DROPDOWN` | True | — |
| 3 | `messageId` | Message ID | `DROPDOWN` | True | The ID of the email message to mark as unread. |

**propertySettings for `mark_email_as_unread`:**
```json
"propertySettings": {
  "accountId": { "type": "MANUAL" },
  "folderId": { "type": "MANUAL" },
  "messageId": { "type": "MANUAL" }
}
```

#### 4. `move_email` — Move Email to Folder

> Moves an email to a different folder.

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `accountId` | Account | `DROPDOWN` | True | — |
| 2 | `folderId` | Current Folder | `DROPDOWN` | True | — |
| 3 | `messageId` | Message ID | `DROPDOWN` | True | The ID of the email message to move. |
| 4 | `destfolderId` | Destination Folder | `DROPDOWN` | True | Select the folder to move the email to. |

**propertySettings for `move_email`:**
```json
"propertySettings": {
  "accountId": { "type": "MANUAL" },
  "folderId": { "type": "MANUAL" },
  "messageId": { "type": "MANUAL" },
  "destfolderId": { "type": "MANUAL" }
}
```

#### 5. `send_email` — Send Email

> Sends an email.

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `accountId` | Account | `DROPDOWN` | True | — |
| 2 | `fromAddress` | From Email Address | `DROPDOWN` | True | — |
| 3 | `toAddress` | To Email Address | `SHORT_TEXT` | True | Recipient's email address. |
| 4 | `subject` | Subject | `LONG_TEXT` | True | — |
| 5 | `mailFormat` | Mail Format | `STATIC_DROPDOWN` | True | — |
| 6 | `content` | Content | `LONG_TEXT` | True | HTML or plain text content of the email. |
| 7 | `ccAddress` | CC Email Address | `SHORT_TEXT` | False | CC recipient's email address. |
| 8 | `bccAddress` | BCC Email Address | `SHORT_TEXT` | False | BCC recipient's email address. |
| 9 | `askReceipt` | Ask for Read Receipt | `STATIC_DROPDOWN` | False | — |
| 10 | `attachment` | Attachment | `FILE` | False | — |
| 11 | `attachmentName` | Attachment Name | `SHORT_TEXT` | False | In case you want to change the name of the attachment. |

**propertySettings for `send_email`:**
```json
"propertySettings": {
  "accountId": { "type": "MANUAL" },
  "fromAddress": { "type": "MANUAL" },
  "toAddress": { "type": "MANUAL" },
  "subject": { "type": "MANUAL" },
  "mailFormat": { "type": "MANUAL" },
  "content": { "type": "MANUAL" },
  "ccAddress": { "type": "MANUAL" },
  "bccAddress": { "type": "MANUAL" },
  "askReceipt": { "type": "MANUAL" },
  "attachment": { "type": "MANUAL" },
  "attachmentName": { "type": "MANUAL" }
}
```

#### 6. `create_draft` — Create Draft

> Creates a new draft email.

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `accountId` | Account ID | `DROPDOWN` | True | — |
| 2 | `fromAddress` | From Address | `DROPDOWN` | True | — |
| 3 | `toAddress` | To Address | `SHORT_TEXT` | True | — |
| 4 | `cc` | CC | `SHORT_TEXT` | False | — |
| 5 | `bcc` | BCC | `SHORT_TEXT` | False | — |
| 6 | `subject` | Subject | `SHORT_TEXT` | True | — |
| 7 | `content` | Content | `LONG_TEXT` | True | — |
| 8 | `isHtml` | Is HTML | `CHECKBOX` | False | — |

**propertySettings for `create_draft`:**
```json
"propertySettings": {
  "accountId": { "type": "MANUAL" },
  "fromAddress": { "type": "MANUAL" },
  "toAddress": { "type": "MANUAL" },
  "cc": { "type": "MANUAL" },
  "bcc": { "type": "MANUAL" },
  "subject": { "type": "MANUAL" },
  "content": { "type": "MANUAL" },
  "isHtml": { "type": "MANUAL" }
}
```

#### 7. `create_folder` — Create Folder

> Creates a new folder in Zoho Mail.

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `accountId` | Account ID | `DROPDOWN` | True | — |
| 2 | `folderName` | Folder Name | `SHORT_TEXT` | True | — |
| 3 | `parentFolderId` | Parent Folder ID | `DROPDOWN` | False | — |

**propertySettings for `create_folder`:**
```json
"propertySettings": {
  "accountId": { "type": "MANUAL" },
  "folderName": { "type": "MANUAL" },
  "parentFolderId": { "type": "MANUAL" }
}
```

#### 8. `create_task` — Create Task

> Creates a new personal task in Zoho Mail.

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `taskTitle` | Task Title | `SHORT_TEXT` | True | — |
| 2 | `taskContent` | Task Description | `LONG_TEXT` | False | — |
| 3 | `priority` | Priority | `STATIC_DROPDOWN` | False | — |

**propertySettings for `create_task`:**
```json
"propertySettings": {
  "taskTitle": { "type": "MANUAL" },
  "taskContent": { "type": "MANUAL" },
  "priority": { "type": "MANUAL" }
}
```

#### 9. `create_tag` — Create Tag

> Creates a new tag in Zoho Mail.

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `accountId` | Account ID | `DROPDOWN` | True | — |
| 2 | `displayName` | Tag Name | `SHORT_TEXT` | True | — |
| 3 | `color` | Tag Color | `SHORT_TEXT` | False | Hex color code (e.g., #FF0000). Defaults to #ffd700. |

**propertySettings for `create_tag`:**
```json
"propertySettings": {
  "accountId": { "type": "MANUAL" },
  "displayName": { "type": "MANUAL" },
  "color": { "type": "MANUAL" }
}
```

#### 10. `custom_api_call` — Custom API Call

> Make a custom API call to a specific endpoint

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `url` |  | `DYNAMIC` | True | — |
| 2 | `method` | Method | `STATIC_DROPDOWN` | True | — |
| 3 | `headers` | Headers | `OBJECT` | True | Authorization headers are injected automatically from your connection. |
| 4 | `queryParams` | Query Parameters | `OBJECT` | True | — |
| 5 | `body` | Body | `JSON` | False | — |
| 6 | `response_is_binary` | Response is Binary ? | `CHECKBOX` | False | Enable for files like PDFs, images, etc.. |
| 7 | `failsafe` | No Error on Failure | `CHECKBOX` | False | — |
| 8 | `timeout` | Timeout (in seconds) | `NUMBER` | False | — |

**propertySettings for `custom_api_call`:**
```json
"propertySettings": {
  "url": { "type": "MANUAL", "schema": {} },
  "method": { "type": "MANUAL" },
  "headers": { "type": "MANUAL", "schema": {} },
  "queryParams": { "type": "MANUAL", "schema": {} },
  "body": { "type": "MANUAL", "schema": {} },
  "response_is_binary": { "type": "MANUAL" },
  "failsafe": { "type": "MANUAL" },
  "timeout": { "type": "MANUAL" }
}
```

### Triggers (3)

#### 1. 🔔 `new_email_received` — New Email Received

- **Trigger Type:** `POLLING`
- **Description:** Triggers when a new email is received in a specified folder (or inbox).

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `accountId` | Account | `DROPDOWN` | True | — |
| 2 | `folderId` | Folder | `DROPDOWN` | False | Select the folder to watch. If empty, watches the inbox/all messages based on API default. |

#### 2. 🔔 `new_email_matching_search` — New Email Matching Search

- **Trigger Type:** `POLLING`
- **Description:** Triggers when a new email matching the search criteria is received.

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `accountId` | Account | `DROPDOWN` | True | — |
| 2 | `searchKey` | Search Key | `SHORT_TEXT` | True | Search criteria (e.g., from:admin, subject:urgent) |

#### 3. 🔔 `new_tagged_email` — New Tagged Email

- **Trigger Type:** `POLLING`
- **Description:** Triggers when a new email with a specific tag is received.

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `accountId` | Account | `DROPDOWN` | True | — |
| 2 | `tagId` | Tag | `DROPDOWN` | True | — |

---

## seven (v2.0.0)

- **Package:** `@puchoaistudio/tool-seven`
- **Version:** `2.0.0`
- **Categories:** MARKETING
- **Description:** Business Messaging Gateway

**Authentication:** `SECRET_TEXT` (Required: True)

### Actions (3)

#### 1. `send-sms` — Send SMS

> Sends an SMS to one or more recipients.

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `to` | To | `ARRAY` | True | Recipient numbers of the SMS. |
| 2 | `delay` | Delay | `DATE_TIME` | False | — |
| 3 | `flash` | Flash SMS ? | `CHECKBOX` | False | — |
| 4 | `from` | From | `SHORT_TEXT` | False | — |
| 5 | `text` | Message Body | `LONG_TEXT` | True | The body of the message to send. |

**propertySettings for `send-sms`:**
```json
"propertySettings": {
  "to": { "type": "MANUAL" },
  "delay": { "type": "MANUAL" },
  "flash": { "type": "MANUAL" },
  "from": { "type": "MANUAL" },
  "text": { "type": "MANUAL" }
}
```

#### 2. `send-voice-call` — Send Voice Call

> Creates a new Text-To-Speech call to a number.

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `to` | To | `SHORT_TEXT` | True | Recipient number(s) of the voice calls. |
| 2 | `from` | From | `SHORT_TEXT` | False | — |
| 3 | `text` | Message Body | `LONG_TEXT` | True | Text message to be read out. |

**propertySettings for `send-voice-call`:**
```json
"propertySettings": {
  "to": { "type": "MANUAL" },
  "from": { "type": "MANUAL" },
  "text": { "type": "MANUAL" }
}
```

#### 3. `lookup` — Lookup Phone Numbers

> Get information about CNAM, HLR, MNP, RCS capabilities and Number formats.

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `type` | Type | `STATIC_DROPDOWN` | True | — |
| 2 | `numbers` | Numbers | `ARRAY` | True | The phone numbers to look up. |

**propertySettings for `lookup`:**
```json
"propertySettings": {
  "type": { "type": "MANUAL" },
  "numbers": { "type": "MANUAL" }
}
```

### Triggers (1)

#### 1. 🔔 `new_incoming_sms` — New Incoming SMS

- **Trigger Type:** `WEBHOOK`
- **Description:** Triggers when a new SMS message is received

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `from` | Phone Number | `SHORT_TEXT` | False | Optionally limit inbound SMS to this particular phone number. |

---
