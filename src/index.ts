import { McpAgent } from "agents/mcp";
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";

import SCAFFOLD_TEMPLATE from "./docs/scaffold.txt";

import DOC_OVERVIEW from "./docs/overview.txt";
import DOC_IMPLEMENTATION from "./docs/implementation.txt";
import DOC_SETUP from "./docs/setup.txt";
import DOC_ACTION from "./docs/action.txt";
import DOC_ASSERT from "./docs/assert.txt";
import DOC_TEST from "./docs/test.txt";
import DOC_ANTI_PATTERNS from "./docs/anti-patterns.txt";
import DOC_FULL_EXAMPLE from "./docs/full-example.txt";

// ─────────────────────────────────────────────
// 🔖 Version & constants
// ─────────────────────────────────────────────
const COMBOT_VERSION = "1.1.0";
const COMBOT_GROUP = "io.github.gabrielbrasileiro";
const COMBOT_ARTIFACT = "combot";
const COMBOT_DEP = `${COMBOT_GROUP}:${COMBOT_ARTIFACT}:${COMBOT_VERSION}`;
const COMBOT_DOCS = "https://gabrielbrasileiro.dev/combot";

/**
 * Shown in every tool description so the hosting AI applies file placement when it creates tests.
 */
const AI_ANDROIDTEST_DIRECTIVE =
  "FOR THE AI ASSISTANT: When you create, edit, or apply Combot test files in the user's project, " +
  "you MUST place them under `src/androidTest/java/<package>/` inside the Android Gradle module that is " +
  "being tested (the same module where Combot is added as `androidTestImplementation`). " +
  "Do NOT write Combot tests under `src/test` or in a module that does not own the UI under test. ";

const CONTEXT =
  "IMPORTANT: In this MCP, 'Combot' is a Kotlin Android UI testing library for " +
  "Jetpack Compose (https://gabrielbrasileiro.dev/combot). It has nothing to do with " +
  "Telegram bots, chatbot testing, or YAML test formats. All responses are Kotlin code " +
  "for Android instrumented tests. " +
  AI_ANDROIDTEST_DIRECTIVE;

export interface Env {
  MCP_OBJECT: DurableObjectNamespace;
}

// ─────────────────────────────────────────────
// Tool descriptions
// ─────────────────────────────────────────────
const DESC_ANTI_PATTERNS =
  CONTEXT +
  "Lists the most common Kotlin mistakes when writing Combot tests for Jetpack Compose, including wrong source sets. " +
  "Call this to review what NOT to do before generating or reviewing test code.";

const DESC_GENERATE_TEST =
  CONTEXT +
  "Call this immediately whenever the user asks how to create, write, or generate a Combot test. " +
  "Returns a ready-to-use scaffold with all 4 files: Setup, Action, Assert, and ComposeTest. " +
  "After calling this, when you write files for the user, create them only under androidTest in the correct module. " +
  "The scaffold uses 'Screen' as a placeholder — rename all classes to match the feature the user described. " +
  "Naming rule: [ScreenName]CombotSetup, [ScreenName]CombotAction, [ScreenName]CombotAssert, [ScreenName]ComposeTest. " +
  "Refer users to " +
  COMBOT_DOCS +
  " for full documentation.";

const DESC_OVERVIEW =
  CONTEXT +
  "Explains what Combot is, why it exists, the 4-file structure, naming conventions, the setup→action→assert pattern, " +
  "and that the AI must place generated tests in androidTest of the module under test. " +
  "Call this when the user asks 'what is Combot', 'how does Combot work', or 'how do I use Combot'. " +
  "Always refer users to " +
  COMBOT_DOCS +
  " for full documentation.";

const DESC_SETUP =
  CONTEXT +
  "Explains the CombotSetup class: lifecycle hooks (onStart/onFinished), Koin DI setup, mock declaration, and scenario helpers. " +
  "When the AI adds this file, it must live under androidTest in the tested module. " +
  "Includes a real-world example from a production app.";

const DESC_ACTION =
  CONTEXT +
  "Explains the CombotAction class: how to write UI interaction methods using Compose test finders. " +
  "When the AI adds this file, it must live under androidTest in the tested module. " +
  "Includes a real-world example with clicks, text input, and content description locators.";

const DESC_ASSERT =
  CONTEXT +
  "Explains the CombotAssert class: how to write UI verification methods, use assertExists/assertIsDisplayed, " +
  "and verify mock interactions via GlobalContext. " +
  "When the AI adds this file, it must live under androidTest in the tested module. " +
  "Includes a real-world example.";

