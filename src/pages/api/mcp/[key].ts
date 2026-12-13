// Cổng MCP, khóa nằm trong địa chỉ (/api/mcp/nk_…) cho AI không tự thêm header được, vd. ChatGPT (xem lib/server/mcp.ts)
export const prerender = false;
import type { APIRoute } from 'astro';
import { mcpNotAllowed, mcpPost } from '../../../lib/server/mcp';

export const POST: APIRoute = ({ request, url, params }) => mcpPost(request, url, params.key);
export const GET: APIRoute = mcpNotAllowed;
export const DELETE: APIRoute = mcpNotAllowed;
