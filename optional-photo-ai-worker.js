// Optional Cloudflare Worker for private GymLog photo nutrition estimates.
// Secrets (set in Cloudflare Dashboard): OPENAI_API_KEY and GYMLOG_TOKEN.
// Variable: ALLOWED_ORIGIN, e.g. https://mayxer09.github.io
// Do NOT store real API keys in this GitHub repository.
export default {
 async fetch(request, env) {
  const origin=request.headers.get('Origin')||'';
  const allowed=env.ALLOWED_ORIGIN||'https://mayxer09.github.io';
  const headers={'Content-Type':'application/json; charset=utf-8','Access-Control-Allow-Origin':allowed,'Access-Control-Allow-Methods':'POST, OPTIONS','Access-Control-Allow-Headers':'Content-Type, X-GymLog-Token','Vary':'Origin','Cache-Control':'no-store'};
  const json=(obj,status=200)=>new Response(JSON.stringify(obj),{status,headers});
  if(origin!==allowed)return json({error:'Origin not permitted'},403);
  if(request.method==='OPTIONS')return new Response(null,{status:204,headers});
  if(request.method!=='POST')return json({error:'Only POST supported'},405);
  if(!env.OPENAI_API_KEY||!env.GYMLOG_TOKEN)return json({error:'Server not configured'},503);
  if(request.headers.get('X-GymLog-Token')!==env.GYMLOG_TOKEN)return json({error:'Unauthorized'},401);
  try {
   const req=await request.json();
   const image=typeof req.image==='string'?req.image:'';
   if(!/^data:image\/jpeg;base64,[A-Za-z0-9+/=]+$/.test(image)||image.length>1900000)return json({error:'Invalid or oversized JPEG'},400);
   const prompt='Schätze die sichtbare verzehrte Mahlzeit. Antworte NUR mit JSON als Objekt mit Feldern: name (deutsche kurze Bezeichnung), grams (geschätzte Portion als Gramm), kcal (geschätzte Kalorien der ganzen Portion), protein (g), carbs (g), fat (g). Sei konservativ; wenn unklar, nutze plausible Schätzungen. Keine anderen Felder. Die Werte sind nicht präzise.';
   const resp=await fetch('https://api.openai.com/v1/responses',{
    method:'POST',
    headers:{'Authorization':'Bearer '+env.OPENAI_API_KEY,'Content-Type':'application/json'},
    body:JSON.stringify({model:'gpt-4.1-mini',store:false,max_output_tokens:250,input:[{role:'user',content:[{type:'input_text',text:prompt},{type:'input_image',image_url:image,detail:'low'}]}]})
   });
   if(!resp.ok)return json({error:'Vision API unavailable'},502);
   const data=await resp.json();
   const raw=(data.output||[]).flatMap(o=>o.content||[]).filter(c=>c.type==='output_text').map(c=>c.text).join('');
   const match=raw.match(/\{[\s\S]*\}/);
   if(!match)return json({error:'Could not parse estimate'},502);
   const obj=JSON.parse(match[0]),out={name:String(obj.name||'Mahlzeit').slice(0,120)};
   for(const key of ['grams','kcal','protein','carbs','fat']){const n=Number(obj[key]);out[key]=Number.isFinite(n)&&n>=0?Math.min(n,key==='grams'?5000:10000):0}
   if(!out.grams)out.grams=250;
   return json(out);
  }catch{return json({error:'Analysis failed'},500)}
 }
};