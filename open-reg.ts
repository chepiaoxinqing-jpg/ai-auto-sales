import { chromium } from '@playwright/test';

async function openRegistrationPages() {
  console.log('🔗 正在打开注册页面...\n');
  
  const browser = await chromium.launch({ headless: false });
  
  console.log('1️⃣ 打开 GitHub 注册页面...');
  const page1 = await browser.newPage();
  await page1.goto('https://github.com/signup');
  await page1.waitForTimeout(2000);
  
  console.log('2️⃣ 打开 Vercel 注册页面...');
  const page2 = await browser.newPage();
  await page2.goto('https://vercel.com/signup');
  await page2.waitForTimeout(2000);
  
  console.log(`
✅ 已打开注册页面！

请在打开的浏览器中：
1. 注册 GitHub 账号
2. 注册 Vercel 账号（用GitHub登录更快）

注册完成后告诉我，我继续部署！
  `);
  
  console.log('⏳ 浏览器保持打开，按Ctrl+C退出...');
  
  await new Promise(() => {});
}

openRegistrationPages();
