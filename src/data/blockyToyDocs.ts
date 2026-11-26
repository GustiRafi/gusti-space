export type GalleryCategory =
  | 'all'
  | 'worldbuilding'
  | 'characters'
  | 'dialogue'
  | 'atmosphere'
  | 'art-direction';

export interface GalleryItem {
  id: string;
  src: string;
  title: string;
  project: string;
  category: Exclude<GalleryCategory, 'all'>;
  caption: string;
  aspect?: 'video' | 'portrait' | 'square';
}

export interface VideoShowcase {
  id: string;
  src: string;
  poster: string;
  title: string;
  project: string;
  mode: string;
  format: string;
  duration: string;
  language: string;
  summary: string;
}

export interface AgentTarget {
  id: 'all' | 'antigravity' | 'claude' | 'opencode' | 'codex' | 'cursor';
  name: string;
  projectPath: string;
  globalPath: string;
  invocation: string;
  notes: string;
}

export interface CliFlag {
  flag: string;
  description: string;
}

export interface WorkflowStage {
  stage: number;
  focus: string;
  action: string;
  files: string;
}

export interface TroubleshootingItem {
  id: string;
  tag: string;
  title: string;
  symptom: string;
  cause: string;
  fix: string;
  command?: string;
}

export interface PromptExample {
  id: string;
  title: string;
  mode: string;
  prompt: string;
}

export interface InstallMethodRecipe {
  id: 'npx' | 'npm' | 'pnpm' | 'bun' | 'clone';
  label: string;
  badge: string;
  note: string;
  commands: string;
}

export interface AiHandoffPrompt {
  id: string;
  title: string;
  badge: string;
  description: string;
  prompt: string;
}

export const BLOCKY_TOY_META = {
  name: 'blocky-toy',
  displayName: 'BLOCKY TOY',
  version: '1.1.0',
  license: 'MIT',
  nodeRequirement: '>= 18',
  standard: 'SKILL.md open standard',
  npmUrl: 'https://www.npmjs.com/package/blocky-toy',
  githubUrl: 'https://github.com/GustiRafi/blocky-toy',
  repoInstallUrl: 'https://github.com/GustiRafi/blocky-toy.git',
};

export const CORE_FEATURES = [
  {
    title: 'Idea & Script Modes',
    detail:
      'Generate a full animated film from a title/concept ("The Last Train Home") or translate an author’s Markdown/plain-text screenplay verbatim via --script without rewriting lines or endings.',
  },
  {
    title: 'Reels 9:16 Default & Flexible Formats',
    detail:
      'Defaults cleanly to 9:16 Reels portrait (1080×1920). Switch via --format landscape (16:9), 4:5, 1:1, or WxH with aspect-aware camera blocking and 15s–15m+ runtime planning.',
  },
  {
    title: 'Art Direction & Material Separation',
    detail:
      'Centralized 9-domain color palette, distinct PBR roughness across skin, hair, cloth, wood, metal, and glass, real framed recessed windows, and restrained bloom/fog.',
  },
  {
    title: 'Living Worlds & Metric Scale (1u = 1m)',
    detail:
      'Connected roads, intersection-only crosswalks, corner-braking traffic loops, multi-stop sky domes, 3D instanced grass tufts, and diurnal morning-to-night temporal continuity.',
  },
  {
    title: 'Identity Lock & Blocky Locomotion',
    detail:
      'Non-cloned 12-part/7-pivot characters with 360° hair and beveled/A-line garments, LEGO/Roblox-style knee-bent walk cycles, pose-aware poseMinY grounding, and sub-mesh collision.',
  },
  {
    title: 'Multilingual Lip-Sync & Zero-Key Audio',
    detail:
      'WAV RMS-aligned visemes, closed mouths during external narration, eye-contact tracking, delayed listener reactions, and zero-key msedge-tts + FFmpeg fallback.',
  },
];

