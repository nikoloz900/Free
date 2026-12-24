'use client';
import Link from 'next/link';
import Image from 'next/image';
import {usePathname,useSearchParams} from 'next/navigation';
import {Search,Heart,ShoppingBag,User,Menu,ArrowRight,Truck,PackageCheck,Headphones,X,Languages,Palette,ChevronDown,MapPin,Instagram,Facebook,ExternalLink} from 'lucide-react';
import {useEffect,useRef,useState} from 'react';
import {usePreferences} from './preferences';
import type {Product} from './data';
import {useStore} from './store';
import {useCatalog} from './catalog';
import {money} from '../lib/format';
import {translateProductName} from '../lib/category-labels';
export function Header(){
  const [open,setOpen]=useState(false);const languageMenu=useRef<HTMLDetailsElement>(null);const pathname=usePathname();const params=useSearchParams();const {cartCount,wishlist}=useStore();
  const {lang,theme,setLang,setTheme,t}=usePreferences();const {categories}=useCatalog();
  const categoryNav=categories.map(c=>({name:c.name,href:'/shop?category='+encodeURIComponent(c.slug),category:c.slug}));
  const nav=[...categoryNav,{name:'SALE',href:'/shop?category=sale',category:'sale'}];
  const categoryMenuLabel=lang==='ka'?'კატეგორიები':lang==='ru'?'Категории':'Categories';
  const currentCategory=params.get('category')||'all';const active=(key:string)=>['/','/shop'].includes(pathname)&&(currentCategory===key||(currentCategory==='new'&&key==='all'));
  useEffect(()=>setOpen(false),[pathname]);
  useEffect(()=>{if(!open)return;const close=(e:KeyboardEvent)=>{if(e.key==='Escape')setOpen(false)};
    document.addEventListener('keydown',close);return()=>document.removeEventListener('keydown',close)},[open]);
  const [paymentLive,setPaymentLive]=useState(false);
  useEffect(()=>{const controller=new AbortController();fetch('/api/checkout/config',{cache:'no-store',signal:controller.signal}).then(r=>r.ok?r.json():null).then(data=>{if(!controller.signal.aborted)setPaymentLive(Boolean(data?.enabled&&data?.mode==='production'&&data?.methods?.some((m:{id:string;enabled:boolean})=>m.id==='card'&&m.enabled)));}).catch(()=>{});return()=>controller.abort()},[]);
  const previewText=paymentLive
    ?(lang==='ka'?'ონლაინ შეკვეთები და ბარათით გადახდა ხელმისაწვდომია':lang==='ru'?'Онлайн-заказы и оплата картой доступны':'Online ordering and card payments available')
    :(lang==='ka'?'ზამთრის კოლექცია · აღმოაჩინეთ თქვენი სადღესასწაულო სტილი':lang==='ru'?'Зимняя коллекция · Найдите свой праздничный образ':'Winter collection · Discover your festive style');
  return <>
    <div role="status" className="tpHolidayAnnouncement" aria-label={lang==='ka'?'საიტის ინფორმაცია':'Store information'}><span aria-hidden="true">✧ ❄ ✧</span><span>{previewText}</span><span aria-hidden="true">✧ ❄ ✧</span></div>
    <header className="header">
      <button aria-label={t('menu')} aria-expanded={open} aria-controls="store-menu" className="icon mobile" onClick={()=>setOpen(true)}><Menu/></button>
      <Link href="/" className="brand" aria-label={'Topuria Premium — '+t('home')}><b>TOPURIA</b><small>PREMIUM</small></Link>
      <nav aria-label={t('collections')} className="tpDesktopNav"><div className="tpCategoryDropdown"><button type="button" className="tpCategoryTrigger" aria-haspopup="true" aria-label={categoryMenuLabel}>{categoryMenuLabel}<ChevronDown size={15}/></button><div className="tpCategoryPanel" aria-label={categoryMenuLabel}><div className="tpCategoryPanelHeading">{categoryMenuLabel}<span>{categoryNav.length}</span></div><div className="tpCategoryGrid">{categoryNav.map(n=><Link key={n.href} href={n.href} aria-current={active(n.category)?'page':undefined}>{n.name}<ArrowRight size={14}/></Link>)}</div></div></div><Link href="/shop?category=sale" aria-current={active('sale')?'page':undefined}>SALE</Link></nav>
      <div className="actions"><details ref={languageMenu} className="tpLanguageMenu" style={{position:'relative',zIndex:60}}>
        <summary aria-label={t('language')} title={t('language')} style={{display:'flex',alignItems:'center',gap:7,cursor:'pointer',listStyle:'none',padding:'8px 10px',border:'1px solid #d8c8c9',borderRadius:20,fontSize:17}}>
          <span aria-hidden="true">{lang==='ka'?'🇬🇪':lang==='en'?'🇬🇧':'🇷🇺'}</span><ChevronDown size={13}/>
        </summary>
        <div role="group" aria-label={t('language')} style={{position:'absolute',top:'calc(100% + 7px)',right:0,display:'flex',flexDirection:'column',gap:3,padding:6,minWidth:126,background:'var(--bg, #fffaf8)',color:'var(--text, #21171a)',border:'1px solid #d8c8c9',borderRadius:12,boxShadow:'0 10px 28px #0002'}}>
          {(['ka','en','ru'] as const).map(code=><button key={code} type="button" aria-pressed={lang===code} onClick={()=>{setLang(code);if(languageMenu.current)languageMenu.current.open=false}} style={{display:'flex',alignItems:'center',gap:10,padding:'9px 10px',width:'100%',textAlign:'left',border:0,borderRadius:7,background:lang===code?'#eee0e3':'transparent',color:lang===code?'#532132':'inherit',cursor:'pointer',whiteSpace:'nowrap'}}><span aria-hidden="true">{code==='ka'?'🇬🇪':code==='en'?'🇬🇧':'🇷🇺'}</span><span>{code==='ka'?'ქართული':code==='en'?'English':'Русский'}</span></button>)}
        </div>
      </details>
      <div className="tpThemeSwitch" role="group" aria-label={t('theme')}>
        {(['burgundy','light','dark'] as const).map(v=><button key={v} type="button" className={'tpThemeDot tpThemeDot--'+v+(theme===v?' isActive':'')} aria-label={t(v==='burgundy'?'themeBurgundy':v==='light'?'themeLight':'themeDark')} title={t(v==='burgundy'?'themeBurgundy':v==='light'?'themeLight':'themeDark')} aria-pressed={theme===v} onClick={()=>setTheme(v)}><span/></button>)}
      </div>
      <Link aria-label={t('search')} href="/search"><Search/></Link>
      <Link aria-label={t('account')} href="/account" className="desktopIcon"><User/></Link>
      <Link aria-label={t('wishlist')} href="/wishlist" className="desktopIcon iconCount"><Heart/><em>{wishlist.length||''}</em></Link>
      <Link aria-label={t('cart')} href="/cart" className="iconCount"><ShoppingBag/><em>{cartCount||''}</em></Link></div>
    </header>
    {open&&<><button className="drawerBackdrop" aria-label={t('close')} onClick={()=>setOpen(false)}/><div className="drawer" id="store-menu" role="dialog" aria-label={t('menu')} aria-modal="true">
      <button autoFocus aria-label={t('close')} onClick={()=>setOpen(false)}><X/></button>
      {nav.map(n=><Link onClick={()=>setOpen(false)} key={n.href} href={n.href} aria-current={active(n.category)?'page':undefined}>{n.name}<ArrowRight/></Link>)}
      <Link href="/wishlist">{t('wishlist')}<Heart/></Link><Link href="/account">{t('account')}<User/></Link>
      <label className="mobileTheme">{t('language')}<select aria-label={t('language')} value={lang} onChange={e=>setLang(e.target.value as typeof lang)}><option value="ka">ქართული</option><option value="en">English</option><option value="ru">Русский</option></select></label><label className="mobileTheme">{t('theme')}<select aria-label={t('theme')} value={theme} onChange={e=>setTheme(e.target.value as typeof theme)}><option value="burgundy">{t('themeBurgundy')}</option><option value="light">{t('themeLight')}</option><option value="dark">{t('themeDark')}</option></select></label>
    </div></>}
  </>;
}
export function ProductVisual({imageUrl,alt='',tall=false,tone='burgundy',priority=false}:{imageUrl?:string;alt?:string;tall?:boolean;tone?:string;priority?:boolean}){
  const {t}=usePreferences();
  const [failed,setFailed]=useState(false);useEffect(()=>setFailed(false),[imageUrl]);
  // Stored HTTPS URLs can include Cloudinary and existing hosts; never invent product imagery.
  const optimized=imageUrl?.startsWith('/')&&!imageUrl.startsWith('//')||imageUrl?.startsWith('https://res.cloudinary.com/');
  return <div className={'fashion '+tone+(tall?' tall':'')}>{imageUrl&&!failed?
    optimized?<Image src={imageUrl} alt={alt} fill sizes={tall?'(max-width: 680px) 100vw, 56vw':'(max-width: 680px) 50vw, (max-width: 1100px) 33vw, (max-width: 1320px) 25vw, 300px'} preload={priority} onError={()=>setFailed(true)}/>:
    <img src={imageUrl} alt={alt} loading={priority?'eager':'lazy'} fetchPriority={priority?'high':'auto'} onError={()=>setFailed(true)}/>:

    <div className="imagePlaceholder"><span>TP</span><small>{t('imageComingSoon')}</small></div>}</div>;
}
export function ProductCard({p}:{p:Product}){
  const {wishlist,toggleWish}=useStore();const {lang,t}=usePreferences();const {categories}=useCatalog();const liked=wishlist.includes(p.slug);
  const categoryName=categories.find(c=>c.slug===p.category)?.name||p.categoryName;
  const name=translateProductName(p.name,lang);
  return <article className="productCard"><Link href={'/product/'+p.slug} className="productImg"><ProductVisual imageUrl={p.imageUrl} alt={name}/>
    {p.stock===0?<span className="productBadge">{t('soldOut')}</span>:p.oldPrice!==undefined?<span className="productBadge">SALE</span>:null}
    <span className="quick">{t('viewProduct')} <ArrowRight size={14}/></span></Link>
    <button className={'wish '+(liked?'liked':'')} aria-label={t('addWishlist')} aria-pressed={liked} onClick={()=>toggleWish(p.slug)}><Heart size={18} fill={liked?'currentColor':'none'}/></button>
    <Link href={'/product/'+p.slug} className="productMeta"><div><small>{categoryName}</small><strong>{name}</strong></div>
    <b>{p.oldPrice!==undefined&&<del>₾{p.oldPrice}</del>} {money(p.price)}</b></Link></article>;
}
export function Benefits(){const {t}=usePreferences();return <section className="benefits"><div><Truck/><span><b>{t('shipping')}</b><small>{t('shippingSub')}</small></span></div><div><PackageCheck/><span><b>{t('returnTitle')}</b><small>{t('returnSub')}</small></span></div><div><Headphones/><span><b>{t('support')}</b><small>{t('supportSub')}</small></span></div></section>}
export function Footer(){const {t,lang}=usePreferences();const mapsUrl='https://www.google.com/maps/search/?api=1&query='+encodeURIComponent('Topuria Premium Tbilisi');return <footer className="v7Footer boutiqueFooter">
  <div className="boutiqueFooterTop"><div className="boutiqueFooterIntro"><span className="boutiqueFooterEyebrow">TOPURIA PREMIUM · TBILISI</span><h2>{lang==='ka'?'გვეწვიეთ მაღაზიაში':lang==='ru'?'Посетите наш магазин':'Visit our store'}</h2><p>{lang==='ka'?'აღმოაჩინეთ ახალი კოლექციები და შეარჩიეთ თქვენი სტილი ადგილზე.':lang==='ru'?'Откройте коллекции в нашем бутике.':'Discover our collections in person.'}</p><div className="boutiqueAddress"><MapPin size={19}/><span>{t('storeAddress')}</span></div><a className="boutiqueMapLink" href={mapsUrl} target="_blank" rel="noopener noreferrer">{lang==='ka'?'რუკაზე ნახვა':lang==='ru'?'Открыть карту':'Open map'} <ExternalLink size={16}/></a></div><div className="boutiqueMap"><iframe title="Topuria Premium — Google Maps" loading="lazy" referrerPolicy="no-referrer-when-downgrade" src={'https://maps.google.com/maps?q='+encodeURIComponent('Topuria Premium Tbilisi')+'&t=&z=15&ie=UTF8&iwloc=&output=embed'}/></div></div>
  <div className="boutiqueFooterLinks"><div className="footerBrand"><b>TOPURIA</b><span>PREMIUM</span></div><div><b>{t('collections')}</b><Link href="/shop">{t('all')}</Link><Link href="/wishlist">{t('wishlist')}</Link></div><div><b>{t('store')}</b><span>{t('storeAddress')}</span><a href={mapsUrl} target="_blank" rel="noopener noreferrer">{lang==='ka'?'მარშრუტის ნახვა':'Directions'}</a></div><div><b>{lang==='ka'?'გამოგვყევით':lang==='ru'?'Соцсети':'Follow us'}</b><a href="https://www.instagram.com/topuria.premium/" target="_blank" rel="noopener noreferrer"><Instagram size={16}/> Instagram</a><a href="https://www.facebook.com/profile.php?id=61591652016623" target="_blank" rel="noopener noreferrer"><Facebook size={16}/> Facebook</a><a href="https://m.me/61591652016623" target="_blank" rel="noopener noreferrer"><Headphones size={16}/> Messenger</a></div></div>
  <div className="footerBottom">© {new Date().getFullYear()} Topuria Premium <span>{t('tbilisiGeorgia')}</span></div></footer>}
