import { fetchMasterBrief } from '../lib/video/master-brief';
import { buildGenerationPayload, type GenerationPayload } from '../lib/video/prompt-builder';
import { getSupabaseClient } from '../lib/supabase';

const LIVE_MODE = process.env.HIGGSFIELD_LIVE_MODE === 'true';

export interface GenerateVideoRequest {
  master_brief_id: string;
  model?: string;
  aspect_ratio?: string;
  duration?: number;
}

export interface GenerateVideoResult {
  dry_run: boolean;
  master_brief_id: string;
  payload: GenerationPayload;
  generation_id?: string;
  higgsfield_job_id?: string;
}

export async function generateVideo(req: GenerateVideoRequest): Promise<GenerateVideoResult> {
  const brief = await fetchMasterBrief(req.master_brief_id);

  const payload = buildGenerationPayload(
    brief,
    { model: req.model, aspect_ratio: req.aspect_ratio, duration: req.duration },
    LIVE_MODE
  );

  if (!LIVE_MODE) {
    // Dry run: persist the attempt for traceability, no Higgsfield call
    const { data: gen, error } = await getSupabaseClient()
      .from('video_generations')
      .insert({
        master_brief_id: req.master_brief_id,
        prompt_used: payload.prompt,
        model: payload.model,
        aspect_ratio: payload.aspect_ratio,
        duration_seconds: payload.duration ?? null,
        dry_run: true,
        status: 'pending',
      })
      .select('generation_id')
      .single();

    if (error) {
      // Non-fatal: log but don't block the dry run
      console.warn('[generate-video] Could not persist dry_run record:', error.message);
    }

    return {
      dry_run: true,
      master_brief_id: req.master_brief_id,
      payload,
      generation_id: gen?.generation_id,
    };
  }

  // Live mode — requires explicit HIGGSFIELD_LIVE_MODE=true
  // Higgsfield MCP call goes here (injected at orchestration layer)
  throw new Error(
    'Live mode not active. Set HIGGSFIELD_LIVE_MODE=true and wire the Higgsfield MCP call before enabling.'
  );
}
