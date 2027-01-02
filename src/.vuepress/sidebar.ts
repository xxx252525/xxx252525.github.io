import { sidebar } from "vuepress-theme-hope";
// import fs from 'fs';
// import path from 'path';

// function getSortedChildren(prefix) {
//   const dirPath = path.resolve(__dirname, '../', prefix);
//   const files = fs.readdirSync(dirPath);
  
//   // 按照文件名升序排序
//   const sortedFiles = files
//     .filter(file => file.endsWith('.md'))
//     .sort((a, b) => a.localeCompare(b));
  
//   return sortedFiles.map(file => ({
//     text: file.replace('.md', ''),
//     link: `/${prefix}${file}`,
//   }));
// }


export default sidebar({
  "/": [
	{
		text: "博客", prefix: "Blog/", collapsible: true, 
		icon: "/assets/icon/鱼板.svg", link: "/Blog/", children: "structure",
	},
	{
		text: "本真", prefix: "BenZhenApp/", collapsible: true, 
		icon: "/benzhen.png", link: "/BenZhenApp/", children: "structure",
	},
	{
	  text: "Linux教程", prefix: "Linux/", collapsible: true, 
	  icon: "/assets/icon/linux.svg", link: "/Linux/", children: "structure",
	},
	{ 
	  text: "Android逆向", prefix: "AndroidReverse/", collapsible: true,
	  icon: '/assets/icon/android.svg', link: "/AndroidReverse/", children: "structure",
	},
  ],
});
