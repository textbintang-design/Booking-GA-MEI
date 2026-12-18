import {getStore} from '@netlify/blobs';
import {randomUUID} from 'node:crypto';
import {QR} from '../lib/qr-data.mjs';
const jpg=b=>new Response(b,{headers:{'content-type':'image/jpeg','cache-control':'private, max-age=3600'}});
/* foto base64 disimpan terpisah, state hanya menyimpan link-nya */
async function stash(v,store){
  if(typeof v==='string'&&v.startsWith('data:image/jpeg;base64,')){
    const id=randomUUID(); await store.set('foto/'+id,new Blob([Buffer.from(v.split(',')[1],'base64')])); return '/api/file/'+id}
  if(v&&typeof v==='object')for(const k of Object.keys(v))v[k]=await stash(v[k],store);
  return v}
export default async req=>{
  const path=new URL(req.url).pathname.split('/')[2];
  const arg=new URL(req.url).pathname.split('/')[3];
  if(path==='qr')return QR[arg]?jpg(Buffer.from(QR[arg],'base64')):new Response(null,{status:404});
  const store=getStore({name:'mei',consistency:'strong'});
  if(path==='file'){const f=await store.get('foto/'+arg,{type:'arrayBuffer'});return f?jpg(f):new Response(null,{status:404})}
  if(path!=='state')return new Response(null,{status:404});
  if(req.method==='GET'){const c=await store.getWithMetadata('state',{type:'json'});return Response.json({data:c?.data??null,etag:c?.etag??null})}
  if(req.method!=='PUT')return new Response(null,{status:405});
  const {data,etag}=await req.json();
  if(!Array.isArray(data?.cars)||!Array.isArray(data.bookings)||!Array.isArray(data.history))return new Response(null,{status:400});
  const res=await store.setJSON('state',await stash(data,store),etag?{onlyIfMatch:etag}:{onlyIfNew:true});
  return res.modified?Response.json({etag:res.etag}):new Response(null,{status:409})};
export const config={path:['/api/state','/api/qr/:id','/api/file/:id']};
