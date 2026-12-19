// Dependency-free local preview of the repository at the GitHub Pages /games/ prefix.
import http from 'node:http';
import {readFile,stat} from 'node:fs/promises';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
const root=fileURLToPath(new URL('../',import.meta.url));
const mime={'.html':'text/html; charset=utf-8','.css':'text/css','.js':'text/javascript','.mjs':'text/javascript','.png':'image/png','.webp':'image/webp','.jpg':'image/jpeg','.svg':'image/svg+xml','.md':'text/plain'};
export function createServer(){return http.createServer(async(req,res)=>{try{
  const url=new URL(req.url,'http://localhost');
  if(url.pathname==='/games'){res.writeHead(301,{Location:'/games/'});return res.end();}
  if(!url.pathname.startsWith('/games/'))throw Error();
  const name=decodeURIComponent(url.pathname.slice('/games/'.length));
  if(name.split('/').some(part=>part.startsWith('.')))throw Error();
  let file=path.resolve(root,name);
  if(file!==path.resolve(root)&&!file.startsWith(root))throw Error();
  if(url.pathname==='/games/'){try{await stat(path.join(root,'index.html'));}catch{res.writeHead(302,{Location:'/games/whitney-drum-challenge/'});return res.end();}}
  if((await stat(file)).isDirectory()){
    if(!url.pathname.endsWith('/')){res.writeHead(301,{Location:url.pathname+'/'+url.search});return res.end();}
    file=path.join(file,'index.html');
  }
  const data=await readFile(file);
  res.writeHead(200,{'Content-Type':mime[path.extname(file)]||'application/octet-stream','Cache-Control':'no-store'});res.end(data);
}catch{res.writeHead(404);res.end('Not found');}});}
if(process.argv[1]&&path.resolve(process.argv[1])===fileURLToPath(import.meta.url)){
  const port=Number(process.env.PORT||8080);
  createServer().listen(port,'127.0.0.1',()=>console.log('Open http://localhost:'+port+'/games/whitney-drum-challenge/ — Ctrl+C to stop'));
}
