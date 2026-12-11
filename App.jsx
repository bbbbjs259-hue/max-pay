import React, { useMemo, useState } from 'react'
import {
  Activity, ArrowDownToLine, ArrowUpFromLine, Bell, BookOpen, ChartNoAxesCombined,
  CircleHelp, CreditCard, LayoutDashboard, LockKeyhole, Menu, Moon, ShieldCheck,
  Wallet, X, Search, Eye, EyeOff, FileText, Headphones, TrendingUp, TrendingDown,
  Clock3, CheckCircle2, AlertCircle, Upload, Send, GraduationCap, Star, Settings,
  LogOut, ChevronLeft, Copy, ExternalLink, UserRound, Landmark, CircleDollarSign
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

const initialTransactions = [
  { id: 'MP-10021', title: 'رصيد تجريبي افتتاحي', date: 'اليوم', amount: 100000, type: 'credit', status: 'مكتمل' }
]

const marketData = [
  { symbol: 'XAU/USD', name: 'الذهب', price: '2,654.30', change: '+0.82%', up: true },
  { symbol: 'EUR/USD', name: 'اليورو / الدولار', price: '1.08420', change: '+0.14%', up: true },
  { symbol: 'BTC/USD', name: 'بيتكوين', price: '97,420.00', change: '-1.25%', up: false },
  { symbol: 'USOIL', name: 'النفط', price: '68.42', change: '-0.36%', up: false },
  { symbol: 'AAPL', name: 'Apple', price: '243.85', change: '+0.51%', up: true },
  { symbol: 'SILVER', name: 'الفضة', price: '31.18', change: '+0.29%', up: true }
]

const fmt = n => new Intl.NumberFormat('en-US', { maximumFractionDigits: 2 }).format(n)

function App() {
  const [active, setActive] = useState('overview')
  const [menuOpen, setMenuOpen] = useState(false)
  const [balance] = useState(100000)
  const [transactions, setTransactions] = useState(initialTransactions)
  const [notificationsOpen, setNotificationsOpen] = useState(false)
  const [toast, setToast] = useState('')
  const [search, setSearch] = useState('')
  const [depositAmount, setDepositAmount] = useState('2500')
  const [paymentMethod, setPaymentMethod] = useState('Vodafone Cash')
  const [senderInfo, setSenderInfo] = useState('')
  const [receiptName, setReceiptName] = useState('')
  const [withdrawAmount, setWithdrawAmount] = useState('')
  const [withdrawMethod, setWithdrawMethod] = useState('Vodafone Cash')
  const [withdrawDetails, setWithdrawDetails] = useState('')
  const [ticketText, setTicketText] = useState('')
  const [tickets, setTickets] = useState([])
  const [twoFactor, setTwoFactor] = useState(false)
  const [loginAlerts, setLoginAlerts] = useState(true)
  const [hideBalance, setHideBalance] = useState(false)
  const [selectedCourse, setSelectedCourse] = useState(null)

  const title = navItems.find(([key]) => key === active)?.[1] || 'الرئيسية'
  const notify = message => {
    setToast(message)
    window.setTimeout(() => setToast(''), 3200)
  }
  const go = key => { setActive(key); setMenuOpen(false); setNotificationsOpen(false) }

  const bonusRate = { '2500': 15, '5000': 25, '10000': 50, '20000': 100 }[depositAmount] || 0
  const bonus = Number(depositAmount || 0) * bonusRate / 100
  const filteredMarkets = useMemo(() => marketData.filter(m =>
    `${m.symbol} ${m.name}`.toLowerCase().includes(search.toLowerCase())
  ), [search])

  function submitDeposit(e) {
    e.preventDefault()
    const amount = Number(depositAmount)
    if (!Number.isFinite(amount) || amount < 100) return notify('اكتب مبلغاً صحيحاً لا يقل عن 100 جنيه في النسخة التجريبية.')
    if (!senderInfo.trim()) return notify('اكتب رقم الهاتف أو الحساب الذي تم التحويل منه.')
    if (!receiptName) return notify('أرفق صورة إيصال تجريبية قبل إرسال الطلب.')
    setTransactions(old => [{ id: `DEMO-${Date.now()}`, title: `طلب إيداع تجريبي عبر ${paymentMethod}`, date: 'الآن', amount, type: 'credit', status: 'قيد المراجعة التجريبية' }, ...old])
    notify('تم تسجيل طلب الإيداع التجريبي محلياً. لم يتم تحويل أو استلام أموال.')
    setSenderInfo(''); setReceiptName('')
  }

  function submitWithdrawal(e) {
    e.preventDefault()
    const amount = Number(withdrawAmount)
    if (!Number.isFinite(amount) || amount <= 0) return notify('اكتب مبلغ سحب صحيحاً.')
    if (amount > balance) return notify('المبلغ أكبر من الرصيد التجريبي المتاح.')
    if (!withdrawDetails.trim()) return notify('اكتب بيانات الاستلام.')
    setTransactions(old => [{ id: `DEMO-${Date.now()}`, title: `طلب سحب تجريبي عبر ${withdrawMethod}`, date: 'الآن', amount, type: 'debit', status: 'طلب تجريبي - غير منفذ' }, ...old])
    notify('تم تسجيل طلب السحب التجريبي محلياً فقط، ولم يتم إرسال أي تحويل.')
    setWithdrawAmount(''); setWithdrawDetails('')
  }

  function submitTicket(e) {
    e.preventDefault()
    if (!ticketText.trim()) return notify('اكتب رسالتك أولاً.')
    setTickets(old => [{ id: `T-${Date.now().toString().slice(-6)}`, text: ticketText, status: 'تم الإنشاء - تجريبي', date: 'الآن' }, ...old])
    setTicketText('')
    notify('تم إنشاء تذكرة دعم تجريبية على هذا الجهاز.')
  }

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
          <div><strong>عميل تجريبي</strong><small>حساب MAX PAY Demo</small></div>
        </div>
        <p className="nav-caption">القائمة الرئيسية</p>
        <nav>
          {navItems.map(([key, label, Icon]) => (
            <button key={key} className={`nav-item ${active === key ? 'active' : ''}`} onClick={() => go(key)}>
              <Icon size={18}/><span>{label}</span>
            </button>
          ))}
        </nav>
        <div className="sidebar-bottom">
          <div className="secure-note"><LockKeyhole size={16}/><span>بيئة تجريبية فقط<br/><small>لا توجد أموال حقيقية</small></span></div>
          <button className="nav-item logout" onClick={() => notify('تسجيل الخروج غير مربوط بحساب فعلي بعد.')}><LogOut size={17}/> تسجيل الخروج</button>
          <small className="version">MAX PAY • DEMO BUILD 0.2</small>
        </div>
      </aside>

      <main className="main-area">
        <header className="topbar">
          <div className="topbar-start">
            <button className="icon-btn mobile-menu" onClick={() => setMenuOpen(true)} aria-label="فتح القائمة"><Menu size={21}/></button>
            <div><div className="eyebrow">مساحة العميل</div><h1>{title}</h1></div>
          </div>
          <div className="top-actions">
            <span className="demo-pill"><span/> وضع تجريبي</span>
            <div className="notification-wrap">
              <button className="icon-btn" aria-label="الإشعارات" onClick={() => setNotificationsOpen(!notificationsOpen)}><Bell size={19}/><i className="notification-dot"/></button>
              {notificationsOpen && <div className="notification-pop"><strong>الإشعارات</strong><p>مرحباً بك في MAX PAY.</p><p>هذه نسخة تجريبية ولا تنفذ معاملات حقيقية.</p></div>}
            </div>
            <button className="icon-btn" aria-label="الوضع الليلي" onClick={() => notify('الوضع الليلي مفعل بالفعل.')}><Moon size={19}/></button>
            <div className="avatar small-avatar">MP</div>
          </div>
        </header>

        {active === 'overview' && <Overview balance={balance} transactions={transactions} hideBalance={hideBalance} setHideBalance={setHideBalance} go={go} />}
        {active === 'markets' && <Markets search={search} setSearch={setSearch} markets={filteredMarkets} notify={notify} />}
        {active === 'wallet' && <WalletPage balance={balance} transactions={transactions} hideBalance={hideBalance} setHideBalance={setHideBalance} />}
        {active === 'deposits' && <DepositPage amount={depositAmount} setAmount={setDepositAmount} method={paymentMethod} setMethod={setPaymentMethod} sender={senderInfo} setSender={setSenderInfo} receipt={receiptName} setReceipt={setReceiptName} rate={bonusRate} bonus={bonus} onSubmit={submitDeposit} />}
        {active === 'withdrawals' && <WithdrawPage amount={withdrawAmount} setAmount={setWithdrawAmount} method={withdrawMethod} setMethod={setWithdrawMethod} details={withdrawDetails} setDetails={setWithdrawDetails} balance={balance} onSubmit={submitWithdrawal} />}
        {active === 'academy' && <Academy selected={selectedCourse} setSelected={setSelectedCourse} notify={notify} />}
        {active === 'security' && <Security twoFactor={twoFactor} setTwoFactor={setTwoFactor} loginAlerts={loginAlerts} setLoginAlerts={setLoginAlerts} notify={notify} />}
        {active === 'support' && <Support text={ticketText} setText={setTicketText} tickets={tickets} onSubmit={submitTicket} />}

        <footer>© 2026 MAX PAY. جميع الحقوق محفوظة. <span>نسخة تجريبية — لا تنفذ معاملات مالية حقيقية.</span></footer>
      </main>
      {menuOpen && <button className="scrim" onClick={() => setMenuOpen(false)} aria-label="إغلاق القائمة"/>}
      {toast && <div className="toast"><CheckCircle2 size={17}/>{toast}</div>}
    </div>
  )
}

