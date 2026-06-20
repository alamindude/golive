export default async function handler(req,res){

const url =
'https://d1211whpimeups.cloudfront.net/smil:rtbgo/chunklist.m3u8';

const response = await fetch(url,{
headers:{
'User-Agent':'Mozilla/5.0'
}
});

const data = await response.text();

res.setHeader(
'Content-Type',
'application/vnd.apple.mpegurl'
);

res.status(200).send(data);

}
