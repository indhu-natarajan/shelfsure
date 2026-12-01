// ShelfSure product cards, curated from Indhu's own photos.
// K = K Group (K-Citymarket, K-Market) prices seen 28 Nov 2026 at K-Citymarket.
// S = S Group (Prisma, S-market, Alepa) prices seen 29 Nov 2026 at Prisma.
// role: "pick" = everyday pick, "budget" = cheapest own brand, "option" = other good option.
// Prices change; national brands (Valio, Arla, Fazer, Elovena, LV, Serto…) are sold in both chains.

window.SEEN = { K: "K-Citymarket, 28 Nov 2026", S: "Prisma, 29 Nov 2026" };

window.CARDS = [
{
  id: "milk", name: "Milk", fi: "Maito", category: "Dairy", hero: "625",
  story: "She took the light-blue carton at random. It was fat-free (rasvaton) and burnt at the bottom every time she boiled it. It took her a month to work out why.",
  aliases: ["milk","maito","whole milk","full fat milk","low fat milk","skim milk","skimmed milk","fat free milk","lactose free milk","milk for tea","milk for chai","milk for kids","doodh","paal"],
  summary: "Cartons are colour-coded: RED = whole, DARK BLUE = light (low-fat), LIGHT BLUE = fat-free.",
  words: [
    ["täysmaito", "whole milk (about 3.5% fat)"],
    ["kevytmaito", "light / low-fat milk (1.5% fat)"],
    ["rasvaton maito", "fat-free milk"],
    ["laktoositon", "lactose-free"],
    ["maitojuoma", "'milk drink', a processed milk product, not plain milk"],
    ["UHT", "long-life (keeps longer unopened)"]
  ],
  tips: [
    "For boiling (chai, cooking): avoid rasvaton (fat-free), it can burn at the bottom when heated. Take kevyt or täysmaito.",
    "Kids: many families take täysmaito (red).",
    "If a carton says MAITOJUOMA, it is not plain milk, look for MAITO without 'juoma'."
  ],
  picks: {
    K: [
      { role:"pick", name:"Valio kevytmaito 1 l", price:"1.39 €", photo:"628", note:"Light milk, dark blue carton" },
      { role:"budget", name:"Pirkka kevytmaito 1 l", price:"0.99 €", photo:"020", note:"K Group own brand" },
      { role:"option", name:"Pirkka täysmaito 1 l", price:"1.49 €", photo:"011", note:"Whole milk, red carton" },
      { role:"option", name:"Pirkka rasvaton maito 1 l", price:"0.95 €", photo:"029", note:"Fat-free, not for boiling" }
    ],
    S: [
      { role:"pick", name:"Valio kevytmaito 1 l", price:"1.35 €", photo:"628", note:"Light milk, dark blue carton" },
      { role:"budget", name:"Kotimaista kevytmaito 1 l", price:"0.95 €", photo:"625", note:"S Group own brand" },
      { role:"option", name:"Kotimaista täysmaito 1 l", price:"1.39 €", photo:"635", note:"Whole milk, red carton" },
      { role:"option", name:"Valio rasvaton maito 1 l", price:"1.25 €", photo:"578", note:"Fat-free, not for boiling" }
    ]
  },
  lookalikes: [
    { name:"Valio Arki kevytmaitojuoma", why:"Says MAITOJUOMA (milk drink), sits right next to milk", photo:"024" },
    { name:"Valio Keittiön Kiehu maitojuoma", why:"A milk drink sold for cooking, not plain milk", photo:"017" },
    { name:"Pirkka maitojuoma 3% laktoositon", why:"Red like whole milk, but it's a milk drink", photo:"019" },
    { name:"Xtra kevytmaito UHT", why:"Long-life version, same milk, different shelf life", photo:"584" },
    { name:"Soy drink", why:"Plant 'juoma' cartons stand in the same fridge", photo:"579" }
  ]
},
{
  id: "yogurt", name: "Plain yogurt (curd-style)", fi: "Jogurtti", category: "Dairy", hero: "675",
  aliases: ["yogurt","yoghurt","jogurtti","curd","dahi","thayir","raita","greek yogurt","turkish yogurt","plain yogurt","natural yogurt","yogurt for marination","marinade"],
  summary: "For curd-style use (raita, marination), look for PLAIN = MAUSTAMATON. Turkish- and Greek-style are thick, 10% fat.",
  words: [
    ["jogurtti", "yogurt"],
    ["maustamaton", "plain / unflavoured"],
    ["turkkilainen", "Turkish-style (thick, ~10% fat)"],
    ["kreikkalainen", "Greek-style (thick)"],
    ["rasvaton / 0%", "fat-free"],
    ["laktoositon", "lactose-free"]
  ],
  tips: [
    "Many flavoured yogurts have the same tub design, check for MAUSTAMATON or a plain white picture.",
    "The 1 kg tubs are the best value for everyday use."
  ],
  picks: {
    K: [
      { role:"pick", name:"Pirkka turkkilainen jogurtti 10% 1 kg, lactose-free", price:"4.65 €", photo:"118" },
      { role:"budget", name:"Pirkka kreikkalainen jogurtti 10% 1 kg", price:"3.85 €", photo:"134" },
      { role:"option", name:"Valio Arki turkkilainen jogurtti 400 g", price:"1.95 €", photo:"662" }
    ],
    S: [
      { role:"pick", name:"Coop turkkilaistyyppinen jogurtti 10% 1 kg", price:"2.69 €", photo:"675" },
      { role:"budget", name:"Coop kreikkalaistyyppinen jogurtti 10% 1 kg", price:"3.09 €", photo:"679" },
      { role:"option", name:"Valio Arki turkkilainen jogurtti 6% 400 g", price:"1.89 €", photo:"662" },
      { role:"option", name:"Coop kreikkalainen jogurtti 0% 150 g", price:"", photo:"551", note:"Fat-free, small pot" }
    ]
  },
  lookalikes: [
    { name:"Viili", why:"A Finnish fermented milk with a stringy texture, not yogurt", photo:"650" },
    { name:"Kotimaista viili 1%", why:"Same round pots as yogurt", photo:"645" },
    { name:"Flavoured Greek yogurt", why:"Looks the same, has fruit inside", photo:"655" },
    { name:"Maitorahka (quark)", why:"Thicker, high protein, see the Rahka card", photo:"537" }
  ]
},
{
  id: "rahka", name: "Quark / rahka (high protein)", fi: "Rahka", category: "Dairy", hero: "537",
  aliases: ["quark","rahka","maitorahka","kvarg","protein","high protein","overnight oats","skyr","hung curd","protein yogurt"],
  summary: "Rahka (quark) and kvarg are thick, low-fat and high-protein, great for overnight oats. Plain = MAUSTAMATON.",
  words: [
    ["maitorahka / rahka", "quark (thick, high protein)"],
    ["kvarg", "the same idea (Swedish word)"],
    ["rasvaton", "fat-free"],
    ["pehmeä", "soft / smoother"],
    ["mieto", "mild"],
    ["maustamaton", "plain"]
  ],
  tips: [
    "For overnight oats or protein: plain maitorahka or kvarg.",
    "Flavoured rahka (vanilja, mansikka…) is in the same fridge with almost the same pot."
  ],
  picks: {
    K: [
      { role:"pick", name:"Arla Lempi maitorahka 0.2% 400 g, lactose-free", price:"2.19 €", photo:"105" },
      { role:"budget", name:"Pirkka mieto maitorahka 250 g, lactose-free", price:"0.79 €", photo:"096" },
      { role:"option", name:"Pirkka maitorahka 250 g", price:"1.39 €", photo:"102" }
    ],
    S: [
      { role:"pick", name:"Kotimaista rasvaton maitorahka 500 g", price:"1.49 €", photo:"537" },
      { role:"budget", name:"Valio Arki pehmeä rahka 200 g", price:"0.69 €", photo:"553" },
      { role:"option", name:"Xtra kvarg naturell maustamaton", price:"", photo:"533" },
      { role:"option", name:"Ehrmann Kvarg natural 0.1%", price:"", photo:"544" }
    ]
  },
  lookalikes: [
    { name:"Flavoured rahka", why:"Same pots with fruit/vanilla, check for maustamaton", photo:"540" },
    { name:"Yoghurt-kvarg", why:"A mix of yogurt and quark, softer, different product", photo:"549" }
  ]
},
{
  id: "cookingcream", name: "Cooking cream", fi: "Ruokakerma", category: "Dairy", hero: "063",
  aliases: ["cooking cream","cream","ruokakerma","kerma","cream for curry","curry cream","cream for cooking","fresh cream","malai","cream for pasta"],
  summary: "For curries and sauces: RUOKAKERMA (10% or 15%). Watch out, many look the same but are flavoured.",
  words: [
    ["ruokakerma", "cooking cream"],
    ["10% / 15%", "fat content"],
    ["pippuri", "pepper (flavoured)"],
    ["sipuli", "onion (flavoured)"],
    ["juusto", "cheese (flavoured)"],
    ["laktoositon / HYLA", "lactose-free / low-lactose"]
  ],
  tips: [
    "Plain cooking cream has no picture of herbs/cheese/pepper and no flavour word.",
    "Kuohukerma / vispikerma is WHIPPING cream, see the Whipping cream card."
  ],
  picks: {
    K: [
      { role:"pick", name:"Valio Keittiön ruokakerma, lactose-free", price:"", photo:"064" },
      { role:"budget", name:"Pirkka ruokakerma 15% 2 dl", price:"0.59 €", photo:"063" },
      { role:"option", name:"Pirkka ruokakerma 10% 2 dl", price:"3 for 2.00 € (offer)", photo:"061" },
      { role:"option", name:"Valio Arki ruokakerma 10% HYLA 2 dl", price:"2 for 1.00 € (offer)", photo:"066" }
    ],
    S: [
      { role:"pick", name:"Kotimaista ruokakerma 15%, lactose-free", price:"", photo:"602" },
      { role:"option", name:"Valio Keittiön ruokakerma, lactose-free", price:"", photo:"064" }
    ]
  },
  lookalikes: [
    { name:"Pippurikerma (pepper cream)", why:"Same size carton, flavoured with pepper", photo:"608" },
    { name:"Sipulikerma (onion cream)", why:"Flavoured", photo:"610" },
    { name:"Juustokerma (cheese cream)", why:"Flavoured", photo:"606" },
    { name:"Valio Keittiön flavoured ruokakerma", why:"Same design as plain, check the picture", photo:"069" },
    { name:"Flora / Mildä", why:"Plant-based 'cream' (vegetable fat), next to real cream", photo:"611" }
  ]
},
{
  id: "whippingcream", name: "Whipping cream", fi: "Kuohukerma", category: "Dairy", hero: "041",
  aliases: ["whipping cream","heavy cream","double cream","kuohukerma","vispikerma","cream for sweets","cream for dessert","cream for indian sweets","whipped cream"],
  summary: "For whipping and desserts: KUOHUKERMA or VISPIKERMA (about 35–36% fat).",
  words: [
    ["kuohukerma", "whipping cream"],
    ["vispikerma", "whipping cream (Pirkka name)"],
    ["laktoositon", "lactose-free"],
    ["luomu", "organic"]
  ],
  tips: [ "Ruokakerma (cooking cream) will not whip, check the word on the front." ],
  picks: {
    K: [
      { role:"pick", name:"Arla kuohukerma 5 dl, lactose-free", price:"3.85 €", photo:"044" },
      { role:"budget", name:"Pirkka kuohukerma 5 dl", price:"1.00 € (offer)", photo:"041" },
      { role:"option", name:"Valio Keittiön kuohukerma 5 dl, lactose-free", price:"3.99 €", photo:"039" }
    ],
    S: [
      { role:"pick", name:"Kotimaista kuohukerma 2 dl", price:"1.25 €", photo:"600" },
      { role:"option", name:"Luomu kuohukerma (organic)", price:"", photo:"599" }
    ]
  },
  lookalikes: [
    { name:"Ruokakerma (cooking cream)", why:"Lower fat, doesn't whip", photo:"063" }
  ]
},
{
  id: "sourcream", name: "Sour cream & crème fraîche", fi: "Kermaviili / Smetana", category: "Dairy", hero: "075",
  aliases: ["sour cream","creme fraiche","crème fraîche","kermaviili","smetana","ranskankerma","dip"],
  summary: "Three similar tubs: KERMAVIILI (Finnish sour cream ~12%), SMETANA (richer, ~20%+), CRÈME FRAÎCHE.",
  words: [
    ["kermaviili", "Finnish sour cream (~12%)"],
    ["kevyt kermaviili", "light sour cream"],
    ["smetana", "rich sour cream (~20% or more)"],
    ["crème fraîche / ranskankerma", "crème fraîche"]
  ],
  tips: [ "These sit between yogurt and cream, they are sour, not sweet." ],
  picks: {
    K: [
      { role:"pick", name:"Valio Keittiön kermaviili 200 g", price:"0.99 €", photo:"075" },
      { role:"budget", name:"Pirkka kevyt kermaviili 200 g", price:"0.55 €", photo:"074" },
      { role:"option", name:"Pirkka crème fraîche 18% 150 g", price:"0.85 €", photo:"076" }
    ],
    S: [
      { role:"pick", name:"Valio Keittiön kermaviili", price:"0.85 €", photo:"569" },
      { role:"budget", name:"Kotimaista kermaviili 12% 200 g", price:"0.53 €", photo:"564" },
      { role:"option", name:"Xtra smetana 20% 300 g", price:"1.49 €", photo:"561" },
      { role:"option", name:"Kotimaista crème fraîche", price:"", photo:"556" }
    ]
  },
  lookalikes: [
    { name:"Plant-based fraîche", why:"Same shape tub, vegan, not dairy", photo:"558" }
  ]
},
{
  id: "cottagecheese", name: "Cottage cheese", fi: "Raejuusto", category: "Dairy", hero: "080",
  aliases: ["cottage cheese","raejuusto","rae","keso","paneer alternative"],
  summary: "Cottage cheese = RAEJUUSTO (or 'rae'). Arla's brand is KESO.",
  words: [ ["raejuusto / rae", "cottage cheese"], ["rasvaton", "fat-free"], ["maustamaton", "plain"] ],
  tips: [ "It is not paneer, paneer is sold separately in bigger stores (look for 'paneer')." ],
  picks: {
    K: [
      { role:"pick", name:"Valio Arki rae 500 g, lactose-free", price:"2.95 €", photo:"080" },
      { role:"budget", name:"K-Menu raejuusto 400 g, fat-free", price:"1.95 €" },
      { role:"option", name:"Arla Keso cottage cheese, maustamaton", price:"", photo:"087" }
    ],
    S: [
      { role:"pick", name:"Valio raejuusto", price:"not checked", photo:"083" },
      { role:"option", name:"Arla Keso cottage cheese", price:"not checked", photo:"087" }
    ]
  },
  lookalikes: []
},
{
  id: "butter", name: "Butter", fi: "Voi", category: "Dairy", hero: "529",
  aliases: ["butter","voi","salted butter","unsalted butter","ghee","butter for cooking","margarine","spread"],
  summary: "Real butter says VOI. Tubs like Oivariini, Levi, Becel, Flora are blends or margarine, they sit right next to butter.",
  words: [
    ["voi", "butter"],
    ["normaalisuolainen", "normally salted"],
    ["suolaton", "unsalted"],
    ["laktoositon / Eila", "lactose-free"],
    ["margariini / levite", "margarine / spread (not butter)"],
    ["voirasia", "butter in a tub"]
  ],
  tips: [ "Oivariini = butter mixed with vegetable oil. Fine to use, but it is not pure butter." ],
  picks: {
    K: [
      { role:"pick", name:"Valio voi 500 g", price:"", photo:"285" },
      { role:"budget", name:"Pirkka suomalainen voi 500 g", price:"4.25 €", photo:"288" },
      { role:"option", name:"Valio voi 200 g", price:"", photo:"289" },
      { role:"option", name:"Valio Eila voi (lactose-free)", price:"", photo:"286" }
    ],
    S: [
      { role:"pick", name:"Valio voi normaalisuolainen 200 g", price:"2.59 €", photo:"529" },
      { role:"budget", name:"Kotimaista voi normaalisuolainen 200 g", price:"2.45 €", photo:"508" },
      { role:"option", name:"Valio Eila voi, lactose-free", price:"2.59 €", photo:"531" },
      { role:"option", name:"Valio voirasia 400 g (tub)", price:"4.79 €", photo:"505" }
    ]
  },
  lookalikes: [
    { name:"Oivariini", why:"Butter + oil blend in a tub", photo:"266" },
    { name:"Levi kevyt 40%", why:"Light spread, red tub", photo:"509" },
    { name:"Pirkka margariini 60%", why:"Margarine", photo:"256" },
    { name:"K-Menu margariini", why:"Margarine, cheapest tub on the shelf", photo:"257" },
    { name:"Coop kevyt margariini", why:"Margarine", photo:"521" },
    { name:"Flora", why:"Plant-based spread", photo:"525" }
  ]
},
{
  id: "eggs", name: "Eggs", fi: "Kananmunat", category: "Eggs", hero: "574",
  aliases: ["eggs","egg","kananmuna","munat","free range eggs","organic eggs","large eggs"],
  summary: "Eggs = KANANMUNAT / MUNAT. Size is shown as S, M or L.",
  words: [
    ["kananmuna / munat", "egg / eggs"],
    ["vapaan kanan", "free-range"],
    ["luomu", "organic"],
    ["iso / L", "large"],
    ["10 kpl / 15 kpl", "10 / 15 pieces"]
  ],
  tips: [],
  picks: {
    K: [
      { role:"pick", name:"Pirkka vapaan kanan isot munat L15 1020 g", price:"4.55 €", photo:"178" },
      { role:"budget", name:"Eggs S/M 10 pcs 430 g", price:"2.19 €" }
    ],
    S: [
      { role:"pick", name:"Kotimaista isot vapaan kanan munat L", price:"4.35 €", photo:"574" },
      { role:"option", name:"Laitilan vapaan kanan munat M", price:"2.79 €", photo:"592" }
    ]
  },
  lookalikes: []
},
{
  id: "oats", name: "Oats", fi: "Kaurahiutale", category: "Breakfast", hero: "488",
  aliases: ["oats","oat","rolled oats","oatmeal","porridge","kaura","kaurahiutale","overnight oats","jumbo oats"],
  summary: "Oat flakes = KAURAHIUTALE. ISO = large/jumbo flakes, PIKA = quick-cooking.",
  words: [
    ["kaurahiutale", "oat flakes"],
    ["iso", "large / jumbo flakes"],
    ["täysjyvä", "wholegrain"],
    ["pika", "quick-cooking"],
    ["luomu", "organic"],
    ["ruishiutale", "RYE flakes (not oats)"]
  ],
  tips: [ "For overnight oats: iso kaurahiutale holds its texture." ],
  picks: {
    K: [
      { role:"pick", name:"Elovena täysjyvä kaurahiutale 1 kg", price:"2.25 €", photo:"230" },
      { role:"budget", name:"Pirkka kaurahiutale 1 kg", price:"0.99 €" }
    ],
    S: [
      { role:"pick", name:"Elovena luomu täysjyvä kaurahiutale 900 g", price:"3.85 €", photo:"495" },
      { role:"budget", name:"Kotimaista iso kaurahiutale 1 kg", price:"1.39 €", photo:"488" },
      { role:"option", name:"Myllyn Paras iso kaurahiutale 1 kg", price:"1.95 €", photo:"491" }
    ]
  },
  lookalikes: [
    { name:"Ruishiutale (rye flakes)", why:"Same box style, rye, not oats", photo:"232" },
    { name:"Kaura-riisihiutale", why:"Oat + rice mix", photo:"233" },
    { name:"Kaurahiutaleita ja kauraleseitä", why:"Oats mixed with oat bran", photo:"229" },
    { name:"Pika kaurahiutale", why:"Quick oats, softer, cooks fast", photo:"503" }
  ]
},
{
  id: "flour", name: "Wheat flour (and atta)", fi: "Vehnäjauho", category: "Baking", hero: "469", cover: ["469","182","195"],
  story: "A newcomer bought potato starch (perunajauho) instead of corn starch. Another, 1.5 years here, still isn't sure which flour to buy for chapatis.",
  aliases: ["flour","wheat flour","vehnäjauho","all purpose flour","plain flour","maida","atta","chapati flour","chapati","roti","roti flour","puri","whole wheat flour","wholewheat flour","bread flour","baking","cake flour"],
  summary: "Plain wheat flour for cooking and baking = PUOLIKARKEA VEHNÄJAUHO (semi-coarse). Looking for ATTA for chapatis? Atta is WHOLE-WHEAT flour: in Finnish look for TÄYSJYVÄVEHNÄJAUHO or GRAHAMJAUHO. We haven't photographed those yet.",
  words: [
    ["vehnäjauho", "wheat flour"],
    ["puolikarkea", "semi-coarse: everyday cooking & baking"],
    ["erikoisvehnäjauho", "'special' wheat flour for yeast baking"],
    ["täysjyvä / grahamjauho", "WHOLE-WHEAT (closest to atta)"],
    ["kakkuvehnäjauho", "CAKE flour (finer)"],
    ["sämpyläjauho / hiivaleipäjauho", "ready flour MIX for buns / bread"],
    ["perunajauho", "POTATO STARCH (not flour)"]
  ],
  tips: [
    "Atta (chapati flour) = whole-wheat flour. The everyday white flour here is closer to maida.",
    "Indian grocery stores also sell atta under Indian brands.",
    "Sämpyläjauho is a mix with other grains, not plain flour."
  ],
  picks: {
    K: [
      { role:"pick", name:"Myllyn Paras puolikarkea vehnäjauho 2 kg", price:"", photo:"182" },
      { role:"budget", name:"K-Menu vehnäjauho 2 kg", price:"0.85 €", photo:"185" },
      { role:"option", name:"Pirkka erikoisvehnäjauho 2 kg", price:"1.69 €", photo:"195" },
      { role:"option", name:"Myllärin Vehnäjauho 2.0, puolikarkea 2 kg", price:"", photo:"180" },
      { role:"option", name:"Sunnuntai erikoisvehnäjauho 2 kg", price:"2.79 €", photo:"179" },
      { role:"option", name:"Luomu vehnäjauho (organic)", price:"3.89 €", photo:"194" }
    ],
    S: [
      { role:"pick", name:"Kotimaista puolikarkea vehnäjauho 2 kg", price:"1.19 €", photo:"469" },
      { role:"budget", name:"Xtra vehnäjauho 2 kg", price:"0.84 €", photo:"480" },
      { role:"option", name:"Kotimaista erikoisvehnäjauho 2 kg", price:"1.65 €", photo:"483" },
      { role:"option", name:"Artesaani vehnäjauho 2 kg", price:"4.99 €", photo:"479" }
    ]
  },
  lookalikes: [
    { name:"Sunnuntai kakkuvehnäjauho", why:"CAKE flour, same shelf, finer", photo:"207" },
    { name:"Hiivaleipäjauho", why:"Bread flour MIX, not plain flour", photo:"197" },
    { name:"Sämpyläjauho", why:"Bun flour MIX", photo:"476" }
  ]
},
{
  id: "bread", name: "Toast bread", fi: "Paahtoleipä", category: "Bread", hero: "248",
  aliases: ["bread","toast","toast bread","sandwich bread","paahtoleipä","wholegrain bread","brown bread","rye bread","ruisleipä"],
  summary: "Sliced toast bread = PAAHTOLEIPÄ. TÄYSJYVÄ = wholegrain, RUIS = rye, KAURA = oat, VEHNÄ = wheat.",
  words: [
    ["paahtoleipä", "toast bread"],
    ["täysjyvä", "wholegrain"],
    ["ruis / ruisleipä", "rye / rye bread"],
    ["kaura", "oat"],
    ["vehnä", "wheat"],
    ["sämpylä", "bun / roll"]
  ],
  tips: [],
  picks: {
    K: [
      { role:"pick", name:"Pirkka täysjyvä paahtoleipä 430 g", price:"1.65 €", photo:"248" },
      { role:"option", name:"Fazer Paahto vehnä & puffattu kaura 350 g", price:"2.25 €", photo:"249" },
      { role:"option", name:"Fazer Puikula täysjyväruis", price:"1.99 €" }
    ],
    S: [
      { role:"pick", name:"Kotimaista Kaura (oat) bread", price:"", photo:"690" },
      { role:"budget", name:"Xtra vehnäpaahto 500 g (wheat toast)", price:"0.98 €" },
      { role:"option", name:"Fazer Paahto vehnä & puffattu kaura", price:"1.99 €", photo:"689" }
    ]
  },
  lookalikes: [
    { name:"Hamburger buns", why:"Same bread shelf, buns, not sliced bread", photo:"698" }
  ]
},
{
  id: "oil", name: "Cooking oil", fi: "Öljy", category: "Oil", hero: "453",
  aliases: ["oil","cooking oil","rapeseed oil","canola","sunflower oil","coconut oil","olive oil","öljy","rypsiöljy","rapsiöljy","kookosöljy","oil for frying"],
  summary: "RYPSI / RAPSI = rapeseed oil (the everyday Finnish cooking oil). Coconut oil comes NEUTRAL (no taste) or VIRGIN (coconut taste).",
  words: [
    ["rypsiöljy / rapsiöljy", "rapeseed oil (everyday cooking)"],
    ["auringonkukkaöljy", "sunflower oil"],
    ["oliiviöljy", "olive oil"],
    ["kookosöljy", "coconut oil"],
    ["neutraali", "neutral taste"],
    ["extra virgin / neitsyt", "unrefined, has flavour"],
    ["luomu", "organic"]
  ],
  tips: [ "Coconut oil 'neutral taste' won't make food taste of coconut; 'extra virgin' will." ],
  picks: {
    K: [
      { role:"pick", name:"Keiju rypsiöljy 0.5 l", price:"price not checked at K", photo:"458" },
      { role:"option", name:"Apetit rypsi & rapsi 0.5 l", price:"price not checked at K", photo:"456" }
    ],
    S: [
      { role:"pick", name:"Keiju rypsiöljy 0.5 l", price:"2.19 €", photo:"458" },
      { role:"budget", name:"Xtra rapsiöljy 1 l", price:"2.55 €", photo:"453" },
      { role:"option", name:"Kotimaista rypsiöljy 0.9 l", price:"3.75 €", photo:"449" },
      { role:"option", name:"Green Choice kookosöljy neutral, organic", price:"4.75 €", photo:"443" },
      { role:"option", name:"Foodin organic coconut oil, extra virgin", price:"6.05 €", photo:"444" }
    ]
  },
  lookalikes: [
    { name:"Coconut oil 'neutral taste'", why:"Same jar as virgin coconut oil, no coconut flavour", photo:"442" },
    { name:"Coop extra virgin olive oil", why:"Olive oil sits in the same aisle", photo:"466" }
  ]
},
{
  id: "laundry", name: "Laundry liquid", fi: "Pyykinpesuneste", category: "Cleaning", hero: "762", cover: ["762","783","813"],
  aliases: ["laundry","detergent","laundry detergent","laundry liquid","liquid detergent","washing liquid","pyykinpesuneste","pyykinpesuaine","color detergent","colour detergent","white clothes","black clothes","dark clothes","wool","silk","omo","lv","serto","erisan","luvil"],
  summary: "Most people just need a COLOUR detergent (KIRJO / COLOR) for everyday mixed loads. Take WHITE / VALKO only for pure whites, BLACK / TUMMA for darks. HUUHTELUAINE is fabric softener, not detergent! Big brands (LV, Serto, OMO, Erisan) are sold in both chains.",
  words: [
    ["pyykinpesuneste", "laundry liquid"],
    ["kirjo / color", "for coloured clothes"],
    ["valko / white", "for white clothes"],
    ["tumma / black", "for dark clothes"],
    ["villa & silkki", "wool & silk"],
    ["hajusteeton", "fragrance-free"],
    ["sensitive", "mild, for sensitive skin"],
    ["huuhteluaine", "FABRIC SOFTENER (not detergent)"]
  ],
  tips: [
    "Wash dark and light clothes separately, new clothes can bleed colour.",
    "A colour-catcher sheet helps with mixed loads (see Colour catcher).",
    "Prefer powder? See the Washing powder card."
  ],
  picks: {
    K: [
      { role:"pick", group:"Coloured clothes (most loads)", name:"LV Color pyykinpesuneste 750 ml", price:"4.59 €", photo:"762" },
      { role:"budget", group:"Coloured clothes (most loads)", name:"Pirkka kirjo pyykinpesuaine 900 ml", price:"2.55 €", photo:"800" },
      { role:"option", group:"Coloured clothes (most loads)", name:"Serto Kirjo pyykinpesuneste", price:"", photo:"730" },
      { role:"option", group:"Coloured clothes (most loads)", name:"OMO Color", price:"", photo:"760" },
      { role:"option", group:"Coloured clothes (most loads)", name:"Erisan Kirjo, fragrance-free", price:"", photo:"796" },
      { role:"option", group:"White clothes only", name:"LV White 750 ml", price:"4.95 €", photo:"783" },
      { role:"option", group:"White clothes only", name:"Serto Valko", price:"", photo:"780" },
      { role:"option", group:"Dark clothes", name:"Pirkka tumma 900 ml", price:"2.55 €", photo:"724" },
      { role:"option", group:"Dark clothes", name:"LV Black", price:"", photo:"813" },
      { role:"option", group:"Dark clothes", name:"Serto Tumma", price:"", photo:"811" },
      { role:"option", group:"Dark clothes", name:"Luvil Intense Black", price:"", photo:"748" },
      { role:"option", group:"Wool & silk", name:"Pirkka villa & silkki 750 ml", price:"3.19 €", photo:"814" }
    ],
    S: [
      { role:"pick", group:"Coloured clothes (most loads)", name:"Coop Color 1 l", price:"", photo:"325" },
      { role:"budget", group:"Coloured clothes (most loads)", name:"Xtra Sensitive Color 2 l", price:"3.05 €", photo:"318" },
      { role:"option", group:"Coloured clothes (most loads)", name:"Xtra Color", price:"", photo:"320" },
      { role:"option", group:"Coloured clothes (most loads)", name:"Coop Color Sensitive 1 l", price:"", photo:"322" },
      { role:"option", group:"White clothes only", name:"Coop White 1 l", price:"2.69 €", photo:"332" },
      { role:"option", group:"Dark clothes", name:"Coop Black 1 l", price:"2.69 €", photo:"339" },
      { role:"option", group:"Wool & silk", name:"Wool & Silk liquid", price:"3.19 €", photo:"342" }
    ]
  },
  lookalikes: [
    { name:"Huuhteluaine (fabric softener)", why:"Same bottles, same aisle. Softens, doesn't clean", photo:"432" },
    { name:"Serto huuhteluaine", why:"Fabric softener", photo:"438" },
    { name:"Pyykkietikka", why:"Laundry vinegar, not detergent", photo:"755" },
    { name:"Pirkka sportti", why:"Detergent for sportswear only", photo:"759" }
  ]
},
{
  id: "powder", name: "Washing powder", fi: "Pyykinpesujauhe", category: "Cleaning", hero: "348", cover: ["348","786","338"],
  aliases: ["laundry","laundry powder","washing powder","detergent powder","powder detergent","powder","pyykinpesujauhe","sooda","omo powder","serto sooda"],
  summary: "Same rule as liquids: KIRJO / COLOR for everyday coloured loads, VALKO / WHITE for whites only. HAJUSTEETON = no perfume, good for sensitive skin. Powder comes in a cardboard box.",
  words: [
    ["pyykinpesujauhe", "washing powder"],
    ["kirjo / color", "for coloured clothes"],
    ["valko / white", "for white clothes"],
    ["hajusteeton", "fragrance-free"],
    ["sensitive", "mild, for sensitive skin"]
  ],
  tips: [
    "The number of washes (e.g. 26 or 28) is printed on the box. Compare that, not just the price.",
    "Prefer liquid? See the Laundry liquid card."
  ],
  picks: {
    K: [
      { role:"pick", group:"Coloured clothes (most loads)", name:"OMO Color washing powder", price:"", photo:"786" },
      { role:"option", group:"Coloured clothes (most loads)", name:"Luvil Classic Regular", price:"", photo:"770" },
      { role:"option", group:"Fragrance-free", name:"Serto Sooda hajusteeton", price:"", photo:"809" }
    ],
    S: [
      { role:"pick", group:"Coloured clothes (most loads)", name:"Serto Sooda Kirjo", price:"5.25 €", photo:"348" },
      { role:"option", group:"Coloured clothes (most loads)", name:"Coop Color washing powder", price:"", photo:"338" },
      { role:"option", group:"Coloured clothes (most loads)", name:"Coop Color Sensitive washing powder", price:"", photo:"337" },
      { role:"option", group:"White clothes only", name:"Serto Sooda Valko", price:"5.25 €", photo:"349" },
      { role:"option", group:"White clothes only", name:"Coop White Sensitive washing powder", price:"", photo:"344" },
      { role:"option", group:"Fragrance-free", name:"Serto Sooda hajusteeton", price:"5.25 €", photo:"351" }
    ]
  },
  lookalikes: [
    { name:"Stain remover powder", why:"Powder added to the wash, but it is not detergent", photo:"415" }
  ]
},
{
  id: "colourcatcher", name: "Colour catcher sheets", fi: "Värin- ja liankerääjä", category: "Cleaning", hero: "428",
  aliases: ["colour catcher","color catcher","colour sheets","dye catcher","värinkerääjä","clothes colour bleeding","mixed load"],
  summary: "Sheets that catch loose dye in mixed loads: VÄRIN- JA LIANKERÄÄJÄ (colour & dirt catcher).",
  words: [
    ["värin- ja liankerääjä", "colour & dirt catcher"],
    ["valkaisuliina", "WHITENING sheets (different!)"],
    ["kpl", "pieces / sheets"]
  ],
  tips: [ "Put one sheet in with a mixed-colour load." ],
  picks: {
    K: [
      { role:"pick", name:"Pirkka värin- ja liankerääjä 20 kpl", price:"2.89 €", photo:"744" },
      { role:"option", name:"Dr. Beckmann 3-in-1 24 kpl", price:"5.59 €", photo:"422" }
    ],
    S: [
      { role:"pick", name:"Dylon Colour Catcher 22 kpl", price:"4.49 €", photo:"428" },
      { role:"option", name:"Dr. Beckmann 3-in-1 24 kpl", price:"5.59 €", photo:"422" }
    ]
  },
  lookalikes: [
    { name:"Dr. Beckmann valkaisuliina", why:"Same brand, same box style, WHITENING sheets", photo:"429" }
  ]
},
{
  id: "stain", name: "Stain remover", fi: "Tahranpoisto", category: "Cleaning", hero: "409",
  aliases: ["stain","stain remover","food stain","mud stain","tahranpoisto","vanish","kids clothes stains"],
  summary: "Stain remover = TAHRANPOISTO. Spray before washing; SAPPISAIPPUA is a classic stain soap bar.",
  words: [
    ["tahranpoisto / tahranpoistoaine", "stain remover"],
    ["sappisaippua", "gall soap (stain soap bar)"],
    ["spray / suihke", "spray"]
  ],
  tips: [ "For food and mud stains on kids' clothes: spray, wait, then wash." ],
  picks: {
    K: [
      { role:"pick", name:"Vanish Oxi Action spray", price:"6.99 €", photo:"409" },
      { role:"option", name:"LV 2in1 tahranpoisto", price:"", photo:"711" }
    ],
    S: [
      { role:"pick", name:"Vanish Oxi Action spray", price:"5.49 €", photo:"409" },
      { role:"budget", name:"Coop stain remover spray 750 ml", price:"", photo:"411" },
      { role:"option", name:"Dr. Beckmann sappisaippua", price:"2.99 €", photo:"805" }
    ]
  },
  lookalikes: [
    { name:"Coop stain remover powder", why:"Powder added to the wash, not a spray", photo:"415" }
  ]
},
{
  id: "dishliquid", name: "Dishwashing liquid (hand)", fi: "Astianpesuaine", category: "Cleaning", hero: "357",
  aliases: ["dish soap","dishwashing liquid","washing up liquid","dish liquid","hand dish wash","astianpesuaine","vim"],
  summary: "For washing dishes BY HAND: ASTIANPESUAINE. The clear bottles next to it may be rinse aid for machines, a different product.",
  words: [
    ["astianpesuaine", "dishwashing liquid (hand)"],
    ["tiiviste", "concentrate"],
    ["hajusteeton", "fragrance-free"],
    ["huuhtelukirkaste", "RINSE AID (for dishwashers)"]
  ],
  tips: [],
  picks: {
    K: [
      { role:"pick", name:"Pirkka astianpesuaine 500 ml, fragrance-free", price:"1.79 €", photo:"717" },
      { role:"option", name:"Pirkka astianpesuaine sitruuna 500 ml", price:"1.79 €", photo:"790" },
      { role:"option", name:"Fairy", price:"", photo:"367" }
    ],
    S: [
      { role:"pick", name:"Coop astianpesuaine sensitive 0.5 l", price:"1.79 €", photo:"357" },
      { role:"option", name:"LV astianpesuaine 0.5 l", price:"2.89 €", photo:"360" },
      { role:"option", name:"Mini Risk sensitive 0.5 l", price:"2.59 €", photo:"362" }
    ]
  },
  lookalikes: [
    { name:"Coop huuhtelukirkaste (rinse aid)", why:"Clear bottle on the same shelf, only for dishwasher machines (see Rinse aid)", photo:"372" }
  ]
},
{
  id: "dishwasher", name: "Dishwasher tablets", fi: "Konetiskikapseli", category: "Cleaning", hero: "787",
  aliases: ["dishwasher","dishwasher tablets","dishwasher capsules","dishwasher detergent","dishwasher pods","konetiskiaine","konetiskikapseli","finish"],
  summary: "For the dishwashing MACHINE: capsules / tablets = KONETISKIKAPSELI or KONETISKITABLETTI. 'All in one' also does the job of rinse aid and salt.",
  words: [
    ["konetiskiaine", "dishwasher detergent"],
    ["konetiski-kapseli / -tabletti", "dishwasher capsule / tablet"],
    ["all in one", "includes rinse-aid and salt functions"],
    ["kpl", "pieces"]
  ],
  tips: [ "Never put hand dishwashing liquid (astianpesuaine) in the dishwasher, it foams." ],
  picks: {
    K: [
      { role:"pick", name:"Pirkka all-in-one konetiskikapseli 40 kpl", price:"7.99 €", photo:"787" },
      { role:"option", name:"Finish Ultimate 35 kpl", price:"8.35 €", photo:"728" },
      { role:"option", name:"Finish Power Gel", price:"6.65 €", photo:"706", note:"Liquid gel instead of tablets" }
    ],
    S: [
      { role:"pick", name:"Finish Ultimate", price:"price not checked at S", photo:"728" }
    ]
  },
  lookalikes: [
    { name:"Hand dishwashing liquid", why:"Same aisle, NOT for machines", photo:"357" },
    { name:"Rinse aid (huuhtelukirkaste)", why:"A separate liquid for the machine's rinse-aid slot, see the Rinse aid card", photo:"372" }
  ]
},
{
  id: "rinseaid", name: "Rinse aid", fi: "Huuhtelukirkaste", category: "Cleaning", hero: "372",
  aliases: ["rinse aid","huuhtelukirkaste","dishwasher rinse","dishes not drying","wet dishes","dishwasher warning light"],
  summary: "Rinse aid = HUUHTELUKIRKASTE. It goes into the separate rinse-aid slot in the dishwasher door and helps dishes come out dry and spot-free.",
  words: [
    ["huuhtelukirkaste", "rinse aid"],
    ["konetiskiin", "for the dishwasher"],
    ["astianpesuaine", "HAND dishwashing liquid (different!)"]
  ],
  tips: [
    "If the rinse-aid warning light is on, refill the rinse-aid slot with huuhtelukirkaste.",
    "Without it, plastic and glass often come out wet."
  ],
  picks: {
    K: [ { role:"pick", name:"Rinse aid (huuhtelukirkaste)", price:"not photographed at K yet" } ],
    S: [ { role:"pick", name:"Coop huuhtelukirkaste 0.5 l", price:"2.15 €", photo:"372" } ]
  },
  lookalikes: [
    { name:"Hand dishwashing liquid (astianpesuaine)", why:"Similar clear bottle on the same shelf, for washing by hand", photo:"357" },
    { name:"Dishwasher capsules", why:"The detergent for the machine, goes in the other slot", photo:"787" }
  ]
},
{
  id: "drain", name: "Drain cleaner", fi: "Putkenavaaja", category: "Cleaning", hero: "381",
  story: "A friend sent him a photo of the drain unblocker to buy. It turned out to be the bathroom one, not for the kitchen sink.",
  aliases: ["drain","drain cleaner","drain unblocker","blocked sink","clogged drain","putkenavaaja","putkimies","sink"],
  summary: "Drain opener = PUTKENAVAAJA. Check the label: KEITTIÖ = kitchen, KYLPYHUONE = bathroom.",
  words: [
    ["putkenavaaja", "drain opener"],
    ["keittiö", "kitchen"],
    ["kylpyhuone", "bathroom"],
    ["nestemäinen", "liquid"]
  ],
  tips: [
    "Some drain cleaners are made for bathroom basins (hair), others for kitchen sinks (grease), read for keittiö or kylpyhuone.",
    "Never mix two drain cleaners. Use gloves."
  ],
  picks: {
    K: [ { role:"pick", name:"Mr Muscle Kodin putkimies 1 l", price:"", photo:"383" } ],
    S: [
      { role:"pick", name:"Mr Muscle Kodin putkimies 1 l", price:"3.49 €", photo:"383" },
      { role:"budget", name:"Coop putkenavaaja 1 l", price:"1.79 €", photo:"381" },
      { role:"option", name:"Putkireiska nestemäinen putkenavaaja 1 l", price:"2.05 €", photo:"380" }
    ]
  },
  lookalikes: [
    { name:"Mr Muscle (other variant)", why:"Same brand, different use, check keittiö / kylpyhuone", photo:"385" }
  ]
}
];
