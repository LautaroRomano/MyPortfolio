import {
  bio,
  contact,
  education,
  experience,
  nowCards,
  projects,
  site,
  heroSkillsPreview as skills,
} from "@/content/portfolio";

/* ── Line types ─────────────────────────────────────────── */

export type TerminalLine =
  | { kind: "type"; text: string; cls?: string }
  | { kind: "kv"; key: string; value: string; valCls?: string }
  | { kind: "blank" }
  | { kind: "divider" }
  | { kind: "comment"; text: string };

/* ── Command output ─────────────────────────────────────── */

export type CommandOutput =
  | { kind: "lines"; lines: TerminalLine[] }
  | { kind: "open-url"; url: string; label: string }
  | { kind: "clear" };

export type CommandDef = {
  description: string;
  output: (args: string[]) => CommandOutput;
};

export type Suggestion = {
  label: string;
  cmd: string;
};

/* ── Helpers ────────────────────────────────────────────── */

const DIV: TerminalLine = { kind: "divider" };
const BLANK: TerminalLine = { kind: "blank" };

function comment(text: string): TerminalLine {
  return { kind: "comment", text };
}
function line(text: string, cls?: string): TerminalLine {
  return { kind: "type", text, cls };
}
function kv(key: string, value: string, valCls?: string): TerminalLine {
  return { kind: "kv", key, value, valCls };
}

/* ── Section content builders ───────────────────────────── */

function aboutLines(): TerminalLine[] {
  return [
    comment("about_me"),
    DIV,
    line(bio, "tc-soft"),
    BLANK,
    kv("name",     site.name),
    kv("location", "Argentina 🇦🇷"),
    kv("available", "open to full-time · contract · open-source"),
  ];
}

function skillsLines(): TerminalLine[] {
  return [
    comment("skills_and_tools"),
    DIV,
    kv("languages", skills.join(" · ")),
    kv("frontend",  "React · Next.js · React Native"),
    kv("backend",   "Node.js · Express · Prisma"),
    kv("databases", "PostgreSQL · MongoDB"),
    kv("tools",     "Git · Docker · Tailwind"),
  ];
}

function projectsLines(): TerminalLine[] {
  const out: TerminalLine[] = [comment("featured_projects"), DIV];
  for (const p of projects) {
    out.push(line(`[${p.name}]`, "tc-accent"));
    if (p.description) out.push(line(`  ${p.description}`, "tc-soft"));
    if (p.liveUrl) out.push(kv("  site", p.liveUrl, "tc-accent"));
    if (p.githubUrl) out.push(kv("  code", p.githubUrl));
    if (p.language) out.push(kv("  lang", p.language));
    out.push(BLANK);
  }
  out.push(DIV);
  out.push(line("→ type 'open github' to see all public repos", "tc-dim"));
  return out;
}

function experienceLines(): TerminalLine[] {
  const out: TerminalLine[] = [comment("work_experience"), DIV];
  for (const exp of experience) {
    out.push(kv(exp.title, `@ ${exp.company}`, "tc-accent"));
    out.push(line(`  ${exp.period}`, "tc-dim"));
    for (const b of exp.bullets) {
      out.push(line(`  › ${b}`, "tc-soft"));
    }
    out.push(BLANK);
  }
  return out;
}

function contactLines(): TerminalLine[] {
  return [
    comment("contact_info"),
    DIV,
    kv("email",    contact.email),
    kv("github",   contact.githubUrl.replace("https://", "")),
    kv("linkedin", contact.linkedinUrl.replace("https://", "")),
    DIV,
    line("→ type 'open github' or 'open linkedin' to connect", "tc-dim"),
  ];
}

function educationLines(): TerminalLine[] {
  const out: TerminalLine[] = [comment("education"), DIV];
  for (const e of education) {
    out.push(kv(e.year, e.title, "tc-accent"));
    out.push(line(`       ${e.subtitle}`, "tc-muted"));
    out.push(BLANK);
  }
  return out;
}

function nowLines(): TerminalLine[] {
  const out: TerminalLine[] = [comment("current_status"), DIV];
  for (const c of nowCards) {
    const key = c.label.toLowerCase().replace(/\s+/g, "_");
    out.push(kv(key, c.body));
  }
  return out;
}

