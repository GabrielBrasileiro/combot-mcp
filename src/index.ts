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

/** Shared by every description: what Combot is, so the tools are not mistaken for chatbot tooling. */
const ABOUT =
  "Combot is a Kotlin UI testing library for Jetpack Compose on Android (" +
  COMBOT_DOCS +
  "). ";

export interface Env {
  MCP_OBJECT: DurableObjectNamespace;
}

// ─────────────────────────────────────────────
// Tool descriptions
// ─────────────────────────────────────────────
const DESC_ANTI_PATTERNS =
  ABOUT +
  "Returns the most common mistakes when writing Combot tests, including placing them in the wrong source set. " +
  "Use it before writing or reviewing Combot test code.";

const DESC_GENERATE_TEST =
  ABOUT +
  "Returns a scaffold of the 4 files of a Combot test (Setup, Action, Assert and ComposeTest), " +
  "using 'Screen' as the placeholder name, and where the files go in an Android project. " +
  "Use it when the user wants to create a Combot test.";

const DESC_OVERVIEW =
  ABOUT +
  "Returns an overview of Combot: the 4-file structure, naming conventions, the setup → action → assert pattern " +
  "and where test files go. Use it when the user asks what Combot is or how it works.";

const DESC_SETUP =
  ABOUT +
  "Returns documentation and an example of the CombotSetup class: lifecycle hooks (onStart/onFinished), " +
  "Koin dependency injection, mock declaration and scenario helpers.";

const DESC_ACTION =
  ABOUT +
  "Returns documentation and an example of the CombotAction class: UI interaction methods with Compose test finders, " +
  "such as clicks, text input and content description locators.";

const DESC_ASSERT =
  ABOUT +
  "Returns documentation and an example of the CombotAssert class: UI verification methods with " +
  "assertExists/assertIsDisplayed and mock verification through GlobalContext.";

const DESC_TEST =
  ABOUT +
  "Returns documentation and an example of the ComposeTest class: wiring Setup, Action and Assert with " +
  "createCombotRule(), the @Before setContent pattern and the test body syntax.";

const DESC_IMPLEMENTATION =
  ABOUT +
  "Returns how to add Combot to an Android project: the Maven Central repository and the Gradle dependencies.";

const DESC_FULL_EXAMPLE =
  ABOUT +
  "Returns a complete Combot test suite for one screen, with all 4 files. " +
  "Use it as an end-to-end reference of the pattern.";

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
        annotations: { title: "Combot anti-patterns", ...READ_ONLY },
      },
      async () => ({ content: [{ type: "text", text: DOC_ANTI_PATTERNS }] }),
    );

    this.server.registerTool(
      "combot_generate_test",
      {
        title: "Generate Combot test",
        description: DESC_GENERATE_TEST,
        annotations: { title: "Generate Combot test", ...READ_ONLY },
      },
      async () => ({
        content: [
          {
            type: "text",
            text:
              "## Where these files go\n\n" +
              "Combot tests are instrumented tests. They live under " +
              "`src/androidTest/java/<package>/` of the Gradle module whose UI is tested " +
              "(the module that declares Combot as `androidTestImplementation`), not under `src/test`.\n\n" +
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
        annotations: { title: "Explain Combot overview", ...READ_ONLY },
      },
      async () => ({ content: [{ type: "text", text: DOC_OVERVIEW }] }),
    );

    this.server.registerTool(
      "combot_explain_setup",
      {
        title: "Explain Combot setup",
        description: DESC_SETUP,
        annotations: { title: "Explain Combot setup", ...READ_ONLY },
      },
      async () => ({ content: [{ type: "text", text: DOC_SETUP }] }),
    );

    this.server.registerTool(
      "combot_explain_action",
      {
        title: "Explain Combot action",
        description: DESC_ACTION,
        annotations: { title: "Explain Combot action", ...READ_ONLY },
      },
      async () => ({ content: [{ type: "text", text: DOC_ACTION }] }),
    );

    this.server.registerTool(
      "combot_explain_assert",
      {
        title: "Explain Combot assert",
        description: DESC_ASSERT,
        annotations: { title: "Explain Combot assert", ...READ_ONLY },
      },
      async () => ({ content: [{ type: "text", text: DOC_ASSERT }] }),
    );

    this.server.registerTool(
      "combot_explain_test",
      {
        title: "Explain Combot test",
        description: DESC_TEST,
        annotations: { title: "Explain Combot test", ...READ_ONLY },
      },
      async () => ({ content: [{ type: "text", text: DOC_TEST }] }),
    );

    this.server.registerTool(
      "combot_explain_implementation",
      {
        title: "Explain Combot implementation",
        description: DESC_IMPLEMENTATION,
        annotations: { title: "Explain Combot implementation", ...READ_ONLY },
      },
      async () => ({ content: [{ type: "text", text: DOC_IMPLEMENTATION }] }),
    );

    this.server.registerTool(
      "combot_explain_full_example",
      {
        title: "Show Combot full example",
        description: DESC_FULL_EXAMPLE,
        annotations: { title: "Show Combot full example", ...READ_ONLY },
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