export const AGENT_TARGETS: AgentTarget[] = [
  {
    id: 'all',
    name: 'All Agents',
    projectPath: '.agents/, .claude/, .opencode/, .cursor/',
    globalPath: '~/.gemini/config/, ~/.agents/, ~/.claude/, ~/.config/opencode/, ~/.codex/, ~/.cursor/',
    invocation: '/blocky-toy or natural prompt',
    notes: 'Installs into every major agent directory in a single command.',
  },
  {
    id: 'antigravity',
    name: 'Google Antigravity',
    projectPath: '.agents/skills/blocky-toy/',
    globalPath: '~/.gemini/config/skills/blocky-toy/',
    invocation: '/blocky-toy or "Use blocky-toy..."',
    notes: 'Also supports .agent/, _agents/, _agent/, and custom roots via skills.json.',
  },
  {
    id: 'claude',
    name: 'Claude Code',
    projectPath: '.claude/skills/blocky-toy/',
    globalPath: '~/.claude/skills/blocky-toy/',
    invocation: '/blocky-toy or natural request',
    notes: 'Auto-loads skill metadata on startup.',
  },
  {
    id: 'opencode',
    name: 'OpenCode',
    projectPath: '.opencode/skills/blocky-toy/',
    globalPath: '~/.config/opencode/skills/blocky-toy/',
    invocation: '/skills to verify loaded status',
    notes: 'Also scans .agents/skills/ and .claude/skills/.',
  },
  {
    id: 'codex',
    name: 'OpenAI Codex CLI',
    projectPath: '.agents/skills/blocky-toy/',
    globalPath: '~/.codex/skills/blocky-toy/',
    invocation: 'Prompt or skill invocation',
    notes: 'Vendor-neutral .agents/skills/ works out of the box.',
  },
  {
    id: 'cursor',
    name: 'Cursor',
    projectPath: '.cursor/skills/blocky-toy/',
    globalPath: '~/.cursor/skills/blocky-toy/',
    invocation: 'Auto-loaded on 3D animation tasks',
    notes: 'Also reads .agents/skills/ directly.',
  },
];

