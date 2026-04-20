# Notion Database Setup

Create a new **full-page database** in Notion with these exact property names and types:

| Property name | Type     | Notes                                              |
|---------------|----------|----------------------------------------------------|
| Name          | Title    | Auto-created                                       |
| Handle        | Text     | Twitter @handle                                    |
| Followers     | Number   | Integer                                            |
| Industry      | Select   | Add options as they come in                        |
| Score         | Number   | 0–100 lead quality score                           |
| DM Open       | Checkbox | Whether their Twitter DMs are open                 |
| Status        | Select   | New / DM Sent / Replied / Interested / Not interested / Closed |
| Tweet         | Text     | The tweet that triggered the lead                  |
| DM Draft      | Text     | AI-generated outreach message                      |
| Tags          | Multi-select | e.g. Founder, High intent, Pain point           |
| Twitter URL   | URL      | Direct link to their profile                       |

## Steps

1. Go to notion.so → New page → `/database` (full page)
2. Add all properties above
3. Click ··· (top right) → **Connections** → find your integration and add it
4. Copy the database ID from the URL:
   - URL looks like: `https://notion.so/yourworkspace/XXXXXXXXXXXXXXXX?v=...`
   - The `XXXXXXXXXXXXXXXX` part (32 chars) is your **Database ID**
5. Paste into the app Config page

## Getting your Notion Integration Token

1. Go to https://www.notion.so/my-integrations
2. Click **New integration**
3. Name it "Outreach Engine", select your workspace
4. Copy the **Internal Integration Token** (starts with `secret_`)
5. Paste into the app Config page
