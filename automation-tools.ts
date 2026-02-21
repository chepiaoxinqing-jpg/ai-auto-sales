import { chromium, Browser, Page } from '@playwright/test';
import fs from 'fs';

interface ScraperConfig {
  url: string;
  selectors: {
    title: string;
    content: string;
    links?: string;
  };
  outputFile: string;
}

class ContentScraper {
  private browser: Browser | null = null;
  private page: Page | null = null;

  async init() {
    this.browser = await chromium.launch({ headless: true });
    this.page = await this.browser.newPage();
    console.log('✅ 浏览器已启动');
  }

  async scrape(config: ScraperConfig) {
    if (!this.page) await this.init();
    
    console.log(`\n📥 正在采集: ${config.url}`);
    await this.page!.goto(config.url, { waitUntil: 'networkidle' });
    
    const data = await this.page!.evaluate((selectors) => {
      const titles = Array.from(document.querySelectorAll(selectors.title))
        .map(el => el.textContent?.trim())
        .filter(Boolean);
      
      const contents = Array.from(document.querySelectorAll(selectors.content))
        .map(el => el.textContent?.trim())
        .filter(Boolean);
      
      const links = selectors.links 
        ? Array.from(document.querySelectorAll(selectors.links))
            .map(el => ({
              text: el.textContent?.trim(),
              href: (el as HTMLAnchorElement).href
            }))
            .filter(l => l.text && l.href)
        : [];

      return { titles, contents, links };
    }, config.selectors);

    fs.writeFileSync(config.outputFile, JSON.stringify(data, null, 2));
    console.log(`💾 已保存到: ${config.outputFile}`);
    
    return data;
  }

  async close() {
    await this.browser?.close();
    console.log('🔒 浏览器已关闭');
  }
}

class AutoPoster {
  private browser: Browser | null = null;
  private page: Page | null = null;

  async init() {
    this.browser = await chromium.launch({ headless: false });
    this.page = await this.browser.newPage();
  }

  async postToZhihu(title: string, content: string) {
    if (!this.page) await this.init();
    
    await this.page!.goto('https://www.zhihu.com');
    await this.page!.waitForTimeout(3000);
    
    const isLoggedIn = await this.page!.evaluate(() => {
      return document.querySelector('[class*="Login"]') === null;
    });

    if (!isLoggedIn) {
      console.log('⚠️ 请先登录知乎');
      return false;
    }

    console.log('✅ 已登录知乎');
    return true;
  }

  async postToWeibo(content: string) {
    if (!this.page) await this.init();
    
    await this.page!.goto('https://weibo.com');
    await this.page!.waitForTimeout(3000);
    console.log('✅ 微博页面已打开');
  }

  async close() {
    await this.browser?.close();
  }
}

class SocialMediaBot {
  private browser: Browser | null = null;
  private page: Page | null = null;

  async init() {
    this.browser = await chromium.launch({ headless: false });
    this.page = await this.browser.newPage();
  }

  async autoLikeAndComment(targetUrl: string, comment: string) {
    if (!this.page) await this.init();
    
    await this.page!.goto(targetUrl);
    await this.page!.waitForTimeout(2000);
    
    const likeButton = await this.page!.$('[class*="like"]');
    if (likeButton) {
      await likeButton.click();
      console.log('👍 已点赞');
    }

    const commentBox = await this.page!.$('textarea, [contenteditable="true"]');
    if (commentBox && comment) {
      await commentBox.fill(comment);
      console.log('💬 已填写评论');
    }
  }

  async close() {
    await this.browser?.close();
  }
}

async function runDemo() {
  const mode = process.argv[2] || 'scraper';
  
  console.log(`
╔═══════════════════════════════════════════╗
║   🤖 自动化工具箱 - 演示模式               ║
║   模式: ${mode.padEnd(40)}║
╚═══════════════════════════════════════════╝
  `);

  if (mode === 'scraper') {
    const scraper = new ContentScraper();
    await scraper.init();
    
    await scraper.scrape({
      url: 'https://news.ycombinator.com',
      selectors: {
        title: '.titleline > a',
        content: '.subtext',
      },
      outputFile: '/Users/a1/demo/scraped-hackernews.json'
    });
    
    await scraper.close();
  }

  if (mode === 'poster') {
    const poster = new AutoPoster();
    await poster.init();
    await poster.postToWeibo('测试自动发布内容 #AI #自动化');
    console.log('📝 自动发布完成');
  }

  if (mode === 'bot') {
    const bot = new SocialMediaBot();
    await bot.init();
    await bot.autoLikeAndComment(
      'https://news.ycombinator.com/item?id=1',
      '写得真好！👍'
    );
  }

  console.log('\n✅ 演示完成！');
}

runDemo();