export const VIDEO_SHOWCASES: VideoShowcase[] = [
  {
    id: 'test-ai-video',
    src: '/media/blocky-toy/showcase-film-540p.mp4',
    poster: '/media/blocky-toy/scene-dialogue-twoshot.png',
    title: 'The Last Little Light',
    project: 'test-ai-video',
    mode: 'Idea Mode',
    format: '9:16 Reels (540×960 preview)',
    duration: '42s',
    language: 'en-US',
    summary:
      'Connected urban blocks, 8 distinct locked characters, moonlit practical streetlamps, and WAV RMS-synchronized lip-sync.',
  },
  {
    id: 'test-4',
    src: '/media/blocky-toy/test4-sepuluh-tahun-lagi-540p.mp4',
    poster: '/media/blocky-toy/test4-dialogue-bench.png',
    title: '10 Tahun Lagi',
    project: 'test-4',
    mode: 'Idea Mode',
    format: '9:16 Reels (540×960 preview)',
    duration: '67.5s',
    language: 'id-ID',
    summary:
      '7-character cast + cat, shared blocky-locomotion-v1 controller, 2D A* collision-free navigation, afternoon-to-dusk continuity, and minimal TTS processing.',
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'world-masterplan',
    src: '/media/blocky-toy/world-aerial-masterplan.png',
    title: 'Urban Masterplan & Connected Districts',
    project: 'test-ai-video',
    category: 'worldbuilding',
    caption:
      'Connected commercial avenue, Maple Lane residential block, pocket park, and parking lot laid out before props with intersection-only crosswalks.',
  },
  {
    id: 'world-avenue',
    src: '/media/blocky-toy/world-street-avenue.png',
    title: 'Main Commercial Avenue & Traffic',
    project: 'test-ai-video',
    category: 'worldbuilding',
    caption:
      'Street-level metric scale (1u = 1m) enforcing lane-facing signage, corner-braking vehicles, and zero parked car overlaps.',
  },
  {
    id: 'cast-front',
    src: '/media/blocky-toy/cast-diversity-front.png',
    title: '8-Character Cast Turnaround (Front)',
    project: 'test-ai-video',
    category: 'characters',
    caption:
      'Leo, Mina, Andi, Raka, Bintang, Dina, Sari, and Pak Hendra — differentiated by silhouette, sleeves, footwear, and proportions instead of palette swaps.',
  },
  {
    id: 'cast-back',
    src: '/media/blocky-toy/cast-diversity-back.png',
    title: '8-Character Cast Turnaround (360° Back)',
    project: 'test-ai-video',
    category: 'characters',
    caption:
      'Verified 360° back-view hairstyles, backpacks, and garment geometry so characters hold up from over-the-shoulder and rear tracking shots.',
  },
  {
    id: 'scene-dialogue',
    src: '/media/blocky-toy/scene-dialogue-twoshot.png',
    title: 'Moonlit Streetlamp Dialogue Two-Shot',
    project: 'test-ai-video',
    category: 'dialogue',
    caption:
      'Leo & Mina conversing beside a practical streetlamp with WAV RMS visemes, eye-contact tracking, and synchronized key shadows.',
  },
  {
    id: 'dialogue-qa',
    src: '/media/blocky-toy/dialogue-qa-reaction.png',
    title: 'Dialogue QA — Listener Reaction & Gaze',
    project: 'test-ai-video',
    category: 'dialogue',
    caption:
      '7-act lip-sync QA verification: non-speaking listener head turns, delayed reactions, and closed mouths during external narration.',
  },
  {
    id: 'test1-aerial',
    src: '/media/blocky-toy/test1-aerial-neighborhood.png',
    title: 'Jalan Kenanga Residential Block',
    project: 'test-1 (Rumah Sebelah)',
    category: 'worldbuilding',
    caption:
      '180s Indonesian Script Mode production featuring connected residential lots, sidewalks, foliage, and coherent neighborhood layout.',
  },
  {
    id: 'test1-cast',
    src: '/media/blocky-toy/test1-cast-lineup.png',
    title: 'Locked Cast Lineup + Animal Rig',
    project: 'test-1 (Rumah Sebelah)',
    category: 'characters',
    caption:
      'Canonical locked profiles for Raka, Pak Arman, and Kucing Tua preserved across all 6 incremental scenes.',
  },
  {
    id: 'test1-dialogue',
    src: '/media/blocky-toy/test1-dialogue-twoshot.png',
    title: 'Scene 4 — OTS Dialogue Two-Shot',
    project: 'test-1 (Rumah Sebelah)',
    category: 'dialogue',
    caption:
      'Over-the-shoulder dialogue framing in 16:9 widescreen with clear foreground/background separation.',
  },
  {
    id: 'test2-cat-gate',
    src: '/media/blocky-toy/test2-cat-gate-contact.png',
    title: 'Articulated Gate & Surface-Aware Cat Contact',
    project: 'test-2 (Rumah Sebelah v2)',
    category: 'worldbuilding',
    caption:
      'Pose-aware poseMinY grounding keeps Kucing Tua flush on the porch beside the food plate while the articulated front gate swings clear.',
  },
  {
    id: 'test2-morning',
    src: '/media/blocky-toy/test2-morning-finale.png',
    title: 'Golden-Hour Neighborhood Finale',
    project: 'test-2 (Rumah Sebelah v2)',
    category: 'atmosphere',
    caption:
      'Full HD master featuring multi-stop morning sky dome gradients, directional sun shadows, and neighborhood depth.',
  },
  {
    id: 'test3-aerial',
    src: '/media/blocky-toy/test3-aerial-street.png',
    title: 'Dawn Neighborhood & Recessed Windows',
    project: 'test-3 (Rumah Sebelah v3)',
    category: 'art-direction',
    caption:
      'Centralized 9-domain palette with framed recessed windows, 3D instanced grass tufts, and dawn atmospheric continuity.',
  },
  {
    id: 'test3-porch',
    src: '/media/blocky-toy/test3-porch-dialogue.png',
    title: 'Porch Dialogue & Warm Interior Light',
    project: 'test-3 (Rumah Sebelah v3)',
    category: 'dialogue',
    caption:
      'Warm practical porch lighting balanced against cool early-morning ambient fill without overexposed flat rectangles.',
  },
  {
    id: 'test4-cast',
    src: '/media/blocky-toy/test4-cast-lineup.png',
    title: '7-Character Cast + A-Line Garment Geometry',
    project: 'test-4 (10 Tahun Lagi)',
    category: 'characters',
    caption:
      'Beveled/tapered clothing silhouettes and flared A-line skirts replacing rigid boxy pasted geometry.',
  },
  {
    id: 'test4-dusk',
    src: '/media/blocky-toy/test4-aerial-dusk.png',
    title: 'Dusk Intersection & Curb-Filleted Traffic',
    project: 'test-4 (10 Tahun Lagi)',
    category: 'worldbuilding',
    caption:
      'Closed vehicle traffic loops with corner braking, 2D A* pedestrian obstacle avoidance, and dusk streetlamp pools.',
  },
  {
    id: 'test4-bench',
    src: '/media/blocky-toy/test4-dialogue-bench.png',
    title: 'Reels 9:16 Dusk Bench Synthesis',
    project: 'test-4 (10 Tahun Lagi)',
    category: 'dialogue',
    aspect: 'portrait',
    caption:
      'Vertical 9:16 camera blocking tuned for short-form Reels/Shorts framing during a two-person emotional beat.',
  },
  {
    id: 'test4-finale',
    src: '/media/blocky-toy/test4-finale-street.png',
    title: 'Reels 9:16 Rising Street Finale',
    project: 'test-4 (10 Tahun Lagi)',
    category: 'atmosphere',
    aspect: 'portrait',
    caption:
      'Ascending crane shot tying dusk sky gradients, illuminated storefront windows, and street activity together.',
  },
  {
    id: 'atmosphere-grid',
    src: '/media/blocky-toy/atmosphere-comparison-grid.png',
    title: '4-Period Diurnal Lighting Comparison',
    project: 'atmosphere-visual-test',
    category: 'atmosphere',
    caption:
      'Identical camera and geometry across Morning (07:30, 4600K), Noon (12:15, 5800K), Afternoon (17:05, 3300K), and Night (21:30, 7500K).',
  },
  {
    id: 'atmosphere-transition',
    src: '/media/blocky-toy/atmosphere-transition-dusk.png',
    title: 'Afternoon → Dusk Continuity (~17:49)',
    project: 'atmosphere-visual-test',
    category: 'atmosphere',
    caption:
      'Smooth interpolateAtmosphereState blending solar elevation, shadow length factor, streetlamp warm-up, and sky dome stops.',
  },
  {
    id: 'art-direction-grid',
    src: '/media/blocky-toy/art-direction-comparison-grid.png',
    title: 'Art Direction Exploration (A / B / C / D)',
    project: 'art-direction-exploration',
    category: 'art-direction',
    caption:
      '2×2 visual comparison preserving geometry and palette across Cinematic Natural, Artistic Cinematic, Premium Stylized, and Atmospheric Storytelling.',
  },
];

