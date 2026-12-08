import amala from "@/assets/Amala_Churna.jpg.asset.json";
import babool from "@/assets/Babool.jpg.asset.json";
import badam from "@/assets/Badam-Pak.png.asset.json";
import brahmiAmala from "@/assets/Brahmi-Amala.png.asset.json";
import brahmiPrash from "@/assets/Brahmi-Prash.jpg.asset.json";
import chandan from "@/assets/Chandan-Facepack.jpg.asset.json";
import chyawan from "@/assets/Chyawanprash.jpg.asset.json";
import himratna from "@/assets/Himratna-Oil.png.asset.json";
import hingwashtak from "@/assets/Hingwashtak-Churna.jpg.asset.json";
import trifalaPowder from "@/assets/trifala-powder.jpg.asset.json";
import musliPak from "@/assets/musli-pak.jpg.asset.json";
import specialMusliPak from "@/assets/special-musli-pak.png.asset.json";
import mahaBhringraj from "@/assets/maha-bhringraj.png.asset.json";
import nimmouri from "@/assets/nimmouri-sat.jpg.asset.json";
import satritha from "@/assets/satritha-sat.png.asset.json";
import trifalaAwleh from "@/assets/trifala-awleh.png.asset.json";
import trifalaHairOil from "@/assets/trifala-hair-oil.png.asset.json";

export type ProductPack = {
  size: string;
  price: number;
};

export type Product = {
  slug: string;
  name: string;
  category: string;
  categorySlug: string;
  price: number;
  mrp: number;
  packs?: ProductPack[];
  image: string;
  short: string;
  description: string;
  ingredients: string;
  usage: string;
  rating: number;
  reviews: number;
  badge?: string;
};

export type Category = {
  slug: string;
  name: string;
  icon: string;
};

export const categories: Category[] = [
  { slug: "churna-powder", name: "Churna & Powder", icon: "🌿" },
  { slug: "hair-care-oils", name: "Hair Care Oils", icon: "💆" },
  { slug: "health-tonics", name: "Health Tonics", icon: "🍯" },
  { slug: "skin-care", name: "Skin Care", icon: "✨" },
  { slug: "digestive-care", name: "Digestive Care", icon: "🌱" },
  { slug: "chyawanprash", name: "Chyawanprash", icon: "🫙" },
  { slug: "herbal-sat", name: "Herbal Sat", icon: "🍃" },
  { slug: "rejuvenators", name: "Rejuvenators", icon: "💪" },
];

