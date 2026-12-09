const SEARCH_URL='https://app.zodiac.fm/api/mobile/places/search';

function send(res,status,body){
  res.statusCode=status;
  res.setHeader('Content-Type','application/json; charset=utf-8');
  res.setHeader('Cache-Control','no-store');
  res.setHeader('X-Content-Type-Options','nosniff');
  res.end(JSON.stringify(body));
}

function createHandler({request=fetch}={}){
  return async function handler(req,res){
    if(req.method!=='GET')return send(res,405,{error:'method_not_allowed'});
    const q=typeof req.query?.q==='string'?req.query.q.trim():'';
    if(q.length<3||q.length>80)return send(res,400,{error:'invalid_query'});
    try{
      const upstream=await request(`${SEARCH_URL}?q=${encodeURIComponent(q)}`,{signal:AbortSignal.timeout(7000)});
      if(!upstream.ok)return send(res,upstream.status===429?429:502,{error:'place_search_unavailable'});
      const data=await upstream.json();
      const results=(Array.isArray(data.results)?data.results:[]).slice(0,6)
        .filter(item=>typeof item.description==='string'&&typeof item.placeId==='string')
        .map(item=>({description:item.description.slice(0,120),placeId:item.placeId.slice(0,128)}));
      return send(res,200,{results});
    }catch{return send(res,502,{error:'place_search_unavailable'})}
  };
}

module.exports=createHandler();
module.exports.createHandler=createHandler;
