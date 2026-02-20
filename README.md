# Kemet Marketing Engine

This is a standalone service for handling WhatsApp communications, webhooks, and automated marketing campaigns.

## Setup
1. Install dependencies:
   ```bash
   npm install
   ```
2. Configure `.env` (use `.env.example` as a template).
3. Run the service:
   ```bash
   npm start
   ```

## Key Features
- **WhatsApp Webhooks**: Real-time handling of incoming messages and status updates.
- **Dynamic Lead Creation**: Automatically creates leads in the CRM when a new contact messages via WhatsApp.
- **Campaign Execution**: Batch sending of WhatsApp template messages.
- **Template Sync**: Keeps local template data in sync with Meta's servers.
