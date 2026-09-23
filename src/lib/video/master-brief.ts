import { getSupabaseClient } from '../supabase';

export interface MasterBrief {
  master_brief_id: string;
  title: string;
  tagline: string;
  key_message: string;
  visual_direction: string;
  hook_id: string;
  market: string;
  language: string;
}

export async function fetchMasterBrief(id: string): Promise<MasterBrief> {
  const { data, error } = await getSupabaseClient()
    .from('master_briefs')
    .select('master_brief_id, title, tagline, key_message, visual_direction, hook_id, market, language')
    .eq('master_brief_id', id)
    .single();

  if (error) throw new Error(`master_briefs fetch error: ${error.message}`);
  if (!data) throw new Error(`master_brief not found: ${id}`);

  return data as MasterBrief;
}
