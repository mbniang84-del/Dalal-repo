import type { MasterBrief } from './master-brief';

export interface HiggsfiledPromptParts {
  hook_prefix: string;
  tagline: string;
  key_message: string;
  visual_direction: string;
}

// Mapping hook_id → amorce de prompt narrative
const HOOK_PREFIXES: Record<string, string> = {
  question_hook: 'What if ',
  statement_hook: '',
  reveal_hook: 'Discover ',
  emotion_hook: 'Feel the moment when ',
  problem_hook: 'Tired of ',
};

function getHookPrefix(hookId: string): string {
  return HOOK_PREFIXES[hookId] ?? '';
}

export function buildHiggsfielPrompt(brief: MasterBrief): string {
  const hookPrefix = getHookPrefix(brief.hook_id);

  // Structure: [hook + tagline] → [key message] → [visual direction]
  const parts: string[] = [
    `${hookPrefix}${brief.tagline}`.trim(),
    brief.key_message,
    brief.visual_direction,
  ].filter(Boolean);

  return parts.join('. ').replace(/\.\./g, '.').trim();
}

export interface GenerationPayload {
  prompt: string;
  prompt_parts: HiggsfiledPromptParts;
  model: string;
  aspect_ratio: string;
  duration?: number;
  hook_id: string;
  dry_run: boolean;
}

export function buildGenerationPayload(
  brief: MasterBrief,
  opts: { model?: string; aspect_ratio?: string; duration?: number },
  liveMode: boolean
): GenerationPayload {
  const hookPrefix = getHookPrefix(brief.hook_id);

  return {
    prompt: buildHiggsfielPrompt(brief),
    prompt_parts: {
      hook_prefix: hookPrefix,
      tagline: brief.tagline,
      key_message: brief.key_message,
      visual_direction: brief.visual_direction,
    },
    model: opts.model ?? 'seedance_2_5',
    aspect_ratio: opts.aspect_ratio ?? '9:16',
    duration: opts.duration,
    hook_id: brief.hook_id,
    dry_run: !liveMode,
  };
}
