---
name: combot
description: Write, review or explain Combot UI tests for Jetpack Compose on Android (the Kotlin library io.github.gabrielbrasileiro:combot). Use when the user mentions Combot, CombotSetup, CombotAction, CombotAssert, ComposeTest or createCombotRule, or asks for Compose UI tests in a project that depends on Combot. Not for chatbots or Telegram bots.
---

# Combot tests

Combot is a declarative Kotlin UI testing library for Jetpack Compose. Every test follows a setup → action → assert arrangement split across four files. Full documentation: https://gabrielbrasileiro.dev/combot

## Which tool to call

| The user wants to… | Tool |
|---|---|
| Know what Combot is or how it works | `combot_explain_overview` |
| Add Combot to a project | `combot_explain_implementation` |
| Create a new test | `combot_generate_test`, then `combot_explain_full_example` if more detail is needed |
| Understand one of the four classes | `combot_explain_setup`, `combot_explain_action`, `combot_explain_assert`, `combot_explain_test` |
| Review existing Combot tests | `combot_anti_patterns` |

## Where the files go

Combot tests are instrumented tests. Create them under `src/androidTest/java/<package>/` of the Gradle module whose UI is tested, the same module that declares Combot as `androidTestImplementation`. Never put them under `src/test`, and never in a module that does not own the screen under test.

## Writing a test

1. Read the screen's composable to find its states, inputs and test tags or content descriptions.
2. Create the four files, replacing `Screen` with the screen name:
   - `[Screen]CombotSetup`: dependency injection, mocks and lifecycle hooks.
   - `[Screen]CombotAction`: one method per user interaction.
   - `[Screen]CombotAssert`: one method per verification.
   - `[Screen]ComposeTest`: the test class, wired with `createCombotRule()`.
3. Name each test `action_shouldResult_whenCondition`, and write its body as `setup { } action { } assert { }`.
4. Check the result against `combot_anti_patterns` before finishing.