export const products: Product[] = [
  { slug: "trifala-powder", name: "Trifala Powder", category: "Churna & Powder", categorySlug: "churna-powder", price: 50, mrp: 50, packs: [{ size: "100 GM", price: 50 }, { size: "200 GM", price: 90 }], image: trifalaPowder.url, short: "Ayurvedic digestive churna", description: "Trifala Powder is a classical three-fruit Ayurvedic formulation supporting digestion, gentle detox and regular elimination.", ingredients: "Amla, Haritaki, Bibhitaki", usage: "1 tsp with warm water at bedtime.", rating: 4.7, reviews: 132 },
  { slug: "musli-pak", name: "Musli Pak", category: "Rejuvenators", categorySlug: "rejuvenators", price: 280, mrp: 280, packs: [{ size: "500 GM", price: 280 }, { size: "1000 GM", price: 520 }], image: musliPak.url, short: "Vigor & vitality rejuvenator", description: "Musli Pak is a traditional rejuvenating tonic prepared with Safed Musli, ghee and herbs to promote strength and stamina.", ingredients: "Safed Musli, ghee, sugar, milk, spices", usage: "1-2 tsp with warm milk twice daily.", rating: 4.6, reviews: 89 },
  { slug: "special-musli-pak-rejuvenator", name: "Special Musli Pak Rejuvenator", category: "Rejuvenators", categorySlug: "rejuvenators", price: 700, mrp: 700, packs: [{ size: "500 GM", price: 700 }, { size: "1000 GM", price: 1320 }], image: specialMusliPak.url, short: "Ayurvedic rejuvenating tonic", description: "A concentrated rejuvenator combining Safed Musli with classical Ayurvedic herbs to support vigor, vitality and overall wellness.", ingredients: "Safed Musli, Ashwagandha, Kaunch Beej, spices", usage: "1 tsp with warm milk twice daily.", rating: 4.7, reviews: 74 },
  { slug: "amala-churna", name: "Amala Churna", category: "Churna & Powder", categorySlug: "churna-powder", price: 90, mrp: 90, packs: [{ size: "200 GM", price: 90 }], image: amala.url, short: "Immunity & digestion powder", description: "Pure Amla (Indian Gooseberry) powder rich in natural Vitamin C to support immunity, digestion and hair health.", ingredients: "100% Amla fruit powder", usage: "1 tsp with warm water daily.", rating: 4.8, reviews: 210 },
  { slug: "brahmi-prash", name: "Brahmi Prash", category: "Health Tonics", categorySlug: "health-tonics", price: 215, mrp: 215, packs: [{ size: "500 GM", price: 215 }, { size: "1000 GM", price: 420 }], image: brahmiPrash.url, short: "Memory & wellness herbal tonic", description: "Brahmi Prash is a herbal jam formulated to support memory, mental clarity and overall wellness in children and adults.", ingredients: "Brahmi, ghee, honey, herbs", usage: "1 tsp daily on empty stomach.", rating: 4.6, reviews: 96 },
  { slug: "brahmi-amla-ayurvedic-oil", name: "Brahmi Amla Ayurvedic Oil", category: "Hair Care Oils", categorySlug: "hair-care-oils", price: 150, mrp: 150, packs: [{ size: "200 ML", price: 150 }, { size: "300 ML", price: 180 }, { size: "500 ML", price: 275 }], image: brahmiAmala.url, short: "Hair growth herbal oil", description: "Traditional Brahmi Amla oil nourishes the scalp, supports hair growth and helps reduce hair fall.", ingredients: "Brahmi, Amla, sesame oil, herbs", usage: "Massage on scalp 2-3 times a week.", rating: 4.7, reviews: 154 },
  { slug: "chyawanprash", name: "Chyawanprash", category: "Chyawanprash", categorySlug: "chyawanprash", price: 180, mrp: 180, packs: [{ size: "500 GM", price: 180 }, { size: "1000 GM", price: 350 }], image: chyawan.url, short: "Immunity-boosting Ayurvedic jam", description: "Classical Chyawanprash prepared with Amla and 40+ herbs to support immunity, energy and respiratory health.", ingredients: "Amla, ghee, honey, herbs, spices", usage: "1-2 tsp daily with warm milk.", rating: 4.9, reviews: 342 },
  { slug: "chandan-face-pack", name: "Chandan Face Pack", category: "Skin Care", categorySlug: "skin-care", price: 75, mrp: 75, packs: [{ size: "100 GM", price: 75 }], image: chandan.url, short: "Sandalwood skin care pack", description: "Cooling sandalwood face pack helps brighten complexion, soothe skin and support a natural glow.", ingredients: "Sandalwood, Multani mitti, herbs", usage: "Mix with rose water; apply for 15 min.", rating: 4.5, reviews: 118 },
  { slug: "kayakalp", name: "Kayakalp", category: "Skin Care", categorySlug: "skin-care", price: 215, mrp: 215, packs: [{ size: "500 GM", price: 215 }, { size: "1000 GM", price: 420 }], image: chandan.url, short: "Skin rejuvenation herbal powder", description: "Kayakalp is a herbal blend traditionally used to purify skin and support a healthy, clear complexion.", ingredients: "Neem, Manjistha, Haldi, Chandan", usage: "1/2 tsp with water, twice daily.", rating: 4.4, reviews: 76 },
  { slug: "hingwashtak-churna", name: "Hingwashtak Churna", category: "Digestive Care", categorySlug: "digestive-care", price: 85, mrp: 85, packs: [{ size: "100 GM", price: 85 }], image: hingwashtak.url, short: "Digestive gas-relief churna", description: "Classical eight-herb churna with Hing to support digestion and relieve gas, bloating and discomfort.", ingredients: "Hing, Ajwain, Jeera, Kali Mirch, Pippali, Sonth, Saindhav, Sauf", usage: "1/2 tsp with warm water before meals.", rating: 4.7, reviews: 198 },
  { slug: "himratna-oil", name: "Himratna Oil", category: "Hair Care Oils", categorySlug: "hair-care-oils", price: 160, mrp: 160, packs: [{ size: "200 ML", price: 160 }, { size: "300 ML", price: 210 }], image: himratna.url, short: "Herbal hair oil", description: "Himratna herbal hair oil helps nourish roots, reduce dandruff and support healthy shiny hair.", ingredients: "Bhringraj, Amla, coconut oil, herbs", usage: "Apply to scalp 2-3 times a week.", rating: 4.6, reviews: 141 },
  { slug: "lavan-bhaskar-churn", name: "Lavan Bhaskar Churn", category: "Digestive Care", categorySlug: "digestive-care", price: 75, mrp: 75, packs: [{ size: "100 GM", price: 75 }], image: hingwashtak.url, short: "Digestive salt-based churna", description: "Classical Lavan Bhaskar churna supports appetite, digestion and gentle relief from bloating.", ingredients: "Saindhav, Pippali, Dhania, herbs", usage: "1/2 tsp with warm water after meals.", rating: 4.5, reviews: 87 },
  { slug: "keshrakshak-herbal-powder", name: "Keshrakshak Herbal Powder", category: "Hair Care Oils", categorySlug: "hair-care-oils", price: 80, mrp: 80, packs: [{ size: "200 GM", price: 80 }], image: brahmiAmala.url, short: "Herbal hair care powder", description: "Keshrakshak herbal powder helps strengthen roots, cleanse scalp and support natural hair care.", ingredients: "Shikakai, Reetha, Amla, Bhringraj", usage: "Mix with water; apply as hair pack.", rating: 4.5, reviews: 64 },
  { slug: "maha-bhringraj-oil", name: "Maha Bhringraj Oil", category: "Hair Care Oils", categorySlug: "hair-care-oils", price: 150, mrp: 150, packs: [{ size: "200 ML", price: 150 }, { size: "300 ML", price: 180 }, { size: "500 ML", price: 275 }], image: mahaBhringraj.url, short: "Hair care herbal oil", description: "Traditional Maha Bhringraj oil supports hair growth, scalp health and helps calm the mind.", ingredients: "Bhringraj, Brahmi, sesame oil", usage: "Massage on scalp before bath.", rating: 4.8, reviews: 176 },
  { slug: "nimmouri-herbal-sat", name: "Nimmouri Herbal Sat", category: "Herbal Sat", categorySlug: "herbal-sat", price: 140, mrp: 140, packs: [{ size: "300 ML", price: 140 }, { size: "500 ML", price: 190 }, { size: "1000 ML", price: 330 }], image: nimmouri.url, short: "Herbal cooling sat", description: "Nimmouri Sat is a herbal concentrate traditionally used to support cooling and internal balance.", ingredients: "Neem, herbs", usage: "As directed by physician.", rating: 4.4, reviews: 52 },
  { slug: "satritha-sat", name: "Satritha Sat", category: "Herbal Sat", categorySlug: "herbal-sat", price: 140, mrp: 140, packs: [{ size: "300 ML", price: 140 }, { size: "500 ML", price: 190 }, { size: "1000 ML", price: 330 }], image: satritha.url, short: "Herbal hair cleanser sat", description: "Satritha Sat is a herbal cleansing concentrate for gentle, chemical-free hair care.", ingredients: "Shikakai, Reetha, Amla", usage: "Mix with water; use as shampoo.", rating: 4.5, reviews: 61 },
  { slug: "trifala-awleh", name: "Trifala Awleh", category: "Digestive Care", categorySlug: "digestive-care", price: 190, mrp: 190, packs: [{ size: "500 GM", price: 190 }, { size: "1000 GM", price: 375 }], image: trifalaAwleh.url, short: "Digestive Ayurvedic jam", description: "Trifala Awleh is a herbal jam combining Trifala and Amla for digestion, detox and daily wellness.", ingredients: "Amla, Haritaki, Bibhitaki, ghee, honey", usage: "1 tsp daily on empty stomach.", rating: 4.6, reviews: 88 },
  { slug: "trifala-ayurvedic-hair-oil", name: "Trifala Ayurvedic Hair Oil", category: "Hair Care Oils", categorySlug: "hair-care-oils", price: 150, mrp: 150, packs: [{ size: "200 ML", price: 150 }, { size: "300 ML", price: 180 }, { size: "500 ML", price: 275 }], image: trifalaHairOil.url, short: "Amla-Brahmi-Sandalwood hair oil", description: "Trifala hair oil blends Amla, Brahmi and Sandalwood to nourish hair and cool the scalp.", ingredients: "Amla, Brahmi, Sandalwood, sesame oil", usage: "Apply to scalp 2-3 times a week.", rating: 4.7, reviews: 109 },
  { slug: "badam-pak", name: "Badam Pak", category: "Health Tonics", categorySlug: "health-tonics", price: 215, mrp: 215, packs: [{ size: "500 GM", price: 215 }, { size: "1000 GM", price: 420 }], image: badam.url, short: "Almond-based health tonic", description: "Badam Pak is a nourishing almond-based herbal tonic supporting energy, memory and strength.", ingredients: "Almonds, ghee, milk, herbs", usage: "1-2 tsp with warm milk daily.", rating: 4.7, reviews: 118 },
  { slug: "babool-danth-manjan", name: "Babool Danth Manjan", category: "Skin Care", categorySlug: "skin-care", price: 60, mrp: 60, packs: [{ size: "100 GM", price: 60 }, { size: "200 GM", price: 100 }], image: babool.url, short: "Herbal tooth powder", description: "Babool tooth powder is a traditional herbal manjan for strong gums, fresh breath and clean teeth.", ingredients: "Babool bark, clove, herbs", usage: "Brush twice daily.", rating: 4.5, reviews: 205 },
  { slug: "brahmi-herbal-powder", name: "Brahmi Herbal Powder", category: "Health Tonics", categorySlug: "health-tonics", price: 175, mrp: 210, image: brahmiAmala.url, short: "Hair & wellness herbal powder", description: "Brahmi herbal powder supports memory, calm mind and healthy hair when taken or used topically.", ingredients: "100% Brahmi (Bacopa monnieri) leaf powder", usage: "1/2 tsp with warm water daily.", rating: 4.6, reviews: 72, badge: "17% OFF" },
];