function PageIntro({ title, desc, action }) {
  return <div className="page-intro"><div><h2>{title}</h2><p>{desc}</p></div>{action}</div>
}
function Card({ children, className = '' }) { return <section className={`content-card ${className}`}>{children}</section> }
function Overview({ balance, transactions, hideBalance, setHideBalance, go }) {
  return <>
    <PageIntro title="أهلاً بك في MAX PAY" desc="تابع حسابك والأسواق وخدماتك من لوحة واحدة." action={<span className="demo-label">DEMO ACCOUNT</span>} />
    <section className="stats-grid">
      <article className="stat-card balance-card"><div className="stat-head"><span>الرصيد التجريبي</span><Wallet size={19}/></div><div className="balance-line"><strong className="big-number">{hideBalance ? '••••••' : fmt(balance)} <small>EGP</small></strong><button className="plain-icon" onClick={() => setHideBalance(!hideBalance)} aria-label="إظهار أو إخفاء الرصيد">{hideBalance ? <Eye size={17}/> : <EyeOff size={17}/>}</button></div><span className="stat-foot">رصيد افتراضي للاختبار فقط</span></article>
      <article className="stat-card"><div className="stat-head"><span>الأرباح التجريبية</span><TrendingUp size={19}/></div><strong className="number">0.00 <small>EGP</small></strong><span className="stat-foot muted">لا توجد صفقات منفذة</span></article>
      <article className="stat-card"><div className="stat-head"><span>الصفقات المفتوحة</span><Activity size={19}/></div><strong className="number">0</strong><span className="stat-foot muted">حساب تجريبي</span></article>
    </section>
    <section className="quick-grid">
      <button className="quick-card" onClick={() => go('deposits')}><span className="quick-icon"><ArrowDownToLine/></span><span><strong>طلب إيداع</strong><small>تجربة نموذج طلب الإيداع</small></span><ChevronLeft size={16}/></button>
      <button className="quick-card" onClick={() => go('withdrawals')}><span className="quick-icon"><ArrowUpFromLine/></span><span><strong>طلب سحب</strong><small>تجربة نموذج طلب السحب</small></span><ChevronLeft size={16}/></button>
      <button className="quick-card" onClick={() => go('markets')}><span className="quick-icon"><ChartNoAxesCombined/></span><span><strong>استعراض الأسواق</strong><small>عرض أسعار توضيحية</small></span><ChevronLeft size={16}/></button>
    </section>
    <Card><div className="section-heading"><div><h3>آخر العمليات</h3><p>سجل تجريبي محفوظ في جلسة المتصفح الحالية</p></div><button className="text-button" onClick={() => go('wallet')}>عرض المحفظة</button></div><Transactions transactions={transactions.slice(0, 4)}/></Card>
    <div className="notice-strip"><AlertCircle size={18}/><span>تنبيه: هذه نسخة واجهة تجريبية. الطلبات لا تصل إلى موظفي الشركة ولا ينتج عنها تحويل أموال.</span></div>
  </>
}
function Transactions({ transactions }) {
  return <div className="table-wrap"><table><thead><tr><th>العملية</th><th>التاريخ</th><th>المبلغ</th><th>الحالة</th></tr></thead><tbody>{transactions.map(t => <tr key={t.id}><td><strong>{t.title}</strong><small className="sub-id">{t.id}</small></td><td>{t.date}</td><td className={t.type === 'credit' ? 'positive' : 'negative'}>{t.type === 'credit' ? '+' : '-'}{fmt(t.amount)} EGP</td><td><span className="status-chip">{t.status}</span></td></tr>)}</tbody></table>{!transactions.length && <div className="empty-small">لا توجد عمليات حتى الآن.</div>}</div>
}
function Markets({ search, setSearch, markets, notify }) {
  return <><PageIntro title="الأسواق" desc="أسعار توضيحية ثابتة للتصميم فقط، وليست أسعاراً لحظية أو قابلة للتنفيذ."/><Card><div className="market-toolbar"><div className="search-box"><Search size={17}/><input value={search} onChange={e => setSearch(e.target.value)} placeholder="ابحث عن أصل أو رمز..."/></div><span className="status-chip">بيانات تجريبية</span></div><div className="market-grid">{markets.map(m => <article className="market-card" key={m.symbol}><div><span className="market-symbol">{m.symbol}</span><span className="market-name">{m.name}</span></div><strong>{m.price}</strong><div className="market-bottom"><span className={m.up ? 'positive' : 'negative'}>{m.up ? <TrendingUp size={14}/> : <TrendingDown size={14}/>} {m.change}</span><button className="mini-button" onClick={() => notify('التداول غير متاح في هذه النسخة التجريبية.')}>تفاصيل</button></div></article>)}</div>{!markets.length && <div className="empty-small">لا توجد نتائج مطابقة.</div>}</Card></>
}
function WalletPage({ balance, transactions, hideBalance, setHideBalance }) {
  return <><PageIntro title="المحفظة" desc="عرض الرصيد وسجل الحركات التجريبية."/><section className="stats-grid two-stats"><article className="stat-card balance-card"><div className="stat-head"><span>الرصيد التجريبي</span><Wallet size={19}/></div><div className="balance-line"><strong className="big-number">{hideBalance ? '••••••' : fmt(balance)} <small>EGP</small></strong><button className="plain-icon" onClick={() => setHideBalance(!hideBalance)}><Eye size={17}/></button></div></article><article className="stat-card"><div className="stat-head"><span>الرصيد المحجوز</span><LockKeyhole size={19}/></div><strong className="number">0.00 <small>EGP</small></strong><span className="stat-foot muted">قيمة توضيحية</span></article></section><Card><div className="section-heading"><div><h3>سجل الحركات</h3><p>كل العمليات المسجلة في هذه الجلسة</p></div><button className="mini-button" onClick={() => window.print()}><FileText size={14}/> طباعة</button></div><Transactions transactions={transactions}/></Card></>
}
function DepositPage({ amount, setAmount, method, setMethod, sender, setSender, receipt, setReceipt, rate, bonus, onSubmit }) {
  const offers = [{v:'2500',b:'15%'},{v:'5000',b:'25%'},{v:'10000',b:'50%'},{v:'20000',b:'100%'}]
  return <><PageIntro title="الإيداع" desc="نموذج توضيحي لتقديم طلب إيداع. لا تحول أموالاً حقيقية من هذه الصفحة."/><div className="two-column"><Card><form onSubmit={onSubmit} className="form-stack"><h3>إنشاء طلب إيداع تجريبي</h3><label>اختر مبلغ الإيداع</label><div className="offer-grid">{offers.map(o => <button type="button" key={o.v} className={`offer-option ${amount === o.v ? 'selected' : ''}`} onClick={() => setAmount(o.v)}><strong>{fmt(Number(o.v))} EGP</strong><span>بونص معلن {o.b}</span></button>)}</div><label htmlFor="custom-amount">أو أدخل مبلغاً آخر (جنيه مصري)</label><input id="custom-amount" type="number" min="100" value={amount} onChange={e => setAmount(e.target.value)} required/><label>وسيلة الدفع</label><select value={method} onChange={e => setMethod(e.target.value)}><option>Vodafone Cash</option><option>InstaPay</option></select><label>رقم الهاتف أو الحساب المحوّل منه</label><input value={sender} onChange={e => setSender(e.target.value)} placeholder="اكتب بيانات التحويل التجريبية"/><label>صورة إيصال تجريبية</label><label className="upload-box"><Upload size={18}/><span>{receipt || 'اختر صورة من جهازك'}</span><input type="file" accept="image/*" onChange={e => setReceipt(e.target.files?.[0]?.name || '')}/></label><button className="primary-button" type="submit"><Send size={16}/> إرسال طلب تجريبي</button><p className="form-disclaimer">لا يتم إرسال البيانات إلى خادم. لا تستخدم بيانات مالية حقيقية أو تحول أموالاً.</p></form></Card><div className="side-stack"><Card><h3>ملخص الطلب</h3><div className="summary-row"><span>مبلغ الإيداع</span><strong>{fmt(Number(amount)||0)} EGP</strong></div><div className="summary-row"><span>نسبة البونص على العرض</span><strong>{rate}%</strong></div><div className="summary-row"><span>قيمة البونص التوضيحية</span><strong className="positive">{fmt(bonus)} EGP</strong></div><div className="summary-total"><span>الإجمالي الافتراضي</span><strong>{fmt((Number(amount)||0)+bonus)} EGP</strong></div></Card><div className="notice-strip"><AlertCircle size={18}/><span>البونص المعروض توضيحي ويخضع لشروط المنتج والعقد عند التشغيل الفعلي.</span></div></div></div></>
}
function WithdrawPage({ amount, setAmount, method, setMethod, details, setDetails, balance, onSubmit }) {
  return <><PageIntro title="السحب" desc="تجربة طلب سحب افتراضي فقط. لن يتم إرسال أي تحويل."/><div className="two-column"><Card><form onSubmit={onSubmit} className="form-stack"><h3>طلب سحب تجريبي</h3><div className="available-balance"><span>الرصيد التجريبي المتاح</span><strong>{fmt(balance)} EGP</strong></div><label>المبلغ المطلوب</label><input type="number" min="1" max={balance} value={amount} onChange={e => setAmount(e.target.value)} placeholder="مثال: 1000" required/><label>وسيلة الاستلام</label><select value={method} onChange={e => setMethod(e.target.value)}><option>Vodafone Cash</option><option>InstaPay</option><option>تحويل بنكي</option></select><label>بيانات الاستلام</label><input value={details} onChange={e => setDetails(e.target.value)} placeholder="رقم المحفظة أو الحساب التجريبي" required/><button className="primary-button" type="submit"><ArrowUpFromLine size={16}/> إرسال طلب تجريبي</button><p className="form-disclaimer">الطلب يسجل محلياً كعنصر تجريبي ولا يحجز أو يخصم رصيداً.</p></form></Card><Card><h3>مراحل معالجة الطلب في النظام المستقبلي</h3><div className="steps-list"><div><span>1</span><section><strong>استلام الطلب</strong><small>تسجيل بيانات العميل والمبلغ.</small></section></div><div><span>2</span><section><strong>مراجعة القسم المالي</strong><small>التحقق من الطلب وفق الإجراءات.</small></section></div><div><span>3</span><section><strong>تنفيذ التحويل أو الرفض</strong><small>تحديث السجل بعد النتيجة الفعلية.</small></section></div></div></Card></div></>
}
function Academy({ selected, setSelected, notify }) {
  const courses = [{id:1,title:'مقدمة إلى الأسواق المالية',level:'مبتدئ',lessons:8,desc:'مفاهيم أساسية عن الأسواق والأصول والمخاطر.'},{id:2,title:'أساسيات إدارة المخاطر',level:'مبتدئ',lessons:6,desc:'التعرف على حجم الصفقة ووقف الخسارة وإدارة رأس المال.'},{id:3,title:'قراءة الرسوم البيانية',level:'متوسط',lessons:10,desc:'مقدمة في الاتجاهات والدعم والمقاومة والمؤشرات.'}]
  return <><PageIntro title="MAX PAY Academy" desc="مركز تعليمي تجريبي. المحتوى الدراسي التفصيلي سيضاف لاحقاً."/><div className="course-grid">{courses.map(c => <Card key={c.id} className="course-card"><div className="course-icon"><GraduationCap size={24}/></div><span className="tag">{c.level}</span><h3>{c.title}</h3><p>{c.desc}</p><div className="course-meta"><span><BookOpen size={14}/> {c.lessons} دروس</span><span><LockKeyhole size={14}/> معاينة</span></div><button className="primary-button" onClick={() => {setSelected(c); notify('تم فتح معاينة الكورس التجريبي.')}}>عرض الكورس</button></Card>)}</div>{selected && <Card className="course-detail"><div className="section-heading"><h3>{selected.title}</h3><button className="plain-icon" onClick={() => setSelected(null)}><X size={18}/></button></div><p>{selected.desc}</p><div className="notice-strip"><BookOpen size={17}/> سيتم إضافة الدروس والاختبارات عند تجهيز محتوى الأكاديمية.</div></Card>}</>
}
function Security({ twoFactor, setTwoFactor, loginAlerts, setLoginAlerts, notify }) {
  return <><PageIntro title="مركز أمان الحساب" desc="خيارات توضيحية. التفعيل الفعلي يحتاج نظام حسابات وخادماً آمناً."/><div className="security-grid"><Card><div className="security-row"><div className="security-icon"><ShieldCheck/></div><div><h3>المصادقة الثنائية (2FA)</h3><p>طبقة تحقق إضافية عند تسجيل الدخول.</p></div><button className={`switch ${twoFactor ? 'on' : ''}`} onClick={() => {setTwoFactor(!twoFactor);notify('تغيير تجريبي محلي فقط؛ لم يتم تفعيل 2FA فعلياً.')}}><span/></button></div></Card><Card><div className="security-row"><div className="security-icon"><Bell/></div><div><h3>تنبيهات تسجيل الدخول</h3><p>إظهار تنبيه عند تسجيل دخول جديد (محاكاة).</p></div><button className={`switch ${loginAlerts ? 'on' : ''}`} onClick={() => setLoginAlerts(!loginAlerts)}><span/></button></div></Card><Card><div className="security-row"><div className="security-icon"><LockKeyhole/></div><div><h3>تجميد الحساب</h3><p>ميزة إيقاف الحساب ستحتاج تأكيداً وخدمة خلفية موثوقة.</p></div><button className="outline-button" onClick={() => notify('تجميد الحساب غير متاح قبل ربط نظام الحسابات.')}>التفاصيل</button></div></Card><Card><div className="security-row"><div className="security-icon"><Fingerprint/></div><div><h3>الدخول بالبصمة</h3><p>يعتمد على دعم الجهاز وميزة Passkeys.</p></div><button className="outline-button" onClick={() => notify('سيتم إعداد Passkeys في مرحلة ربط المصادقة.')}>قريباً</button></div></Card></div></>
}
function Support({ text, setText, tickets, onSubmit }) {
  return <><PageIntro title="مركز خدمة العملاء" desc="إنشاء تذاكر تجريبية ومراجعة سجلها على هذا الجهاز."/><div className="two-column"><Card><form onSubmit={onSubmit} className="form-stack"><h3>فتح تذكرة دعم</h3><label>موضوع الرسالة</label><select><option>استفسار عام</option><option>الإيداع والسحب</option><option>الحساب والأمان</option><option>التداول والأسواق</option></select><label>تفاصيل الرسالة</label><textarea rows="6" value={text} onChange={e => setText(e.target.value)} placeholder="اكتب استفسارك هنا..."/><button className="primary-button" type="submit"><Send size={16}/> إنشاء تذكرة تجريبية</button></form></Card><Card><div className="section-heading"><div><h3>تذاكري</h3><p>سجل التذاكر في الجلسة الحالية</p></div><Headphones size={19}/></div>{tickets.length ? <div className="ticket-list">{tickets.map(t => <div className="ticket-item" key={t.id}><strong>{t.id}</strong><p>{t.text}</p><span className="status-chip">{t.status}</span></div>)}</div> : <div className="empty-state compact"><div className="empty-icon"><CircleHelp/></div><strong>لا توجد تذاكر بعد</strong><p>عند إنشاء تذكرة تجريبية ستظهر هنا.</p></div>}</Card></div></>
}
export default App
