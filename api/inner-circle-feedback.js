const {randomUUID} = require('node:crypto');
const {put} = require('@vercel/blob');

const PREFIX = 'inner-circle-feedback/2026-12/';
const DATES = new Set(['2026-12-17','2026-12-18','2026-12-19','2026-12-20','any','recording']);
const TIMES = new Set(['morning','afternoon','evening','flexible']);
const IDEAS = new Set(['matchmaking','family','charts','nature','genres','community','healers','guided','conversations','podcast']);
const CONSENT = 'Yes, text me about my Zodiac membership, including account updates, new releases and offers. Message and data rates may apply. Reply STOP to opt out anytime.';

function limitedUtf8(value,limit=900){
  let text=String(value||'');
  while(Buffer.byteLength(text,'utf8')>limit)text=text.slice(0,-1);
  return text;
}

async function syncProfile(record,environment=process.env,request=fetch){
  const {CUSTOMERIO_APP_API_KEY,CUSTOMERIO_SITE_ID,CUSTOMERIO_TRACK_API_KEY}=environment;
  if(!CUSTOMERIO_APP_API_KEY||!CUSTOMERIO_SITE_ID||!CUSTOMERIO_TRACK_API_KEY)throw new Error('customerio_unconfigured');
  const eu=String(environment.CUSTOMERIO_REGION||'us').toLowerCase()==='eu';
  const appBase=eu?'https://api-eu.customer.io':'https://api.customer.io';
  const trackBase=eu?'https://track-eu.customer.io':'https://track.customer.io';
  const lookup=await request(`${appBase}/v1/customers?email=${encodeURIComponent(record.email)}`,{
    headers:{Authorization:`Bearer ${CUSTOMERIO_APP_API_KEY}`,Accept:'application/json'},signal:AbortSignal.timeout(8000)});
  if(!lookup.ok)throw new Error('customerio_lookup_failed');
  const matches=(await lookup.json()).results||[];
  if(matches.length!==1||String(matches[0].email||'').toLowerCase()!==record.email||matches[0].id==null)throw new Error('customerio_profile_ambiguous');
  const attributes={
    inner_circle_feedback_at:record.submitted_at,
    inner_circle_feedback_location:record.location,
    inner_circle_feedback_timezone:record.timezone,
    inner_circle_feedback_call_date:record.call_date,
    inner_circle_feedback_times:record.times.join(' | '),
    inner_circle_feedback_ideas:record.ideas.join(' | '),
    inner_circle_feedback_new_idea:limitedUtf8(record.new_idea),
  };
  if(record.sms_consent){
    const digits=record.phone.replace(/\D/g,'');
    if(!record.phone.trim().startsWith('+')||digits.length<8||digits.length>15)throw new Error('phone_requires_country_code');
    Object.assign(attributes,{phone:`+${digits}`,sms_consent:true,sms_consent_at:record.submitted_at,
      sms_consent_date:record.submitted_at.slice(0,10),sms_consent_source:'inner-circle-feedback-1',
      sms_consent_text:CONSENT,'cio_subscription_preferences.channels.sms':true});
  }
  const identify=await request(`${trackBase}/api/v1/customers/${encodeURIComponent(String(matches[0].id))}`,{
    method:'PUT',headers:{Authorization:`Basic ${Buffer.from(`${CUSTOMERIO_SITE_ID}:${CUSTOMERIO_TRACK_API_KEY}`).toString('base64')}`,
      'Content-Type':'application/json'},body:JSON.stringify(attributes),signal:AbortSignal.timeout(8000)});
  if(!identify.ok)throw new Error('customerio_identify_failed');
}

