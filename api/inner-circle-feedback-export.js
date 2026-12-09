const {list,get} = require('@vercel/blob');
const {readSession} = require('../lib/funnel-tracker/session');
const {PREFIX} = require('./inner-circle-feedback');

function blobOptions(env=process.env){
  if(typeof env.FUNNEL_TRACKER_BLOB_STORE_ID==='string'&&/^store_[A-Za-z0-9]+$/.test(env.FUNNEL_TRACKER_BLOB_STORE_ID))return {storeId:env.FUNNEL_TRACKER_BLOB_STORE_ID};
  if(typeof env.FUNNEL_TRACKER_BLOB_READ_WRITE_TOKEN==='string'&&env.FUNNEL_TRACKER_BLOB_READ_WRITE_TOKEN.length>=32)return {token:env.FUNNEL_TRACKER_BLOB_READ_WRITE_TOKEN};
  return null;
}
function csv(value){
  const text=Array.isArray(value)?value.join(' | '):String(value??'');
  return `"${text.replaceAll('"','""')}"`;
}
function send(res,status,body,type='text/plain; charset=utf-8'){
  res.statusCode=status;
  res.setHeader('Content-Type',type);
  res.setHeader('Cache-Control','private, no-store');
  res.setHeader('X-Content-Type-Options','nosniff');
  res.setHeader('X-Robots-Tag','noindex, nofollow');
  res.end(body);
}
module.exports=async function handler(req,res){
  if(req.method!=='GET')return send(res,405,'Method not allowed');
  const session=readSession(req);
  if(session?.user?.email!=='michael@zodiac.fm')return send(res,403,'Open the Zodiac page tracker and sign in as Michael first.');
  const auth=blobOptions();
  if(!auth)return send(res,503,'Private response storage is unavailable.');
  try{
    let cursor;const records=[];
    do{
      const page=await list({...auth,prefix:PREFIX,limit:500,...(cursor?{cursor}:{})});
      for(const blob of page.blobs){
        const file=await get(blob.pathname,{...auth,access:'private',useCache:false});
        if(!file?.stream)throw new Error('response_unavailable');
        const record=JSON.parse(await new Response(file.stream).text());
        if(record.survey==='inner-circle-feedback-1')records.push(record);
      }
      cursor=page.hasMore?page.cursor:null;
    }while(cursor);
    records.sort((a,b)=>String(b.submitted_at).localeCompare(String(a.submitted_at)));
    if(req.query?.format==='json')return send(res,200,JSON.stringify({records}),'application/json; charset=utf-8');
    const fields=['submitted_at','email','location','location_source','place_id','timezone','call_date','times','ideas','new_idea','phone','sms_consent','sms_consent_at','sms_consent_text','identity_status'];
    const body=[fields.map(csv).join(','),...records.map(record=>fields.map(field=>csv(record[field])).join(','))].join('\r\n')+'\r\n';
    res.setHeader('Content-Disposition','attachment; filename="inner-circle-feedback-1.csv"');
    return send(res,200,body,'text/csv; charset=utf-8');
  }catch{return send(res,503,'Could not read every response. Try again later.')}
};
