// Endereços e chaves PÚBLICAS do portfólio (podem ficar no site). Segredos ficam só no Supabase.
export const SUPABASE_URL = 'https://yxfkradfwsiyswulbltt.supabase.co';
export const SUPABASE_KEY = 'sb_publishable_7SJ4MC0czCZX_V7bsOdaLg_RIJquDZ0';
export const AGENDA_URL = SUPABASE_URL + '/functions/v1/agenda';
export const GOOGLE_URL = SUPABASE_URL + '/functions/v1/google';
// chave do site no Cloudflare Turnstile. Vazia = sem widget (o servidor só aceita isso vindo de localhost)
export const TURNSTILE_SITE_KEY = '';
