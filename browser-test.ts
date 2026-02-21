import { chromium } from '@playwright/test';

(async () => {
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage();
  
  console.log('🌐 浏览器已启动成功！');
  console.log('我现在可以帮你：');
  console.log('');
  console.log('1. 🌐 访问任意网站');
  console.log('2. 📸 截图');
  console.log('3. 📝 填写表单');
  console.log('4. 🔍 搜索信息');
  console.log('5. 🛒 自动化购物');
  console.log('6. 📊 爬取数据');
  console.log('7. 🧪 测试网站');
  console.log('8. 📥 下载文件');
  console.log('');
  console.log('告诉我你想做什么！');
  
  await browser.close();
})();
