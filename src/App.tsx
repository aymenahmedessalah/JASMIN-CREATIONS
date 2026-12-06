import { useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowDownRight, ArrowUpRight, Menu, X, ShoppingBag, Box, Ruler, Layers3, Palette, House, Sparkles, ToyBrick, CarFront, Wrench, Printer, LibraryBig, Check } from 'lucide-react'

type Category = { title:string; sub:string; icon:any; number:string; tone:string; mark:string }
type Product = { id:number; category:string; name:string; subtitle:string; material:string; price:number; kind:string; palette:number }
const categories:Category[] = [
  { title:'Decoration Art', sub:'Sculptural objects · Wall art · Statement pieces', icon:Palette, number:'01', tone:'clay', mark:'✳' },
  { title:'Home Tools', sub:'Useful objects for everyday living', icon:House, number:'02', tone:'sand', mark:'⌂' },
  { title:'Lifestyle Gadgets', sub:'Clever accessories for work and life', icon:Sparkles, number:'03', tone:'lilac', mark:'✧' },
  { title:'Toys', sub:'Playful forms, figures and creative kits', icon:ToyBrick, number:'04', tone:'mint', mark:'◎' },
  { title:'Automotive Parts', sub:'Accessories, organizers and selected replacement parts', icon:CarFront, number:'05', tone:'blue', mark:'↗' },
  { title:'Technical Product Parts', sub:'Functional components and engineering solutions', icon:Wrench, number:'06', tone:'graphite', mark:'⌘' },
  { title:'Custom Printing', sub:'Bring your own file, sketch or idea to life', icon:Printer, number:'07', tone:'rose', mark:'+' },
  { title:'CAD Library', sub:'Digital models · Printable files · Design assets', icon:LibraryBig, number:'08', tone:'lilac', mark:'⌘' },
]
const products:Product[] = [
  {id:1,category:'Decoration Art',name:'Orbit candle holder',subtitle:'A sculptural spiral for warm spaces',material:'PLA matte',price:38,kind:'spiral',palette:0},
  {id:2,category:'Decoration Art',name:'Pebble vase',subtitle:'Soft organic curves, bold silhouette',material:'PLA stone effect',price:52,kind:'vase',palette:1},
  {id:3,category:'Decoration Art',name:'Arched wall sculpture',subtitle:'A modular statement wall piece',material:'PLA / wood-fill',price:64,kind:'arch',palette:2},
  {id:4,category:'Home Tools',name:'Modular desk dock',subtitle:'Phone, pen and everyday essentials',material:'PLA / PETG',price:32,kind:'dock',palette:3},
  {id:5,category:'Home Tools',name:'Cable garden clips',subtitle:'A tidy set of six flexible clips',material:'TPU',price:18,kind:'clips',palette:4},
  {id:6,category:'Home Tools',name:'Stackable mini tray',subtitle:'A useful catch-all with clean geometry',material:'PLA matte',price:24,kind:'tray',palette:5},
  {id:7,category:'Lifestyle Gadgets',name:'Halo headphone stand',subtitle:'Minimal support with a floating look',material:'PETG',price:48,kind:'stand',palette:0},
  {id:8,category:'Lifestyle Gadgets',name:'Pocket tech case',subtitle:'Compact organizer for small essentials',material:'PLA / TPU',price:29,kind:'case',palette:1},
  {id:9,category:'Lifestyle Gadgets',name:'Focus timer shell',subtitle:'A tactile shell for a desk timer concept',material:'PLA matte',price:42,kind:'orb',palette:2},
  {id:10,category:'Toys',name:'Flexi desert gecko',subtitle:'Articulated, playful desk companion',material:'PLA / TPU',price:27,kind:'gecko',palette:3},
  {id:11,category:'Toys',name:'Mini build architecture kit',subtitle:'Create tiny modern structures',material:'PLA',price:35,kind:'blocks',palette:4},
  {id:12,category:'Toys',name:'Balance bird',subtitle:'A playful balancing desk sculpture',material:'PLA matte',price:31,kind:'bird',palette:5},
  {id:13,category:'Automotive Parts',name:'Console organizer set',subtitle:'Modular storage for small cabin items',material:'PETG / TPU',price:46,kind:'organizer',palette:0},
  {id:14,category:'Automotive Parts',name:'Vent phone mount',subtitle:'Compact adjustable-fit concept',material:'PETG',price:39,kind:'mount',palette:1},
  {id:15,category:'Automotive Parts',name:'Workshop key fob',subtitle:'Personalized tag with durable lettering',material:'PETG',price:14,kind:'tag',palette:2},
  {id:16,category:'Technical Product Parts',name:'Sensor enclosure kit',subtitle:'Two-piece enclosure with snap details',material:'PETG / ABS',price:34,kind:'enclosure',palette:3},
  {id:17,category:'Technical Product Parts',name:'Precision knob set',subtitle:'Textured control knobs, set of four',material:'PETG',price:22,kind:'knobs',palette:4},
  {id:18,category:'Technical Product Parts',name:'Bracket & spacer pack',subtitle:'Functional mounting components',material:'PETG / ABS',price:26,kind:'bracket',palette:5},
  {id:19,category:'Custom Printing',name:'Your idea — small format',subtitle:'Bring a sketch or STL, up to 10 cm',material:'PLA / PETG',price:20,kind:'custom1',palette:0},
  {id:20,category:'Custom Printing',name:'Your idea — medium format',subtitle:'Made-to-order object, up to 20 cm',material:'PLA / PETG / TPU',price:45,kind:'custom2',palette:1},
  {id:21,category:'Custom Printing',name:'Prototype print',subtitle:'Functional prototype, quote after review',material:'Material on request',price:65,kind:'custom3',palette:2},
  {id:22,category:'CAD Library',name:'Parametric planter file',subtitle:'Editable STL + STEP model pack',material:'Digital · STL / STEP',price:15,kind:'vase',palette:3},
  {id:23,category:'CAD Library',name:'Desk dock model pack',subtitle:'Printable files with assembly notes',material:'Digital · STL / 3MF',price:18,kind:'dock',palette:4},
  {id:24,category:'CAD Library',name:'Enclosure design template',subtitle:'Editable technical CAD starter file',material:'Digital · STEP',price:25,kind:'enclosure',palette:5},
]
const finishes = [{name:'Brut',extra:0,desc:'Raw print texture'},{name:'Semi-lisse',extra:8,desc:'Light smoothing'},{name:'Final',extra:18,desc:'Finished & refined'}]

