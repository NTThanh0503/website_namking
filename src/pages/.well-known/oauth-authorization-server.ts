import type { APIRoute } from 'astro';
export const prerender = false;
export const GET: APIRoute = ({url:{origin:o}}) => Response.json({issuer:o, authorization_endpoint:o+'/admin/uy-quyen', token_endpoint:o+'/api/oauth/token',
 registration_endpoint:o+'/api/oauth/register', response_types_supported:['code'], grant_types_supported:['authorization_code'],
 token_endpoint_auth_methods_supported:['none'], code_challenge_methods_supported:['S256']}, {headers:{'Access-Control-Allow-Origin':'*'}});
