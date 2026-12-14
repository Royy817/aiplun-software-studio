import test from 'node:test';
import assert from 'node:assert/strict';
import {leadSource} from '../lib/lead-source.mjs';
const posts=[{slug:'entry',title:'転記作業の改善'}];
test('only a known article adds a canonical URL and title',()=>{
 assert.deepEqual(leadSource({form:'article',article:'entry'},posts),{
  label:'ブログ',detail:'転記作業の改善\nhttps://aiplun-studio.jp/blog/entry'
 });
 for(const article of ['entry?email=invalid','https://example.org',null,'entry\nBcc:']) {
  assert.deepEqual(leadSource({form:'article',article},posts),{label:'Webサイト'});
 }
});
test('form labels are fixed and old callers still work',()=>{
 assert.equal(leadSource({form:'home'},posts).label,'トップページ');
 assert.equal(leadSource({form:'partner'},posts).label,'AI PARTNER');
 assert.equal(leadSource({},posts).label,'Webサイト');
});
