import React, { useState, useEffect, useMemo } from 'react';
import {
  Plus,
  ChevronLeft,
  ChevronRight,
  Search,
  Download,
  RotateCcw,
  Trash2,
  Edit3,
  Wallet,
  TrendingUp,
  TrendingDown,
  ArrowRightLeft,
  PieChart,
  List,
  X,
  Check,
  CreditCard,
  Utensils,
  Car,
  ShoppingBag,
  Home,
  HeartPulse,
  Gamepad2,
  BookOpen,
  Smartphone,
  Coffee,
  Briefcase,
  Gift,
  Coins
} from 'lucide-react';

const CATEGORIES = {
  expense: [
    { id: 'food', name: '식비', icon: 'Utensils', color: '#ef4444' },
    { id: 'cafe', name: '카페/간식', icon: 'Coffee', color: '#f97316' },
    { id: 'transport', name: '교통/차량', icon: 'Car', color: '#eab308' },
    { id: 'shopping', name: '쇼핑', icon: 'ShoppingBag', color: '#ec4899' },
    { id: 'housing', name: '주거/공과금', icon: 'Home', color: '#8b5cf6' },
    { id: 'telecom', name: '통신/구독', icon: 'Smartphone', color: '#6366f1' },
    { id: 'health', name: '의료/건강', icon: 'HeartPulse', color: '#14b8a6' },
    { id: 'culture', name: '문화/여가', icon: 'Gamepad2', color: '#3b82f6' },
    { id: 'education', name: '교육/도서', icon: 'BookOpen', color: '#0ea5e9' },
    { id: 'etc_exp', name: '기타지출', icon: 'Coins', color: '#64748b' },
  ],
  income: [
    { id: 'salary', name: '급여', icon: 'Briefcase', color: '#10b981' },
    { id: 'bonus', name: '상여/부수입', icon: 'Coins', color: '#059669' },
    { id: 'allowance', name: '용돈/선물', icon: 'Gift', color: '#34d399' },
    { id: 'etc_inc', name: '기타수입', icon: 'Wallet', color: '#6ee7b7' },
  ],
  transfer: [
    { id: 'card_pay', name: '카드대금', icon: 'ArrowRightLeft', color: '#6366f1' },
    { id: 'saving', name: '저축/투자', icon: 'TrendingUp', color: '#4f46e5' },
    { id: 'account_move', name: '계좌이체', icon: 'ArrowRightLeft', color: '#818cf8' },
  ],
};

const DEFAULT_PAYMENT_METHODS = [
  '신한카드',
  '현대카드',
  '삼성카드',
  'KB국민카드',
  '롯데카드',
  '우리카드',
  '하나카드',
  'BC카드',
  'NH농협카드',
  '체크카드',
  '현금',
  '계좌이체',
  '페이결제',
];

const CARD_COLORS = {
  '신한카드': '#0046ff',
  '현대카드': '#111827',
  '삼성카드': '#1428a0',
  'KB국민카드': '#ffb300',
  '롯데카드': '#ed1c24',
  '우리카드': '#007bc3',
  '하나카드': '#008485',
  'BC카드': '#f04e53',
  'NH농협카드': '#00a651',
};

const ICON_MAP = {
  Utensils,
  Coffee,
  Car,
  ShoppingBag,
  Home,
  Smartphone,
  HeartPulse,
  Gamepad2,
  BookOpen,
  Coins,
  Briefcase,
  Gift,
  Wallet,
  ArrowRightLeft,
  TrendingUp,
};

const getInitialSampleData = () => {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  return [
    { id: '1', date: `${y}-${m}-01`, type: 'income', category: 'salary', amount: 3800000, title: '월급 입금', payment: '계좌이체', memo: '정기 급여' },
    { id: '2', date: `${y}-${m}-02`, type: 'expense', category: 'housing', amount: 450000, title: '월세 및 관리비', payment: '계좌이체', memo: '' },
    { id: '3', date: `${y}-${m}-03`, type: 'expense', category: 'food', amount: 14500, title: '점심 김치찌개', payment: '신한카드', memo: '회사 근처' },
    { id: '4', date: `${y}-${m}-03`, type: 'expense', category: 'cafe', amount: 5200, title: '아이스 아메리카노', payment: '현대카드', memo: '' },
    { id: '5', date: `${y}-${m}-05`, type: 'transfer', category: 'saving', amount: 1000000, title: '적금 자동이체', payment: '계좌이체', memo: '비상금 통장' },
    { id: '6', date: `${y}-${m}-07`, type: 'expense', category: 'transport', amount: 62000, title: '대중교통 정기권', payment: 'KB국민카드', memo: '' },
    { id: '7', date: `${y}-${m}-09`, type: 'expense', category: 'shopping', amount: 89000, title: '의류 구매', payment: '삼성카드', memo: '' },
    { id: '8', date: `${y}-${m}-10`, type: 'expense', category: 'food', amount: 38000, title: '주말 장보기', payment: '신한카드', memo: '마트' },
  ];
};

