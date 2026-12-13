/// <reference types="astro/client" />

declare namespace App {
  interface Locals {
    /** Người đang đăng nhập trang admin (middleware gán) */
    user?: import('./lib/server/auth').AdminUser | null;
  }
}