export const CLI_FLAGS: CliFlag[] = [
  {
    flag: '--target <name>',
    description:
      'universal, antigravity, claude, opencode, codex, cursor, all, or comma-separated (default: universal).',
  },
  {
    flag: '--scope <project|global>',
    description: 'Install into --project repo or user home directory (default: project).',
  },
  {
    flag: '--project <path>',
    description: 'Target project root when --scope project (default: current working directory).',
  },
  {
    flag: '--copy',
    description:
      'Copy core skill files (SKILL.md, README.md, references/, templates/, scripts/). Auto-enabled under npx / pnpm dlx / bunx.',
  },
  {
    flag: '--symlink',
    description: 'Symlink directory instead of copying (default when running from a local git clone).',
  },
  {
    flag: '--with-media',
    description: 'Also copy docs/media/ demo videos & screenshots (available from a local clone).',
  },
  {
    flag: '--dry-run',
    description: 'Preview exact destination paths without writing to disk.',
  },
  {
    flag: '--uninstall',
    description: 'Remove the installed skill folder or symlink cleanly.',
  },
  {
    flag: '--self-test',
    description: 'Run installer path & copy verification inside a temporary directory.',
  },
  {
    flag: '-v, --version / -h, --help',
    description: 'Print package version (1.1.0) or show CLI usage help.',
  },
];

