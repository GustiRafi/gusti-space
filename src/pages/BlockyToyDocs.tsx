import { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Bot, ChevronLeft, ChevronRight, Maximize2, Terminal } from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Confetti from '@/components/Confetti';
import CopyCommandBlock from '@/components/CopyCommandBlock';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import {
  AGENT_TARGETS,
  AI_HANDOFF_PROMPTS,
  BLOCKY_TOY_META,
  BUNDLED_SCRIPTS,
  CLI_FLAGS,
  CORE_FEATURES,
  GALLERY_ITEMS,
  GalleryCategory,
  GalleryItem,
  INSTALL_RECIPES,
  KNOWN_LIMITATIONS,
  PRODUCTION_CONTROLS,
  PROMPT_EXAMPLES,
  TROUBLESHOOTING_ITEMS,
  VIDEO_SHOWCASES,
  WORKFLOW_STAGES,
} from '@/data/blockyToyDocs';

type PackageRunner = 'npx' | 'npm' | 'pnpm' | 'bun' | 'clone';
type TargetId = (typeof AGENT_TARGETS)[number]['id'];
type InstallScope = 'project' | 'global';

const CATEGORY_TABS: { id: GalleryCategory; label: string }[] = [
  { id: 'all', label: 'all' },
  { id: 'worldbuilding', label: 'worldbuilding' },
  { id: 'characters', label: 'characters' },
  { id: 'dialogue', label: 'dialogue' },
  { id: 'atmosphere', label: 'atmosphere' },
  { id: 'art-direction', label: 'art-direction' },
];

