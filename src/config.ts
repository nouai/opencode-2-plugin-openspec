import { OPENSPEC_SYSTEM_PROMPT } from "./prompts";

type Effect = "allow" | "deny" | "ask";
type Rule = { action: string; resource: string; effect: Effect };

const rule = (action: string, effect: Effect, resource = "*"): Rule => ({ action, resource, effect });

// Rules are evaluated last-match-wins, so "*" denies must come first
export const OPENSPEC_PERMISSIONS: Rule[] = [
  rule("read", "allow"),

  rule("glob", "allow"),
  rule("grep", "allow"),
  rule("list", "allow"),
  rule("lsp", "allow"),

  rule("todoread", "allow"),
  rule("todowrite", "allow"),

  rule("webfetch", "allow"),
  rule("websearch", "allow"),
  rule("codesearch", "allow"),

  rule("task", "allow"),
  rule("skill", "allow"),
  rule("question", "allow"),

  rule("doom_loop", "ask"),
  rule("external_directory", "ask"),

  rule("edit", "deny"),
  rule("edit", "allow", "project.md"),
  rule("edit", "allow", "AGENTS.md"),
  rule("edit", "allow", "openspec/**"),
  rule("edit", "allow", "specs/**"),

  rule("bash", "deny"),
  ...[
    "openspec",
    "openspec *",
    "grep *",
    "ls",
    "ls *",
    "cat *",
    "find *",
    "echo",
    "echo *",
    "pwd",
    "which *",
    "env",
    "printenv *",
    "git status*",
    "git log*",
    "git diff*",
    "git show*",
  ].map((pattern) => rule("bash", "allow", pattern)),
];

export const OPENSPEC_AGENT_ID = "openspec-plan";

export function registerOpenSpecAgent(editor: {
  update(id: string, update: (agent: any) => void): void;
}) {
  editor.update(OPENSPEC_AGENT_ID, (agent) => {
    agent.name = OPENSPEC_AGENT_ID;
    agent.mode = "primary";
    agent.description = "OpenSpec Architect - Plan and specify software architecture.";
    agent.system = OPENSPEC_SYSTEM_PROMPT;
    agent.permissions = OPENSPEC_PERMISSIONS;
    agent.color = "#FF6B6B";
  });
}
