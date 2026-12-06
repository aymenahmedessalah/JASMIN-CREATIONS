import { useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowDownRight, ArrowUpRight, Menu, X, ShoppingBag, Box, Ruler, Layers3, Palette, House, Sparkles, ToyBrick, CarFront, Wrench, Printer, LibraryBig } from 'lucide-react'

const categories = [
  { title:'Decoration Art', sub:'Sculptural objects · Wall art · Statement pieces', icon:Palette, number:'01', tone:'clay', mark:'✳' },
  { title:'Home Tools', sub:'Useful objects for everyday living', icon:House, number:'02', tone:'sand', mark:'⌂' },
  { title:'Lifestyle Gadgets', sub:'Clever accessories for work and life', icon:Sparkles, number:'03', tone:'lilac', mark:'✧' },
  { title:'Toys', sub:'Playful forms, figures and creative kits', icon:ToyBrick, number:'04', tone:'mint', mark:'◎' },
  { title:'Automotive Parts', sub:'Accessories, organizers and selected replacement parts', icon:CarFront, number:'05', tone:'blue', mark:'↗' },
  { title:'Technical Product Parts', sub:'Functional components and engineering solutions', icon:Wrench, number:'06', tone:'graphite', mark:'⌘' },
  { title:'Custom Printing', sub:'Bring your own file, sketch or idea to life', icon:Printer, number:'07', tone:'rose', mark:'+' },
]
function App() {
  const [menu,setMenu] = useState(false)
  const [bag,setBag] = useState(0)
  const [active,setActive] = useState('Decoration Art')
  const [requested,setRequested] = useState(false)
  const choose = (title:string) => { setActive(title); setRequested(false); document.getElementById('category-detail')?.scrollIntoView({behavior:'smooth',block:'center'}) }
  const activeCategory = categories.find(c=>c.title===active)!
  return <main>
    <div className="announcement"><span>INDEPENDENT CREATIVE STUDIO · TUNISIA</span><span>ART / DESIGN / ENGINEERING</span></div>
    <header className="nav wrap">
      <a className="brand" href="#top" aria-label="Jasmin Creations home"><img src="/jasmin-creations-logo.svg" alt="Jasmin Creations — Imagine, Design, Create" /></a>
      <nav className={menu?'open':''}><a onClick={()=>setMenu(false)} href="#categories">Collections</a><a onClick={()=>setMenu(false)} href="#studio">The studio</a><a onClick={()=>setMenu(false)} href="#services">Services</a><a onClick={()=>setMenu(false)} href="#cad-library">CAD Library</a><a onClick={()=>setMenu(false)} href="#contact">Contact</a></nav>
      <button className="bag" onClick={()=>document.getElementById('contact')?.scrollIntoView({behavior:'smooth'})}><ShoppingBag size={16}/><span>Enquiry ({bag})</span></button>
      <button className="mobile-menu" aria-label="Toggle menu" onClick={()=>setMenu(!menu)}>{menu?<X/>:<Menu/>}</button>
    </header>
    <section className="hero wrap" id="top">
      <div className="hero-copy">
        <div className="eyebrow"><i/> IDEAS MADE TANGIBLE</div>
        <h1>Make room<br/>for <em>wonder.</em></h1>
        <p className="hero-text">Objects with character. Thoughtful design. Made real through creativity and technology.</p>
        <div className="hero-actions"><a className="button dark" href="#categories">Explore collections <ArrowUpRight size={16}/></a><a className="text-link" href="#studio">Discover our world <ArrowDownRight size={15}/></a></div>
        <div className="hero-index"><span>01 — 07</span><span>DESIGNED TO BE DIFFERENT</span></div>
      </div>
      <div className="hero-art" aria-label="Abstract sculptural artwork">
        <div className="art-orbit orbit-one"/><div className="art-orbit orbit-two"/>
        <div className="art-disc"/><div className="art-ribbon ribbon-one"/><div className="art-ribbon ribbon-two"/>
        <div className="art-stone"/><div className="art-dot"/>
        <span className="art-label label-a">FORM STUDY / 001</span><span className="art-label label-b">FIG. A — 2026</span>
        <div className="art-stamp">JC<br/><span>STUDIO</span></div>
      </div>
      <div className="hero-side-note">A LITTLE BIT OF ART<br/>A LOT OF POSSIBILITY ↗</div>
    </section>
    <div className="ticker"><div>CREATE WITH PURPOSE <b>✳</b> THINK IN FORM <b>✳</b> MAKE IT REAL <b>✳</b> CREATE WITH PURPOSE <b>✳</b> THINK IN FORM <b>✳</b> MAKE IT REAL <b>✳</b></div></div>
    <section className="section wrap collections" id="categories">
      <div className="section-head"><div><div className="eyebrow">01 / EXPLORE THE CATEGORIES</div><h2>Find your kind<br/><em>of creation.</em></h2></div><p>From expressive decor to practical components, explore what we make — or start with an idea of your own.</p></div>
      <div className="category-grid">{categories.map((c,i)=><motion.button type="button" key={c.title} className={'category-card '+c.tone} onClick={()=>choose(c.title)} initial={{opacity:0,y:18}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{delay:i*.045}}>
        <span className="category-no">{c.number} / COLLECTION</span><span className="category-mark">{c.mark}</span><c.icon className="category-icon" size={24} strokeWidth={1.35}/>
        <span className="category-copy"><strong>{c.title}</strong><small>{c.sub}</small></span><span className="category-arrow"><ArrowUpRight size={18}/></span>
      </motion.button>)}</div>
      <div className="category-detail" id="category-detail">
        <div><div className="eyebrow">SELECTED COLLECTION / {activeCategory.number}</div><h3>{activeCategory.title}</h3><p>{activeCategory.sub}. We are preparing this collection. If you have a specific request, tell us what you need and we can discuss the design, material and print options.</p></div>
        <a className="button dark" href={`mailto:hello@jasmincreations.tn?subject=${encodeURIComponent('Jasmin Creations — '+activeCategory.title)}`}>Enquire about this category <ArrowUpRight size={16}/></a>
      </div>
    </section>
    <section className="cad-section" id="cad-library"><div className="wrap cad-inner"><div className="cad-symbol"><LibraryBig size={42} strokeWidth={1}/><span>JC / LIBRARY</span></div><div className="cad-copy"><div className="eyebrow light">08 / DIGITAL WORKSHOP</div><h2>CAD <em>Library.</em></h2><p>A growing library of digital models, technical files and printable designs. Browse, discover and bring digital creations into the real world.</p><span className="cad-status">LIBRARY COMING SOON</span></div><a className="button cream" href="mailto:hello@jasmincreations.tn?subject=CAD%20Library%20access">Ask about the library <ArrowUpRight size={16}/></a></div></section>
    <section className="manifesto" id="studio"><div className="wrap manifesto-inner">
      <div className="eyebrow light">02 / OUR PHILOSOPHY</div><h2>Not mass produced.<br/> <em>Meaningfully made.</em></h2>
      <div className="manifesto-bottom"><p>We believe the best objects live somewhere between imagination and engineering. We bring together digital craft, material curiosity and a human touch to make things worth keeping.</p><div className="manifesto-mark">J<span>✳</span>C</div></div>
    </div></section>
    <section className="section wrap services" id="services">
      <div className="section-head"><div><div className="eyebrow">03 / WHAT WE CAN MAKE</div><h2>Ideas welcome.<br/><em>Challenges too.</em></h2></div><p>Have a sketch, a problem to solve or a product in mind? Let's give it a shape.</p></div>
      <div className="service-list">
        <div className="service"><span className="service-no">01</span><Box size={25} strokeWidth={1.3}/><div><h3>3D printing</h3><p>From a first prototype to a finished object. Functional parts, small batches and made-to-order creations.</p></div><ArrowUpRight className="service-arrow"/></div>
        <div className="service"><span className="service-no">02</span><Ruler size={25} strokeWidth={1.3}/><div><h3>Product design & CAD</h3><p>CAD modeling, mechanical design and design-for-manufacturing, shaped around your idea and constraints.</p></div><ArrowUpRight className="service-arrow"/></div>
        <div className="service"><span className="service-no">03</span><Layers3 size={25} strokeWidth={1.3}/><div><h3>Custom projects</h3><p>A personal object, a replacement part or a bold concept. We turn references and sketches into real things.</p></div><ArrowUpRight className="service-arrow"/></div>
      </div>
    </section>
    <section className="contact" id="contact"><div className="wrap contact-inner"><div className="eyebrow light">04 / START A CONVERSATION</div><h2>Have a good<br/><em>idea?</em></h2><p>Tell us what you're imagining. The first step is a simple hello.</p><a className="button cream" href="mailto:hello@jasmincreations.tn?subject=Hello%20Jasmin%20Creations">Get in touch <ArrowUpRight size={16}/></a><span className="contact-orbit"/></div></section>
    <footer className="footer wrap"><a className="brand" href="#top" aria-label="Jasmin Creations home"><img src="/jasmin-creations-logo.svg" alt="Jasmin Creations — Imagine, Design, Create" /></a><span>© 2026 JASMIN CREATIONS</span><span>MADE WITH CURIOSITY · TUNISIA</span><a href="#top">BACK TO TOP ↑</a></footer>
  </main>
}
export default App