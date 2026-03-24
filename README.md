# Product Manager Agent

An AI-powered product management framework built on [Claude Code](https://docs.anthropic.com/en/docs/claude-code). It provides a structured system for creating product requirements — from brainstorming through PRD writing, wireframing, prototyping, analytics planning, and design — all driven by Claude as your AI PM copilot.

The framework includes a real-time web UI (Canvas) for browsing requirements, viewing generated artifacts (SVG flowcharts, React prototypes), and tracking requirement status through their lifecycle.

## How It Works

You describe a feature or requirement in natural language. The agent walks you through a structured workflow:

```
/new-req "Add dark mode support"
    │
    ├── 1. Brainstorm (hard gate — interactive Q&A with you)
    │       └── Clarifying questions, user state coverage, edge cases, approach selection
    │
    ├── 2. Flow Diagram (SVG)
    │       └── User journey flowchart with decision points and error paths
    │
    ├── 3. Wireframe (Markdown)
    │       └── Screen inventory, ASCII layouts, navigation flows, state definitions
    │
    ├── 4. PRD (Markdown)
    │       └── Problem, goals, user flow, metrics, constraints, risks
    │
    ├── 5. Design (Pencil.dev — optional)
    │       └── Visual mobile designs from wireframe, with design tokens
    │
    ├── 6. Prototype (React JSX)
    │       └── Interactive single-file prototype with 4 states
    │
    ├── 7. Analytics Plan (Markdown)
    │       └── Event definitions, funnels, dashboard sketch
    │
    └── 8. Review
            └── PRD checklist scoring, artifact review, approval/revision
```

Each step is governed by a **skill file** that defines exactly how the agent should perform the task. Skills enforce quality gates — for example, brainstorming must be completed and confirmed before any other artifact can be generated.

## Architecture

```
product-manager-agent/
│
├── CLAUDE.md              ← Agent instructions (session protocol, skill lookup, conflict detection)
│
├── context/               ← YOUR product knowledge (fill these in)
│   ├── product-principles.md    Design principles, north star metric, business model
│   ├── user-states.md           Personas, state machines, lifecycle definitions
│   ├── tech-stack.md            Platform, integrations, third-party services
│   ├── design-tokens.md         Colors, typography, spacing, component patterns
│   └── amplitude-events.md      Analytics event taxonomy and naming conventions
│
├── feature-map/           ← Product feature documentation
│   └── OVERVIEW.md              Master index + per-feature detail files
│
├── requirements/          ← Generated requirement folders (REQ-001-slug/, REQ-002-slug/, ...)
│   └── REQ-NNN-slug/
│       ├── brief.md             User's original description
│       ├── brainstorm.md        Structured brainstorm output
│       ├── flow.svg             User journey flowchart
│       ├── wireframe.md         Screen inventory + ASCII wireframes
│       ├── prd.md               Product requirements document
│       ├── design.pen           Pencil.dev design file (optional)
│       ├── prototype.jsx        Interactive React prototype
│       ├── analytics-plan.md    Analytics instrumentation plan
│       ├── review.md            PRD review with scoring
│       └── status.md            Lifecycle status (Draft → InReview → Approved → Building → Shipped)
│
├── memory/                ← Append-only logs
│   ├── decisions.md             Architectural decisions that constrain future work
│   ├── sessions.md              Session history (what was produced, when)
│   └── patterns.md              Reusable patterns discovered during work
│
├── skills/                ← Skill definitions (HOW to do things)
│   ├── brainstorm/SKILL.md      10-step brainstorming with context pre-filling
│   ├── wireframe/SKILL.md       7-section wireframe with mobile design principles
│   ├── prd-writer/SKILL.md      10-section PRD with conflict detection
│   ├── svg-flowchart/SKILL.md   Dark-themed SVG flowcharts with semantic shapes
│   ├── react-prototype/SKILL.md Single-file React prototypes with 4 required states
│   ├── design/SKILL.md          Pencil.dev designs from wireframes
│   ├── analytics/SKILL.md       Analytics instrumentation planning
│   └── review-checklist/SKILL.md PRD review with 4 scoring sections
│
├── .claude/commands/      ← Slash commands (triggers for skills)
│   ├── new-req.md               /new-req — full requirement creation pipeline
│   ├── brainstorm.md            /brainstorm — run brainstorming
│   ├── wireframe.md             /wireframe — generate wireframe
│   ├── design.md                /design — generate Pencil.dev design
│   ├── prototype.md             /prototype — generate React prototype
│   ├── analytics.md             /analytics — create analytics plan
│   ├── review-prd.md            /review-prd — review PRD against checklist
│   ├── review-artifacts.md      /review-artifacts — review flow + prototype + design
│   └── update-feature-map.md    /update-feature-map — promote approved REQ to feature map
│
├── server/                ← Express API + WebSocket backend
│   ├── package.json
│   └── index.js                 File-based API, sandbox renderer, markdown viewer, file watcher
│
├── canvas/                ← Vite + React UI frontend
│   ├── package.json
│   ├── vite.config.js
│   ├── index.html
│   └── src/
│       ├── main.jsx
│       ├── App.jsx              Router, WebSocket context, useApi hook
│       ├── index.css            Tailwind theme + markdown styling
│       └── components/
│           ├── Sidebar.jsx          Navigation + search
│           ├── ArtifactsView.jsx    Grid of all generated SVGs and prototypes
│           ├── ArtifactCard.jsx     Individual artifact card with preview
│           ├── RequirementsView.jsx Requirements list with status filtering
│           ├── RequirementDetail.jsx Tabbed view (PRD, Flow, Prototype, Review)
│           ├── FeatureMapView.jsx   Feature map with markdown rendering
│           ├── SearchView.jsx       Full-text search across all files
│           └── Modal.jsx            Artifact viewer (SVG, JSX sandbox, markdown)
│
├── setup.sh               ← Install all dependencies
├── start.sh               ← Start server + canvas
├── Notes.md               ← Personal scratchpad
└── .gitignore
```

### Why This Architecture?

**File-based, not database-based.** Every artifact is a plain file (Markdown, SVG, JSX). This means:
- Claude Code can read and write artifacts directly using standard file tools
- Everything is version-controllable with git
- No database setup or migrations
- Human-readable without any special tooling

**Skills as instructions, not code.** Each skill is a Markdown file that tells Claude *how* to perform a task — what to read, what questions to ask, what format to output. This makes skills easy to modify, extend, or replace without writing code.

**Hard gates enforce quality.** The brainstorm skill is a hard gate — no wireframe, PRD, or prototype can be generated until brainstorming is completed and confirmed by the user. This prevents the agent from rushing to implementation without understanding the problem.

**Memory is append-only.** Decisions and session logs are never edited or deleted. This creates an audit trail and prevents the agent from contradicting past decisions.

**Conflict detection is built in.** Before writing any PRD, the agent checks existing decisions, shipped features, and in-progress requirements for conflicts. Conflicts are flagged, never silently resolved.

**Real-time Canvas UI.** The Express server watches the filesystem with Chokidar and broadcasts changes via WebSocket. The React frontend updates instantly when Claude generates new artifacts — no manual refresh needed.

---

## Prerequisites

### Node.js (v20 or later)

The server and canvas both require Node.js.

**macOS (via Homebrew):**
```bash
brew install node
```

**Or via nvm (recommended for version management):**
```bash
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.40.0/install.sh | bash
nvm install 20
nvm use 20
```

**Verify installation:**
```bash
node --version   # Should show v20.x.x or later
npm --version    # Should show 10.x.x or later
```

### Claude Code CLI

This framework runs inside [Claude Code](https://docs.anthropic.com/en/docs/claude-code), Anthropic's CLI for Claude.

**Install:**
```bash
npm install -g @anthropic-ai/claude-code
```

**Verify:**
```bash
claude --version
```

You'll need an Anthropic API key or a Claude Pro/Max subscription to use Claude Code.

### React (No Separate Install Needed)

React is a dependency of the canvas UI and is installed automatically via `npm install`. You do **not** need to install React globally or separately. The `canvas/package.json` includes:

- `react` v19
- `react-dom` v19
- `react-router-dom` v7
- `react-markdown` v9

These are all installed when you run `./setup.sh`.

---

## Installation

```bash
# 1. Clone the repository
git clone https://github.com/your-username/product-manager-agent.git
cd product-manager-agent

# 2. Make scripts executable
chmod +x setup.sh start.sh

# 3. Install dependencies (server + canvas)
./setup.sh
```

This installs:
- **Server dependencies:** Express 5, ws (WebSocket), Chokidar (file watcher), marked (Markdown parser), cors, glob
- **Canvas dependencies:** React 19, React Router 7, React Markdown, remark-gfm, Vite 6, Tailwind CSS 4

---

## Running

### Quick Start (One Command)

```bash
./start.sh
```

This single command starts **both** the server and canvas simultaneously:
- **Server** on `http://localhost:3001` — Express API, WebSocket, prototype sandbox, Markdown renderer
- **Canvas** on `http://localhost:5173` — React UI for browsing artifacts

Open `http://localhost:5173` in your browser to access the Canvas UI.

Press `Ctrl+C` to stop both processes.

### What Each Script Does

#### `setup.sh` — Install Dependencies

```bash
./setup.sh
```

Runs `npm install` in both the `server/` and `canvas/` directories. You only need to run this **once** after cloning (or after pulling changes that update `package.json`).

What it installs:
- `server/node_modules/` — Express 5, ws, Chokidar, marked, cors, glob
- `canvas/node_modules/` — React 19, React Router 7, React Markdown, remark-gfm, Vite 6, Tailwind CSS 4

#### `start.sh` — Start Server + Canvas

```bash
./start.sh
```

Starts both processes in parallel and manages their lifecycle:
1. Launches the **Express server** (`node --watch index.js` on port 3001) — serves the API, renders prototypes, watches files for changes, broadcasts updates via WebSocket
2. Launches the **Vite dev server** (`vite` on port 5173) — serves the React Canvas UI with hot module replacement, proxies API/WebSocket requests to the Express server

Both processes run in the foreground. `Ctrl+C` sends SIGINT to shut down both cleanly.

### Starting Individually (Advanced)

If you prefer to run the server and canvas in separate terminals:

**Terminal 1 — Server:**
```bash
cd server
npm run dev
# Server running on http://localhost:3001
```

**Terminal 2 — Canvas:**
```bash
cd canvas
npm run dev
# Canvas running on http://localhost:5173
```

This is useful for debugging — you can see each process's logs independently.

### Start Claude Code

In a **separate terminal** (keep the server/canvas running), navigate to the project directory and start Claude Code:

```bash
cd product-manager-agent
claude
```

Claude will automatically read `CLAUDE.md` on startup and follow the session protocol (reading context files, feature map, and recent memory).

### Full Workflow Summary

```
Terminal 1                    Terminal 2                Browser
──────────                    ──────────                ───────
./start.sh                    claude                    http://localhost:5173
  ├── Server :3001              ├── Reads CLAUDE.md       ├── Artifacts view
  └── Canvas :5173              ├── /new-req "..."        ├── Requirements list
                                │   brainstorm...         ├── Feature map
                                │   flow.svg              └── Search
                                │   wireframe.md
                                │   prd.md        ──WebSocket──>  Canvas auto-updates
                                ├── /prototype REQ-001
                                └── /review-prd REQ-001
```

### Create your first requirement

Inside Claude Code, use the `/new-req` slash command:

```
/new-req Add a user profile settings page where users can update their display name, email, and notification preferences
```

The agent will:
1. Assign a REQ ID (e.g., `REQ-001-user-profile-settings`)
2. Run interactive brainstorming (ask you questions, propose approaches)
3. Generate a flow diagram (SVG)
4. Create wireframes (Markdown with ASCII layouts)
5. Write a PRD

You can then follow up with:
```
/prototype REQ-001-user-profile-settings    # Generate interactive prototype
/analytics REQ-001-user-profile-settings    # Create analytics plan
/design REQ-001-user-profile-settings       # Generate Pencil.dev designs
/review-prd REQ-001-user-profile-settings   # Review the PRD
```

---

## MCP Tools (Optional)

The framework supports several MCP (Model Context Protocol) tools for enhanced capabilities. These are **optional** — the core workflow (brainstorm → wireframe → PRD → prototype) works without them.

### Pencil.dev (for `/design` command)

Required for the design skill. Generates visual mobile designs in `.pen` files.

- Install the Pencil MCP server following [Pencil.dev documentation](https://pencil.dev)
- The design skill uses Pencil MCP tools: `get_editor_state`, `get_guidelines`, `batch_design`, `get_screenshot`, etc.
- Without Pencil, the `/design` command will display a message asking you to connect it

### Playwright (for browser testing)

Optional. Useful for testing prototypes in a real browser.

- Install: `npx playwright install`
- The Playwright MCP server provides tools like `browser_navigate`, `browser_snapshot`, `browser_click`

### Amplitude (for analytics validation)

Optional. Allows the analytics skill to validate events against your actual Amplitude project.

- Configure the Amplitude MCP server with your project credentials
- Provides tools like `get_events`, `get_event_properties`, `query_chart`

### Context7 (for library documentation)

Optional. Fetches up-to-date documentation for libraries used in prototypes.

- Provides `resolve-library-id` and `query-docs` tools
- Useful when the agent needs to reference current API docs

### Configuring MCP Servers

MCP servers are configured in your Claude Code settings. Add them to your project's `.claude/settings.json` or global settings:

```json
{
  "mcpServers": {
    "pencil": {
      "command": "npx",
      "args": ["@anthropic-ai/pencil-mcp"]
    },
    "playwright": {
      "command": "npx",
      "args": ["@anthropic-ai/playwright-mcp"]
    }
  }
}
```

Refer to each MCP server's documentation for exact configuration.

---

## Customizing for Your Product

Before using the framework, fill in the context files with your product's details:

### 1. Product Principles (`context/product-principles.md`)

Define your product's guiding principles:
- What matters most to your users?
- What are your trust and safety requirements?
- What is your core product loop?
- What is your north star metric?

### 2. User States (`context/user-states.md`)

Define your user personas and state machines:
- Who are your users? (group by relevant categories)
- What states can users be in? (onboarding, authentication, account status)
- What are the transitions between states?

### 3. Design Tokens (`context/design-tokens.md`)

Define your visual design system:
- Brand colors, neutrals, status colors
- Typography (fonts, type scale)
- Spacing and border radius
- Component patterns (buttons, inputs, badges)

### 4. Tech Stack (`context/tech-stack.md`)

Document your platform and integrations:
- What technologies power your product?
- What third-party services do you use?

### 5. Analytics Events (`context/amplitude-events.md`)

Document your analytics taxonomy:
- What events are already instrumented?
- What naming conventions do you follow?
- What analytics platforms do you use?

### 6. Feature Map (`feature-map/OVERVIEW.md`)

Document your existing features:
- What features are shipped?
- What architectural decisions have been made?
- What constraints exist?

---

## Slash Commands Reference

| Command | Purpose | Prerequisites |
|---------|---------|---------------|
| `/new-req [description]` | Create a full requirement (brainstorm → flow → wireframe → PRD) | None |
| `/brainstorm [REQ-ID]` | Run brainstorming for a requirement | `brief.md` must exist |
| `/wireframe [REQ-ID]` | Generate wireframe | `brainstorm.md` must be confirmed |
| `/design [REQ-ID]` | Generate Pencil.dev design | `wireframe.md` + `flow.svg` must exist |
| `/prototype [REQ-ID]` | Generate React prototype | `wireframe.md` + `flow.svg` must exist |
| `/analytics [REQ-ID]` | Create analytics plan | `prd.md` must exist with Success Metrics |
| `/review-prd [REQ-ID]` | Review PRD against checklist | `prd.md` must exist |
| `/review-artifacts [REQ-ID]` | Review flow, prototype, and design | `flow.svg` + `prototype.jsx` must exist |
| `/update-feature-map [REQ-ID]` | Promote approved REQ to feature map | `review.md` must show APPROVED |

---

## The Skill System

Skills are Markdown files in `skills/` that define HOW the agent performs tasks. Each skill specifies:

- **Purpose** — what artifact it produces
- **Prerequisites** — what must exist before running
- **Process** — step-by-step instructions the agent follows
- **Output** — where and how to save the result

### Adding a New Skill

1. Create a directory: `skills/your-skill-name/`
2. Create `SKILL.md` with frontmatter:
   ```markdown
   ---
   name: your-skill-name
   description: What this skill does
   ---

   # Your Skill Name

   ## Purpose
   [What artifact this produces]

   ## Prerequisites
   [What must exist first]

   ## Process
   [Step-by-step instructions]

   ## Output
   [Where to save the result]
   ```
3. Add a mapping in `CLAUDE.md` under "Skill Lookup"
4. Optionally create a slash command in `.claude/commands/your-command.md`

### Skill Execution Order

The skills form a pipeline with dependencies:

```
Brainstorm (hard gate)
  └── Flow Diagram
       └── Wireframe
            ├── PRD (references flow + wireframe)
            │    └── Analytics Plan (references PRD metrics)
            ├── Design (references wireframe + flow + tokens)
            └── Prototype (references wireframe + flow)

Review PRD ← requires PRD
Review Artifacts ← requires flow + prototype (+ optionally design)
Update Feature Map ← requires approved review
```

---

## Canvas UI

The Canvas is a React web application that provides a visual interface for browsing your PM workspace.

### Views

- **Artifacts** — Grid view of all generated SVGs and prototypes across all requirements
- **Requirements** — List view with status filtering (Draft, InReview, Approved, Building, Shipped) and click-to-cycle status badges
- **Requirement Detail** — Tabbed view showing PRD (rendered Markdown), Flow (inline SVG), Prototype (sandboxed iframe), and Review
- **Feature Map** — Rendered Markdown with clickable REQ-NNN links
- **Search** — Full-text search across all Markdown files in the workspace

### Real-Time Updates

The server watches the filesystem using Chokidar and broadcasts changes via WebSocket. When Claude generates a new artifact or updates a file, the Canvas updates automatically — no manual refresh needed.

### Prototype Sandbox

The `/sandbox/:reqId` endpoint renders React prototypes in an isolated HTML page with:
- React 19 + ReactDOM (via CDN)
- Babel standalone (for JSX transformation)
- Tailwind CSS (via CDN)
- CSS custom properties from your design tokens

This means prototypes run in the browser without a build step.

---

## Tech Stack (This Workspace)

| Component | Technology | Purpose |
|-----------|-----------|---------|
| **Server** | Express 5 | File-based REST API + sandbox renderer |
| **Realtime** | ws (WebSocket) | Broadcast file changes to Canvas |
| **File Watching** | Chokidar 4 | Detect changes in requirements/, feature-map/, context/, memory/ |
| **Markdown** | marked | Server-side Markdown → HTML rendering |
| **Frontend** | React 19 | Canvas UI components |
| **Routing** | React Router 7 | Client-side navigation |
| **Markdown UI** | react-markdown + remark-gfm | Render Markdown with GitHub Flavored Markdown tables |
| **Styling** | Tailwind CSS 4 | Utility-first CSS with dark theme |
| **Build** | Vite 6 | Dev server with HMR + production builds |
| **AI** | Claude Code | Agent runtime with skill execution |

---

## License

MIT
