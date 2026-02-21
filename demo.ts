import { chromium } from '@playwright/test';

async function demo() {
  console.log('🎬 AI浏览器自动化演示开始\n');
  
  const browser = await chromium.launch({ headless: false });
  const page = await browser.newPage();
  
  console.log('1️⃣ 打开B站...');
  await page.goto('https://www.bilibili.com');
  await page.waitForTimeout(3000);
  await page.screenshot({ path: '/Users/a1/demo/01-bilibili.png', fullPage: true });
  
  console.log('2️⃣ 滚动浏览...');
  await page.mouse.wheel(0, 500);
  await page.waitForTimeout(1000);
  await page.screenshot({ path: '/Users/a1/demo/02-scroll.png', fullPage: true });
  
  console.log('3️⃣ 继续滚动...');
  await page.mouse.wheel(0, 800);
  await page.waitForTimeout(1000);
  await page.screenshot({ path: '/Users/a1/demo/03-more.png', fullPage: true });
  
  console.log('\n✅ B站演示完成！');
  await browser.close();
}

demo();
