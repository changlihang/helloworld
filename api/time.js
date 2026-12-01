// Vercel 服务端函数：返回服务器当前时间（北京时间）
module.exports = (req, res) => {
  const now = new Date().toLocaleString('zh-CN', {
    hour12: false,
    timeZone: 'Asia/Shanghai'
  });

  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Cache-Control', 'no-store');
  res.status(200).json({ now });
};
