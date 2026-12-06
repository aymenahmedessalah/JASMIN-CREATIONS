import { useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowDownRight, ArrowUpRight, Menu, X, ShoppingBag, Sparkles, Box, Ruler, Layers3 } from 'lucide-react'

type Product = { id:number; name:string; category:string; price:string; note:string; shape:string }
const products: Product[] = [
  { id:1, name:'Sculpt No. 01', category:'Objects', price:'From 35 DT', note:'Sculptural desk object', shape:'orb' },
  { id:2, name:'Arc Planter', category:'Home', price:'From 48 DT', note:'Contemporary planter', shape:'arch' },
  { id:3, name:'Fold Lamp', category:'Lighting', price:'From 95 DT', note:'Ambient light study', shape:'fold' },
  { id:4, name:'Pebble Tray', category:'Home', price:'From 28 DT', note:'Everyday catch-all', shape:'pebble' },
]
const categories = ['All','Objects','Home','Lighting']
const services = [
  { n:'01', icon:Box, title:'3D printing', desc:'From a first prototype to a finished object. Functional parts, small batches and made-to-order creations.' },
  { n:'02', icon:Ruler, title:'Product design', desc:'CAD modeling, mechanical design and design-for-manufacturing, shaped around your idea and constraints.' },
  { n:'03', icon:Layers3, title:'Custom projects', desc:'A personal object, a replacement part or a bold concept. We turn references and sketches into real things.' },
]
function App() {
  const [filter,setFilter] = useState('All')
  const [bag,setBag] = useState(0)
  const [menu,setMenu] = useState(false)
  const shown = useMemo(()=>filter==='All'?products:products.filter(p=>p.category===filter),[filter])
  return <main>
    <div className="announcement"><span>INDEPENDENT CREATIVE STUDIO · TUNISIA</span><span>ART / DESIGN / ENGINEERING</span></div>
    <header className="nav wrap">
      <a className="brand" href="#top">JASMIN<span>®</span><small>CREATIONS</small></a>
      <nav className={menu?'open':''}><a onClick={()=>setMenu(false)} href="#objects">Objects</a><a onClick={()=>setMenu(false)} href="#studio">The studio</a><a onClick={()=>setMenu(false)} href="#services">Services</a><a onClick={()=>setMenu(false)} href="#contact">Contact</a></nav>
      <button className="bag" onClick={()=>document.getElementById('objects')?.scrollIntoView({behavior:'smooth'})}><ShoppingBag size={16}/><span>Bag ({bag})</span></button>
      <button className="mobile-menu" aria-label="Toggle menu" onClick={()=>setMenu(!menu)}>{menu?<X/>:<Menu/>}</button>
    </header>
    <section className="hero wrap" id="top">
      <div className="hero-copy">
        <div className="eyebrow"><i/> IDEAS MADE TANGIBLE</div>
        <h1>Make room<br/>for <em>wonder.</em></h1>
        <p className="hero-text">Objects with character. Thoughtful design. Made real through creativity and technology.</p>
        <div className="hero-actions"><a className="button dark" href="#objects">Explore creations <ArrowUpRight size={16}/></a><a className="text-link" href="#studio">Discover our world <ArrowDownRight size={15}/></a></div>
        <div className="hero-index"><span>01 — 04</span><span>DESIGNED TO BE DIFFERENT</span></div>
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
    <section className="section wrap" id="objects">
      <div className="section-head"><div><div className="eyebrow">01 / THE COLLECTION</div><h2>Small things.<br/><em>Big feelings.</em></h2></div><p>Curious forms for everyday spaces. Each piece begins as an idea and takes shape layer by layer.</p></div>
      <div className="filters">{categories.map(c=><button key={c} className={filter===c?'active':''} onClick={()=>setFilter(c)}>{c}</button>)}</div>
      <div className="product-grid">{shown.map((p,i)=><motion.article layout key={p.id} className="product" initial={{opacity:0,y:18}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{delay:i*.06}}>
        <div className={'product-art '+p.shape}><span className="product-number">JC — 00{p.id}</span><span className="product-plus">✳</span><div className="shape-core"/></div>
        <div className="product-info"><div><h3>{p.name}</h3><p>{p.note}</p></div><strong>{p.price}</strong></div>
        <button className="add" onClick={()=>setBag(b=>b+1)}>Add to interest list <ArrowUpRight size={14}/></button>
      </motion.article>)}</div>
      <p className="catalog-note">Collection preview · Prices and availability are indicative and will be confirmed before launch.</p>
    </section>
    <section className="manifesto" id="studio"><div className="wrap manifesto-inner">
      <div className="eyebrow light">02 / OUR PHILOSOPHY</div><h2>Not mass produced.<br/> <em>Meaningfully made.</em></h2>
      <div className="manifesto-bottom"><p>We believe the best objects live somewhere between imagination and engineering. We bring together digital craft, material curiosity and a human touch to make things worth keeping.</p><div className="manifesto-mark">J<span>✳</span>C</div></div>
    </div></section>
    <section className="section wrap services" id="services">
      <div className="section-head"><div><div className="eyebrow">03 / WHAT WE CAN MAKE</div><h2>Ideas welcome.<br/><em>Challenges too.</em></h2></div><p>Have a sketch, a problem to solve or a product in mind? Let's give it a shape.</p></div>
      <div className="service-list">{services.map(s=><div className="service" key={s.n}><span className="service-no">{s.n}</span><s.icon size={25} strokeWidth={1.3}/><div><h3>{s.title}</h3><p>{s.desc}</p></div><ArrowUpRight className="service-arrow"/></div>)}</div>
    </section>
    <section className="contact" id="contact"><div className="wrap contact-inner"><div className="eyebrow light">04 / START A CONVERSATION</div><h2>Have a good<br/><em>idea?</em></h2><p>Tell us what you're imagining. The first step is a simple hello.</p><a className="button cream" href="mailto:hello@jasmincreations.tn?subject=Hello%20Jasmin%20Creations">Get in touch <ArrowUpRight size={16}/></a><span className="contact-orbit"/></div></section>
    <footer className="footer wrap"><a className="brand" href="#top">JASMIN<span>®</span><small>CREATIONS</small></a><span>© 2026 JASMIN CREATIONS</span><span>MADE WITH CURIOSITY · TUNISIA</span><a href="#top">BACK TO TOP ↑</a></footer>
  </main>
}
export default App