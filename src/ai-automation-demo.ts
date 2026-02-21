/**
 * AI Browser Automation Demo
 * 视频演示用的自动化脚本
 * 
 * 功能：
 * 1. 自动打开浏览器
 * 2. 自动访问网站
 * 3. 自动执行操作
 * 4. 截图保存
 */

import { chromium, Browser, Page } from '@playwright/test';

// 配置
const CONFIG = {
  headless: false,  // 有头模式，方便演示
  viewport: { width: 1280, height: 720 },
  timeout: 30000,
};

/**
 * 自动化任务基类
 */
abstract class AutomationTask {
  abstract name: string;
  abstract execute(page: Page): Promise<void>;
  
  async run() {
    console.log(`🚀 开始任务: ${this.name}`);
    const browser = await chromium.launch(CONFIG);
    const page = await browser.newPage({ viewport: CONFIG.viewport });
    
    try {
      await this.execute(page);
      console.log(`✅ 任务完成: ${this.name}`);
    } catch (error) {
      console.error(`❌ 任务失败: ${error}`);
    } finally {
      await browser.close();
    }
  }
}

/**
 * 任务1：自动刷B站科技区
 */
class BilibiliTechScroller extends AutomationTask {
  name = 'B站科技区自动刷';
  
  async execute(page: Page) {
    // 1. 打开B站
    await page.goto('https://www.bilibili.com');
    await page.waitForLoadState('networkidle');
    await page.screenshot({ path: 'demo/01-bilibili-home.png' });
    
    // 2. 点击科技区
    await page.click('text=科技');
    await page.waitForTimeout(2000);
    await page.screenshot({ path: 'demo/02-tech-zone.png' });
    
    // 3. 滚动浏览
    for (let i = 0; i < 5; i++) {
      await page.mouse.wheel(0, 300);
      await page.waitForTimeout(500);
    }
    await page.screenshot({ path: 'demo/03-scrolled.png' });
    
    // 4. 点击第一个视频
    await page.click('.video-card:first-child');
    await page.waitForTimeout(3000);
    await page.screenshot({ path: 'demo/04-video-page.png' });
    
    console.log('📱 已自动刷完B站科技区');
  }
}

/**
 * 任务2：自动发评论
 */
class AutoCommenter extends AutomationTask {
  name = '自动评论机器人';
  targetUrl: string;
  comment: string;
  
  constructor(targetUrl: string, comment: string) {
    super();
    this.targetUrl = targetUrl;
    this.comment = comment;
  }
  
  async execute(page: Page) {
    await page.goto(this.targetUrl);
    await page.waitForLoadState('networkidle');
    
    // 找到评论框
    const commentBox = await page.$('textarea[placeholder*="评论"]');
    if (commentBox) {
      await commentBox.fill(this.comment);
      await page.screenshot({ path: 'demo/05-filled-comment.png' });
      
      // 点击发布（这里只是演示，不实际发布）
      console.log(`💬 评论内容: ${this.comment}`);
    }
  }
}

/**
 * 任务3：批量截图工具
 */
class BatchScreenshot extends AutomationTask {
  name = '批量截图工具';
  urls: string[];
  
  constructor(urls: string[]) {
    super();
    this.urls = urls;
  }
  
  async execute(page: Page) {
    for (let i = 0; i < this.urls.length; i++) {
      console.log(`📸 截图 ${i + 1}/${this.urls.length}: ${this.urls[i]}`);
      await page.goto(this.urls[i]);
      await page.waitForLoadState('networkidle');
      await page.screenshot({ 
        path: `demo/screenshot-${i + 1}.png`,
        fullPage: true 
      });
    }
  }
}

/**
 * 任务4：AI智能助手（模拟）
 */
class AIAssistant extends AutomationTask {
  name = 'AI助手演示';
  queries: string[];
  
  constructor(queries: string[]) {
    super();
    this.queries = queries;
  }
  
  async execute(page: Page) {
    // 模拟AI对话界面
    await page.goto('https://poe.com/Claude');
    await page.waitForLoadState('networkidle');
    await page.screenshot({ path: 'demo/06-ai-chat.png' });
    
    // 模拟输入问题
    for (const query of this.queries) {
      const input = await page.$('textarea');
      if (input) {
        await input.fill(query);
        await page.screenshot({ path: 'demo/07-query-filled.png' });
        console.log(`🤖 问: ${query}`);
      }
    }
  }
}

/**
 * 主函数 - 运行演示
 */
async function main() {
  console.log(`
╔═══════════════════════════════════════╗
║   🎬 AI 浏览器自动化演示 🎬           ║
║   用技术自动化你的日常操作              ║
╚═══════════════════════════════════════╝
  `);
  
  // 创建demo目录
  const fs = await import('fs');
  if (!fs.existsSync('demo')) {
    fs.mkdirSync('demo');
  }
  
  // 选择要运行的演示
  const demo = process.argv[2] || 'bilibili';
  
  switch (demo) {
    case 'bilibili':
      await new BilibiliTechScroller().run();
      break;
      
    case 'comment':
      await new AutoCommenter(
        'https://news.ycombinator.com',
        '这个AI自动化工具太强了！🚀'
      ).run();
      break;
      
    case 'screenshot':
      await new BatchScreenshot([
        'https://github.com',
        'https://stackoverflow.com',
        'https://reddit.com',
      ]).run();
      break;
      
    case 'ai':
      await new AIAssistant([
        '用JavaScript写一个快速排序',
        '解释一下什么是闭包',
        '给我讲个程序员笑话',
      ]).run();
      break;
      
    default:
      console.log(`
可用演示:
  npm run demo bilibili    - B站自动刷
  npm run demo comment    - 自动评论
  npm run demo screenshot - 批量截图
  npm run demo ai         - AI助手演示
      `);
  }
  
  console.log('\n✅ 演示完成！');
}

// 运行
main().catch(console.error);
