import type { APIRoute } from 'astro';
export const prerender = false;
export const GET: APIRoute = ({url:{origin:o}}) => Response.json({resource:o+'/api/mcp', authorization_servers:[o], bearer_methods_supported:['header']}, {headers:{'Access-Control-Allow-Origin':'*'}});