const BlockyToyDocs = () => {
  const fallbackOriginRef = useRef<HTMLDivElement>(null);
  const [confettiTrigger, setConfettiTrigger] = useState(0);
  const [confettiOrigin, setConfettiOrigin] =
    useState<React.RefObject<HTMLElement>>(fallbackOriginRef);

  // Interactive installer builder state
  const [runner, setRunner] = useState<PackageRunner>('npx');
  const [target, setTarget] = useState<TargetId>('all');
  const [scope, setScope] = useState<InstallScope>('project');
  const [activeRecipe, setActiveRecipe] = useState<PackageRunner>('npx');

  // Gallery filter & lightbox state
  const [activeCategory, setActiveCategory] = useState<GalleryCategory>('all');
  const [selectedItem, setSelectedItem] = useState<GalleryItem | null>(null);

  useEffect(() => {
    const prevTitle = document.title;
    document.title = 'blocky-toy — 3D Animation Skill Docs | Gusti Rafi';
    return () => {
      document.title = prevTitle;
    };
  }, []);

  const installCommand = useMemo(() => {
    const targetFlag = target === 'all' ? ' --target all' : ` --target ${target}`;
    const scopeFlag = scope === 'global' ? ' --scope global' : '';

    if (runner === 'npx') {
      return `npx --yes blocky-toy@latest${targetFlag}${scopeFlag}`;
    }
    if (runner === 'npm') {
      return `npm exec --yes -- blocky-toy@latest${targetFlag}${scopeFlag}`;
    }
    if (runner === 'pnpm') {
      return `pnpm dlx blocky-toy@latest${targetFlag}${scopeFlag}`;
    }
    if (runner === 'bun') {
      return `bunx blocky-toy@latest${targetFlag}${scopeFlag}`;
    }
    const projectFlag = scope === 'project' ? ' --project /path/to/your-project' : '';
    return `node scripts/install.mjs${targetFlag}${scopeFlag}${projectFlag}`;
  }, [runner, target, scope]);

  const selectedAgentInfo = useMemo(
    () => AGENT_TARGETS.find((a) => a.id === target) ?? AGENT_TARGETS[0],
    [target],
  );

  const selectedRecipe = useMemo(
    () => INSTALL_RECIPES.find((r) => r.id === activeRecipe) ?? INSTALL_RECIPES[0],
    [activeRecipe],
  );

  const filteredGallery = useMemo(() => {
    if (activeCategory === 'all') return GALLERY_ITEMS;
    return GALLERY_ITEMS.filter((item) => item.category === activeCategory);
  }, [activeCategory]);

  const selectedIndex = useMemo(() => {
    if (!selectedItem) return -1;
    return filteredGallery.findIndex((item) => item.id === selectedItem.id);
  }, [filteredGallery, selectedItem]);

  const triggerConfettiFrom = (ref: React.RefObject<HTMLDivElement>) => {
    setConfettiOrigin(ref);
    setConfettiTrigger((prev) => prev + 1);
  };

  const handleStepGallery = (direction: -1 | 1) => {
    if (filteredGallery.length === 0 || selectedIndex < 0) return;
    const nextIndex = (selectedIndex + direction + filteredGallery.length) % filteredGallery.length;
    setSelectedItem(filteredGallery[nextIndex]);
  };

  return (
    <div className="min-h-screen bg-background relative">
      <Header />

      <main>
        {/* Hero / Package Header */}
        <section className="relative pt-24 pb-16 md:pt-32 md:pb-20">
          <div className="container max-w-3xl">
            <div className="animate-fade-in-up">
              {/* Breadcrumb */}
              <div className="mb-6 flex items-center justify-between gap-4 text-xs text-muted-foreground">
                <Link to="/" className="link-hover hover:text-foreground flex items-center gap-1.5">
                  <span className="text-dim">←</span>
                  ~/projects
                </Link>
                <span className="status-shipped flex items-center gap-1.5">
                  <span className="text-[10px]">◆</span>
                  npm v{BLOCKY_TOY_META.version}
                </span>
              </div>

              {/* Title */}
              <h1 className="text-3xl md:text-display font-bold tracking-tight text-foreground mb-5">
                blocky-toy
                <span className="animate-cursor ml-1 text-dim">_</span>
              </h1>

              {/* Description */}
              <p className="text-muted-foreground mb-6 max-w-2xl leading-relaxed">
                <span className="text-dim">// </span>
                Portable Agent Skill (<code className="text-foreground">SKILL.md</code>) and CLI installer for creating coherent, story-driven code-based 3D animated videos — from 15s Reels to 15m+ short films.
              </p>

              {/* Metadata Pills */}
              <div className="flex flex-wrap gap-2 mb-8 text-xs text-muted-foreground">
                <span className="px-2.5 py-1 border border-dashed border-border">MIT License</span>
                <span className="px-2.5 py-1 border border-dashed border-border">Node {BLOCKY_TOY_META.nodeRequirement}</span>
                <span className="px-2.5 py-1 border border-dashed border-border">Antigravity · Claude · OpenCode · Codex · Cursor</span>
                <span className="px-2.5 py-1 border border-dashed border-border">Zero Runtime Deps</span>
              </div>

              {/* Primary Install CTA */}
              <div className="max-w-md">
                <CopyCommandBlock
                  command="npx blocky-toy"
                  label="quick install into .agents/skills/blocky-toy"
                  onCopy={triggerConfettiFrom}
                />
              </div>

              {/* External + Anchor Links */}
              <div className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted-foreground">
                <a
                  href={BLOCKY_TOY_META.npmUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link-external hover:text-foreground flex items-center gap-1.5"
                >
                  <span className="text-dim text-xs">↗</span>
                  npm package
                </a>
                <a
                  href={BLOCKY_TOY_META.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link-external hover:text-foreground flex items-center gap-1.5"
                >
                  <span className="text-dim text-xs">↗</span>
                  github repo
                </a>
                <a href="#install" className="link-hover hover:text-foreground">
                  #install
                </a>
                <a href="#examples" className="link-hover hover:text-foreground">
                  #examples
                </a>
                <a href="#workflow" className="link-hover hover:text-foreground">
                  #workflow
                </a>
                <a href="#troubleshooting" className="link-hover hover:text-foreground">
                  #troubleshooting
                </a>
              </div>
            </div>
          </div>
          <Confetti trigger={confettiTrigger} originRef={confettiOrigin} />
        </section>

        <div className="container max-w-3xl">
          <div className="divider" />
        </div>

        {/* /overview */}
        <section id="overview" className="py-16">
          <div className="container max-w-3xl">
            <div className="mb-8">
              <h2 className="section-title mb-2">/overview</h2>
              <p className="text-sm text-muted-foreground pl-5">
                Engine-agnostic 3D animation methodology built on progressive disclosure.
              </p>
            </div>

            <div className="divider-dashed mb-8" />

            <p className="text-sm text-muted-foreground leading-relaxed mb-8">
              <span className="text-dim">» </span>
              Instead of dumping rigid boilerplate, <code className="text-foreground">blocky-toy</code> inspects your project&apos;s 3D stack (Three.js, React Three Fiber, WebGL/Babylon.js, Godot, or Unity) and guides your AI coding agent through worldbuilding, character identity locking, WAV-aligned lip-sync, blocky locomotion, and automated QA audits.
            </p>

            <div className="grid sm:grid-cols-2 gap-4 stagger">
              {CORE_FEATURES.map((feature) => (
                <article key={feature.title} className="border-dashed-custom p-4">
                  <h3 className="text-sm font-semibold text-foreground mb-2 flex items-center gap-2">
                    <span className="text-dim text-xs">◈</span>
                    {feature.title}
                  </h3>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    {feature.detail}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <div className="container max-w-3xl">
          <div className="divider" />
        </div>

        {/* /install */}
        <section id="install" className="py-16">
          <div className="container max-w-3xl">
            <div className="mb-8">
              <h2 className="section-title mb-2">/install</h2>
              <p className="text-sm text-muted-foreground pl-5">
                Install per-project or globally across Antigravity, Claude Code, OpenCode, Codex CLI, and Cursor.
              </p>
            </div>

            <div className="divider-dashed mb-8" />

            {/* Interactive Installer Builder */}
            <div className="border-dashed-custom p-5 mb-8 space-y-5">
              <div className="flex items-center gap-2 text-xs text-foreground font-semibold">
                <Terminal className="h-3.5 w-3.5 text-dim" />
                interactive install command builder
              </div>

              <div className="grid sm:grid-cols-3 gap-4 text-xs">
                {/* Runner */}
                <div>
                  <p className="text-dim mb-2">1. runner</p>
                  <div className="flex flex-wrap gap-1.5">
                    {(['npx', 'npm', 'pnpm', 'bun', 'clone'] as PackageRunner[]).map((item) => (
                      <button
                        key={item}
                        type="button"
                        onClick={() => setRunner(item)}
                        className={`px-2.5 py-1 border transition-colors ${
                          runner === item
                            ? 'bg-foreground text-background border-foreground'
                            : 'border-border text-muted-foreground hover:text-foreground'
                        }`}
                      >
                        {item}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Scope */}
                <div>
                  <p className="text-dim mb-2">2. scope</p>
                  <div className="flex flex-wrap gap-1.5">
                    {(['project', 'global'] as InstallScope[]).map((item) => (
                      <button
                        key={item}
                        type="button"
                        onClick={() => setScope(item)}
                        className={`px-2.5 py-1 border transition-colors ${
                          scope === item
                            ? 'bg-foreground text-background border-foreground'
                            : 'border-border text-muted-foreground hover:text-foreground'
                        }`}
                      >
                        {item}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Target */}
                <div>
                  <p className="text-dim mb-2">3. target</p>
                  <div className="flex flex-wrap gap-1.5">
                    {AGENT_TARGETS.map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setTarget(item.id)}
                        className={`px-2 py-1 border transition-colors ${
                          target === item.id
                            ? 'bg-foreground text-background border-foreground'
                            : 'border-border text-muted-foreground hover:text-foreground'
                        }`}
                      >
                        {item.id}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <CopyCommandBlock
                command={installCommand}
                label={
                  runner === 'clone'
                    ? 'run inside your cloned blocky-toy directory (symlinks by default)'
                    : 'run from your target project directory (auto-copies core skill files, ~140 KB)'
                }
              />

              <div className="text-xs text-muted-foreground space-y-1 pt-1">
                <p>
                  <span className="text-dim">dest ({scope}): </span>
                  <code className="text-foreground">
                    {scope === 'global' ? selectedAgentInfo.globalPath : selectedAgentInfo.projectPath}
                  </code>
                </p>
                <p>
                  <span className="text-dim">invoke: </span>
                  {selectedAgentInfo.invocation} — <span className="text-dim">{selectedAgentInfo.notes}</span>
                </p>
              </div>
            </div>

            {/* All Package Manager Recipes (npx / npm / pnpm / bun / git clone) */}
            <div className="border-dashed-custom p-5 mb-8 space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <h3 className="text-sm font-semibold text-foreground flex items-center gap-2">
                  <span className="text-dim text-xs">◈</span>
                  All Package Managers & Methods
                </h3>
                <div className="flex flex-wrap gap-1.5 text-xs">
                  {INSTALL_RECIPES.map((recipe) => (
                    <button
                      key={recipe.id}
                      type="button"
                      onClick={() => setActiveRecipe(recipe.id)}
                      className={`px-2.5 py-1 border transition-colors ${
                        activeRecipe === recipe.id
                          ? 'bg-foreground text-background border-foreground'
                          : 'border-border text-muted-foreground hover:text-foreground'
                      }`}
                    >
                      {recipe.id}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex items-center justify-between gap-2 text-xs">
                <span className="text-foreground font-medium">{selectedRecipe.label}</span>
                <span className="text-[11px] px-2 py-0.5 border border-border text-dim">
                  {selectedRecipe.badge}
                </span>
              </div>

              <p className="text-xs text-muted-foreground leading-relaxed">{selectedRecipe.note}</p>

              <CopyCommandBlock command={selectedRecipe.commands} />
            </div>

            {/* AI Handoff — Zero-Terminal / Lazy Mode */}
            <div className="border-dashed-custom p-5 mb-8 space-y-4">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h3 className="text-sm font-semibold text-foreground flex items-center gap-2">
                    <Bot className="h-4 w-4 text-dim" />
                    Handoff to AI (Zero-Terminal / Lazy Mode)
                  </h3>
                  <p className="text-xs text-muted-foreground mt-1 leading-relaxed">
                    Don&apos;t want to touch terminal commands or worry about folder paths? Copy one prompt below and paste it directly into Antigravity, Claude Code, Codex, OpenCode, or Cursor — your AI agent will install & verify everything for you.
                  </p>
                </div>
              </div>

              <div className="space-y-4">
                {AI_HANDOFF_PROMPTS.map((handoff) => (
                  <div key={handoff.id} className="border border-border bg-muted/20 p-3.5 space-y-2">
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span className="font-semibold text-foreground">{handoff.title}</span>
                      <span className="text-[10px] px-1.5 py-0.5 border border-border text-dim uppercase shrink-0">
                        {handoff.badge}
                      </span>
                    </div>
                    <p className="text-xs text-muted-foreground leading-relaxed">
                      {handoff.description}
                    </p>
                    <CopyCommandBlock
                      command={handoff.prompt}
                      showPromptPrefix={false}
                      onCopy={triggerConfettiFrom}
                    />
                  </div>
                ))}
              </div>
            </div>

            {/* Agent Discovery Table */}
            <h3 className="text-sm font-semibold text-foreground mb-3 flex items-center gap-2">
              <span className="text-dim text-xs">◈</span>
              Agent Discovery Paths
            </h3>
            <div className="overflow-x-auto border border-border mb-8">
              <table className="w-full text-left text-xs">
                <thead className="bg-muted/60 border-b border-border text-foreground">
                  <tr>
                    <th className="p-3 font-semibold">Agent</th>
                    <th className="p-3 font-semibold">Project (--scope project)</th>
                    <th className="p-3 font-semibold">Global (--scope global)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border text-muted-foreground">
                  {AGENT_TARGETS.filter((t) => t.id !== 'all').map((agent) => (
                    <tr key={agent.id} className="hover:bg-muted/30">
                      <td className="p-3 font-medium text-foreground whitespace-nowrap">{agent.name}</td>
                      <td className="p-3 font-mono">{agent.projectPath}</td>
                      <td className="p-3 font-mono">{agent.globalPath}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Custom skills.json & Verification */}
            <div className="grid md:grid-cols-2 gap-4">
              <div className="border-dashed-custom p-4 space-y-3">
                <h3 className="text-sm font-semibold text-foreground flex items-center gap-2">
                  <span className="text-dim text-xs">◈</span>
                  Custom Folder via skills.json
                </h3>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  Keep <code className="text-foreground">blocky-toy</code> anywhere (e.g. <code className="text-foreground">~/skills-repo/blocky-toy</code>) and point <code className="text-foreground">~/.gemini/config/skills.json</code> to its parent directory:
                </p>
                <CopyCommandBlock
                  showPromptPrefix={false}
                  command={`{\n  "entries": [\n    { "path": "~/skills-repo" }\n  ]\n}`}
                />
              </div>

              <div className="border-dashed-custom p-4 space-y-3">
                <h3 className="text-sm font-semibold text-foreground flex items-center gap-2">
                  <span className="text-dim text-xs">◈</span>
                  Verify & Self-Test
                </h3>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  Confirm <code className="text-foreground">SKILL.md</code> sits one level inside <code className="text-foreground">skills/</code> and run the zero-dependency validators:
                </p>
                <CopyCommandBlock
                  command={`ls -la .agents/skills/blocky-toy/SKILL.md\nnode .agents/skills/blocky-toy/scripts/install.mjs --self-test`}
                />
              </div>
            </div>
          </div>
        </section>

        <div className="container max-w-3xl">
          <div className="divider" />
        </div>

        {/* /examples */}
        <section id="examples" className="py-16">
          <div className="container max-w-3xl">
            <div className="mb-8">
              <h2 className="section-title mb-2">/examples</h2>
              <p className="text-sm text-muted-foreground pl-5">
                Verified 3D renders, showcase videos, and starter prompts produced with blocky-toy.
              </p>
            </div>

            <div className="divider-dashed mb-8" />

            {/* Video Showcases */}
            <h3 className="text-sm font-semibold text-foreground mb-4 flex items-center gap-2">
              <span className="text-dim text-xs">◈</span>
              Rendered Film Previews (540p MP4)
            </h3>
            <div className="grid sm:grid-cols-2 gap-4 mb-10">
              {VIDEO_SHOWCASES.map((video) => (
                <article key={video.id} className="border-dashed-custom p-4 flex flex-col gap-3">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h4 className="text-sm font-semibold text-foreground">{video.title}</h4>
                      <p className="text-[11px] text-dim">
                        {video.project} · {video.mode} · {video.duration} · {video.language}
                      </p>
                    </div>
                    <span className="text-[11px] px-2 py-0.5 border border-border text-muted-foreground shrink-0">
                      9:16
                    </span>
                  </div>

                  <div className="bg-black/90 border border-border overflow-hidden aspect-[9/16] max-h-[380px] mx-auto w-full flex items-center justify-center">
                    <video
                      controls
                      playsInline
                      preload="metadata"
                      poster={video.poster}
                      className="h-full w-full object-contain"
                    >
                      <source src={video.src} type="video/mp4" />
                    </video>
                  </div>

                  <p className="text-xs text-muted-foreground leading-relaxed">{video.summary}</p>
                </article>
              ))}
            </div>

            {/* Filterable Image Gallery */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
              <h3 className="text-sm font-semibold text-foreground flex items-center gap-2">
                <span className="text-dim text-xs">◈</span>
                Visual Render Gallery ({filteredGallery.length})
              </h3>
              <div className="flex flex-wrap gap-1.5 text-xs">
                {CATEGORY_TABS.map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveCategory(tab.id)}
                    className={`px-2.5 py-1 border transition-colors ${
                      activeCategory === tab.id
                        ? 'bg-foreground text-background border-foreground'
                        : 'border-border text-muted-foreground hover:text-foreground'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-4 mb-10">
              {filteredGallery.map((item) => (
                <article
                  key={item.id}
                  onClick={() => setSelectedItem(item)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setSelectedItem(item);
                    }
                  }}
                  className="border-dashed-custom p-3 group cursor-pointer flex flex-col gap-2.5"
                >
                  <div className="relative overflow-hidden border border-border bg-muted/40 aspect-video flex items-center justify-center">
                    <img
                      src={item.src}
                      alt={item.title}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-200 group-hover:scale-[1.02]"
                    />
                    <span className="absolute right-2 top-2 bg-background/85 border border-border px-1.5 py-1 text-[10px] text-foreground opacity-0 group-hover:opacity-100 transition-opacity flex items-center gap-1">
                      <Maximize2 className="h-3 w-3" />
                      zoom
                    </span>
                  </div>

                  <div className="flex items-start justify-between gap-2">
                    <h4 className="text-xs font-semibold text-foreground group-hover:underline underline-offset-2">
                      {item.title}
                    </h4>
                    <span className="text-[10px] text-dim shrink-0">{item.project}</span>
                  </div>

                  <p className="text-xs text-muted-foreground leading-relaxed">{item.caption}</p>
                </article>
              ))}
            </div>

            {/* Prompt Examples */}
            <h3 className="text-sm font-semibold text-foreground mb-4 flex items-center gap-2">
              <span className="text-dim text-xs">◈</span>
              Starter Prompts
            </h3>
            <div className="space-y-4">
              {PROMPT_EXAMPLES.map((example) => (
                <div key={example.id} className="border-dashed-custom p-4 space-y-2.5">
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="font-semibold text-foreground">{example.title}</span>
                    <span className="text-dim">{example.mode}</span>
                  </div>
                  <CopyCommandBlock command={example.prompt} showPromptPrefix={false} />
                </div>
              ))}
            </div>
          </div>
        </section>

        <div className="container max-w-3xl">
          <div className="divider" />
        </div>

        {/* /workflow */}
        <section id="workflow" className="py-16">
          <div className="container max-w-3xl">
            <div className="mb-8">
              <h2 className="section-title mb-2">/workflow</h2>
              <p className="text-sm text-muted-foreground pl-5">
                Production modes, 14-stage adaptive pipeline, CLI options, and bundled validators.
              </p>
            </div>

            <div className="divider-dashed mb-8" />

            {/* Production Controls */}
            <h3 className="text-sm font-semibold text-foreground mb-3 flex items-center gap-2">
              <span className="text-dim text-xs">◈</span>
              Production Modes & Controls
            </h3>
            <div className="space-y-3 mb-8">
              <CopyCommandBlock
                command={`/blocky-toy "The Last Train Home" --duration 5m --language en-US\n/blocky-toy --script ./scripts/story.md --duration 10m --format landscape`}
                label="idea mode (defaults to 9:16 reels) vs script mode (verbatim screenplay)"
              />
              <div className="overflow-x-auto border border-border">
                <table className="w-full text-left text-xs">
                  <thead className="bg-muted/60 border-b border-border text-foreground">
                    <tr>
                      <th className="p-3 font-semibold">Control</th>
                      <th className="p-3 font-semibold">Values</th>
                      <th className="p-3 font-semibold">Behavior</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border text-muted-foreground">
                    {PRODUCTION_CONTROLS.map((ctrl) => (
                      <tr key={ctrl.flag} className="hover:bg-muted/30">
                        <td className="p-3 font-mono text-foreground whitespace-nowrap">{ctrl.flag}</td>
                        <td className="p-3 font-mono">{ctrl.values}</td>
                        <td className="p-3">{ctrl.note}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* 14-Stage Workflow */}
            <h3 className="text-sm font-semibold text-foreground mb-3 flex items-center gap-2">
              <span className="text-dim text-xs">◈</span>
              14-Stage Adaptive Workflow
            </h3>
            <div className="overflow-x-auto border border-border mb-8">
              <table className="w-full text-left text-xs">
                <thead className="bg-muted/60 border-b border-border text-foreground">
                  <tr>
                    <th className="p-2.5 font-semibold w-12">#</th>
                    <th className="p-2.5 font-semibold">Stage</th>
                    <th className="p-2.5 font-semibold">Action</th>
                    <th className="p-2.5 font-semibold">Reference</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border text-muted-foreground">
                  {WORKFLOW_STAGES.map((row) => (
                    <tr key={row.stage} className="hover:bg-muted/30">
                      <td className="p-2.5 text-dim font-mono">{String(row.stage).padStart(2, '0')}</td>
                      <td className="p-2.5 font-medium text-foreground whitespace-nowrap">{row.focus}</td>
                      <td className="p-2.5">{row.action}</td>
                      <td className="p-2.5 font-mono text-[11px]">{row.files}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* CLI Flags & Bundled Scripts */}
            <div className="grid md:grid-cols-2 gap-4">
              <div className="border-dashed-custom p-4">
                <h3 className="text-sm font-semibold text-foreground mb-3 flex items-center gap-2">
                  <span className="text-dim text-xs">◈</span>
                  Installer CLI Flags
                </h3>
                <ul className="space-y-2.5 text-xs">
                  {CLI_FLAGS.map((item) => (
                    <li key={item.flag}>
                      <code className="text-foreground font-semibold">{item.flag}</code>
                      <p className="text-muted-foreground mt-0.5 leading-relaxed">{item.description}</p>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="border-dashed-custom p-4 space-y-4">
                <div>
                  <h3 className="text-sm font-semibold text-foreground mb-3 flex items-center gap-2">
                    <span className="text-dim text-xs">◈</span>
                    Bundled Node ESM Scripts
                  </h3>
                  <ul className="space-y-2.5 text-xs">
                    {BUNDLED_SCRIPTS.map((script) => (
                      <li key={script.name}>
                        <code className="text-foreground font-semibold">{script.name}</code>
                        <p className="text-muted-foreground mt-0.5 leading-relaxed">{script.purpose}</p>
                      </li>
                    ))}
                  </ul>
                </div>

                <CopyCommandBlock
                  command="npm test"
                  label="runs --self-test on all 7 validator & CLI scripts"
                />
              </div>
            </div>
          </div>
        </section>

        <div className="container max-w-3xl">
          <div className="divider" />
        </div>

        {/* /troubleshooting */}
        <section id="troubleshooting" className="py-16">
          <div className="container max-w-3xl">
            <div className="mb-8">
              <h2 className="section-title mb-2">/troubleshooting</h2>
              <p className="text-sm text-muted-foreground pl-5">
                Common setup issues, Antigravity path gotchas, updates, and known limitations.
              </p>
            </div>

            <div className="divider-dashed mb-8" />

            <Accordion type="multiple" defaultValue={['antigravity-global-path', 'folder-nesting']} className="space-y-3 mb-10">
              {TROUBLESHOOTING_ITEMS.map((item) => (
                <AccordionItem
                  key={item.id}
                  value={item.id}
                  className="border-dashed-custom px-4"
                >
                  <AccordionTrigger className="text-left text-xs sm:text-sm font-semibold text-foreground hover:no-underline py-3.5">
                    <div className="flex items-center gap-2.5 pr-3">
                      <span className="text-[10px] px-1.5 py-0.5 border border-border text-dim uppercase shrink-0">
                        {item.tag}
                      </span>
                      <span>{item.title}</span>
                    </div>
                  </AccordionTrigger>
                  <AccordionContent className="text-xs text-muted-foreground space-y-3 pb-4">
                    <p>
                      <span className="text-foreground font-medium">symptom: </span>
                      {item.symptom}
                    </p>
                    <p>
                      <span className="text-foreground font-medium">why: </span>
                      {item.cause}
                    </p>
                    <p>
                      <span className="text-foreground font-medium">fix: </span>
                      {item.fix}
                    </p>
                    {item.command && (
                      <CopyCommandBlock
                        command={item.command}
                        showPromptPrefix={!item.command.startsWith('List ')}
                      />
                    )}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>

            {/* Update & Uninstall */}
            <div className="grid sm:grid-cols-2 gap-4 mb-10">
              <CopyCommandBlock
                command={`npx --yes blocky-toy@latest --target all\nnpx --yes blocky-toy@latest --target all --scope global`}
                label="update to latest release"
              />
              <CopyCommandBlock
                command={`npx blocky-toy --target all --uninstall\nnpx blocky-toy --target all --scope global --uninstall`}
                label="clean uninstall"
              />
            </div>

            {/* Known Limitations */}
            <h3 className="text-sm font-semibold text-foreground mb-3 flex items-center gap-2">
              <span className="text-dim text-xs">◈</span>
              Known Limitations
            </h3>
            <div className="grid sm:grid-cols-2 gap-4">
              {KNOWN_LIMITATIONS.map((lim) => (
                <article key={lim.title} className="border-dashed-custom p-4">
                  <h4 className="text-xs font-semibold text-foreground mb-1.5">{lim.title}</h4>
                  <p className="text-xs text-muted-foreground leading-relaxed">{lim.detail}</p>
                </article>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* Image Lightbox Modal */}
      <Dialog open={Boolean(selectedItem)} onOpenChange={(open) => !open && setSelectedItem(null)}>
        <DialogContent className="max-w-3xl bg-background border-border p-4 sm:p-6">
          {selectedItem && (
            <>
              <DialogHeader className="text-left pr-6">
                <DialogTitle className="text-sm sm:text-base font-mono text-foreground">
                  {selectedItem.title}
                </DialogTitle>
                <DialogDescription className="text-xs font-mono text-dim">
                  {selectedItem.project} · {selectedItem.category}
                </DialogDescription>
              </DialogHeader>

              <div className="border border-border bg-black/90 flex items-center justify-center max-h-[65vh] overflow-hidden">
                <img
                  src={selectedItem.src}
                  alt={selectedItem.title}
                  className="max-h-[65vh] w-auto object-contain"
                />
              </div>

              <p className="text-xs text-muted-foreground leading-relaxed">{selectedItem.caption}</p>

              <div className="flex items-center justify-between pt-2 border-t border-dashed border-border text-xs">
                <span className="text-dim">
                  {selectedIndex + 1} / {filteredGallery.length}
                </span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => handleStepGallery(-1)}
                    className="px-2.5 py-1 border border-border text-muted-foreground hover:text-foreground flex items-center gap-1"
                  >
                    <ChevronLeft className="h-3.5 w-3.5" />
                    prev
                  </button>
                  <button
                    type="button"
                    onClick={() => handleStepGallery(1)}
                    className="px-2.5 py-1 border border-border text-muted-foreground hover:text-foreground flex items-center gap-1"
                  >
                    next
                    <ChevronRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>

      <Footer />
    </div>
  );
};

export default BlockyToyDocs;