type Language = 'en' | 'fr' | 'ar'
const ui:Record<Language,Record<string,string>>={
en:{welcome:'WELCOME · HERE IS TUNISIA',origin:'INDEPENDENT CREATIVE STUDIO · TUNISIA',nav1:'Collections',nav2:'Marketplace',nav3:'The studio',nav4:'Services',nav5:'Contact',hero:'Make room',hero2:'for wonder.',heroText:'{t.heroText}',explore:'Explore collections',discover:'Discover our world',cats:'{t.cats}',find:'Find your kind',find2:'of creation.',catText:'{t.catText}',market:'{t.market}',market1:'Objects to',market2:'make yours.',marketText:'{t.marketText}',finish:'FINISH',request:'{t.request}',added:'{t.added}',selection:'{t.selection}',send:'Send enquiry',philosophy:'{t.philosophy}',m1:'Not mass produced.',m2:'Meaningfully made.',what:'{t.what}',s1:'3D printing',s2:'Product design & CAD',s3:'Custom projects',start:'{t.start}',have:'Have a good',idea:'idea?',get:'Get in touch',back:'BACK TO TOP'},
fr:{welcome:'BIENVENUE · ICI, C’EST LA TUNISIE',origin:'STUDIO CRÉATIF INDÉPENDANT · TUNISIE',nav1:'Collections',nav2:'Boutique',nav3:'Le studio',nav4:'Services',nav5:'Contact',hero:'Faites place',hero2:'à l’émerveillement.',heroText:'Des objets de caractère. Un design réfléchi. Des idées rendues réelles par la créativité et la technologie.',explore:'Explorer les collections',discover:'Découvrir notre univers',cats:'01 / EXPLORER LES CATÉGORIES',find:'Trouvez votre',find2:'univers créatif.',catText:'Découvrez des objets originaux, des outils utiles et des pièces techniques conçus pour prendre vie.',market:'02 / LA BOUTIQUE · IMPRESSION 3D',market1:'Des objets',market2:'à adopter.',marketText:'Des créations originales et des pièces sur commande. Choisissez la matière et la finition, puis envoyez votre demande.',finish:'FINITION',request:'Demander ce modèle',added:'Ajouté à la demande',selection:'VOTRE SÉLECTION',send:'Envoyer la demande',philosophy:'03 / NOTRE PHILOSOPHIE',m1:'Pas de production de masse.',m2:'Des créations qui ont du sens.',what:'04 / NOS SAVOIR-FAIRE',s1:'Impression 3D',s2:'Conception produit & CAO',s3:'Projets sur mesure',start:'05 / PARLONS DE VOTRE PROJET',have:'Une bonne',idea:'idée ?',get:'Nous contacter',back:'RETOUR EN HAUT'},
ar:{welcome:'مرحبا بكم · هذه تونس',origin:'استوديو إبداعي مستقل · تونس',nav1:'المجموعات',nav2:'المتجر',nav3:'عن الاستوديو',nav4:'الخدمات',nav5:'اتصل بنا',hero:'افسحوا مجالاً',hero2:'للإبداع.',heroText:'منتجات لها شخصية وتصميم مدروس وأفكار تتحول إلى واقع بالإبداع والتكنولوجيا.',explore:'اكتشف المجموعات',discover:'اكتشف عالمنا',cats:'01 / اكتشف الأقسام',find:'اكتشف عالم',find2:'إبداعك.',catText:'اكتشف منتجات مبتكرة وأدوات عملية وقطعاً تقنية نصممها لتصبح حقيقة.',market:'02 / المتجر · الطباعة ثلاثية الأبعاد',market1:'منتجات',market2:'لتختارها.',marketText:'تصاميم مبتكرة ومنتجات حسب الطلب. اختر المادة والتشطيب ثم أرسل طلبك.',finish:'التشطيب',request:'اطلب هذا التصميم',added:'أُضيف إلى الطلب',selection:'اختياراتك',send:'إرسال الطلب',philosophy:'03 / فلسفتنا',m1:'لسنا للإنتاج المكرر.',m2:'نصنع أشياء لها معنى.',what:'04 / ماذا نصنع؟',s1:'الطباعة ثلاثية الأبعاد',s2:'تصميم المنتجات وCAD',s3:'مشاريع خاصة',start:'05 / لنبدأ الحديث',have:'لديك',idea:'فكرة جميلة؟',get:'تواصل معنا',back:'العودة للأعلى'}
}