export const PRODUCTION_CONTROLS = [
  { flag: '--script <path>', values: '.md, .txt, screenplay, outline', note: 'Switches to Script Mode; preserves plot & verbatim dialogue.' },
  { flag: '--duration <len>', values: '15s, 45s, 3m, 10m, 15m+', note: 'Controls pacing & budget gate without artificial padding.' },
  { flag: '--format <ratio>', values: 'portrait / reels / 9:16 (default), landscape / 16:9, 4:5, 1:1', note: 'Defaults to 9:16 Reels (1080×1920) when omitted.' },
  { flag: '--language <bcp47>', values: 'en-US, id-ID, es-ES, ja-JP, ...', note: 'Never hardcodes one language; drives TTS & viseme aligner.' },
  { flag: '--style <desc>', values: 'e.g. "stylized blocky twilight"', note: 'Seeds centralized 9-domain art direction & lighting mood.' },
  { flag: '--voice <id>', values: 'msedge-tts voice IDs / profiles', note: 'Assigns persistent voice identity per locked character.' },
];

export const WORKFLOW_STAGES: WorkflowStage[] = [
  { stage: 1, focus: 'Mode, Story & Script', action: 'Parse --script or expand Idea; preserve verbatim lines & author intent', files: 'references/input-modes-and-script-parsing.md' },
  { stage: 2, focus: 'Project Audit', action: 'Inspect repo structure, dependencies, and render pipeline', files: 'references/production-workflow.md' },
  { stage: 3, focus: 'Runtime Mapping', action: 'Map renderer (Three.js/R3F/Godot/Unity), headless capture & FFmpeg muxing', files: 'references/production-workflow.md' },
  { stage: 4, focus: 'Art Direction & Scale', action: 'Establish 9-domain palette, PBR roughness & metric scale (1u = 1m)', files: 'references/art-direction.md, world-scale.md' },
  { stage: 5, focus: 'World Masterplan', action: 'Design connected roads, zones, sidewalks, lots & greenery before props', files: 'references/worldbuilding.md' },
  { stage: 6, focus: 'World State & Physics', action: 'Set dayIndex, clockTime, weather, sky dome, grass tufts & animal rules', files: 'references/real-world-consistency.md, atmosphere-presets.mjs' },
  { stage: 7, focus: 'Character Identity Lock', action: 'Define non-cloned canonical profiles (locked: true) & 360° silhouettes', files: 'references/character-design.md' },
  { stage: 8, focus: 'Dialogue & Acting', action: 'Build voice lines, WAV-aligned visemes, gaze, gestures & listener reactions', files: 'references/dialogue-and-acting.md, lip-sync-and-audio.md' },
  { stage: 9, focus: 'Motion & Collision', action: 'Shared blocky locomotion (knees, foot lift, no sliding) + A* & surface grounding', files: 'references/animation-physics.md' },
  { stage: 10, focus: 'Camera & Long-Form Plan', action: 'Plan Act/Scene/Shot beats, aspect-aware blocking & budget (>60s)', files: 'references/cinematography.md, long-form-production.md' },
  { stage: 11, focus: 'Incremental Build & Cache', action: 'Build per scene/shot; reuse strictly project-local assets & scene cache', files: 'references/long-form-production.md' },
  { stage: 12, focus: 'Logic & Scale Audits', action: 'Run automated validators for scale, art direction, atmosphere & movement', files: 'scripts/validate-*.mjs' },
  { stage: 13, focus: 'Visual Inspection', action: 'Inspect aerial, street-level, character-close & final camera renders', files: 'references/quality-assurance.md' },
  { stage: 14, focus: 'Fix & Export', action: 'Resolve every visual/logic defect, re-render, mux audio & probe output', files: 'references/quality-assurance.md' },
];