function githubLines(): TerminalLine[] {
  return [
    comment("github_activity"),
    DIV,
    kv("username", site.githubUsername),
    kv("profile",  site.url.replace("https://", "")),
    kv("stack",    skills.join(" · ")),
    DIV,
    line("→ type 'open github' to view repos, stats & contributions", "tc-dim"),
  ];
}

function helpLines(): TerminalLine[] {
  return [
    comment("available_commands"),
    DIV,
    kv("ls -la <section>/", "show section content here in the terminal"),
    kv("cd <section>",      "alias for ls -la"),
    kv("whoami",            "identity card"),
    kv("cat about.txt",     "personal bio"),
    kv("cat skills.txt",    "technology stack"),
    kv("ls",                "list all sections"),
    kv("pwd",               "current directory"),
    kv("open github",       "open GitHub profile (new tab)"),
    kv("open linkedin",     "open LinkedIn (new tab)"),
    kv("open lemonpad",     "open LEMONPAD project (new tab)"),
    kv("date",              "current date & time"),
    kv("echo $USER",        "print username"),
    kv("clear",             "clear terminal  (ctrl+l)"),
    kv("man portfolio",     "easter egg 🥚"),
    DIV,
    line("sections:  about · skills · projects · experience · github · contact · education · now", "tc-dim"),
  ];
}

function whoamiLines(): TerminalLine[] {
  return [
    kv("name",     `"${site.name}"`),
    kv("role",     `"${site.tagline}"`),
    kv("stack",    `"${skills.join(" · ")}"`),
    kv("location", '"Argentina 🇦🇷"'),
  ];
}

/* ── Section map ────────────────────────────────────────── */

const SECTION_LINES: Record<string, () => TerminalLine[]> = {
  about:          aboutLines,
  skills:         skillsLines,
  projects:       projectsLines,
  experience:     experienceLines,
  contact:        contactLines,
  education:      educationLines,
  now:            nowLines,
  github:         githubLines,
  "github-stats": githubLines,
};