const productNames:Record<Language,string[]> = {
en:['Orbit candle holder','Pebble vase','Arched wall sculpture','Modular desk dock','Cable garden clips','Stackable mini tray','Halo headphone stand','Pocket tech case','Focus timer shell','Flexi desert gecko','Mini architecture kit','Balance bird','Console organizer set','Vent phone mount','Workshop key fob','Sensor enclosure kit','Precision knob set','Bracket & spacer pack','Your idea — small format','Your idea — medium format','Prototype print','Parametric planter file','Desk dock model pack','Enclosure design template'],
fr:['Bougeoir Orbit','Vase galet','Sculpture murale Arche','Support de bureau modulaire','Clips câbles Garden','Vide-poche empilable','Support casque Halo','Étui tech Pocket','Boîtier Focus Timer','Gecko articulé du désert','Kit architecture miniature','Oiseau équilibre','Organisateur de console','Support téléphone aérateur','Porte-clés atelier','Boîtier capteur','Jeu de boutons précis','Kit équerres & entretoises','Votre idée — petit format','Votre idée — format moyen','Impression prototype','Fichier jardinière paramétrique','Pack modèle support bureau','Modèle de boîtier CAO'],
ar:['حامل شموع Orbit','مزهرية Pebble','قطعة جدارية مقوسة','منظم مكتب متعدد','مشابك تنظيم الكابلات','صينية صغيرة متراكبة','حامل سماعات Halo','علبة تقنية Pocket','هيكل مؤقت Focus','وزغة صحراوية مرنة','مجموعة هندسة مصغرة','طائر التوازن','منظم كونسول السيارة','حامل هاتف للتهوية','ميدالية مفاتيح الورشة','علبة حماية حساس','مجموعة مقابض دقيقة','مجموعة حوامل وفواصل','فكرتك — حجم صغير','فكرتك — حجم متوسط','طباعة نموذج أولي','ملف أصيص بارامتري','ملفات منظم المكتب','قالب تصميم علبة تقنية']
}