export const getProduct = (slug: string) => products.find((p) => p.slug === slug);
export const getCategory = (slug: string) => categories.find((c) => c.slug === slug);
export const productsByCategory = (slug: string) => products.filter((p) => p.categorySlug === slug);

export type BlogPost = {
  slug: string;
  title: string;
  excerpt: string;
  body: string;
  date: string;
  category: string;
  image: string;
};

export const blogPosts: BlogPost[] = [
  { slug: "ayurveda-daily-tips", title: "5 Daily Ayurvedic Tips for a Balanced Life", excerpt: "Simple daily habits rooted in Ayurveda to feel energetic, calm and healthy.", body: "Ayurveda teaches that daily rhythm — dinacharya — is the foundation of health. Wake early, drink warm water, oil your body, eat with the sun and rest early. These small routines compound into lasting wellness.", date: "2026-06-12", category: "Wellness", image: brahmiPrash.url },
  { slug: "herbal-remedies-immunity", title: "Herbal Remedies to Boost Immunity Naturally", excerpt: "Time-tested Ayurvedic herbs that strengthen your natural defenses.", body: "Chyawanprash, Amla, Tulsi and Giloy have supported immunity for centuries. Include them daily along with a warm, freshly cooked diet for best results.", date: "2026-05-28", category: "Immunity", image: chyawan.url },
  { slug: "digestive-health-ayurveda", title: "Ayurvedic Guide to Better Digestion", excerpt: "How churnas like Trifala and Hingwashtak keep your gut happy.", body: "Strong Agni (digestive fire) is at the heart of Ayurvedic wellness. Trifala at night and Hingwashtak before meals support gentle daily digestion.", date: "2026-05-15", category: "Digestion", image: hingwashtak.url },
  { slug: "hair-care-ayurveda", title: "Ayurvedic Hair Care: Oils that Really Work", excerpt: "Bhringraj, Brahmi and Amla — the trio behind healthy Indian hair.", body: "Weekly warm oil massage with Bhringraj or Brahmi Amla oil nourishes the scalp, reduces stress and supports strong, shiny hair naturally.", date: "2026-04-30", category: "Hair Care", image: brahmiAmala.url },
];

export const getPost = (slug: string) => blogPosts.find((p) => p.slug === slug);
