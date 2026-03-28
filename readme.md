<div style="text-align: left;">
  <img src="./logo.png" width="400" />
</div>

<br>

![Android](https://shields.io/badge/Android-3DDC84?logo=Android&logoColor=FFF&style=flat-square)
![Language](https://shields.io/badge/TypeScript-3178C6?logo=TypeScript&logoColor=FFF&style=flat-square)
![License](https://img.shields.io/badge/License-Apache%202.0-D22128?logo=Apache&logoColor=FFF&style=flat-square)

## Description

The **Combot MCP** (Model Context Protocol) server gives AI assistants direct knowledge of the [Combot](https://gabrielbrasileiro.dev/combot) — its patterns, conventions, and best practices — without you needing to explain the library in every prompt to create your Compose tests.

Once connected in Android Studio, your AI assistant will automatically:

- Try to generate the correct Combot test files (`CombotSetup`, `CombotAction`, `CombotAssert`, `CombotTest`)
- Follow the **setup → action → assert** arrangement pattern
- Apply the right naming conventions and base classes
- Know which anti-patterns to avoid

## Combot DSL

Docs: https://www.gabrielbrasileiro.dev/combot

---

## Adding to Android Studio

Prioritize recent versions of **Android Studio** to avoid problems.

### 1. Open the MCP settings

Android Studio -> Settings -> Tools -> AI -> MCP Servers

> **Note:** If the file does not exist yet, create it — Android Studio will pick it up on restart.

### 2. Add the Combot MCP server entry

```json
{
  "mcpServers": {
    "combot-mcp": {
      "httpUrl": "https://combot-mcp.gabriel-89e.workers.dev/mcp"
    }
  }
}
```

Merge with any existing entries if the file already has other servers configured.

### 3. Restart Android Studio

After saving the file, restart Android Studio completely. On the next launch the IDE will connect
to the Combot MCP server automatically.

### 4. Verify the connection message

### Details

https://developer.android.com/studio/gemini/add-mcp-server

---

## About

For full documentation, examples, and guides visit:

<https://gabrielbrasileiro.dev/combot-mcp>