const palettes = [['#d28b68','#f0d5c0','#8c4f3b'],['#b9a18a','#eee2d1','#806b59'],['#9b91a8','#e4dce8','#62586f'],['#8fa69b','#dce7db','#526d62'],['#d5ad65','#f3e3b9','#94713b'],['#7f8583','#d9ded9','#4d5552']]
function ProductArtwork({product}:{product:Product}) {
  const c=palettes[product.palette]
  const common={fill:c[0],stroke:c[2],strokeWidth:2.2,strokeLinejoin:'round' as const}
  return <svg viewBox="0 0 300 230" role="img" aria-label={product.name} className="product-illustration">
    <defs><linearGradient id={'g'+product.id} x1="0" y1="0" x2="1" y2="1"><stop stopColor={c[1]}/><stop offset="1" stopColor={c[0]}/></linearGradient><filter id={'s'+product.id} x="-30%" y="-30%" width="160%" height="170%"><feDropShadow dx="0" dy="12" stdDeviation="10" floodColor="#554536" floodOpacity=".18"/></filter></defs>
    <ellipse cx="150" cy="194" rx="82" ry="12" fill="#6b5542" opacity=".12"/>
    <g filter={'url(#s'+product.id+')'} strokeLinecap="round">
    {product.kind==='spiral'&&<><path d="M105 176 C76 139 103 81 147 66 C193 50 226 94 202 127 C185 151 148 145 145 120 C143 103 163 94 176 106" fill="none" stroke={c[0]} strokeWidth="24"/><path d="M105 176 C76 139 103 81 147 66 C193 50 226 94 202 127 C185 151 148 145 145 120 C143 103 163 94 176 106" fill="none" stroke={c[1]} strokeWidth="5"/></>}
    {product.kind==='vase'&&<><path d="M126 45 H174 L169 78 C170 94 202 116 197 159 Q192 190 150 190 Q108 190 103 159 C98 116 130 94 131 78Z" {...common} fill={'url(#g'+product.id+')'}/><ellipse cx="150" cy="46" rx="24" ry="7" fill={c[1]} stroke={c[2]} strokeWidth="2"/></>}
    {product.kind==='arch'&&<><path d="M75 184 V105 A75 75 0 0 1 225 105 V184 H195 V106 A45 45 0 0 0 105 106 V184Z" {...common}/><path d="M92 184 H208" stroke={c[2]} strokeWidth="5"/></>}
    {product.kind==='dock'&&<><path d="M62 160 L77 92 Q80 82 91 82 H209 Q220 82 223 94 L238 160 Q241 174 225 174 H75 Q59 174 62 160Z" {...common}/><path d="M118 84 L125 52 H175 L182 84" fill={c[1]} stroke={c[2]} strokeWidth="3"/><rect x="132" y="112" width="36" height="47" rx="6" fill={c[1]} stroke={c[2]} strokeWidth="2"/></>}
    {product.kind==='clips'&&Array.from({length:6},(_,i)=><g key={i} transform={'translate('+(65+(i%3)*85)+' '+(85+Math.floor(i/3)*62)+')'}><path d="M-18 8 Q-24 -17 0 -19 Q24 -17 18 8 L12 22 H-12Z" fill={c[0]} stroke={c[2]} strokeWidth="3"/><path d="M-9 4 Q-12 -8 0 -10 Q12 -8 9 4" fill="none" stroke={c[1]} strokeWidth="4"/></g>)}
    {product.kind==='tray'&&<><path d="M67 91 Q67 77 83 77 H217 Q233 77 233 91 L220 165 Q218 176 205 176 H95 Q82 176 80 165Z" {...common}/><path d="M91 98 H209 L201 155 H99Z" fill={c[1]} opacity=".75"/></>}
    {product.kind==='stand'&&<><path d="M126 174 L138 71 Q150 55 162 71 L174 174" fill="none" stroke={c[0]} strokeWidth="19"/><path d="M90 174 H210" stroke={c[2]} strokeWidth="9"/><path d="M108 68 Q150 43 192 68" fill="none" stroke={c[0]} strokeWidth="15"/></>}
    {product.kind==='case'&&<><rect x="80" y="65" width="140" height="105" rx="27" {...common}/><path d="M90 96 H210" stroke={c[1]} strokeWidth="5"/><circle cx="190" cy="80" r="4" fill={c[2]}/></>}
    {product.kind==='orb'&&<><circle cx="150" cy="116" r="66" fill={'url(#g'+product.id+')'} stroke={c[2]} strokeWidth="3"/><path d="M150 50 V182 M84 116 H216" stroke={c[1]} strokeWidth="3" opacity=".8"/><circle cx="150" cy="116" r="13" fill={c[2]}/></>}
    {product.kind==='gecko'&&<><path d="M75 128 Q105 74 160 100 Q194 113 222 87 Q210 139 173 148 Q128 167 93 143Z" {...common}/>{[0,1,2,3].map(i=><path key={i} d={'M'+(105+i*25)+' 139 l-17 24 m17 -24 l13 24'} stroke={c[2]} strokeWidth="7"/>)}<circle cx="180" cy="112" r="4" fill={c[1]}/></>}
    {product.kind==='blocks'&&<>{[[80,115],[130,80],[180,115],[105,155],[155,155]].map(([x,y],i)=><g key={i}><path d={'M'+x+' '+y+' l24 -13 24 13 -24 14Z'} fill={c[1]} stroke={c[2]} strokeWidth="2"/><path d={'M'+x+' '+y+' v28 l24 14 v-28Z'} fill={c[0]} stroke={c[2]} strokeWidth="2"/><path d={'M'+(x+24)+' '+(y+14)+' v28 l24 -14 v-28Z'} fill={c[2]} stroke={c[2]} strokeWidth="2"/></g>)}</>}
    {product.kind==='bird'&&<><path d="M75 137 Q102 73 164 95 Q195 107 211 137 Q171 159 127 155Z" {...common}/><path d="M202 117 L239 105 L214 137Z" fill={c[2]}/><path d="M125 150 L116 180 M151 151 L160 180" stroke={c[2]} strokeWidth="5"/><circle cx="181" cy="112" r="4" fill={c[2]}/></>}
    {product.kind==='organizer'&&<><rect x="60" y="90" width="180" height="83" rx="14" {...common}/>{[0,1,2,3].map(i=><rect key={i} x={73+i*42} y="101" width="32" height="60" rx="7" fill={c[1]} stroke={c[2]} strokeWidth="1.5"/>)}<path d="M72 82 H228" stroke={c[2]} strokeWidth="5"/></>}
    {product.kind==='mount'&&<><rect x="117" y="49" width="66" height="108" rx="12" {...common}/><path d="M150 157 V181 M111 181 H189" stroke={c[2]} strokeWidth="9"/><path d="M117 74 H183" stroke={c[1]} strokeWidth="4"/></>}
    {product.kind==='tag'&&<><path d="M90 73 H190 L218 115 L190 157 H90 Q76 157 76 143 V87 Q76 73 90 73Z" {...common}/><circle cx="100" cy="115" r="8" fill={c[1]} stroke={c[2]} strokeWidth="2"/><path d="M125 105 H183 M125 123 H170" stroke={c[1]} strokeWidth="6"/></>}
    {product.kind==='enclosure'&&<><path d="M78 84 L150 53 L222 84 V155 L150 186 L78 155Z" {...common}/><path d="M78 84 L150 116 L222 84 M150 116 V186" fill="none" stroke={c[2]} strokeWidth="3"/><circle cx="150" cy="116" r="9" fill={c[1]}/></>}
    {product.kind==='knobs'&&Array.from({length:4},(_,i)=><g key={i} transform={'translate('+(105+(i%2)*90)+' '+(88+Math.floor(i/2)*68)+')'}><path d="M-25 10 V-5 Q-25 -22 0 -22 Q25 -22 25 -5 V10 Q25 22 0 22 Q-25 22 -25 10Z" {...common}/><path d="M0 -14 V14" stroke={c[1]} strokeWidth="3"/></g>)}
    {product.kind==='bracket'&&<><path d="M90 65 H135 V135 H210 V180 H90Z" {...common}/><circle cx="112" cy="91" r="8" fill={c[1]}/><circle cx="184" cy="157" r="8" fill={c[1]}/></>}
    {product.kind.startsWith('custom')&&<><path d="M150 49 L214 86 V157 L150 194 L86 157 V86Z" fill="none" stroke={c[0]} strokeWidth="16"/><path d="M150 49 V194 M86 86 L214 157 M214 86 L86 157" stroke={c[2]} strokeWidth="3"/><circle cx="150" cy="121" r="17" fill={c[1]}/></>}
    </g></svg>
}
function App() {
  const [menu,setMenu] = useState(false)
  const [lang,setLang] = useState<Language>('en')
  type Theme = 'current' | 'minimalist' | 'abstract' | 'natural'
  const [theme,setTheme] = useState<Theme>(() => {
    try { const saved=localStorage.getItem('jasmin-creations-theme'); return saved==='minimalist'||saved==='abstract'||saved==='natural'||saved==='current'?saved:'current' } catch { return 'current' }
  })
  const chooseTheme=(next:Theme)=>{setTheme(next);try{localStorage.setItem('jasmin-creations-theme',next)}catch{}}
  const themeNames:Record<Language,Record<Theme,string>>={
    en:{current:'Current',minimalist:'Minimal',abstract:'Abstract',natural:'Natural'},
    fr:{current:'Actuel',minimalist:'Minimaliste',abstract:'Abstrait',natural:'Naturel'},
    ar:{current:'الحالي',minimalist:'بسيط',abstract:'تجريدي',natural:'طبيعي'}
  }
  const t=ui[lang]
  const rtl=lang==='ar'
  const localCategories=categories.map((c,i)=>({...c,title:({en:['Decoration Art','Home Tools','Lifestyle Gadgets','Toys','Automotive Parts','Technical Product Parts','Custom Printing','CAD Library'],fr:['Art décoratif','Accessoires maison','Gadgets & lifestyle','Jouets','Accessoires auto','Pièces techniques','Impression personnalisée','Bibliothèque CAO'],ar:['فن الديكور','أدوات منزلية','إكسسوارات ذكية','ألعاب','قطع وإكسسوارات السيارات','قطع تقنية','طباعة حسب الطلب','مكتبة CAD']} as Record<Language,string[]>)[lang][i],sub:({en:['Sculptural objects · Wall art · Statement pieces','Useful objects for everyday living','Clever accessories for work and life','Playful forms, figures and creative kits','Accessories, organizers and selected replacement parts','Functional components and engineering solutions','Bring your own file, sketch or idea to life','Digital models · Printable files · Design assets'],fr:['Objets sculpturaux · Art mural · Pièces fortes','Objets utiles au quotidien','Accessoires ingénieux pour le travail et la vie','Formes ludiques et kits créatifs','Accessoires et pièces de remplacement','Composants fonctionnels et solutions techniques','Donnez vie à votre fichier ou croquis','Modèles numériques et fichiers imprimables'],ar:['قطع فنية ومنحوتات وديكور جداري','أدوات عملية للاستعمال اليومي','إكسسوارات ذكية للعمل والحياة','ألعاب ومجسمات ومجموعات تركيب','إكسسوارات وقطع بديلة للسيارات','مكونات وظيفية وحلول هندسية','حوّل ملفك أو رسمك إلى منتج','نماذج رقمية وملفات قابلة للطباعة']} as Record<Language,string[]>)[lang][i]}))
  const [bag,setBag] = useState<string[]>([])
  const [active,setActive] = useState('Decoration Art')
  const [finish,setFinish] = useState<Record<number,string>>({})
  const [added,setAdded] = useState<number[]>([])
  const [quoteProduct,setQuoteProduct] = useState<number>(1)
  const [quoteQty,setQuoteQty] = useState<number>(1)
  const [quoteFinish,setQuoteFinish] = useState('Brut')
  const [customerOffer,setCustomerOffer] = useState('')
  const [quoteResult,setQuoteResult] = useState<{unit:number;total:number;minUnit:number;margin:number;productionCost:number;grossProfit:number;message:string;status:'none'|'accepted'|'counter'}|null>(null)
  const activeCategory = localCategories[categories.findIndex(c=>c.title===active)]
  const visibleProducts = useMemo(()=>products.filter(p=>p.category===active),[active])
  const priceFor=(p:Product)=>p.price+(finishes.find(f=>f.name===(finish[p.id]||'Brut'))?.extra||0)
  const selectCategory=(title:string)=>{setActive(title);document.getElementById('marketplace')?.scrollIntoView({behavior:'smooth',block:'start'})}
  const requestOrder=(p:Product)=>{setQuoteProduct(p.id);setQuoteFinish(finish[p.id]||'Brut');document.getElementById('smart-quote')?.scrollIntoView({behavior:'smooth',block:'center'})}
  const runSmartQuote=()=>{
    const p=products.find(x=>x.id===quoteProduct)!;
    const qty=Math.max(1,Math.min(500,Math.floor(Number(quoteQty)||1)));
    const finishCost=quoteFinish==='Final'?7:quoteFinish==='Semi-lisse'?3:0;
    // Provisional internal production profile. Values are editable in source until a protected admin settings panel is connected.
    const materialRate=p.material.includes('TPU')?70:p.material.includes('ABS')?60:p.material.includes('PETG')?55:45; // DT/kg
    const estimatedGrams=Math.max(18,Math.round(p.price*1.4));
    const estimatedPrintHours=Math.max(0.7,Number((p.price/18).toFixed(2)));
    const plasticCost=estimatedGrams/1000*materialRate;
    const electricityCost=0.12*estimatedPrintHours*0.32; // 120 W average, 0.32 DT/kWh
    const printerAmortization=estimatedPrintHours*0.65; // DT per print hour
    const printHandlingLabour=2.0; // labour allowance per piece: preparation, printer handling and quality control
    const finishingLabour=quoteFinish==='Final'?4:quoteFinish==='Semi-lisse'?2:0.5; // labour allowance by finish
    const designLabour=3/qty; // design/preparation allowance distributed across the batch
    const projectOverhead=1.5; // packaging, maintenance and operating overhead per piece
    const setupCost=1.5/qty; // order setup, distributed across the batch
    // ALL labour is a production cost, including the owner's time today or an employee's wage in future.
    const unitCost=plasticCost+electricityCost+printerAmortization+finishCost+printHandlingLabour+finishingLabour+designLabour+projectOverhead+setupCost;
    const margin=Math.max(70,75-Math.floor(qty/3));
    const minUnit=unitCost/(1-margin/100); // 75% gross margin means costs are 25% of the final selling price
    const suggested=Math.ceil(minUnit*100)/100;
    const offer=Number(customerOffer);
    const validOffer=customerOffer.trim()!==''&&Number.isFinite(offer)&&offer>0;
    const accepted=validOffer&&offer>=minUnit;
    const unit=accepted?offer:suggested;
    const message=accepted
      ? ({en:'That works! Your proposed price is within our quantity-based offer range. Let’s confirm the details.',fr:'Votre proposition est acceptable ! Elle respecte notre marge selon la quantité. Confirmons les détails.',ar:'عرضك مناسب! السعر المقترح داخل حدود التخفيض حسب الكمية. خلّينا نثبتوا التفاصيل.'}[lang])
      : validOffer
      ? ({en:'You are close. I can offer the best price shown below for this quantity and finish. Adding 3 more pieces may unlock another 1% margin adjustment.',fr:'Vous êtes proche. Voici notre meilleure offre pour cette quantité et cette finition. 3 pièces supplémentaires peuvent débloquer 1 point de marge en plus.',ar:'قريب برشا! هذا أفضل سعر نجموا نقدموه للكمية والتشطيب هاذم. إضافة 3 قطع أخرى تنجم تنقصلك نقطة مئوية إضافية.'}[lang])
      : ({en:'A fair price, calculated for your quantity and selected finish. Increase the quantity to unlock better batch pricing.',fr:'Un prix juste, calculé selon la quantité et la finition choisies. Augmentez la quantité pour profiter du tarif dégressif.',ar:'سعر محسوب حسب الكمية والتشطيب. زيد في الكمية باش تتحصل على سعر أفضل للدفعة.'}[lang]);
    const grossProfit=Math.max(0,(unit-unitCost)*qty);
    setQuoteResult({unit,total:unit*qty,minUnit:Math.ceil(minUnit*100)/100,margin,productionCost:unitCost*qty,grossProfit,message,status:accepted?'accepted':validOffer?'counter':'none'});
  }
  const addQuoteToEnquiry=()=>{
    const p=products.find(x=>x.id===quoteProduct)!;
    if(!quoteResult)return;
    const line=p.name+' | Qty: '+quoteQty+' | Finish: '+quoteFinish+' | Unit: '+quoteResult.unit.toFixed(2)+' DT | Total: '+quoteResult.total.toFixed(2)+' DT';
    setBag(old=>old.includes(line)?old:[...old,line]);
    setAdded(old=>old.includes(p.id)?old:[...old,p.id]);
  }
  const orderText=encodeURIComponent('Hello Jasmin Creations, I would like to enquire about:\\n'+bag.map(line=>'- '+line).join('\\n'))
  return <main dir={rtl?'rtl':'ltr'} className={['site-root','theme-'+theme,rtl?'site-ar':''].filter(Boolean).join(' ')}>
    <div className="welcome-bar"><div className="welcome-left"><svg className="tn-flag" viewBox="0 0 60 40" role="img" aria-label="Flag of Tunisia"><rect width="60" height="40" rx="3" fill="#e70013"/><circle cx="30" cy="20" r="12" fill="white"/><circle cx="33" cy="20" r="7" fill="#e70013"/><path d="M34 13.5 L35.8 18.2 40.8 18.2 36.8 21.1 38.3 25.8 34 22.9 29.8 25.8 31.3 21.1 27.3 18.2 32.3 18.2Z" fill="white"/></svg><span>{t.welcome}</span></div><div className="welcome-controls"><div className="theme-switch" role="group" aria-label={lang==='ar'?'اختيار المظهر':lang==='fr'?'Choisir le thème':'Choose visual theme'}>{(['current','minimalist','abstract','natural'] as Theme[]).map(value=><button key={value} type="button" onClick={()=>chooseTheme(value)} className={theme===value?'active':''} aria-pressed={theme===value} title={themeNames[lang][value]}>{themeNames[lang][value]}</button>)}</div><div className="language-switch">{(['en','fr','ar'] as Language[]).map(l=><button key={l} onClick={()=>setLang(l)} className={lang===l?'active':''}>{l==='en'?'EN':l==='fr'?'FR':'عربي'}</button>)}</div></div></div><div className="announcement"><span>{t.origin}</span><span>ART / DESIGN / ENGINEERING</span></div>
    <header className="nav wrap">
      <a className="brand" href="#top" aria-label="Jasmin Creations home"><img src="/jasmin-creations-logo.svg" alt="Jasmin Creations — Imagine, Design, Create" /></a>
      <nav className={menu?'open':''}><a onClick={()=>setMenu(false)} href="#categories">{t.nav1}</a><a onClick={()=>setMenu(false)} href="#marketplace">{t.nav2}</a><a onClick={()=>setMenu(false)} href="#studio">{t.nav3}</a><a onClick={()=>setMenu(false)} href="#services">{t.nav4}</a><a onClick={()=>setMenu(false)} href="#contact">{t.nav5}</a></nav>
      <button className="bag" onClick={()=>document.getElementById('contact')?.scrollIntoView({behavior:'smooth'})}><ShoppingBag size={16}/><span>Enquiry ({bag.length})</span></button>
      <button className="mobile-menu" aria-label="Toggle menu" onClick={()=>setMenu(!menu)}>{menu?<X/>:<Menu/>}</button>
    </header>
    <section className="hero wrap" id="top">
      <div className="hero-copy">
        <div className="eyebrow"><i/> IDEAS MADE TANGIBLE</div>
        <h1>{t.hero}<br/><em>{t.hero2}</em></h1>
        <p className="hero-text">Objects with character. Thoughtful design. Made real through creativity and technology.</p>
        <div className="hero-actions"><a className="button dark" href="#categories">{t.explore} <ArrowUpRight size={16}/></a><a className="text-link" href="#studio">{t.discover} <ArrowDownRight size={15}/></a></div>
        <div className="hero-index"><span>01 — 08</span><span>DESIGNED TO BE DIFFERENT</span></div>
      </div>
      <div className="hero-art" aria-label="Abstract sculptural artwork">
        <div className="art-orbit orbit-one"/><div className="art-orbit orbit-two"/>
        <div className="art-disc"/><div className="art-ribbon ribbon-one"/><div className="art-ribbon ribbon-two"/>
        <div className="art-stone"/><div className="art-dot"/><div className="jasmine-seal" aria-label="Jasmine flower emblem"><svg viewBox="0 0 100 100"><g fill="#fff8ec" stroke="#a66a4f" strokeWidth="1.5"><ellipse cx="50" cy="27" rx="12" ry="23"/><ellipse cx="72" cy="43" rx="12" ry="23" transform="rotate(72 72 43)"/><ellipse cx="64" cy="69" rx="12" ry="23" transform="rotate(144 64 69)"/><ellipse cx="36" cy="69" rx="12" ry="23" transform="rotate(216 36 69)"/><ellipse cx="28" cy="43" rx="12" ry="23" transform="rotate(288 28 43)"/></g><circle cx="50" cy="50" r="9" fill="#d4a44c"/></svg><span>JASMIN · TUNISIA</span></div>
        <span className="art-label label-a">FORM STUDY / 001</span><span className="art-label label-b">FIG. A — 2026</span>
        <div className="art-stamp">JC<br/><span>STUDIO</span></div>
      </div>
      <div className="hero-side-note">A LITTLE BIT OF ART<br/>A LOT OF POSSIBILITY ↗</div>
    </section>
    <div className="ticker"><div>CREATE WITH PURPOSE <b>✳</b> THINK IN FORM <b>✳</b> MAKE IT REAL <b>✳</b> CREATE WITH PURPOSE <b>✳</b> THINK IN FORM <b>✳</b> MAKE IT REAL <b>✳</b></div></div>
    <section className="section wrap collections" id="categories">
      <div className="section-head"><div><div className="eyebrow">01 / EXPLORE THE CATEGORIES</div><h2>{t.find}<br/><em>{t.find2}</em></h2></div><p>{t.catText}</p></div>
      <div className="category-grid">{localCategories.map((c,i)=><motion.button type="button" key={c.title} className={'category-card '+c.tone} onClick={()=>selectCategory(categories[i].title)} initial={{opacity:0,y:18}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{delay:i*.045}}>
        <span className="category-no">{c.number} / {t.collection}</span><span className="category-mark">{c.mark}</span><c.icon className="category-icon" size={24} strokeWidth={1.35}/>
        <span className="category-copy"><strong>{c.title}</strong><small>{c.sub}</small></span><span className="category-arrow"><ArrowUpRight size={18}/></span>
      </motion.button>)}</div>
    </section>
    <section className="marketplace-section" id="marketplace"><div className="wrap">
      <div className="section-head market-head"><div><div className="eyebrow">02 / THE MARKETPLACE · 3D MADE</div><h2>{t.market1}<br/><em>{t.market2}</em></h2></div><p>Concept designs and made-to-order pieces. Choose your material and finish, then send us an enquiry.</p></div>
      <div className="market-toolbar"><div className="market-label"><span className="market-live"/><span>CURATED COLLECTION</span><small>{visibleProducts.length} DESIGNS</small></div><div className="market-categories">{localCategories.map((c,i)=><button key={c.title} className={active===categories[i].title?"selected":""} onClick={()=>setActive(categories[i].title)}>{c.title}</button>)}</div></div>
      <div className="market-title-row"><div><span className="eyebrow">COLLECTION / {activeCategory.number}</span><h3>{activeCategory.title}</h3></div><span className="market-count">0{visibleProducts.length} {t.objects}</span></div>
      <div className="market-grid">{visibleProducts.map((p,i)=><motion.article className="market-card" key={p.id} initial={{opacity:0,y:16}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{delay:i*.07}}>
        <div className={'market-art tone-'+p.palette}><span className="product-index">JC / {String(p.id).padStart(3,'0')}</span><span className="product-badge">{p.category==='CAD Library'?'DIGITAL FILE':p.category==='Custom Printing'?'MADE TO ORDER':'3D PRINTED'}</span><ProductArtwork product={p}/><span className="art-caption">JASMIN OBJECT STUDY</span></div>
        <div className="market-card-body"><div className="market-product-heading"><div><h4>{productNames[lang][p.id-1]}</h4><p>{p.subtitle}</p></div><strong>{priceFor(p)} <small>DT</small></strong></div>
          <div className="product-spec"><span><i className="spec-dot material-dot"/> {p.material}</span><span>EST. FROM</span></div>
          <div className="finish-row"><span className="finish-label">{t.finish}</span><div className="finish-options">{finishes.map(f=><button key={f.name} title={f.desc} aria-label={p.name+' finish '+f.name} className={(finish[p.id]||'Brut')===f.name?'active':''} onClick={()=>setFinish(old=>({...old,[p.id]:f.name}))}><i className={'finish-dot '+f.name.toLowerCase()}/>{f.name}</button>)}</div></div>
          <button className={'market-add '+(added.includes(p.id)?'is-added':'')} onClick={()=>requestOrder(p)}>{added.includes(p.id)?<><Check size={14}/> Added to enquiry</>:<>Request this design <ArrowUpRight size={15}/></>}</button>
        </div>
      </motion.article>)}</div>
      <section className="smart-quote" id="smart-quote">
        <div className="quote-intro"><span className="eyebrow">SMART QUOTE / LIVE NEGOTIATION</span><h3>{lang==='ar'?'سعّر طلبك وتفاوض معنا':lang==='fr'?'Votre devis, votre quantité.':'Build your quote.'}<br/><em>{lang==='ar'?'السعر يتحسّب بذكاء.':lang==='fr'?'Un prix juste, calculé intelligemment.':'A smarter way to price.'}</em></h3><p>{lang==='ar'?'اختار المنتج والكمية والتشطيب، واقترح السعر اللي يناسبك. المحرك يحسب أفضل عرض ممكن حسب الكمية.':lang==='fr'?'Choisissez un produit, une quantité et une finition. Proposez votre prix : notre moteur calcule la meilleure offre possible.':'Choose a product, quantity and finish. Make an offer — our quote engine calculates the best available price.'}</p></div>
        <div className="quote-controls">
          <label>{lang==='ar'?'المنتج':lang==='fr'?'Produit':'Product'}<select value={quoteProduct} onChange={e=>{setQuoteProduct(Number(e.target.value));setQuoteResult(null)}}>{products.filter(p=>p.category!=='CAD Library').map(p=><option key={p.id} value={p.id}>{productNames[lang][p.id-1]}</option>)}</select></label>
          <label>{lang==='ar'?'الكمية':lang==='fr'?'Quantité':'Quantity'}<input type="number" min="1" max="500" value={quoteQty} onChange={e=>{setQuoteQty(Math.max(1,Number(e.target.value)));setQuoteResult(null)}}/></label>
          <label>{lang==='ar'?'التشطيب':lang==='fr'?'Finition':'Finish'}<select value={quoteFinish} onChange={e=>{setQuoteFinish(e.target.value);setQuoteResult(null)}}><option>Brut</option><option>Semi-lisse</option><option>Final</option></select></label>
          <label>{lang==='ar'?'السعر المقترح للقطعة (اختياري)':lang==='fr'?'Votre prix par pièce (facultatif)':'Your offer per piece (optional)'}<input type="number" min="0" step="0.5" placeholder="e.g. 25 DT" value={customerOffer} onChange={e=>{setCustomerOffer(e.target.value);setQuoteResult(null)}}/></label>
          <button className="button dark quote-submit" onClick={runSmartQuote}>{lang==='ar'?'احسب وتفاوض':lang==='fr'?'Calculer & négocier':'Calculate & negotiate'} <ArrowUpRight size={16}/></button>
        </div>
        {quoteResult&&<div className="quote-result" aria-live="polite"><div className="quote-result-top"><span className="eyebrow">{lang==='ar'?'عرضك المقترح':'YOUR SMART OFFER'}</span><span className={'quote-status '+quoteResult.status}>{quoteResult.status==='accepted'?(lang==='ar'?'تم قبول عرضك':lang==='fr'?'Offre acceptée':'Offer accepted'):quoteResult.status==='counter'?(lang==='ar'?'عرض مقابل':lang==='fr'?'Contre-proposition':'Counter offer'):(lang==='ar'?'عرض تقديري':lang==='fr'?'Estimation':'Estimate')}</span></div><div className="quote-numbers"><div><small>{lang==='ar'?'سعر القطعة':'UNIT PRICE'}</small><strong>{quoteResult.unit.toFixed(2)} <i>DT</i></strong></div><div><small>{lang==='ar'?'المجموع':'ORDER TOTAL'}</small><strong>{quoteResult.total.toFixed(2)} <i>DT</i></strong></div><div><small>{lang==='ar'?'الكمية':'QUANTITY'}</small><strong>{quoteQty}</strong></div></div><p>{quoteResult.message}</p><button className="button dark" onClick={addQuoteToEnquiry}>{lang==='ar'?'أضف الطلب':lang==='fr'?'Ajouter à la demande':'Add to enquiry'} <ArrowUpRight size={16}/></button></div>}
        <p className="quote-footnote">{lang==='ar'?'السعر تقديري ويخضع لتأكيد التصميم والمواد ووقت الطباعة. تفاصيل الكلفة لا تظهر في العرض، ويلزم مراجعة الإعدادات قبل اعتمادها نهائياً.':lang==='fr'?'Prix indicatif, sous réserve de validation du modèle, des matériaux et du temps d’impression. Le détail du calcul n’apparaît pas dans le devis client ; cette version doit être validée avant la mise en production.':'Indicative quote, subject to design, material and print-time confirmation. The quote view omits the cost breakdown; validate these prototype settings before production use.'}</p>
      </section>
      <div className="market-disclaimer">* Indicative concept pricing in TND. Final quote depends on dimensions, material, quantity and finishing. Product visuals are design proposals.</div>
      {bag.length>0&&<div className="enquiry-strip"><div><span className="eyebrow">YOUR SELECTION</span><strong>{bag.length} design{bag.length>1?'s':''} added to your enquiry</strong></div><a className="button dark" href={'mailto:hello@jasmincreations.tn?subject=Jasmin%20Creations%20product%20enquiry&body='+orderText}>{t.send} <ArrowUpRight size={16}/></a></div>}
    </div></section>
    <section className="manifesto" id="studio"><div className="wrap manifesto-inner">
      <div className="eyebrow light">03 / OUR PHILOSOPHY</div><h2>{t.m1}<br/> <em>{t.m2}</em></h2>
      <div className="manifesto-bottom"><p>We believe the best objects live somewhere between imagination and engineering. We bring together digital craft, material curiosity and a human touch to make things worth keeping.</p><div className="manifesto-mark">J<span>✳</span>C</div></div>
    </div></section>
    <section className="section wrap services" id="services">
      <div className="section-head"><div><div className="eyebrow">04 / WHAT WE CAN MAKE</div><h2>Ideas welcome.<br/><em>Challenges too.</em></h2></div><p>Have a sketch, a problem to solve or a product in mind? Let's give it a shape.</p></div>
      <div className="service-list">
        <div className="service"><span className="service-no">01</span><Box size={25} strokeWidth={1.3}/><div><h3>{t.s1}</h3><p>From a first prototype to a finished object. Functional parts, small batches and made-to-order creations.</p></div><ArrowUpRight className="service-arrow"/></div>
        <div className="service"><span className="service-no">02</span><Ruler size={25} strokeWidth={1.3}/><div><h3>{t.s2}</h3><p>CAD modeling, mechanical design and design-for-manufacturing, shaped around your idea and constraints.</p></div><ArrowUpRight className="service-arrow"/></div>
        <div className="service"><span className="service-no">03</span><Layers3 size={25} strokeWidth={1.3}/><div><h3>{t.s3}</h3><p>A personal object, a replacement part or a bold concept. We turn references and sketches into real things.</p></div><ArrowUpRight className="service-arrow"/></div>
      </div>
    </section>
    <section className="contact" id="contact"><div className="wrap contact-inner"><div className="eyebrow light">05 / START A CONVERSATION</div><h2>{t.have}<br/><em>{t.idea}</em></h2><p>Tell us what you're imagining. The first step is a simple hello.</p><a className="button cream" href="mailto:hello@jasmincreations.tn?subject=Hello%20Jasmin%20Creations">{t.get} <ArrowUpRight size={16}/></a><span className="contact-orbit"/></div></section>
    <footer className="footer wrap"><a className="brand" href="#top" aria-label="Jasmin Creations home"><img src="/jasmin-creations-logo.svg" alt="Jasmin Creations — Imagine, Design, Create" /></a><span>© 2026 JASMIN CREATIONS</span><span>MADE WITH CURIOSITY · TUNISIA</span><a href="#top">{t.back}</a></footer>
  </main>
}
export default App
