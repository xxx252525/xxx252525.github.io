import { navbar } from "vuepress-theme-hope";

export default navbar([
  "/",
  "/portfolio",
	{
		text: "博客",
		icon: "/assets/icon/鱼板.svg",
		link: "/Blog/",
	},
  {
    text: "本真",
		icon: "/benzhen.png",
		link: "/BenZhenApp/",
  },
  {
    text: "停更的教程",
    icon: "book",
    children: [
      { text: "Android逆向", icon: '/assets/icon/android.svg', link: "/AndroidReverse/" },
			{ text: "Linux", icon: '/assets/icon/linux.svg', link: "/Linux/" },
    ],
  },


]);
