// Cổng MCP, khóa gửi trong header Authorization (xem lib/server/mcp.ts)
export const prerender = false;
import type { APIRoute } from 'astro';
import { mcpNotAllowed, mcpPost } from '../../../lib/server/mcp';

export const POST: APIRoute = ({ request, url }) => mcpPost(request, url);
export const GET: APIRoute = mcpNotAllowed;
export const DELETE: APIRoute = mcpNotAllowed;
