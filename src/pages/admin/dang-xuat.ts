// Đăng xuất (chỉ nhận POST từ nút "Đăng xuất")
import type { APIRoute } from 'astro';
import { logout } from '../../lib/server/auth';

export const prerender = false;

export const POST: APIRoute = async ({ cookies, redirect }) => {
  await logout(cookies);
  return redirect('/admin/dang-nhap');
};
