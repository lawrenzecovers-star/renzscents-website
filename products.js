const productsData = [
  {
    id: 'p1',
    nameEn: 'Midnight Rose',
    nameZh: '午夜玫瑰',
    price: 4500,
    volume: '50ml',
    family: { en: 'Oriental Floral', zh: '東方花香調' },
    longevity: { en: '8-10 hours', zh: '8-10 小時', score: 90 },
    sillage: { en: 'Heavy', zh: '濃郁', score: 85 },
    occasion: { en: 'Evening, Date Night, Winter', zh: '夜晚、約會、冬季' },
    descriptionEn: 'A dark, seductive blend of Turkish rose and oud. Midnight Rose opens with a sharp, peppery facet that unfurls into a velvety heart of damask rose and smoky oud, settling into a long-drying base of amber and dark patchouli.',
    descriptionZh: '土耳其玫瑰與烏木交織的深沉迷人香氣。午夜玫瑰以辛辣胡椒開場，緩緩展開為大馬士革玫瑰與煙燻烏木的絲絨中調，最後沉澱為琥珀與深色廣藿香的悠長基調。',
    notes: {
      top: { en: ['Turkish Rose', 'Black Pepper', 'Bergamot'], zh: ['土耳其玫瑰', '黑胡椒', '佛手柑'] },
      heart: { en: ['Oud', 'Saffron', 'Damask Rose'], zh: ['烏木', '藏紅花', '大馬士革玫瑰'] },
      base: { en: ['Amber', 'Patchouli', 'Vanilla'], zh: ['琥珀', '廣藿香', '香草'] }
    },
    imageUrl: 'images/p1.png',
    isLimited: true
  },
  {
    id: 'p2',
    nameEn: 'Oceanic Breeze',
    nameZh: '海洋微風',
    price: 1800,
    volume: '100ml',
    family: { en: 'Fresh Aquatic', zh: '清新海洋調' },
    longevity: { en: '5-7 hours', zh: '5-7 小時', score: 65 },
    sillage: { en: 'Moderate', zh: '適中', score: 55 },
    occasion: { en: 'Daytime, Summer, Office', zh: '日常、夏季、辦公室' },
    descriptionEn: 'Fresh sea salt, bergamot, and driftwood. Oceanic Breeze captures the feeling of standing on a coastal cliff at dawn — salt-tinged air, sun-warmed driftwood, and the quiet hum of the tide.',
    descriptionZh: '清新的海鹽、佛手柑與漂流木。海洋微風捕捉了清晨佇立海邊懸崖的感受——帶著鹽味的空氣、陽光烘暖的漂流木與潮汐的寧靜低吟。',
    notes: {
      top: { en: ['Bergamot', 'Sea Salt', 'Lemon Zest'], zh: ['佛手柑', '海鹽', '檸檬皮'] },
      heart: { en: ['Driftwood', 'Aquatic Accord', 'Marine Algae'], zh: ['漂流木', '水生調', '海藻'] },
      base: { en: ['Ambergris', 'White Musk', 'Cedarwood'], zh: ['龍涎香', '白麝香', '雪松'] }
    },
    imageUrl: 'images/p2.png',
    isLimited: false
  },
  {
    id: 'p3',
    nameEn: 'Amber Velvet',
    nameZh: '琥珀絲絨',
    price: 3200,
    volume: '75ml',
    family: { en: 'Oriental Woody', zh: '東方木質調' },
    longevity: { en: '7-9 hours', zh: '7-9 小時', score: 80 },
    sillage: { en: 'Moderate-Heavy', zh: '中濃郁', score: 75 },
    occasion: { en: 'Evening, Autumn, Special Events', zh: '夜晚、秋季、特殊場合' },
    descriptionEn: 'Warm amber wrapped in creamy vanilla and sandalwood. A comforting embrace of resinous warmth, layered with creamy gourmand notes and softened by polished sandalwood.',
    descriptionZh: '溫暖琥珀包裹著奶油香草與檀香。一個由樹脂溫暖擁抱的感官體驗，融合奶油美食調並由細膩檀香柔化。',
    notes: {
      top: { en: ['Mandarin', 'Cardamom', 'Pink Pepper'], zh: ['柑橘', '小豆蔻', '粉紅胡椒'] },
      heart: { en: ['Amber', 'Vanilla', 'Benzoin'], zh: ['琥珀', '香草', '安息香'] },
      base: { en: ['Sandalwood', 'Tonka Bean', 'Cashmere Wood'], zh: ['檀香', '零陵香豆', '羊絨木'] }
    },
    imageUrl: 'images/p3.png',
    isLimited: false
  },
  {
    id: 'p4',
    nameEn: 'Golden Iris',
    nameZh: '黃金鳶尾',
    price: 5000,
    volume: '50ml',
    family: { en: 'Powdery Floral', zh: '粉香花調' },
    longevity: { en: '9-12 hours', zh: '9-12 小時', score: 95 },
    sillage: { en: 'Strong', zh: '強烈', score: 88 },
    occasion: { en: 'Formal Events, Evening, Winter', zh: '正式場合、夜晚、冬季' },
    descriptionEn: 'Rare iris pallida with a touch of saffron and gold dust. Our most precious composition — featuring iris butter aged for three years, gilded with the rarest saffron threads from Kashmir.',
    descriptionZh: '珍稀香根鳶尾，點綴藏紅花與金粉。我們最珍貴的作品——採用陳化三年的鳶尾脂，搭配來自喀什米爾最珍稀的藏紅花絲。',
    notes: {
      top: { en: ['Saffron', 'Aldehydes', 'Bergamot'], zh: ['藏紅花', '醛香', '佛手柑'] },
      heart: { en: ['Iris Pallida', 'Violet', 'Orris Butter'], zh: ['香根鳶尾', '紫羅蘭', '鳶尾脂'] },
      base: { en: ['Cashmere Wood', 'White Musk', 'Suede'], zh: ['羊絨木', '白麝香', '麂皮'] }
    },
    imageUrl: 'images/p4.png',
    isLimited: true
  },
  {
    id: 'p5',
    nameEn: 'Minimalist Musk',
    nameZh: '極簡麝香',
    price: 2400,
    volume: '75ml',
    family: { en: 'Clean Musk', zh: '純淨麝香調' },
    longevity: { en: '6-8 hours', zh: '6-8 小時', score: 70 },
    sillage: { en: 'Soft', zh: '柔和', score: 45 },
    occasion: { en: 'Daily, Office, Layering', zh: '日常、辦公室、疊香' },
    descriptionEn: 'Clean white musk with a hint of crisp cotton. The scent of freshly laundered linen drying in a sunlit room — pure, intimate, and quietly confident.',
    descriptionZh: '乾淨的白麝香，帶有一絲清脆的棉花氣息。剛洗滌的亞麻在陽光房間中晾乾的氣息——純淨、親密、靜靜自信。',
    notes: {
      top: { en: ['Cotton Flower', 'Aldehydes', 'Pear'], zh: ['棉花', '醛香', '西洋梨'] },
      heart: { en: ['White Musk', 'Iris', 'Lily of the Valley'], zh: ['白麝香', '鳶尾', '鈴蘭'] },
      base: { en: ['Cashmere', 'Vanilla', 'Soft Woods'], zh: ['羊絨', '香草', '柔木調'] }
    },
    imageUrl: 'images/p5.png',
    isLimited: false
  },
  {
    id: 'p6',
    nameEn: 'Citrus Bloom',
    nameZh: '柑橘綻放',
    price: 1500,
    volume: '100ml',
    family: { en: 'Citrus Floral', zh: '柑橘花調' },
    longevity: { en: '4-6 hours', zh: '4-6 小時', score: 55 },
    sillage: { en: 'Moderate', zh: '適中', score: 60 },
    occasion: { en: 'Daytime, Spring, Casual', zh: '日常、春季、休閒' },
    descriptionEn: 'Vibrant neroli, mandarin, and jasmine petals. A burst of Mediterranean sunshine — zesty citrus dancing with delicate white flowers over a soft musk base.',
    descriptionZh: '充滿活力的橙花、柑橘與茉莉花瓣。地中海陽光的綻放——熱情柑橘與精緻白花在柔和麝香基調上共舞。',
    notes: {
      top: { en: ['Neroli', 'Mandarin', 'Grapefruit'], zh: ['橙花', '柑橘', '葡萄柚'] },
      heart: { en: ['Jasmine', 'Orange Blossom', 'Petitgrain'], zh: ['茉莉', '橙花', '苦橙葉'] },
      base: { en: ['White Tea', 'Musk', 'Light Woods'], zh: ['白茶', '麝香', '輕木調'] }
    },
    imageUrl: 'images/p6.png',
    isLimited: false
  },
  {
    id: 'p7',
    nameEn: 'Smoked Leather',
    nameZh: '煙燻皮革',
    price: 3800,
    volume: '50ml',
    family: { en: 'Leather Smoky', zh: '皮革煙燻調' },
    longevity: { en: '8-10 hours', zh: '8-10 小時', score: 88 },
    sillage: { en: 'Heavy', zh: '濃郁', score: 80 },
    occasion: { en: 'Evening, Autumn, Bold Statement', zh: '夜晚、秋季、個性宣言' },
    descriptionEn: 'Rich leather, tobacco leaves, and cedarwood. A vintage library at dusk — leather-bound books, embers in the fireplace, and the deep hum of aged cedar.',
    descriptionZh: '濃郁皮革、菸葉與雪松木。黃昏時分的古典圖書館——皮革精裝書、壁爐餘燼，與陳年雪松的深沉迴響。',
    notes: {
      top: { en: ['Black Pepper', 'Bergamot', 'Juniper'], zh: ['黑胡椒', '佛手柑', '杜松'] },
      heart: { en: ['Leather', 'Tobacco', 'Smoke'], zh: ['皮革', '菸草', '煙燻'] },
      base: { en: ['Cedarwood', 'Vetiver', 'Birch Tar'], zh: ['雪松', '岩蘭草', '樺木焦油'] }
    },
    imageUrl: 'images/p7.png',
    isLimited: false
  },
  {
    id: 'p8',
    nameEn: 'Spring Dew',
    nameZh: '春露',
    price: 1200,
    volume: '100ml',
    family: { en: 'Green Floral', zh: '綠色花香調' },
    longevity: { en: '4-5 hours', zh: '4-5 小時', score: 45 },
    sillage: { en: 'Soft', zh: '柔和', score: 40 },
    occasion: { en: 'Spring, Daytime, Fresh', zh: '春季、日常、清新' },
    descriptionEn: 'Light lily of the valley with fresh morning dew. The first walk through a dewy garden — petals beaded with cold water, green leaves catching early light.',
    descriptionZh: '淡雅的鈴蘭與清新的晨露。在帶著露水的花園中漫步——花瓣上凝結著清涼水珠，綠葉迎著晨光。',
    notes: {
      top: { en: ['Green Notes', 'Lily of the Valley', 'Dewdrop Accord'], zh: ['綠葉調', '鈴蘭', '露珠調'] },
      heart: { en: ['Jasmine', 'Rose Petals', 'Freesia'], zh: ['茉莉', '玫瑰花瓣', '小蒼蘭'] },
      base: { en: ['Musk', 'Sandalwood', 'Soft Amber'], zh: ['麝香', '檀香', '柔琥珀'] }
    },
    imageUrl: 'images/p8.png',
    isLimited: false
  },
  {
    id: 'p9',
    nameEn: 'Royal Oud',
    nameZh: '皇家沉香',
    price: 4800,
    volume: '50ml',
    family: { en: 'Woody Oriental', zh: '木質東方調' },
    longevity: { en: '10-12 hours', zh: '10-12 小時', score: 96 },
    sillage: { en: 'Very Heavy', zh: '極濃郁', score: 92 },
    occasion: { en: 'Special Occasions, Evening, Winter', zh: '特殊場合、夜晚、冬季' },
    descriptionEn: 'Majestic agarwood blended with exotic spices. Sourced from sustainable agarwood farms in Cambodia, layered with rose absolute and aged in oak barrels for nine months.',
    descriptionZh: '尊貴的沉香與異國香料的完美融合。採自柬埔寨永續沉香農場，搭配玫瑰原精，並於橡木桶中陳化九個月。',
    notes: {
      top: { en: ['Cardamom', 'Pink Pepper', 'Saffron'], zh: ['小豆蔻', '粉紅胡椒', '藏紅花'] },
      heart: { en: ['Agarwood (Oud)', 'Damask Rose', 'Incense'], zh: ['沉香（烏木）', '大馬士革玫瑰', '乳香'] },
      base: { en: ['Patchouli', 'Leather', 'Aged Amber'], zh: ['廣藿香', '皮革', '陳年琥珀'] }
    },
    imageUrl: 'images/p9.png',
    isLimited: true
  },
  {
    id: 'p10',
    nameEn: 'Velvet Fig',
    nameZh: '絲絨無花果',
    price: 2200,
    volume: '75ml',
    family: { en: 'Fruity Woody', zh: '果香木質調' },
    longevity: { en: '6-8 hours', zh: '6-8 小時', score: 72 },
    sillage: { en: 'Moderate', zh: '適中', score: 62 },
    occasion: { en: 'Autumn, Daytime, Unisex', zh: '秋季、日常、中性' },
    descriptionEn: 'Sweet Mediterranean fig with earthy patchouli. Ripe figs warmed by Sicilian sun, paired with creamy coconut milk and grounded by dark patchouli.',
    descriptionZh: '甜美的地中海無花果與樸實的廣藿香。西西里陽光烘暖的成熟無花果，搭配奶油椰漿，並由深色廣藿香沉穩定調。',
    notes: {
      top: { en: ['Fig Leaf', 'Green Notes', 'Coconut Water'], zh: ['無花果葉', '綠葉調', '椰子水'] },
      heart: { en: ['Fig', 'Coconut Milk', 'Almond'], zh: ['無花果', '椰漿', '杏仁'] },
      base: { en: ['Patchouli', 'Cedar', 'Soft Musk'], zh: ['廣藿香', '雪松', '柔麝香'] }
    },
    imageUrl: 'images/p10.png',
    isLimited: false
  }
];

const brandInfo = {
  nameEn: 'RenzScents',
  nameZh: 'RenzScents',
  taglineEn: 'The Essence of Elegance',
  taglineZh: '雅緻之髓',
  location: { en: 'Taipei, Taiwan', zh: '臺灣，臺北' }
};

const userData = {
  name: 'Tester Dummy',
  email: 'tester@renzscents.com',
  phone: '+886 912-345-678',
  paymentDetails: 'Visa ending in 4242',
  address: {
    en: 'No. 88, Section 5, Xinyi Road, Xinyi District, Taipei City 110, Taiwan',
    zh: '110 臺北市信義區信義路五段88號'
  }
};

// Taiwan-based shipping carriers
const carriers = [
  { en: 'T-Cat Express (黑貓宅急便)', zh: '黑貓宅急便' },
  { en: 'Hsinchu Logistics (新竹物流)', zh: '新竹物流' },
  { en: '7-ELEVEN Pickup', zh: '7-ELEVEN 取貨' }
];
