import assert from 'node:assert/strict';
import { cmsRoute } from '../src/lib/server/cms-host.ts';

const cms = 'https://superadmin.namkinh.vn';
for (const path of ['/admin','/admin/dang-nhap','/admin/tin-tuc/1','/api/mcp','/api/oauth/token','/.well-known/oauth-authorization-server','/.well-known/oauth-protected-resource/api/mcp']) {
  for (const host of ['https://namkinh.vn','https://www.namkinh.vn','https://preview.workers.dev','http://localhost','http://superadmin.namkinh.vn']) {
    assert.equal(cmsRoute(new URL(host+path),path,false),'deny');
  }
  assert.equal(cmsRoute(new URL(cms+path),path,false),path.startsWith('/admin')?'admin':'api');
}
assert.equal(cmsRoute(new URL('https://namkinh.vn/%61dmin'),'/admin',false),'deny');
assert.equal(cmsRoute(new URL('http://localhost:4321/admin'),'/admin',true),'admin');
assert.equal(cmsRoute(new URL(cms), '/',false),'dashboard');
assert.equal(cmsRoute(new URL('https://namkinh.vn'), '/',false),'public');
assert.equal(cmsRoute(new URL(cms+'/media/a.jpg'), '/media/[...path]',false),'public');
console.log('CMS host checks OK');
