/* Everything you are likely to edit lives here. */
window.CONFIG = {
  // Post links are accepted from these X accounts only (upper/lower case doesn't matter).
  // "page" is each account's own address, e.g. free18sites.github.io/1, where only
  // that account's posts count. Add new accounts at the end with the next number, so
  // links people already shared keep working. After changing this list, run: node build.js
  linkAccounts: [
    { page: "1", handle: "imarun_chauhan" },
    { page: "2", handle: "Krishnasagrawal" },
    { page: "3", handle: "BharukaShraddha" },
    { page: "4", handle: "Ai_Vaidehi" },
    { page: "5", handle: "aastha_mhaske" },
    { page: "6", handle: "dkare1009" },
    { page: "7", handle: "khushabu_27" },
    { page: "8", handle: "_Ai_Yash_" },
    { page: "9", handle: "Neha_Singh_Ai" },
    { page: "10", handle: "AI_Anamika" },
    { page: "11", handle: "eliana_usa" },
    { page: "12", handle: "SachinKumar_76" }
  ],

  // Each account here adds one "Follow" step. Use [] for no follow steps.
  followAccounts: ["imarun_chauhan", "Krishnasagrawal"],

  // How long someone must be away before a follow step counts.
  minAwaySeconds: 9,

  // Optional button at the top. Leave url empty to hide it.
  promo: { text: "", tagline: "", url: "" },

  categories: [
    { title: "Streaming", sites: [
      { name: "Beeg", url: "https://beeg.com", note: "Bare-bones layout, longer videos" },
      { name: "Tube8", url: "https://www.tube8.com", note: "Long-running general tube site" },
      { name: "YouPorn", url: "https://www.youporn.com", note: "General tube site, lots of amateur" },
      { name: "RedTube", url: "https://www.redtube.com", note: "Tidy design, easy to filter" },
      { name: "SpankBang", url: "https://spankbang.com", note: "Works well on a phone" },
      { name: "Eporner", url: "https://www.eporner.com", note: "Strong on high resolution" },
      { name: "xHamster", url: "https://xhamster.com", note: "Community feel, plenty of amateur" },
      { name: "XNXX", url: "https://www.xnxx.com", note: "Very large library" },
      { name: "XVideos", url: "https://www.xvideos.com", note: "Very large library, plain design" },
      { name: "Pornhub", url: "https://www.pornhub.com", note: "The best known, uploaders are verified" }
    ]},
    { title: "Live cams", sites: [
      { name: "Chaturbate", url: "https://chaturbate.com", note: "Public rooms are free to watch", warn: "Tokens cost real money." }
    ]},
    { title: "Pictures and clips", sites: [
      { name: "Scrolller", url: "https://scrolller.com", note: "One endless feed" },
      { name: "Sex.com", url: "https://www.sex.com", note: "Pinboard of pictures and clips" },
      { name: "PornPics", url: "https://www.pornpics.com", note: "Photo sets by category" },
      { name: "RedGIFs", url: "https://www.redgifs.com", note: "Short looping clips" }
    ]},
    { title: "LGBTQ", sites: [
      { name: "Boyfriend.tv", url: "https://www.boyfriendtv.com", note: "Gay tube site" }
    ]},
    { title: "Art", sites: [
      { name: "Hentai Foundry", url: "https://www.hentai-foundry.com", note: "Artists posting their own work" }
    ]},
    { title: "Stories", sites: [
      { name: "Lush Stories", url: "https://www.lushstories.com", note: "Readers and writers community" },
      { name: "CHYOA", url: "https://chyoa.com", note: "Branching stories where you choose" },
      { name: "Bellesa", url: "https://www.bellesa.co", note: "Made with women in mind" },
      { name: "Literotica", url: "https://www.literotica.com", note: "Huge story archive" }
    ]},
    { title: "Lookup tools", sites: [
      { name: "SauceNAO", url: "https://saucenao.com", note: "Find where an artwork came from" },
      { name: "Data18", url: "https://www.data18.com", note: "Scene and performer lookup" },
      { name: "IAFD", url: "https://www.iafd.com", note: "Adult film credits" }
    ]}
  ]
};