export const BUNDLED_SCRIPTS = [
  { name: 'scripts/install.mjs', purpose: 'Cross-agent CLI installer (npx blocky-toy) with copy/symlink, dry-run & uninstall.' },
  { name: 'scripts/parse-script-outline.mjs', purpose: 'Parses Idea/Script inputs, detects aspect format (default 9:16), and validates beats.' },
  { name: 'scripts/wav-rms-viseme-aligner.mjs', purpose: 'Aligns WAV audio RMS envelopes & Roman-script phonemes to jaw/mouth viseme cues.' },
  { name: 'scripts/atmosphere-presets.mjs', purpose: 'Provides Morning, Noon, Afternoon, Dusk, Night presets & interpolateAtmosphereState.' },
  { name: 'scripts/validate-world-scale.mjs', purpose: 'Audits metric 1u = 1m proportions across characters, vehicles, buildings & furniture.' },
  { name: 'scripts/validate-art-direction.mjs', purpose: 'Checks 9-domain palette compliance, PBR roughness separation & window framing.' },
  { name: 'scripts/validate-atmosphere.mjs', purpose: 'Verifies explicit clockTime, dayIndex & temporal continuity across scenes.' },
  { name: 'scripts/validate-world-movement.mjs', purpose: 'Detects foot sliding, treadmill walks, vehicle teleports & ungrounded poses.' },
];

export const PROMPT_EXAMPLES: PromptExample[] = [
  {
    id: 'one-speaker',
    title: 'One-Speaker Character Clip',
    mode: 'Idea Mode · 25s',
    prompt:
      'Use blocky-toy. Build a 25-second stylized evening streetlamp scene in English where one character (Leo) notices a flickering lantern, fixes the loose switch, and speaks one quiet line ("Finally... much better."). Verify spatial clearance, grounding, WAV-aligned visemes, and 4-view renders.',
  },
  {
    id: 'multilingual',
    title: 'Multilingual Conversation + Interruption',
    mode: 'Script Mode / Dialogue · 15s',
    prompt:
      'Use blocky-toy. Create a 15-second cafe patio dialogue between Dina (es-ES) and Andi (en-US) with a mid-sentence interruption. Design distinct non-cloned character silhouettes, persistent zero-key msedge-tts profiles, eye-contact tracking, delayed listener reactions, and rest pause spans verified by scripts/wav-rms-viseme-aligner.mjs.',
  },
  {
    id: 'city-tour',
    title: 'Coherent Stylized City Tour',
    mode: 'Silent Environmental · 20s',
    prompt:
      'Use blocky-toy. Create a 20-second silent camera tour of a stylized rainy twilight city using Three.js. Enforce connected intersections, corner-braking closed traffic loops, wet pavement reflections, umbrellas, wind-staggered canopies, and perched park birds before rendering final aerial, street-level, and hero views.',
  },
];

