const http = require('http');

const PORT = process.env.PORT || 3000;

const server = http.createServer((req, res) => {
  if (req.url !== '/' && req.url !== '/index.html') {
    res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('404 页面不存在');
    return;
  }

  const now = new Date().toLocaleString('zh-CN', { hour12: false });

  res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
  res.end(`<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Hello World</title>
<style>
  body{
    margin:0; height:100vh; display:flex; flex-direction:column;
    align-items:center; justify-content:center;
    font-family:"Microsoft YaHei", sans-serif; background:#f5f7fa;
  }
  h1{font-size:28px; color:#1f2937; margin:0 0 18px;}
  .time{font-size:18px; color:#4b5563;}
</style>
</head>
<body>
<h1>Hello World！我是常立杭，我的第一个AI开发的网站</h1>
<p class="time">服务器当前时间：${now}</p>
</body>
</html>`);
});

server.listen(PORT, '0.0.0.0', () => {
  console.log(`服务已启动：http://127.0.0.1:${PORT}`);
});
