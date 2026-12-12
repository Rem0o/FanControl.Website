type Article = {
  name: string;
  imageAssetPath: string;
  href: string;
  imageClassNames?: string;
};

export const articles: Article[] = [
  {
    name: "PCWorld",
    imageAssetPath: "assets/pcworld.svg",
    imageClassNames: "brightness-0 invert",
    href: "https://www.pcworld.com/article/2789958/i-made-one-small-tweak-to-my-gaming-pc-the-payoff-has-been-huge.html"
  },
  {
    name: "TechSpot",
    imageAssetPath: "assets/techspot-logo.png",
    imageClassNames: "brightness-0 invert",
    href: "https://www.techspot.com/article/2974-desktop-software-essentials/#Hardware_Monitoring__Overclocking"
  },
  {
    name: "Digital Trends",
    imageAssetPath: "assets/digitalTrends.svg",
    href: "https://www.digitaltrends.com/computing/how-to-use-fan-control/"
  },
  {
    name: "Tech Guided",
    imageAssetPath: "assets/techguided.png",
    href: "https://techguided.com/best-computer-fan-control-software-for-windows/"
  }
];