export const TROUBLESHOOTING_ITEMS: TroubleshootingItem[] = [
  {
    id: 'antigravity-global-path',
    tag: 'antigravity',
    title: 'Global install does not appear in Google Antigravity',
    symptom: 'Installed globally, but Antigravity does not list blocky-toy.',
    cause:
      'Antigravity discovers global skills in ~/.gemini/config/skills/ (and ~/.gemini/config/skills.json), not ~/.agents/skills/ (which is used for project-local workspaces).',
    fix: 'Reinstall using the dedicated Antigravity global target:',
    command: 'npx --yes blocky-toy@latest --target antigravity --scope global',
  },
  {
    id: 'folder-nesting',
    tag: 'discovery',
    title: 'SKILL.md exists, but agent ignores the folder',
    symptom: 'Files are present inside the project, yet the agent says the skill is missing.',
    cause:
      'Agents scan skills/ exactly one level deep (<skill-name>/SKILL.md). Double-nesting (.agents/skills/blocky-toy/blocky-toy/SKILL.md) or missing the folder (.agents/blocky-toy/SKILL.md) breaks discovery.',
    fix: 'Verify SKILL.md sits directly at .agents/skills/blocky-toy/SKILL.md or ~/.gemini/config/skills/blocky-toy/SKILL.md.',
    command: 'ls -la .agents/skills/blocky-toy/SKILL.md',
  },
  {
    id: 'git-root-mismatch',
    tag: 'workspace',
    title: 'Workspace / .git root mismatch',
    symptom: 'Project-local install succeeds, but Antigravity cannot see the skill.',
    cause:
      'Antigravity walks upward from your CWD only up to the repository .git root. Installing in a parent folder above .git or a sibling repo hides it.',
    fix: 'Pass --project pointing directly to your active workspace root, or install globally:',
    command: 'npx blocky-toy --target antigravity --project /path/to/your-workspace',
  },
  {
    id: 'session-reload',
    tag: 'runtime',
    title: 'Skill added while session was already open',
    symptom: 'Freshly installed skill is not recognized in the current chat.',
    cause:
      'Skill discovery runs on session startup, and progressive disclosure injects only name + description until triggered.',
    fix: 'Open a New Conversation (or reload your IDE window), then verify with:',
    command: 'List available skills and confirm blocky-toy is loaded',
  },
  {
    id: 'broken-symlink',
    tag: 'symlink',
    title: 'Broken / dangling symlink or stale workspace override',
    symptom: 'Skill metadata loads or fails to read references/ after moving a local clone.',
    cause:
      'Symlink points to a deleted/moved clone, OR an older project-local copy in .agents/skills/ overrides your updated global copy (~/.gemini/config/skills/).',
    fix: 'Check readability with cat and reinstall standalone with --copy (or remove the stale workspace override):',
    command: 'npx --yes blocky-toy@latest --target antigravity --copy',
  },
  {
    id: 'npx-not-found',
    tag: 'npm / npx',
    title: 'sh: blocky-toy: command not found or stale npx cache',
    symptom: 'Running npx blocky-toy inside the cloned repo fails, or npx runs an older version.',
    cause:
      'Inside a repo whose package.json is named "blocky-toy", npx checks local ./node_modules/.bin/blocky-toy first. Otherwise npx may serve a cached binary.',
    fix: 'Run from your target project directory (not inside the blocky-toy repo) and pin @latest:',
    command: 'npx --yes blocky-toy@latest --target all',
  },
  {
    id: 'other-agents',
    tag: 'multi-agent',
    title: 'Claude Code / OpenCode / Codex CLI / Cursor quick checks',
    symptom: 'Skill missing in another coding agent.',
    cause: 'Each agent scans its own directory unless pointed to .agents/skills/.',
    fix: 'Confirm the target path or run /skills (OpenCode). For generic agents (Windsurf, Aider, Cline), reference @.agents/skills/blocky-toy/SKILL.md in AGENTS.md or your prompt.',
    command: 'npx blocky-toy --target claude,opencode,codex,cursor',
  },
];

export const KNOWN_LIMITATIONS = [
  {
    title: 'Default TTS Network & Offline Fallbacks',
    detail:
      'msedge-tts provides zero-key neural voices in the reference setup and requires network access unless paired with an offline binary (piper, espeak-ng, or macOS say).',
  },
  {
    title: 'Orthographic Phoneme Approximation',
    detail:
      'scripts/wav-rms-viseme-aligner.mjs supports RMS envelopes + Roman-script digraph/grapheme rules (en, id, es, fr, ja, universal). Non-Roman scripts require romanization or a phoneme frontend first.',
  },
  {
    title: '2D Planar Navigation Guidance',
    detail:
      'The reference A* obstacle solver assumes a single walkable elevation (y = const). Multi-story interiors or sloped terrain require engine-native 3D NavMeshes (NavigationAgent / Recast).',
  },
  {
    title: 'Generic Agent Fallback',
    detail:
      'Coding agents without native SKILL.md auto-discovery can still follow blocky-toy by referencing SKILL.md directly inside AGENTS.md, GEMINI.md, or CLAUDE.md.',
  },
];