function resolveSection(raw: string): (() => TerminalLine[]) | null {
  const key = raw.replace(/\//g, "").trim().toLowerCase();
  return SECTION_LINES[key] ?? null;
}

/* ── Suggestions ────────────────────────────────────────── */

export const SUGGESTIONS: Suggestion[] = [
  { label: "ls -la skills/",       cmd: "ls -la skills/" },
  { label: "ls -la projects/",     cmd: "ls -la projects/" },
  { label: "ls -la experience/",   cmd: "ls -la experience/" },
  { label: "ls -la github/",       cmd: "ls -la github/" },
  { label: "ls -la contact/",      cmd: "ls -la contact/" },
  { label: "ls -la education/",    cmd: "ls -la education/" },
  { label: "ls -la now/",          cmd: "ls -la now/" },
  { label: "ls -la about/",        cmd: "ls -la about/" },
  { label: "help",                 cmd: "help" },
  { label: "clear",                cmd: "clear" },
];

/* ── Commands ───────────────────────────────────────────── */

export const COMMANDS: Record<string, CommandDef> = {
  help: {
    description: "Muestra todos los comandos disponibles.",
    output: () => ({ kind: "lines", lines: helpLines() }),
  },

  ls: {
    description: "Listar secciones o mostrar contenido.",
    output: (args) => {
      const target = args.find((a) => !a.startsWith("-"));
      if (target) {
        const builder = resolveSection(target);
        if (builder) return { kind: "lines", lines: builder() };
        return {
          kind: "lines",
          lines: [
            { kind: "type", text: `ls: cannot access '${target}': No such directory`, cls: "tc-error" },
            { kind: "type", text: "Available: about · skills · projects · experience · github · contact · education · now", cls: "tc-dim" },
          ],
        };
      }
      const hasFlagL = args.some((a) => a.startsWith("-") && a.includes("l"));
      const prefix = hasFlagL ? "drwxr-xr-x  " : "";
      return {
        kind: "lines",
        lines: [
          "about", "skills", "projects", "experience",
          "github", "contact", "education", "now",
        ].map((s) => line(`${prefix}${s}/`, "tc-soft")),
      };
    },
  },

  cd: {
    description: "Navegar (mostrar contenido de sección).",
    output: (args) => {
      const target = args[0];
      if (!target) {
        return {
          kind: "lines",
          lines: [kv("~", "you're already home")],
        };
      }
      const builder = resolveSection(target);
      if (builder) return { kind: "lines", lines: builder() };
      return {
        kind: "lines",
        lines: [{ kind: "type", text: `cd: ${target}: No such directory`, cls: "tc-error" }],
      };
    },
  },

  whoami: {
    description: "Mostrar identidad.",
    output: () => ({ kind: "lines", lines: whoamiLines() }),
  },

  cat: {
    description: "Leer un archivo.",
    output: (args) => {
      const file = args[0];
      if (file === "about.txt" || file === "about") {
        return { kind: "lines", lines: aboutLines() };
      }
      if (file === "skills.txt" || file === "skills") {
        return { kind: "lines", lines: skillsLines() };
      }
      if (!file) {
        return { kind: "lines", lines: [{ kind: "type", text: "cat: missing file operand", cls: "tc-error" }] };
      }
      return {
        kind: "lines",
        lines: [{ kind: "type", text: `cat: ${file}: No such file or directory`, cls: "tc-error" }],
      };
    },
  },

  pwd: {
    description: "Directorio actual.",
    output: () => ({ kind: "lines", lines: [line("~/portfolio", "tc-accent")] }),
  },

  date: {
    description: "Fecha y hora actual.",
    output: () => ({
      kind: "lines",
      lines: [
        line(
          new Date().toLocaleString("es-AR", {
            weekday: "long", year: "numeric", month: "long",
            day: "numeric", hour: "2-digit", minute: "2-digit",
          }),
          "tc-muted",
        ),
      ],
    }),
  },

  echo: {
    description: "Imprimir variables.",
    output: (args) => {
      const v = args.join(" ");
      const map: Record<string, string> = {
        "$USER": "lautaro@portfolio",
        "$user": "lautaro@portfolio",
        "$HOME": "~/portfolio",
        "$STACK": skills.join(" · "),
        "$PATH": "/usr/local/bin:/usr/bin:/bin:~/portfolio/node_modules/.bin",
      };
      const text = map[v] ?? v;
      return { kind: "lines", lines: [line(text, map[v] ? "tc-accent" : "tc-soft")] };
    },
  },

  open: {
    description: "Abrir un enlace externo.",
    output: (args) => {
      const target = args[0]?.toLowerCase();
      const map: Record<string, { url: string; label: string }> = {
        github:   { url: contact.githubUrl, label: "GitHub" },
        linkedin: { url: contact.linkedinUrl, label: "LinkedIn" },
        lemonpad: { url: "https://lemonpad.app/", label: "LEMONPAD" },
      };
      const dest = map[target ?? ""];
      if (dest) return { kind: "open-url", url: dest.url, label: dest.label };
      return {
        kind: "lines",
        lines: [{ kind: "type", text: `open: unknown target '${target ?? ""}'. Try: github, linkedin, lemonpad`, cls: "tc-error" }],
      };
    },
  },

  clear: {
    description: "Limpiar la terminal.",
    output: () => ({ kind: "clear" }),
  },

  man: {
    description: "Manual.",
    output: (args) => ({
      kind: "lines",
      lines: args[0] && args[0] !== "portfolio"
        ? [{ kind: "type", text: `man: no manual entry for ${args[0]}`, cls: "tc-error" }]
        : [line("No manual page for 'portfolio'. Did you try:  help", "tc-dim")],
    }),
  },

  exit: {
    description: "Salir (no aplica).",
    output: () => ({ kind: "lines", lines: [line("There is no place like ~", "tc-accent")] }),
  },

  sudo: {
    description: "Escalar privilegios.",
    output: (args) => ({
      kind: "lines",
      lines: args.join(" ").toLowerCase().includes("rm -rf")
        ? [line("Nice try 😏", "tc-accent")]
        : [{ kind: "type", text: "sudo: you are not in the sudoers file. This incident will be reported.", cls: "tc-error" }],
    }),
  },
};

/* ── Parser ─────────────────────────────────────────────── */

export function parseCommand(raw: string): CommandOutput {
  const trimmed = raw.trim();
  if (!trimmed) return { kind: "lines", lines: [] };
  const [cmd, ...args] = trimmed.split(/\s+/);
  const def = COMMANDS[cmd.toLowerCase()];
  if (def) return def.output(args);
  return {
    kind: "lines",
    lines: [
      { kind: "type", text: `command not found: ${cmd}`, cls: "tc-error" },
      { kind: "type", text: "Type 'help' to see available commands.", cls: "tc-dim" },
    ],
  };
}
