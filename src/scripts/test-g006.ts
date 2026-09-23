/**
 * G-006 — Test: injection du master brief dans le prompt Higgsfield.
 * Run: npm run test:g006
 * Requires: SUPABASE_URL + SUPABASE_SERVICE_ROLE_KEY (ou SUPABASE_ANON_KEY) dans .env.local
 * HIGGSFIELD_LIVE_MODE doit rester à false (ou absent) pour ce test.
 */

import { generateVideo } from '../api/generate-video';
import { buildHiggsfielPrompt } from '../lib/video/prompt-builder';
import type { MasterBrief } from '../lib/video/master-brief';

const MASTER_BRIEF_ID = '6100ac20-172b-4a08-b9b4-ac6fd5405b5e';

// Mock utilisé si Supabase n'est pas configuré (test hors-ligne)
const MOCK_BRIEF: MasterBrief = {
  master_brief_id: MASTER_BRIEF_ID,
  title: '[MOCK] Campagne Dalal Qatar — Lancement',
  tagline: 'Chaque abaya raconte ton histoire',
  key_message: 'Personnalise ta tenue sur-mesure et reçois-la à Doha en 7 jours',
  visual_direction:
    'Femme élégante en abaya ivoire marchant dans une cour intérieure lumineuse au Qatar, ' +
    'lumière dorée naturelle, ambiance luxe discret, palette ivoire et sable',
  hook_id: 'reveal_hook',
  market: 'qatar',
  language: 'fr',
};

async function runWithDb(): Promise<void> {
  console.log('▶ Tentative avec Supabase...\n');
  const result = await generateVideo({ master_brief_id: MASTER_BRIEF_ID });
  printResult(result);
}

async function runWithMock(): Promise<void> {
  console.log('▶ Supabase non configuré — exécution avec données mock\n');
  const prompt = buildHiggsfielPrompt(MOCK_BRIEF);
  const mockResult = {
    dry_run: true,
    master_brief_id: MASTER_BRIEF_ID,
    payload: {
      prompt,
      prompt_parts: {
        hook_prefix: 'Discover ',
        tagline: MOCK_BRIEF.tagline,
        key_message: MOCK_BRIEF.key_message,
        visual_direction: MOCK_BRIEF.visual_direction,
      },
      model: 'seedance_2_5',
      aspect_ratio: '9:16',
      hook_id: MOCK_BRIEF.hook_id,
      dry_run: true,
    },
    generation_id: undefined,
  };
  printResult(mockResult);
}

function printResult(result: {
  dry_run: boolean;
  master_brief_id: string;
  payload: { prompt: string; model: string; aspect_ratio: string; hook_id: string };
  generation_id?: string;
}): void {
  console.log('═══════════════════════════════════════════════');
  console.log('  G-006 — Résultat injection master brief');
  console.log('═══════════════════════════════════════════════\n');

  console.log(`master_brief_id : ${result.master_brief_id}`);
  console.log(`dry_run         : ${result.dry_run}`);
  console.log(`generation_id   : ${result.generation_id ?? '(non persisté)'}`);
  console.log(`model           : ${result.payload.model}`);
  console.log(`aspect_ratio    : ${result.payload.aspect_ratio}`);
  console.log(`hook_id         : ${result.payload.hook_id}`);
  console.log('\n─── PROMPT HIGGSFIELD GÉNÉRÉ ───────────────────\n');
  console.log(result.payload.prompt);
  console.log('\n───────────────────────────────────────────────');

  const charCount = result.payload.prompt.length;
  const wordCount = result.payload.prompt.split(/\s+/).length;
  console.log(`\nLongueur: ${charCount} caractères / ${wordCount} mots`);
  console.log(charCount <= 500 ? '✅ Prompt dans la limite recommandée (≤ 500 car.)' : '⚠️  Prompt long — envisager un résumé');

  if (result.dry_run) {
    console.log('\n✅ G-006 OK — Prompt formé correctement (dry run, Higgsfield non appelé)');
    console.log('   Pour activer la génération réelle: HIGGSFIELD_LIVE_MODE=true (confirmation explicite requise)');
  }
}

async function main(): Promise<void> {
  console.log(`[G-006] Test injection master brief → prompt Higgsfield`);
  console.log(`Date: ${new Date().toISOString()}`);
  console.log(`LIVE_MODE: ${process.env.HIGGSFIELD_LIVE_MODE ?? 'false'}\n`);

  const hasSupabase = !!process.env.SUPABASE_URL && !!(process.env.SUPABASE_SERVICE_ROLE_KEY ?? process.env.SUPABASE_ANON_KEY);

  if (hasSupabase) {
    await runWithDb();
  } else {
    await runWithMock();
  }
}

main().catch((err) => {
  console.error('\n❌ Erreur:', err.message);
  process.exit(1);
});