export const INSTALL_RECIPES: InstallMethodRecipe[] = [
  {
    id: 'npx',
    label: 'npx (zero install)',
    badge: 'recommended',
    note: 'Runs straight from npm without adding dependencies to package.json.',
    commands: `# Project-local (.agents/skills/blocky-toy)\nnpx --yes blocky-toy@latest\n\n# Project-local for all supported agents\nnpx --yes blocky-toy@latest --target all\n\n# Global (Antigravity + all agents)\nnpx --yes blocky-toy@latest --target all --scope global`,
  },
  {
    id: 'npm',
    label: 'npm (global / devDep / exec)',
    badge: 'npm cli',
    note: 'Install globally once to use the blocky-toy binary anywhere, or run via npm exec / devDependency.',
    commands: `# Option A: Global CLI binary\nnpm install -g blocky-toy@latest\nblocky-toy --target all\nblocky-toy --target all --scope global\n\n# Option B: One-shot via npm exec\nnpm exec --yes -- blocky-toy@latest --target all\n\n# Option C: Save as project devDependency\nnpm install -D blocky-toy && npx blocky-toy --target all`,
  },
  {
    id: 'pnpm',
    label: 'pnpm (dlx / global)',
    badge: 'pnpm',
    note: 'Pulls from the npm registry via pnpm dlx or installs the binary globally.',
    commands: `# One-shot via pnpm dlx\npnpm dlx blocky-toy@latest --target all\npnpm dlx blocky-toy@latest --target antigravity --scope global\n\n# Or global binary via pnpm\npnpm add -g blocky-toy@latest\nblocky-toy --target all`,
  },
  {
    id: 'bun',
    label: 'bun (bunx / global)',
    badge: 'fast / no-node fallback',
    note: 'Use bunx for fast execution, or pass --bun if Node.js is not installed on your machine.',
    commands: `# One-shot via bunx\nbunx blocky-toy@latest --target all\nbunx blocky-toy@latest --target all --scope global\n\n# Run using Bun runtime directly (even without Node.js)\nbunx --bun blocky-toy@latest --target all\n\n# Or global binary via bun\nbun add -g blocky-toy@latest && blocky-toy --target all`,
  },
  {
    id: 'clone',
    label: 'git clone (symlink / dev)',
    badge: 'local repo',
    note: 'Best when customizing SKILL.md or references/ locally — symlinks changes immediately.',
    commands: `git clone https://github.com/GustiRafi/blocky-toy.git\ncd blocky-toy\n\n# Project-local symlink\nnode scripts/install.mjs --target all --project /path/to/your-project\n\n# Global symlink (Antigravity / all agents)\nnode scripts/install.mjs --target all --scope global\n\n# Include heavy docs/media/ videos & PNGs\nnode scripts/install.mjs --target all --copy --with-media --project /path/to/your-project`,
  },
];

export const AI_HANDOFF_PROMPTS: AiHandoffPrompt[] = [
  {
    id: 'handoff-project',
    title: 'Install into Current Project (Auto-Detect Agent)',
    badge: 'paste & go',
    description:
      'Copy this prompt into Antigravity, Claude Code, Codex CLI, OpenCode, or Cursor. The agent will install blocky-toy, verify SKILL.md, and run self-tests for you.',
    prompt:
      'Install the "blocky-toy" Agent Skill into this workspace for all supported AI agents. Run `npx --yes blocky-toy@latest --target all` (or `bunx --bun blocky-toy@latest --target all` if Node is unavailable) in the project root, verify that `.agents/skills/blocky-toy/SKILL.md` exists, run `node .agents/skills/blocky-toy/scripts/install.mjs --self-test`, and confirm when blocky-toy is ready to use.',
  },
  {
    id: 'handoff-global',
    title: 'Install Globally Across All Workspaces',
    badge: 'one-time setup',
    description:
      'Want blocky-toy available in every repo without re-installing? Paste this prompt once.',
    prompt:
      'Install the "blocky-toy" Agent Skill globally on my machine so it works across all projects (including Google Antigravity at `~/.gemini/config/skills/blocky-toy/`, Claude Code, OpenCode, Codex, and Cursor). Run `npx --yes blocky-toy@latest --target all --scope global`, verify `~/.gemini/config/skills/blocky-toy/SKILL.md` is readable, run its `--self-test` script, and tell me if I need to start a new chat/reload window to activate it.',
  },
  {
    id: 'handoff-install-and-create',
    title: 'Install + Build My First 3D Film in One Prompt',
    badge: 'ultra-lazy mode',
    description:
      'Skip setup steps completely — installs blocky-toy and immediately starts creating a 30s 9:16 Reels 3D animated clip.',
    prompt:
      'First, install the "blocky-toy" skill into this project using `npx --yes blocky-toy@latest --target all`, then read `.agents/skills/blocky-toy/SKILL.md` and follow its 14-stage workflow to build a 30-second 9:16 Reels 3D animated scene titled "Midnight Coffee Stand" using Three.js. Verify scale, grounding, lip-sync, and render checks before finishing.',
  },
];
