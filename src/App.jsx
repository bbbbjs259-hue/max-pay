import React, { useState } from 'react'
import {
  Activity, ArrowDownToLine, ArrowUpFromLine, Bell, BookOpen,
  ChartNoAxesCombined, CircleHelp, CreditCard, LayoutDashboard,
  LockKeyhole, Menu, Moon, ShieldCheck, Wallet, X
} from 'lucide-react'

const navItems = [
  ['overview', 'الرئيسية', LayoutDashboard],
  ['markets', 'الأسواق', ChartNoAxesCombined],
  ['wallet', 'المحفظة', Wallet],
  ['deposits', 'الإيداع', ArrowDownToLine],
  ['withdrawals', 'السحب', ArrowUpFromLine],
  ['academy', 'الأكاديمية', BookOpen],
  ['security', 'الأمان', ShieldCheck],
  ['support', 'الدعم', CircleHelp]
]

function App() {
  const [active, setActive] = useState('overview')
  const [menuOpen, setMenuOpen] = useState(false)
  const [demo, setDemo] = useState(true)

  const activeTitle = navItems.find(([key]) => key === active)?.[1] || 'الرئيسية'

  return (
    <div className="app-shell">
      <aside className={`sidebar ${menuOpen ? 'sidebar-open' : ''}`}>
        <div className="brand">
          <div className="brand-mark">M</div>
          <div><strong>MAX <span>PAY</span></strong><small>FINANCIAL PLATFORM</small></div>
          <button className="icon-btn close-menu" onClick={() => setMenuOpen(false)} aria-label="إغلاق القائمة"><X size={18}/></button>
        </div>
        <div className="profile">
          <div className="avatar">MP</div>
          <div><strong>حساب تجريبي</strong><small>مرحباً بك في MAX PAY</small></div>
        </div>
        <p className="nav-caption">القائمة الرئيسية</p>
        <nav>
          {navItems.map(([key, label, Icon]) => (
            <button key={key} className={`nav-item ${active === key ? 'active' : ''}`}
              onClick={() => { setActive(key); setMenuOpen(false) }}>
              <Icon size={18}/><span>{label}</span>
            </button>
          ))}
        </nav>
        <div className="sidebar-bottom">
          <div className="secure-note"><LockKeyhole size={16}/><span>بيئة تجريبية آمنة<br/><small>لا توجد أموال حقيقية</small></span></div>
          <small className="version">MAX PAY • الإصدار التأسيسي 0.1</small>
        </div>
      </aside>

      <main className="main-area">
        <header className="topbar">
          <div className="topbar-start">
            <button className="icon-btn mobile-menu" onClick={() => setMenuOpen(true)} aria-label="فتح القائمة"><Menu size={21}/></button>
            <div><div className="eyebrow">لوحة التحكم</div><h1>{activeTitle}</h1></div>
          </div>
          <div className="top-actions">
            <span className="demo-pill"><span/> وضع تجريبي</span>
            <button className="icon-btn" aria-label="الإشعارات"><Bell size={19}/><i className="notification-dot"/></button>
            <button className="icon-btn" aria-label="الوضع الليلي"><Moon size={19}/></button>
            <div className="avatar small-avatar">MP</div>
          </div>
        </header>

        {active === 'overview' ? (
          <>
            <section className="welcome-row">
              <div><h2>أهلاً بك في MAX PAY</h2><p>تابع حسابك والأسواق من مكان واحد.</p></div>
              <div className="demo-switch"><span>الحساب التجريبي</span><button className={demo ? 'switch on' : 'switch'} onClick={() => setDemo(!demo)} aria-label="تبديل وضع العرض"><span/></button></div>
            </section>

            <section className="stats-grid">
              <article className="stat-card balance-card">
                <div className="stat-head"><span>الرصيد التجريبي</span><Wallet size={19}/></div>
                <strong className="big-number">100,000.00 <small>EGP</small></strong>
                <span className="stat-foot">رصيد افتراضي للعرض والاختبار فقط</span>
              </article>
              <article className="stat-card">
                <div className="stat-head"><span>إجمالي الأرباح التجريبية</span><ChartNoAxesCombined size={19}/></div>
                <strong className="number">0.00 <small>EGP</small></strong>
                <span className="stat-foot muted">لا توجد صفقات منفذة</span>
              </article>
              <article className="stat-card">
                <div className="stat-head"><span>الصفقات المفتوحة</span><Activity size={19}/></div>
                <strong className="number">0</strong>
                <span className="stat-foot muted">حساب تجريبي</span>
              </article>
            </section>

            <section className="quick-grid">
              <button className="quick-card" onClick={() => setActive('deposits')}><span className="quick-icon"><ArrowDownToLine/></span><span><strong>طلب إيداع</strong><small>عرض طرق الإيداع المتاحة</small></span></button>
              <button className="quick-card" onClick={() => setActive('withdrawals')}><span className="quick-icon"><ArrowUpFromLine/></span><span><strong>طلب سحب</strong><small>معلومات وإجراءات السحب</small></span></button>
              <button className="quick-card" onClick={() => setActive('markets')}><span className="quick-icon"><ChartNoAxesCombined/></span><span><strong>استعراض الأسواق</strong><small>الانتقال إلى قائمة الأسواق</small></span></button>
            </section>

            <section className="content-card">
              <div className="section-heading"><div><h3>نظرة عامة على الحساب</h3><p>ملخص توضيحي للنسخة التأسيسية</p></div><span className="tag">DEMO</span></div>
              <div className="empty-state"><div className="empty-icon"><CreditCard size={25}/></div><strong>لا توجد عمليات حتى الآن</strong><p>ستظهر هنا العمليات والأنشطة بعد بناء وربط الأنظمة الخاصة بها.</p></div>
            </section>
          </>
        ) : (
          <section className="content-card page-placeholder">
            <div className="empty-icon"><Activity size={26}/></div>
            <h2>{activeTitle}</h2>
            <p>تم تجهيز مكان هذه الوحدة في هيكل MAX PAY. سنبني وظائفها ونربطها بقاعدة البيانات في الخطوات التالية.</p>
            <span className="tag">قيد التجهيز</span>
          </section>
        )}

        <footer>© 2026 MAX PAY. جميع الحقوق محفوظة. <span>نسخة تأسيسية تجريبية — لا تنفذ معاملات مالية حقيقية.</span></footer>
      </main>
      {menuOpen && <button className="scrim" onClick={() => setMenuOpen(false)} aria-label="إغلاق القائمة"/>}
    </div>
  )
}

export default App
