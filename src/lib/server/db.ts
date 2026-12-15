// Kết nối PostgreSQL (chỉ dùng trên máy chủ: trang /admin, /media, và khi dựng trang từ database).
// Trên Cloudflare: đi qua Hyperdrive (binding HYPERDRIVE). Trên máy: Hyperdrive giả lập bằng DATABASE_URL.
import { env } from 'cloudflare:workers';
import pg from 'pg';

type Env = {
  HYPERDRIVE: { connectionString: string };
  MEDIA: R2BucketLike;
  CONTENT_SOURCE?: string;
};
export type R2BucketLike = {
  put(key: string, value: ArrayBuffer | ReadableStream, opts?: { httpMetadata?: { contentType?: string } }): Promise<unknown>;
  get(key: string): Promise<{ body: ReadableStream; httpMetadata?: { contentType?: string }; httpEtag: string; size: number } | null>;
  delete(key: string): Promise<void>;
};
export const cfEnv = env as unknown as Env;

// Ngày tháng giữ nguyên chuỗi 'YYYY-MM-DD' (không đổi múi giờ)
pg.types.setTypeParser(1082, (v: string) => v);

/** Mở một kết nối, chạy fn, rồi đóng. Hyperdrive giữ sẵn kết nối thật nên mở/đóng mỗi lần rất nhẹ. */
export async function withDb<T>(fn: (db: pg.Client) => Promise<T>): Promise<T> {
  // Chờ kết nối tối đa 5 giây: database lỗi thì báo lỗi sớm thay vì để trang treo
  const db = new pg.Client({ connectionString: cfEnv.HYPERDRIVE.connectionString, connectionTimeoutMillis: 5000 });
  await db.connect();
  try {
    return await fn(db);
  } finally {
    db.end().catch(() => {});
  }
}

/** Chạy fn trong một giao dịch: lỗi giữa chừng thì không lưu gì */
export function tx<T>(fn: (db: pg.Client) => Promise<T>): Promise<T> {
  return withDb(async (db) => {
    await db.query('BEGIN');
    try {
      const out = await fn(db);
      await db.query('COMMIT');
      return out;
    } catch (e) {
      await db.query('ROLLBACK').catch(() => {});
      throw e;
    }
  });
}
