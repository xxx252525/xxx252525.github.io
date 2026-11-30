import { defineUserConfig } from "vuepress";
import theme from "./theme.js";
import { noticePlugin } from "@vuepress/plugin-notice";
import { repl } from '@vue/repl';
import { docsearchPlugin } from "@vuepress/plugin-docsearch";
import { headersPlugin } from '@mdit-vue/plugin-headers';


export default defineUserConfig({
  base: "/",
  lang: "zh-CN",
  title: "小青瑶的书屋",
  description: "小青瑶的书屋包含大量的IT教程",
  pageInfo: true,
  // pageinfo: ["Author", "Date", "Category", "Original", "Tag", "ReadingTime", "Word","PageView"],
  theme,
  markdown: {
    toc: { includeLevel: [2, 3, 4, 5, 6] },
    headers: { level: [2, 3, 4, 5, 6] },
  },

  plugins: [
    docsearchPlugin({
      appId: 'WONHO3QBWR',  // 在 DocSearch 设置中获得的 appId
      apiKey: '1556e3c892c43602648c9be1308bac42',  // 在 DocSearch 设置中获得的 apiKey
      indexName: 'xxx252525io',  // 在 DocSearch 设置中获得的 indexName
      placeholder: '搜索文档',  // 搜索框的提示文本
    }),
	noticePlugin({
      config: [{
        // message: "公告",
        path: "/", 
        title: "公告 ",
        content: `
				<h3>2026年11月30日更新</h3>
				<p> 
				本站征集跨性别相关医疗资源，帮助大家去开证和手术等相关内容。
        <ul>
        <li>转载</li>
        <li>摘编</li>
        <li>镜像</li>
				<li>商业使用</li>
				<li>二次发布</li>
        </ul>
				违者保留追究法律责任的权利。
				</p>

        <p>投稿征集请点击以下按钮：</p>
        `,
        showOnce: false,
        fullscreen: false,
        confirm: false,
        actions: [
        {
          text: "投稿须知",
          link: "/公告.md",
          type: "primary",
        },
		{
		  text: "下次提醒",
          type: "primary",
		},
      ],
      }],
	}),
	// headersPlugin({
	//   // 可选配置，确保标题级别显示
	//   level: [1, 2, 3, 4, 5, 6],
	// }),
  ],

  
});
