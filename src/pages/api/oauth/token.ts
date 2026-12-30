import type { APIRoute } from 'astro';
import { sha256 } from '../../../lib/server/auth';
import { withDb } from '../../../lib/server/db';
import { nonce, json, pkce } from '../../../lib/server/oauth';
export const prerender = false;
export const POST: APIRoute = async ({request,url}) => {
  const f = new URLSearchParams(await request.text());
  const v = f.get('code_verifier') || '';
  const resource = url.origin+'/api/mcp';
  if (f.get('grant_type') !== 'authorization_code' || !/^[a-zA-Z0-9._~-]{43,128}$/.test(v) ||
      (f.has('resource') && f.get('resource') !== resource)) return json({error:'invalid_request'},400);
  const token = nonce();
  const args = [await sha256(token),await sha256(f.get('code') || ''),f.get('client_id'),f.get('redirect_uri'),await pkce(v),resource];
  const {rows} = await withDb(db=>db.query(`UPDATE mcp_grants g SET access_hash=$1, code_hash=NULL, expires_at=s.expires_at
    FROM sessions s WHERE g.session_hash=s.token_hash AND g.code_hash=$2 AND g.client_id=$3 AND g.redirect_uri=$4
    AND g.challenge=$5 AND g.resource=$6 AND g.expires_at>now() AND s.expires_at>now()
    RETURNING floor(extract(epoch from s.expires_at-now()))::int AS ttl`, args));
  return rows.length ? json({access_token:token, token_type:'Bearer', expires_in:rows[0].ttl}) : json({error:'invalid_grant'},400);
};
