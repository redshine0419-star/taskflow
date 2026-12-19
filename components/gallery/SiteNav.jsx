'use client'
import { useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { EDM } from './edmTheme'

const NAV_ITEMS = [
  { href: '/business', label: '사업영역' },
  { href: '/blog', label: '블로그' },
]

const STYLE = `
.tg-nav{position:sticky;top:0;z-index:50;background:rgba(255,255,255,0.92);backdrop-filter:blur(8px);border-bottom:1px solid ${EDM.borderLight}}
.tg-nav .inner{max-width:1160px;margin:0 auto;padding:16px 24px;display:flex;align-items:center;justify-content:space-between;position:relative}
.tg-nav .logo{font-weight:800;font-size:17px;text-decoration:none;color:${EDM.text1};letter-spacing:-0.5px}
.tg-nav .logo span{color:${EDM.wine[600]}}
.tg-nav .links{display:flex;align-items:center;gap:28px}
.tg-nav .links a.navlink{font-size:14px;text-decoration:none;white-space:nowrap}
.tg-nav .cta{font-size:13px;font-weight:700;text-decoration:none;background:${EDM.wine[500]};color:#fff;padding:9px 16px;border-radius:${EDM.radius.control}px;white-space:nowrap}
.tg-nav .toggle{display:none;border:none;background:none;font-size:22px;color:${EDM.text1};cursor:pointer;padding:4px 2px;line-height:1}
@media(max-width:850px){
  .tg-nav .links{display:none}
  .tg-nav .links.open{display:flex;flex-direction:column;align-items:flex-start;gap:16px;position:absolute;top:100%;left:0;right:0;background:#fff;padding:20px 24px;border-bottom:1px solid ${EDM.borderLight};box-shadow:0 14px 30px rgba(0,0,0,0.08)}
  .tg-nav .links.open .cta{align-self:stretch;text-align:center}
  .tg-nav .toggle{display:block}
}
`

export default function SiteNav() {
  const pathname = usePathname()
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <nav className="tg-nav">
      <style>{STYLE}</style>
      <div className="inner">
        <Link className="logo" href="/">Task<span>Grid</span></Link>

        <div className={`links${menuOpen ? ' open' : ''}`}>
          {NAV_ITEMS.map((item) => {
            const active = pathname?.startsWith(item.href)
            return (
              <Link
                key={item.href}
                href={item.href}
                className="navlink"
                onClick={() => setMenuOpen(false)}
                style={{ fontWeight: active ? 700 : 500, color: active ? EDM.text1 : EDM.text3 }}
              >
                {item.label}
              </Link>
            )
          })}
          <Link className="cta" href="/portfolio" onClick={() => setMenuOpen(false)}>샘플 보기</Link>
        </div>

        <button className="toggle" onClick={() => setMenuOpen((v) => !v)} aria-label="메뉴 열기">
          {menuOpen ? '✕' : '☰'}
        </button>
      </div>
    </nav>
  )
}