export default function App() {
  const [transactions, setTransactions] = useState(() => {
    const saved = localStorage.getItem('anymoney_transactions');
    return saved ? JSON.parse(saved) : getInitialSampleData();
  });

  const [paymentMethods, setPaymentMethods] = useState(() => {
    const saved = localStorage.getItem('anymoney_payment_methods');
    return saved ? JSON.parse(saved) : DEFAULT_PAYMENT_METHODS;
  });

  const [budget, setBudget] = useState(() => {
    const saved = localStorage.getItem('anymoney_budget');
    return saved ? Number(saved) : 1500000;
  });

  const [currentDate, setCurrentDate] = useState(() => {
    const now = new Date();
    return { year: now.getFullYear(), month: now.getMonth() + 1 };
  });

  const [activeTab, setActiveTab] = useState('list'); // 'list' | 'stats'
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isCardManagerOpen, setIsCardManagerOpen] = useState(false);
  const [newCardName, setNewCardName] = useState('');
  const [editingId, setEditingId] = useState(null);
  const [isBudgetEditing, setIsBudgetEditing] = useState(false);
  const [budgetInput, setBudgetInput] = useState(String(budget));

  // 필터 상태
  const [searchQuery, setSearchQuery] = useState('');
  const [filterType, setFilterType] = useState('all');
  const [filterCategory, setFilterCategory] = useState('all');
  const [filterPayment, setFilterPayment] = useState('all');

  // 입력 폼 상태
  const todayStr = new Date().toISOString().split('T')[0];
  const [form, setForm] = useState({
    date: todayStr,
    type: 'expense',
    category: 'food',
    amount: '',
    title: '',
    payment: paymentMethods[0] || '신한카드',
    memo: '',
  });

  useEffect(() => {
    localStorage.setItem('anymoney_transactions', JSON.stringify(transactions));
  }, [transactions]);

  useEffect(() => {
    localStorage.setItem('anymoney_payment_methods', JSON.stringify(paymentMethods));
  }, [paymentMethods]);

  useEffect(() => {
    localStorage.setItem('anymoney_budget', String(budget));
  }, [budget]);

  // 기존 내역에만 존재하는 옛 결제수단('신용카드' 등)도 목록에 호환 표시
  const allAvailablePayments = useMemo(() => {
    const set = new Set(paymentMethods);
    transactions.forEach((t) => {
      if (t.payment) set.add(t.payment);
    });
    return Array.from(set);
  }, [paymentMethods, transactions]);

  const currentMonthPrefix = `${currentDate.year}-${String(currentDate.month).padStart(2, '0')}`;

  const monthlyTransactions = useMemo(() => {
    return transactions
      .filter((t) => t.date.startsWith(currentMonthPrefix))
      .sort((a, b) => b.date.localeCompare(a.date) || b.id.localeCompare(a.id));
  }, [transactions, currentMonthPrefix]);

  const summary = useMemo(() => {
    let income = 0;
    let expense = 0;
    let transfer = 0;
    monthlyTransactions.forEach((t) => {
      if (t.type === 'income') income += t.amount;
      else if (t.type === 'expense') expense += t.amount;
      else if (t.type === 'transfer') transfer += t.amount;
    });
    const daysInMonth = new Date(currentDate.year, currentDate.month, 0).getDate();
    const today = new Date();
    const passedDays =
      today.getFullYear() === currentDate.year && today.getMonth() + 1 === currentDate.month
        ? Math.max(1, today.getDate())
        : daysInMonth;

    return {
      income,
      expense,
      transfer,
      net: income - expense,
      dailyAvg: Math.round(expense / passedDays),
    };
  }, [monthlyTransactions, currentDate]);

  const filteredTransactions = useMemo(() => {
    return monthlyTransactions.filter((t) => {
      if (filterType !== 'all' && t.type !== filterType) return false;
      if (filterCategory !== 'all' && t.category !== filterCategory) return false;
      if (filterPayment !== 'all' && t.payment !== filterPayment) return false;
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const matchTitle = t.title.toLowerCase().includes(q);
        const matchMemo = (t.memo || '').toLowerCase().includes(q);
        const matchPay = (t.payment || '').toLowerCase().includes(q);
        if (!matchTitle && !matchMemo && !matchPay) return false;
      }
      return true;
    });
  }, [monthlyTransactions, filterType, filterCategory, filterPayment, searchQuery]);

  // 일별 그룹화
  const groupedByDate = useMemo(() => {
    const groups = {};
    filteredTransactions.forEach((t) => {
      if (!groups[t.date]) {
        groups[t.date] = { date: t.date, items: [], income: 0, expense: 0 };
      }
      groups[t.date].items.push(t);
      if (t.type === 'income') groups[t.date].income += t.amount;
      if (t.type === 'expense') groups[t.date].expense += t.amount;
    });
    return Object.values(groups).sort((a, b) => b.date.localeCompare(a.date));
  }, [filteredTransactions]);

  // 카테고리별 지출 통계
  const categoryStats = useMemo(() => {
    const map = {};
    monthlyTransactions
      .filter((t) => t.type === 'expense')
      .forEach((t) => {
        map[t.category] = (map[t.category] || 0) + t.amount;
      });
    return CATEGORIES.expense
      .map((cat) => ({
        ...cat,
        amount: map[cat.id] || 0,
        percent: summary.expense > 0 ? Math.round(((map[cat.id] || 0) / summary.expense) * 1000) / 10 : 0,
      }))
      .filter((c) => c.amount > 0)
      .sort((a, b) => b.amount - a.amount);
  }, [monthlyTransactions, summary.expense]);

  // 결제수단(카드사)별 지출 통계
  const paymentStats = useMemo(() => {
    const map = {};
    const countMap = {};
    monthlyTransactions
      .filter((t) => t.type === 'expense')
      .forEach((t) => {
        const key = t.payment || '미지정';
        map[key] = (map[key] || 0) + t.amount;
        countMap[key] = (countMap[key] || 0) + 1;
      });
    return Object.entries(map)
      .map(([name, amount]) => ({
        name,
        amount,
        count: countMap[name] || 0,
        percent: summary.expense > 0 ? Math.round((amount / summary.expense) * 1000) / 10 : 0,
        color: CARD_COLORS[name] || '#3b82f6',
      }))
      .sort((a, b) => b.amount - a.amount);
  }, [monthlyTransactions, summary.expense]);

  const handlePrevMonth = () => {
    setCurrentDate((prev) =>
      prev.month === 1 ? { year: prev.year - 1, month: 12 } : { year: prev.year, month: prev.month - 1 }
    );
  };

  const handleNextMonth = () => {
    setCurrentDate((prev) =>
      prev.month === 12 ? { year: prev.year + 1, month: 1 } : { year: prev.year, month: prev.month + 1 }
    );
  };

  const openAddModal = () => {
    setEditingId(null);
    const defaultDate = todayStr.startsWith(currentMonthPrefix) ? todayStr : `${currentMonthPrefix}-01`;
    setForm({
      date: defaultDate,
      type: 'expense',
      category: 'food',
      amount: '',
      title: '',
      payment: paymentMethods[0] || '신한카드',
      memo: '',
    });
    setIsModalOpen(true);
  };

  const openEditModal = (item) => {
    setEditingId(item.id);
    setForm({
      date: item.date,
      type: item.type,
      category: item.category,
      amount: String(item.amount),
      title: item.title,
      payment: item.payment || paymentMethods[0] || '신한카드',
      memo: item.memo || '',
    });
    setIsModalOpen(true);
  };

  const handleTypeChange = (newType) => {
    setForm((prev) => ({
      ...prev,
      type: newType,
      category: CATEGORIES[newType][0].id,
      payment: newType === 'income' || newType === 'transfer' ? '계좌이체' : prev.payment,
    }));
  };

  const addQuickAmount = (delta) => {
    setForm((prev) => ({
      ...prev,
      amount: String((Number(prev.amount) || 0) + delta),
    }));
  };

  const handleSaveTransaction = (e) => {
    e.preventDefault();
    const numericAmount = Number(form.amount);
    if (!numericAmount || numericAmount <= 0) {
      alert('올바른 금액을 입력해 주세요.');
      return;
    }
    const catObj = getCategoryInfo(form.type, form.category);
    const finalTitle = form.title.trim() || catObj.name;

    if (editingId) {
      setTransactions((prev) =>
        prev.map((t) =>
          t.id === editingId
            ? { ...t, ...form, amount: numericAmount, title: finalTitle }
            : t
        )
      );
    } else {
      const newItem = {
        id: String(Date.now()),
        ...form,
        amount: numericAmount,
        title: finalTitle,
      };
      setTransactions((prev) => [newItem, ...prev]);
    }
    setIsModalOpen(false);
  };

  const handleDelete = (id) => {
    if (window.confirm('이 내역을 삭제하시겠습니까?')) {
      setTransactions((prev) => prev.filter((t) => t.id !== id));
    }
  };

  const handleAddCardMethod = (e) => {
    e.preventDefault();
    const trimmed = newCardName.trim();
    if (!trimmed) return;
    if (paymentMethods.includes(trimmed)) {
      alert('이미 등록된 결제수단입니다.');
      return;
    }
    setPaymentMethods((prev) => [trimmed, ...prev]);
    setForm((prev) => ({ ...prev, payment: trimmed }));
    setNewCardName('');
  };

  const handleRemoveCardMethod = (name) => {
    if (paymentMethods.length <= 1) {
      alert('최소 1개의 결제수단은 유지해야 합니다.');
      return;
    }
    setPaymentMethods((prev) => prev.filter((item) => item !== name));
    if (filterPayment === name) setFilterPayment('all');
  };

  const handleExportCSV = () => {
    const headers = ['날짜', '구분', '카테고리', '내용', '금액', '결제수단(카드사)', '메모'];
    const typeLabel = { expense: '지출', income: '수입', transfer: '이체' };
    const rows = monthlyTransactions.map((t) => [
      t.date,
      typeLabel[t.type] || t.type,
      getCategoryInfo(t.type, t.category).name,
      `"${(t.title || '').replace(/"/g, '""')}"`,
      t.amount,
      t.payment || '',
      `"${(t.memo || '').replace(/"/g, '""')}"`,
    ]);
    const csvContent = '\uFEFF' + [headers.join(','), ...rows.map((r) => r.join(','))].join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `Gods_plan_가계부_${currentMonthPrefix}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleResetSample = () => {
    if (window.confirm('현재 데이터를 초기화하고 샘플 데이터를 복원하시겠습니까?')) {
      setTransactions(getInitialSampleData());
      setPaymentMethods(DEFAULT_PAYMENT_METHODS);
    }
  };

  const getCategoryInfo = (type, catId) => {
    const list = CATEGORIES[type] || [];
    return list.find((c) => c.id === catId) || { id: catId, name: '기타', icon: 'Coins', color: '#64748b' };
  };

  const formatMoney = (num) => Number(num || 0).toLocaleString('ko-KR') + '원';

  const getDayOfWeek = (dateStr) => {
    const days = ['일', '월', '화', '수', '목', '금', '토'];
    const d = new Date(dateStr);
    return days[d.getDay()];
  };

  const donutGradient = useMemo(() => {
    if (categoryStats.length === 0) return '#e2e8f0 0% 100%';
    let acc = 0;
    const stops = categoryStats.map((stat) => {
      const start = acc;
      acc += stat.percent;
      return `${stat.color} ${start}% ${Math.min(100, acc)}%`;
    });
    return stops.join(', ');
  }, [categoryStats]);

  const budgetPercent = budget > 0 ? Math.min(100, Math.round((summary.expense / budget) * 100)) : 0;

  return (
    <div style={styles.appWrapper}>
      {/* 상단 헤더 */}
      <header style={styles.header}>
        <div style={styles.headerInner}>
          <div style={styles.logoGroup}>
            <div style={styles.logoIcon}>
              <Wallet size={20} color="#fff" />
            </div>
            <span style={styles.logoText}>God's plan</span>
          </div>

          <div style={styles.monthNav}>
            <button onClick={handlePrevMonth} style={styles.iconBtn} title="이전 달">
              <ChevronLeft size={20} />
            </button>
            <span style={styles.monthLabel}>
              {currentDate.year}년 {currentDate.month}월
            </span>
            <button onClick={handleNextMonth} style={styles.iconBtn} title="다음 달">
              <ChevronRight size={20} />
            </button>
          </div>

          <div style={styles.headerActions}>
            <button onClick={() => setIsCardManagerOpen(true)} style={styles.secondaryBtn} title="카드사 관리">
              <CreditCard size={15} />
              <span style={styles.btnText}>카드 관리</span>
            </button>
            <button onClick={handleExportCSV} style={styles.secondaryBtn} title="CSV 다운로드">
              <Download size={15} />
              <span style={styles.btnText}>CSV</span>
            </button>
            <button onClick={handleResetSample} style={styles.secondaryBtn} title="샘플 복원">
              <RotateCcw size={15} />
              <span style={styles.btnText}>초기화</span>
            </button>
          </div>
        </div>
      </header>

      <main style={styles.container}>
        {/* 월별 요약 카드 4종 */}
        <section style={styles.summaryGrid}>
          <div style={styles.summaryCard}>
            <div style={styles.summaryTop}>
              <span style={styles.summaryLabel}>총 수입</span>
              <TrendingUp size={16} color="#10b981" />
            </div>
            <div style={{ ...styles.summaryValue, color: '#10b981' }}>{formatMoney(summary.income)}</div>
          </div>

          <div style={styles.summaryCard}>
            <div style={styles.summaryTop}>
              <span style={styles.summaryLabel}>총 지출</span>
              <TrendingDown size={16} color="#ef4444" />
            </div>
            <div style={{ ...styles.summaryValue, color: '#ef4444' }}>{formatMoney(summary.expense)}</div>
          </div>

          <div style={styles.summaryCard}>
            <div style={styles.summaryTop}>
              <span style={styles.summaryLabel}>순수익 (수입-지출)</span>
              <Wallet size={16} color="#3b82f6" />
            </div>
            <div style={{ ...styles.summaryValue, color: summary.net >= 0 ? '#1e293b' : '#ef4444' }}>
              {summary.net > 0 ? '+' : ''}
              {formatMoney(summary.net)}
            </div>
          </div>

          <div style={styles.summaryCard}>
            <div style={styles.summaryTop}>
              <span style={styles.summaryLabel}>일평균 지출</span>
              <Coins size={16} color="#f59e0b" />
            </div>
            <div style={styles.summaryValue}>{formatMoney(summary.dailyAvg)}</div>
          </div>
        </section>

        {/* 예산 게이지 바 */}
        <section style={styles.card}>
          <div style={styles.budgetHeader}>
            <div>
              <span style={styles.sectionTitle}>이번 달 지출 예산</span>
              {!isBudgetEditing ? (
                <span style={styles.budgetSub}>
                  {formatMoney(summary.expense)} / <strong>{formatMoney(budget)}</strong> ({budgetPercent}%)
                </span>
              ) : (
                <div style={styles.budgetEditRow}>
                  <input
                    type="number"
                    value={budgetInput}
                    onChange={(e) => setBudgetInput(e.target.value)}
                    style={styles.smallInput}
                  />
                  <button
                    onClick={() => {
                      setBudget(Math.max(0, Number(budgetInput) || 0));
                      setIsBudgetEditing(false);
                    }}
                    style={styles.primarySmallBtn}
                  >
                    저장
                  </button>
                </div>
              )}
            </div>
            {!isBudgetEditing && (
              <button
                onClick={() => {
                  setBudgetInput(String(budget));
                  setIsBudgetEditing(true);
                }}
                style={styles.textBtn}
              >
                목표 수정
              </button>
            )}
          </div>
          <div style={styles.progressTrack}>
            <div
              style={{
                ...styles.progressFill,
                width: `${budgetPercent}%`,
                backgroundColor: budgetPercent >= 90 ? '#ef4444' : budgetPercent >= 70 ? '#f59e0b' : '#3b82f6',
              }}
            />
          </div>
          <div style={styles.budgetFooter}>
            <span>남은 예산: {formatMoney(Math.max(0, budget - summary.expense))}</span>
            {summary.expense > budget && (
              <span style={{ color: '#ef4444', fontWeight: 600 }}>
                예산 {formatMoney(summary.expense - budget)} 초과
              </span>
            )}
          </div>
        </section>

        {/* 탭 전환 & 내역 추가 버튼 */}
        <div style={styles.toolbar}>
          <div style={styles.tabGroup}>
            <button
              onClick={() => setActiveTab('list')}
              style={activeTab === 'list' ? styles.activeTab : styles.inactiveTab}
            >
              <List size={16} /> 일별 내역 ({filteredTransactions.length})
            </button>
            <button
              onClick={() => setActiveTab('stats')}
              style={activeTab === 'stats' ? styles.activeTab : styles.inactiveTab}
            >
              <PieChart size={16} /> 카테고리 · 카드 통계
            </button>
          </div>

          <button onClick={openAddModal} style={styles.addBtn}>
            <Plus size={18} /> 내역 입력
          </button>
        </div>

        {/* 일별 내역 탭 */}
        {activeTab === 'list' && (
          <>
            {/* 검색 & 필터 바 */}
            <div style={styles.filterBar}>
              <div style={styles.searchBox}>
                <Search size={16} color="#94a3b8" />
                <input
                  type="text"
                  placeholder="내용, 메모, 카드사 검색..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  style={styles.searchInput}
                />
                {searchQuery && (
                  <button onClick={() => setSearchQuery('')} style={styles.clearSearch}>
                    <X size={14} />
                  </button>
                )}
              </div>

              <select
                value={filterType}
                onChange={(e) => {
                  setFilterType(e.target.value);
                  setFilterCategory('all');
                }}
                style={styles.select}
              >
                <option value="all">전체 구분</option>
                <option value="expense">지출만</option>
                <option value="income">수입만</option>
                <option value="transfer">이체만</option>
              </select>

              <select
                value={filterPayment}
                onChange={(e) => setFilterPayment(e.target.value)}
                style={styles.select}
              >
                <option value="all">전체 결제수단/카드</option>
                {allAvailablePayments.map((pm) => (
                  <option key={pm} value={pm}>
                    {pm}
                  </option>
                ))}
              </select>

              <select
                value={filterCategory}
                onChange={(e) => setFilterCategory(e.target.value)}
                style={styles.select}
              >
                <option value="all">전체 카테고리</option>
                {(filterType === 'all'
                  ? [...CATEGORIES.expense, ...CATEGORIES.income, ...CATEGORIES.transfer]
                  : CATEGORIES[filterType] || []
                ).map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name}
                  </option>
                ))}
              </select>
            </div>

            {/* 거래 리스트 */}
            {groupedByDate.length === 0 ? (
              <div style={styles.emptyState}>
                <p>조건에 해당하는 거래 내역이 없습니다.</p>
                <button onClick={openAddModal} style={styles.primarySmallBtn}>
                  첫 내역 등록하기
                </button>
              </div>
            ) : (
              <div style={styles.dateGroupList}>
                {groupedByDate.map((group) => (
                  <div key={group.date} style={styles.dayCard}>
                    <div style={styles.dayHeader}>
                      <span style={styles.dayDate}>
                        {group.date.slice(5).replace('-', '월 ')}일 ({getDayOfWeek(group.date)})
                      </span>
                      <div style={styles.dayTotals}>
                        {group.income > 0 && (
                          <span style={{ color: '#10b981', marginRight: 10 }}>
                            +{group.income.toLocaleString()}원
                          </span>
                        )}
                        {group.expense > 0 && (
                          <span style={{ color: '#ef4444' }}>-{group.expense.toLocaleString()}원</span>
                        )}
                      </div>
                    </div>

                    <div>
                      {group.items.map((item) => {
                        const cat = getCategoryInfo(item.type, item.category);
                        const IconComp = ICON_MAP[cat.icon] || Coins;
                        const badgeColor = CARD_COLORS[item.payment] || '#475569';
                        return (
                          <div key={item.id} style={styles.txRow}>
                            <div style={{ ...styles.catBadge, backgroundColor: `${cat.color}18`, color: cat.color }}>
                              <IconComp size={18} />
                            </div>
                            <div style={styles.txInfo}>
                              <div style={styles.txTitleRow}>
                                <span style={styles.txTitle}>{item.title}</span>
                                <span style={styles.txCatTag}>{cat.name}</span>
                              </div>
                              <div style={styles.txSub}>
                                <span
                                  style={{
                                    ...styles.cardPill,
                                    color: badgeColor,
                                    borderColor: `${badgeColor}40`,
                                    backgroundColor: `${badgeColor}0d`,
                                  }}
                                >
                                  {item.payment}
                                </span>
                                {item.memo && <span style={{ marginLeft: 6 }}>· {item.memo}</span>}
                              </div>
                            </div>
                            <div style={styles.txRight}>
                              <span
                                style={{
                                  ...styles.txAmount,
                                  color:
                                    item.type === 'income'
                                      ? '#10b981'
                                      : item.type === 'expense'
                                      ? '#1e293b'
                                      : '#6366f1',
                                }}
                              >
                                {item.type === 'income' ? '+' : item.type === 'expense' ? '-' : ''}
                                {item.amount.toLocaleString()}원
                              </span>
                              <div style={styles.rowActions}>
                                <button onClick={() => openEditModal(item)} style={styles.miniBtn} title="수정">
                                  <Edit3 size={14} />
                                </button>
                                <button onClick={() => handleDelete(item.id)} style={styles.miniBtn} title="삭제">
                                  <Trash2 size={14} />
                                </button>
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </>
        )}

        {/* 카테고리 & 카드사 통계 탭 */}
        {activeTab === 'stats' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <section style={styles.card}>
              <h3 style={styles.sectionTitle}>카테고리별 지출 분석</h3>
              {categoryStats.length === 0 ? (
                <div style={styles.emptyState}>이번 달 지출 내역이 없습니다.</div>
              ) : (
                <div style={styles.statsLayout}>
                  <div style={styles.donutWrapper}>
                    <div style={{ ...styles.donutChart, background: `conic-gradient(${donutGradient})` }}>
                      <div style={styles.donutHole}>
                        <span style={styles.donutLabel}>총 지출</span>
                        <span style={styles.donutValue}>{summary.expense.toLocaleString()}원</span>
                      </div>
                    </div>
                  </div>

                  <div style={styles.statList}>
                    {categoryStats.map((stat) => {
                      const IconComp = ICON_MAP[stat.icon] || Coins;
                      return (
                        <div key={stat.id} style={styles.statRow}>
                          <div style={styles.statLeft}>
                            <div style={{ ...styles.catBadgeSmall, backgroundColor: `${stat.color}20`, color: stat.color }}>
                              <IconComp size={15} />
                            </div>
                            <span style={styles.statName}>{stat.name}</span>
                            <span style={styles.statPercent}>{stat.percent}%</span>
                          </div>
                          <span style={styles.statAmount}>{formatMoney(stat.amount)}</span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
            </section>

            {/* 카드사 / 결제수단별 지출 합계 */}
            <section style={styles.card}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
                <h3 style={styles.sectionTitle}>결제수단(카드사)별 지출 합계</h3>
                <button onClick={() => setIsCardManagerOpen(true)} style={styles.textBtn}>
                  + 카드 추가/관리
                </button>
              </div>
              {paymentStats.length === 0 ? (
                <div style={styles.emptyState}>이번 달 지출 내역이 없습니다.</div>
              ) : (
                <div style={styles.statList}>
                  {paymentStats.map((pm) => (
                    <div key={pm.name} style={styles.cardStatItem}>
                      <div style={styles.cardStatTop}>
                        <div style={styles.statLeft}>
                          <CreditCard size={16} color={pm.color} />
                          <span style={styles.statName}>{pm.name}</span>
                          <span style={styles.statPercent}>
                            {pm.count}건 · {pm.percent}%
                          </span>
                        </div>
                        <span style={styles.statAmount}>{formatMoney(pm.amount)}</span>
                      </div>
                      <div style={styles.miniTrack}>
                        <div
                          style={{
                            height: '100%',
                            width: `${pm.percent}%`,
                            backgroundColor: pm.color,
                            borderRadius: 999,
                          }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </section>
          </div>
        )}
      </main>

      {/* 거래 입력/수정 모달 */}
      {isModalOpen && (
        <div style={styles.modalBackdrop}>
          <div style={styles.modalCard}>
            <div style={styles.modalHeader}>
              <h3 style={{ margin: 0, fontSize: 18 }}>{editingId ? '내역 수정' : '새 내역 입력'}</h3>
              <button onClick={() => setIsModalOpen(false)} style={styles.iconBtn}>
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSaveTransaction} style={styles.form}>
              {/* 구분 선택 */}
              <div style={styles.typeSelector}>
                {[
                  { id: 'expense', label: '지출', activeColor: '#ef4444' },
                  { id: 'income', label: '수입', activeColor: '#10b981' },
                  { id: 'transfer', label: '이체', activeColor: '#6366f1' },
                ].map((t) => (
                  <button
                    type="button"
                    key={t.id}
                    onClick={() => handleTypeChange(t.id)}
                    style={{
                      ...styles.typeBtn,
                      backgroundColor: form.type === t.id ? t.activeColor : '#f1f5f9',
                      color: form.type === t.id ? '#fff' : '#475569',
                    }}
                  >
                    {t.label}
                  </button>
                ))}
              </div>

              {/* 금액 입력 + 빠른 버튼 */}
              <div>
                <label style={styles.label}>금액 (원)</label>
                <input
                  type="number"
                  required
                  placeholder="0"
                  value={form.amount}
                  onChange={(e) => setForm({ ...form, amount: e.target.value })}
                  style={styles.amountInput}
                />
                <div style={styles.quickAmountRow}>
                  {[1000, 5000, 10000, 50000].map((val) => (
                    <button
                      type="button"
                      key={val}
                      onClick={() => addQuickAmount(val)}
                      style={styles.quickChip}
                    >
                      +{val >= 10000 ? `${val / 10000}만` : `${val / 1000}천`}
                    </button>
                  ))}
                  <button
                    type="button"
                    onClick={() => setForm({ ...form, amount: '' })}
                    style={{ ...styles.quickChip, color: '#ef4444' }}
                  >
                    지움
                  </button>
                </div>
              </div>

              {/* 결제수단 / 카드사 선택 칩 */}
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
                  <label style={{ ...styles.label, marginBottom: 0 }}>결제수단 (카드사 선택)</label>
                  <button
                    type="button"
                    onClick={() => setIsCardManagerOpen(true)}
                    style={styles.textBtn}
                  >
                    + 새 카드 추가
                  </button>
                </div>
                <div style={styles.paymentChipGrid}>
                  {allAvailablePayments.map((pm) => {
                    const selected = form.payment === pm;
                    const accent = CARD_COLORS[pm] || '#2563eb';
                    return (
                      <button
                        type="button"
                        key={pm}
                        onClick={() => setForm({ ...form, payment: pm })}
                        style={{
                          ...styles.paymentChip,
                          borderColor: selected ? accent : '#e2e8f0',
                          backgroundColor: selected ? accent : '#fff',
                          color: selected ? '#fff' : '#334155',
                          fontWeight: selected ? 600 : 400,
                        }}
                      >
                        {pm}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* 카테고리 아이콘 그리드 */}
              <div>
                <label style={styles.label}>카테고리</label>
                <div style={styles.catGrid}>
                  {(CATEGORIES[form.type] || []).map((cat) => {
                    const IconComp = ICON_MAP[cat.icon] || Coins;
                    const selected = form.category === cat.id;
                    return (
                      <button
                        type="button"
                        key={cat.id}
                        onClick={() => setForm({ ...form, category: cat.id })}
                        style={{
                          ...styles.catGridItem,
                          borderColor: selected ? cat.color : '#e2e8f0',
                          backgroundColor: selected ? `${cat.color}12` : '#fff',
                        }}
                      >
                        <IconComp size={18} color={cat.color} />
                        <span style={{ fontSize: 12, fontWeight: selected ? 600 : 400 }}>{cat.name}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* 날짜 & 내용 */}
              <div style={styles.twoCol}>
                <div>
                  <label style={styles.label}>날짜</label>
                  <input
                    type="date"
                    required
                    value={form.date}
                    onChange={(e) => setForm({ ...form, date: e.target.value })}
                    style={styles.input}
                  />
                </div>
                <div>
                  <label style={styles.label}>내용 (비워두면 카테고리명)</label>
                  <input
                    type="text"
                    placeholder="예: 점심 식사, 주유"
                    value={form.title}
                    onChange={(e) => setForm({ ...form, title: e.target.value })}
                    style={styles.input}
                  />
                </div>
              </div>

              <div>
                <label style={styles.label}>메모 (선택)</label>
                <input
                  type="text"
                  placeholder="추가 메모 입력"
                  value={form.memo}
                  onChange={(e) => setForm({ ...form, memo: e.target.value })}
                  style={styles.input}
                />
              </div>

              <button type="submit" style={styles.submitBtn}>
                <Check size={18} /> {editingId ? '수정 완료' : '저장하기'}
              </button>
            </form>
          </div>
        </div>
      )}

      {/* 카드사 / 결제수단 관리 모달 */}
      {isCardManagerOpen && (
        <div style={styles.modalBackdrop}>
          <div style={{ ...styles.modalCard, maxWidth: 400 }}>
            <div style={styles.modalHeader}>
              <h3 style={{ margin: 0, fontSize: 17 }}>결제수단 · 카드사 관리</h3>
              <button onClick={() => setIsCardManagerOpen(false)} style={styles.iconBtn}>
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleAddCardMethod} style={{ display: 'flex', gap: 8, marginBottom: 14 }}>
              <input
                type="text"
                placeholder="예: 신한 Mr.Life, 현대 M카드"
                value={newCardName}
                onChange={(e) => setNewCardName(e.target.value)}
                style={styles.input}
              />
              <button type="submit" style={{ ...styles.primarySmallBtn, whiteSpace: 'nowrap' }}>
                추가
              </button>
            </form>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 6, maxHeight: 280, overflowY: 'auto' }}>
              {paymentMethods.map((pm) => (
                <div
                  key={pm}
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    padding: '8px 12px',
                    borderRadius: 8,
                    backgroundColor: '#f8fafc',
                    border: '1px solid #e2e8f0',
                  }}
                >
                  <span style={{ fontSize: 14, fontWeight: 500 }}>{pm}</span>
                  <button
                    type="button"
                    onClick={() => handleRemoveCardMethod(pm)}
                    style={styles.miniBtn}
                    title="목록에서 제거"
                  >
                    <Trash2 size={15} />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

const styles = {
  appWrapper: {
    minHeight: '100vh',
    backgroundColor: '#f8fafc',
    color: '#1e293b',
    fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
    paddingBottom: 60,
  },
  header: {
    backgroundColor: '#ffffff',
    borderBottom: '1px solid #e2e8f0',
    position: 'sticky',
    top: 0,
    zIndex: 20,
  },
  headerInner: {
    maxWidth: 920,
    margin: '0 auto',
    padding: '12px 16px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
    flexWrap: 'wrap',
  },
  logoGroup: { display: 'flex', alignItems: 'center', gap: 8 },
  logoIcon: {
    width: 32,
    height: 32,
    borderRadius: 8,
    backgroundColor: '#2563eb',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoText: { fontWeight: 700, fontSize: 17, letterSpacing: '-0.3px' },
  monthNav: { display: 'flex', alignItems: 'center', gap: 8 },
  monthLabel: { fontWeight: 700, fontSize: 16, minWidth: 95, textAlign: 'center' },
  iconBtn: {
    background: 'none',
    border: '1px solid #e2e8f0',
    borderRadius: 8,
    padding: 6,
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    color: '#475569',
  },
  headerActions: { display: 'flex', gap: 6 },
  secondaryBtn: {
    display: 'flex',
    alignItems: 'center',
    gap: 4,
    padding: '6px 10px',
    borderRadius: 8,
    border: '1px solid #e2e8f0',
    backgroundColor: '#fff',
    fontSize: 13,
    cursor: 'pointer',
    color: '#475569',
  },
  btnText: { fontWeight: 500 },
  container: { maxWidth: 920, margin: '0 auto', padding: '20px 16px', display: 'flex', flexDirection: 'column', gap: 16 },
  summaryGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(190px, 1fr))',
    gap: 12,
  },
  summaryCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    border: '1px solid #e2e8f0',
    boxShadow: '0 1px 2px rgba(0,0,0,0.03)',
  },
  summaryTop: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 },
  summaryLabel: { fontSize: 13, color: '#64748b', fontWeight: 500 },
  summaryValue: { fontSize: 20, fontWeight: 700 },
  card: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 18,
    border: '1px solid #e2e8f0',
  },
  budgetHeader: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 },
  sectionTitle: { fontWeight: 700, fontSize: 15, marginRight: 10, marginTop: 0, marginBottom: 0 },
  budgetSub: { fontSize: 13, color: '#64748b' },
  budgetEditRow: { display: 'inline-flex', gap: 6, alignItems: 'center' },
  smallInput: { padding: '4px 8px', borderRadius: 6, border: '1px solid #cbd5e1', width: 120, fontSize: 13 },
  primarySmallBtn: {
    padding: '6px 14px',
    borderRadius: 8,
    border: 'none',
    backgroundColor: '#2563eb',
    color: '#fff',
    fontSize: 13,
    fontWeight: 600,
    cursor: 'pointer',
  },
  textBtn: { background: 'none', border: 'none', color: '#2563eb', fontSize: 13, fontWeight: 600, cursor: 'pointer' },
  progressTrack: { height: 10, backgroundColor: '#f1f5f9', borderRadius: 999, overflow: 'hidden' },
  progressFill: { height: '100%', transition: 'width 0.3s ease' },
  budgetFooter: { display: 'flex', justifyContent: 'space-between', fontSize: 12, color: '#64748b', marginTop: 8 },
  toolbar: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10 },
  tabGroup: { display: 'flex', backgroundColor: '#e2e8f0', padding: 4, borderRadius: 10, gap: 4 },
  activeTab: {
    display: 'flex',
    alignItems: 'center',
    gap: 6,
    padding: '7px 14px',
    borderRadius: 8,
    border: 'none',
    backgroundColor: '#fff',
    color: '#1e293b',
    fontWeight: 600,
    fontSize: 13,
    cursor: 'pointer',
    boxShadow: '0 1px 2px rgba(0,0,0,0.06)',
  },
  inactiveTab: {
    display: 'flex',
    alignItems: 'center',
    gap: 6,
    padding: '7px 14px',
    borderRadius: 8,
    border: 'none',
    backgroundColor: 'transparent',
    color: '#64748b',
    fontWeight: 500,
    fontSize: 13,
    cursor: 'pointer',
  },
  addBtn: {
    display: 'flex',
    alignItems: 'center',
    gap: 6,
    padding: '9px 16px',
    borderRadius: 10,
    border: 'none',
    backgroundColor: '#2563eb',
    color: '#fff',
    fontWeight: 600,
    fontSize: 14,
    cursor: 'pointer',
  },
  filterBar: { display: 'flex', gap: 8, flexWrap: 'wrap' },
  searchBox: {
    flex: 1,
    minWidth: 180,
    display: 'flex',
    alignItems: 'center',
    gap: 8,
    backgroundColor: '#fff',
    border: '1px solid #e2e8f0',
    borderRadius: 10,
    padding: '8px 12px',
  },
  searchInput: { border: 'none', outline: 'none', width: '100%', fontSize: 14 },
  clearSearch: { background: 'none', border: 'none', cursor: 'pointer', color: '#94a3b8', display: 'flex' },
  select: {
    padding: '8px 12px',
    borderRadius: 10,
    border: '1px solid #e2e8f0',
    backgroundColor: '#fff',
    fontSize: 13,
    color: '#334155',
  },
  dateGroupList: { display: 'flex', flexDirection: 'column', gap: 12 },
  dayCard: { backgroundColor: '#fff', borderRadius: 12, border: '1px solid #e2e8f0', overflow: 'hidden' },
  dayHeader: {
    backgroundColor: '#f8fafc',
    padding: '10px 16px',
    borderBottom: '1px solid #f1f5f9',
    display: 'flex',
    justifyContent: 'space-between',
    fontSize: 13,
    fontWeight: 600,
  },
  dayDate: { color: '#475569' },
  dayTotals: { fontSize: 13 },
  txRow: {
    display: 'flex',
    alignItems: 'center',
    gap: 12,
    padding: '12px 16px',
    borderBottom: '1px solid #f8fafc',
  },
  catBadge: {
    width: 38,
    height: 38,
    borderRadius: 10,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
  },
  txInfo: { flex: 1, minWidth: 0 },
  txTitleRow: { display: 'flex', alignItems: 'center', gap: 6, marginBottom: 4 },
  txTitle: { fontWeight: 600, fontSize: 14, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' },
  txCatTag: {
    fontSize: 11,
    padding: '2px 6px',
    borderRadius: 4,
    backgroundColor: '#f1f5f9',
    color: '#64748b',
    flexShrink: 0,
  },
  txSub: { fontSize: 12, color: '#94a3b8', display: 'flex', alignItems: 'center', flexWrap: 'wrap' },
  cardPill: {
    fontSize: 11,
    fontWeight: 600,
    padding: '1px 7px',
    borderRadius: 999,
    border: '1px solid',
  },
  txRight: { display: 'flex', alignItems: 'center', gap: 10 },
  txAmount: { fontWeight: 700, fontSize: 15 },
  rowActions: { display: 'flex', gap: 4 },
  miniBtn: {
    background: 'none',
    border: 'none',
    color: '#94a3b8',
    cursor: 'pointer',
    padding: 4,
    borderRadius: 6,
  },
  emptyState: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 40,
    textAlign: 'center',
    color: '#94a3b8',
    border: '1px solid #e2e8f0',
  },
  statsLayout: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: 24,
    alignItems: 'center',
    marginTop: 16,
  },
  donutWrapper: { flex: '0 0 200px', display: 'flex', justifyContent: 'center', margin: '0 auto' },
  donutChart: {
    width: 190,
    height: 190,
    borderRadius: '50%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  donutHole: {
    width: 120,
    height: 120,
    borderRadius: '50%',
    backgroundColor: '#fff',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 8,
    textAlign: 'center',
  },
  donutLabel: { fontSize: 12, color: '#64748b' },
  donutValue: { fontSize: 14, fontWeight: 700, marginTop: 2 },
  statList: { flex: 1, minWidth: 240, display: 'flex', flexDirection: 'column', gap: 10 },
  statRow: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '8px 12px',
    borderRadius: 8,
    backgroundColor: '#f8fafc',
  },
  cardStatItem: {
    padding: '10px 12px',
    borderRadius: 8,
    backgroundColor: '#f8fafc',
    display: 'flex',
    flexDirection: 'column',
    gap: 6,
  },
  cardStatTop: { display: 'flex', justifyContent: 'space-between', alignItems: 'center' },
  miniTrack: { height: 6, backgroundColor: '#e2e8f0', borderRadius: 999, overflow: 'hidden' },
  statLeft: { display: 'flex', alignItems: 'center', gap: 8 },
  catBadgeSmall: { width: 28, height: 28, borderRadius: 7, display: 'flex', alignItems: 'center', justifyContent: 'center' },
  statName: { fontWeight: 600, fontSize: 14 },
  statPercent: { fontSize: 12, color: '#64748b' },
  statAmount: { fontWeight: 700, fontSize: 14 },
  modalBackdrop: {
    position: 'fixed',
    inset: 0,
    backgroundColor: 'rgba(15, 23, 42, 0.5)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 16,
    zIndex: 50,
  },
  modalCard: {
    backgroundColor: '#fff',
    borderRadius: 16,
    width: '100%',
    maxWidth: 480,
    maxHeight: '90vh',
    overflowY: 'auto',
    padding: 20,
  },
  modalHeader: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 },
  form: { display: 'flex', flexDirection: 'column', gap: 14 },
  typeSelector: { display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 8 },
  typeBtn: {
    padding: '10px 0',
    borderRadius: 10,
    border: 'none',
    fontWeight: 700,
    fontSize: 14,
    cursor: 'pointer',
  },
  label: { display: 'block', fontSize: 12, fontWeight: 600, color: '#475569', marginBottom: 6 },
  amountInput: {
    width: '100%',
    boxSizing: 'border-box',
    padding: '10px 12px',
    fontSize: 20,
    fontWeight: 700,
    borderRadius: 10,
    border: '1px solid #cbd5e1',
  },
  quickAmountRow: { display: 'flex', gap: 6, marginTop: 6, flexWrap: 'wrap' },
  quickChip: {
    padding: '5px 10px',
    borderRadius: 6,
    border: '1px solid #e2e8f0',
    backgroundColor: '#f8fafc',
    fontSize: 12,
    fontWeight: 600,
    cursor: 'pointer',
  },
  paymentChipGrid: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: 6,
  },
  paymentChip: {
    padding: '6px 10px',
    borderRadius: 8,
    border: '1px solid #e2e8f0',
    fontSize: 12,
    cursor: 'pointer',
  },
  catGrid: { display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 6 },
  catGridItem: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: 4,
    padding: '8px 4px',
    borderRadius: 10,
    border: '1px solid #e2e8f0',
    cursor: 'pointer',
  },
  twoCol: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 },
  input: {
    width: '100%',
    boxSizing: 'border-box',
    padding: '9px 12px',
    borderRadius: 10,
    border: '1px solid #cbd5e1',
    fontSize: 14,
  },
  submitBtn: {
    marginTop: 4,
    padding: '12px',
    borderRadius: 10,
    border: 'none',
    backgroundColor: '#2563eb',
    color: '#fff',
    fontWeight: 700,
    fontSize: 15,
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
  },
};