import type { APIRoute } from 'astro';
import { validUri, json } from '../../../lib/server/oauth';
export const prerender = false;
export const POST: APIRoute = async ({request}) => {
  const uris = (await request.json().catch(()=>null))?.redirect_uris;
  if (!Array.isArray(uris) || !uris.length || JSON.stringify(uris).length > 3000 || !uris.every(validUri))
    return json({error:'invalid_redirect_uri'},400);
  const client_id = btoa(JSON.stringify(uris)).replaceAll('+','-').replaceAll('/','_').replaceAll('=','');
  return json({client_id, redirect_uris:uris, token_endpoint_auth_method:'none', grant_types:['authorization_code'], response_types:['code']},201);
};