function send(res,status,data){
  res.statusCode=status;
  res.setHeader('Content-Type','application/json; charset=utf-8');
  res.setHeader('Cache-Control','no-store');
  res.setHeader('X-Content-Type-Options','nosniff');
  res.setHeader('Referrer-Policy','no-referrer');
  res.end(JSON.stringify(data));
}
function string(value,max){return typeof value==='string'?value.trim().slice(0,max+1):''}
function uniqueAllowed(value,allowed,max){
  if(!Array.isArray(value)||value.length>max||new Set(value).size!==value.length||value.some(item=>!allowed.has(item)))return null;
  return value;
}
function sameOrigin(req){
  const origin=req.headers.origin;
  const host=req.headers['x-forwarded-host']||req.headers.host;
  if(typeof origin!=='string'||typeof host!=='string')return false;
  try{return new URL(origin).host===host.split(',')[0].trim()}catch{return false}
}
function blobOptions(env=process.env){
  if(typeof env.FUNNEL_TRACKER_BLOB_STORE_ID==='string'&&/^store_[A-Za-z0-9]+$/.test(env.FUNNEL_TRACKER_BLOB_STORE_ID))return {storeId:env.FUNNEL_TRACKER_BLOB_STORE_ID};
  if(typeof env.FUNNEL_TRACKER_BLOB_READ_WRITE_TOKEN==='string'&&env.FUNNEL_TRACKER_BLOB_READ_WRITE_TOKEN.length>=32)return {token:env.FUNNEL_TRACKER_BLOB_READ_WRITE_TOKEN};
  return null;
}
function validate(body){
  if(!body||typeof body!=='object'||Array.isArray(body))return null;
  if(body.website)return {honeypot:true};
  const location=string(body.location,120);
  const locationSource=string(body.location_source,12);
  const placeId=string(body.place_id,128);
  const timezone=string(body.timezone,80);
  const email=string(body.email,254).toLowerCase();
  const callDate=string(body.call_date,30);
  const newIdea=string(body.new_idea,1000);
  const phone=string(body.phone,32);
  const times=uniqueAllowed(body.times,TIMES,4);
  const ideas=uniqueAllowed(body.ideas,IDEAS,3);
  let timezoneValid=false;
  try{new Intl.DateTimeFormat('en',{timeZone:timezone});timezoneValid=true}catch{}
  if(!location||location.length>120||!['selected','manual'].includes(locationSource)||
     (locationSource==='selected'&&!/^[A-Za-z0-9_-]{10,128}$/.test(placeId))||
     (locationSource==='manual'&&placeId!=='')||!timezoneValid||timezone.length>80||!email||email.length>254||
     !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)||!DATES.has(callDate)||!times||!ideas||ideas.length===0||
     newIdea.length>1000||phone.length>32||!(body.sms_consent===true||body.sms_consent===false)||
     (body.sms_consent&&!phone)|| (phone&&!/^\+?[0-9 ().-]{7,32}$/.test(phone)))return null;
  return {location,location_source:locationSource,place_id:placeId,timezone,email,call_date:callDate,times,ideas,new_idea:newIdea,phone,
    sms_consent:body.sms_consent};
}
function createHandler({write=put,sync=syncProfile,now=()=>new Date(),uuid=randomUUID,environment=process.env}={}){
  return async function handler(req,res){
    if(req.method!=='POST')return send(res,405,{error:'method_not_allowed'});
    if(!sameOrigin(req))return send(res,403,{error:'origin_not_allowed'});
    if(!String(req.headers['content-type']||'').startsWith('application/json'))return send(res,415,{error:'json_required'});
    const length=Math.max(Number(req.headers['content-length']||0),Buffer.byteLength(JSON.stringify(req.body||{})));
    if(length>8192)return send(res,413,{error:'too_large'});
    const body=validate(req.body);
    if(!body)return send(res,400,{error:'check_answers'});
    if(body.honeypot)return send(res,200,{ok:true});
    const auth=blobOptions(environment);
    if(!auth)return send(res,503,{error:'storage_unavailable'});
    const submittedAt=now().toISOString();
    const record={schema:2,survey:'inner-circle-feedback-1',submitted_at:submittedAt,...body,
      sms_consent_at:body.sms_consent?submittedAt:null,
      sms_consent_text:body.sms_consent?CONSENT:null,
      identity_status:'email_from_link_or_entered_unverified'};
    const pathname=`${PREFIX}${submittedAt.slice(0,10)}/${uuid()}.json`;
    try{
      await sync(record,environment);
      await write(pathname,JSON.stringify(record),{...auth,access:'private',addRandomSuffix:false,allowOverwrite:false,contentType:'application/json'});
      return send(res,200,{ok:true});
    }catch(error){
      if(error.message==='customerio_profile_ambiguous')return send(res,422,{error:'check_email'});
      return send(res,503,{error:'save_failed'});
    }
  };
}
module.exports=createHandler();
module.exports.createHandler=createHandler;
module.exports.PREFIX=PREFIX;
module.exports.CONSENT=CONSENT;
module.exports.syncProfile=syncProfile;
