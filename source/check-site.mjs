import fs from 'node:fs';import path from 'node:path';import assert from 'node:assert/strict';import vm from 'node:vm';import {createRequire} from 'node:module';
const root=path.resolve(import.meta.dirname,'..');let checked=0;
for(const file of fs.readdirSync(root).filter(p=>p.endsWith('.html'))){const html=fs.readFileSync(path.join(root,file),'utf8');for(const m of html.matchAll(/\b(?:href|src|poster|data-src)="([^"]+)"/g)){const url=m[1];if(/^(?:[a-z]+:|#|\/api\/)/i.test(url))continue;const relative=decodeURIComponent(url.split(/[?#]/)[0]);if(relative)assert(fs.existsSync(path.resolve(root,relative)),`${file}: missing ${url}`);}checked++;}
const home=fs.readFileSync(root+'/index.html','utf8');assert(home.includes('mailto:srijansaha.work@gmail.com'));assert(home.includes('tel:+15103596679'));assert(home.includes('https://calendly.com/srijansaha-work/30min'));assert(home.includes('srijan-saha-800723432'));assert(!home.includes('—'));assert(!home.includes('localStorage'));
const require=createRequire(import.meta.url);const api=require(root+'/api/visits.js');
async function request(req){const res={setHeader(){},status(n){this.code=n;return this},json(body){this.body=body;return this}};await api(req,res);return res;}
const old={...process.env};delete process.env.SUPABASE_URL;delete process.env.SUPABASE_SERVICE_ROLE_KEY;delete process.env.SUPABASE_SECRET_KEY;
assert.equal((await request({method:'POST',headers:{}})).code,503);assert.equal((await request({method:'DELETE',headers:{}})).code,405);
process.env.SUPABASE_URL='https://backend.example';process.env.SUPABASE_SECRET_KEY='sb_secret_test_only';process.env.VISIT_COUNTER_LABEL_APPROVED='true';const oldFetch=globalThis.fetch;
globalThis.fetch=async(url,options)=>{assert.equal(options.headers.apikey,'sb_secret_test_only');assert.equal(options.headers.Authorization,undefined);return{ok:true,json:async()=>328};};assert.equal((await request({method:'POST',headers:{host:'portfolio.example',origin:'https://unrelated.example'}})).code,403);assert.equal((await request({method:'POST',headers:{host:'portfolio.example',origin:'https://portfolio.example'}})).body.visits,328);
globalThis.fetch=async()=>{throw Error('offline');};assert.equal((await request({method:'GET',headers:{}})).code,503);globalThis.fetch=oldFetch;process.env=old;
console.log(`${checked} HTML pages: local links, contact/booking values, and counter failure paths passed. Live Production access is not exercised by these local checks.`);


// The homepage is a list: every project is reachable by a plain link.
const projects=vm.runInNewContext(fs.readFileSync(root+'/content/projects.js','utf8')+';window.PORTFOLIO',{window:{}}).projects;
for(const p of projects)assert(home.includes(`href="${p.listingUrl||p.page||p.id+'.html'}"`),`homepage missing ${p.id}`);
assert(home.includes('class="drums-section"')&&home.includes('data-load-calendar'));
console.log(`Homepage lists all ${projects.length} projects and keeps drums and booking.`);
assert(/assets\/css\/revamp\.css\?v=[0-9a-f]{8}"/.test(home),'homepage stylesheet must be versioned');
assert(home.includes('Jack of all trades, Master of None. But often better than a master of one.'));
assert(home.includes('data-visits hidden'),'visit number stays hidden until a live response');
assert(/assets\/js\/site\.js\?v=[0-9a-f]{8}"/.test(home),'homepage script must be versioned');
