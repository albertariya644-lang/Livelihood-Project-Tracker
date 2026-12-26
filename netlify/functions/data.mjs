import {getStore} from '@netlify/blobs';
export default async req=>{
 if(req.headers.get('x-key')!=='0c6eeb9f518da74f7187457bb9f9389aa28c91d11b63ce3ac48a55b6cb5f4d6d')return new Response('no',{status:401});
 const s=getStore({name:'tracker',consistency:'strong'}),cur=await s.get('state',{type:'json'})||{rev:0,state:null};
 if(req.method!=='POST')return Response.json(cur);
 const b=await req.json();
 if(b.rev!==cur.rev)return new Response('conflict',{status:409});
 await s.setJSON('state',{rev:cur.rev+1,state:b.state});
 return Response.json({rev:cur.rev+1});
};