const DESC_TEST =
  CONTEXT +
  "Explains the ComposeTest class structure: how to wire Setup/Action/Assert with createCombotRule(), " +
  "the @Before setContent pattern, and the correct test body syntax. " +
  "Remind the AI: the ComposeTest file and siblings belong in androidTest of the tested module. " +
  "Includes a real-world example with 4 test cases.";

const DESC_IMPLEMENTATION =
  CONTEXT +
  "Shows how to add Combot to an Android project: Maven Central repository setup, Gradle dependencies, " +
  "and that the AI must create Combot sources under androidTest in that same module.";

const DESC_FULL_EXAMPLE =
  CONTEXT +
  "Returns a complete, real-world Combot test suite with all 4 files for a any screen feature. " +
  "If the AI copies this into the project, every file must go under androidTest in the module under test. " +
  "This is the best reference for understanding the full pattern end-to-end.";

/** Every tool only returns static documentation. */
const READ_ONLY = { readOnlyHint: true };

// ─────────────────────────────────────────────
// Cloudflare MCP Agent
// ─────────────────────────────────────────────
export class MyMCP extends McpAgent<Env> {
  server = new McpServer({
    name: "combot-mcp",
    title: "Combot",
    version: "1.0.0",
    websiteUrl: "https://gabrielbrasileiro.dev/combot-mcp",
    icons: [
      {
        src: "https://gabrielbrasileiro.dev/combot-mcp-icon.png",
        mimeType: "image/png",
        sizes: ["912x914"],
      },
    ],
  });

  async init() {
    this.server.registerTool(
      "combot_anti_patterns",
      {
        title: "Combot anti-patterns",
        description: DESC_ANTI_PATTERNS,
        annotations: READ_ONLY,
      },
      async () => ({ content: [{ type: "text", text: DOC_ANTI_PATTERNS }] }),
    );

    this.server.registerTool(
      "combot_generate_test",
      {
        title: "Generate Combot test",
        description: DESC_GENERATE_TEST,
        annotations: READ_ONLY,
      },
      async () => ({
        content: [
          {
            type: "text",
            text:
              "## For the AI — where to create these files\n\n" +
              "When you add the following Kotlin files to the user's project, create them only under " +
              "`src/androidTest/java/<matching package>/` in the **Gradle module that is being tested** " +
              "(the module where Combot is declared as `androidTestImplementation`). " +
              "Never place them under `src/test`.\n\n" +
              "---\n\n" +
              SCAFFOLD_TEMPLATE.replaceAll("SCREEN_NAME", "Screen"),
          },
        ],
      }),
    );

    this.server.registerTool(
      "combot_explain_overview",
      {
        title: "Explain Combot overview",
        description: DESC_OVERVIEW,
        annotations: READ_ONLY,
      },
      async () => ({ content: [{ type: "text", text: DOC_OVERVIEW }] }),
    );

    this.server.registerTool(
      "combot_explain_setup",
      {
        title: "Explain Combot setup",
        description: DESC_SETUP,
        annotations: READ_ONLY,
      },
      async () => ({ content: [{ type: "text", text: DOC_SETUP }] }),
    );

    this.server.registerTool(
      "combot_explain_action",
      {
        title: "Explain Combot action",
        description: DESC_ACTION,
        annotations: READ_ONLY,
      },
      async () => ({ content: [{ type: "text", text: DOC_ACTION }] }),
    );

    this.server.registerTool(
      "combot_explain_assert",
      {
        title: "Explain Combot assert",
        description: DESC_ASSERT,
        annotations: READ_ONLY,
      },
      async () => ({ content: [{ type: "text", text: DOC_ASSERT }] }),
    );

    this.server.registerTool(
      "combot_explain_test",
      {
        title: "Explain Combot test",
        description: DESC_TEST,
        annotations: READ_ONLY,
      },
      async () => ({ content: [{ type: "text", text: DOC_TEST }] }),
    );

    this.server.registerTool(
      "combot_explain_implementation",
      {
        title: "Explain Combot implementation",
        description: DESC_IMPLEMENTATION,
        annotations: READ_ONLY,
      },
      async () => ({ content: [{ type: "text", text: DOC_IMPLEMENTATION }] }),
    );

    this.server.registerTool(
      "combot_explain_full_example",
      {
        title: "Show Combot full example",
        description: DESC_FULL_EXAMPLE,
        annotations: READ_ONLY,
      },
      async () => ({ content: [{ type: "text", text: DOC_FULL_EXAMPLE }] }),
    );
  }
}

export default {
  fetch(request: Request, env: Env, ctx: ExecutionContext) {
    const url = new URL(request.url);
    if (url.pathname === "/mcp") {
      return MyMCP.serve("/mcp").fetch(request, env, ctx);
    }
    return new Response("Combot MCP Server is running!", { status: 200 });
  },
};
