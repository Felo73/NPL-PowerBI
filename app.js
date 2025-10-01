// لوحة تحكم NPL المتطورة للقطاع المصرفي المصري - الإصدار المحسن Premium
class AdvancedNPLDashboard {
    constructor() {
        // البيانات الرسمية المحدثة - مع بيانات Power BI
        this.data = {
            years: [2020, 2021, 2022, 2023, 2024],
            // بيانات Power BI - بالمليارات
            totalLoansInBillions: [2500, 2700, 2900, 3100, 3300],
            nplAmounts: [100, 92, 96, 93, 76],
            overallNPL: [4.0, 3.4, 3.3, 3.0, 2.3],
            // نسب NPL لكل فئة (من تقارير الاستقرار المالي)
            persons: [4.2, 3.6, 3.5, 3.2, 2.6],
            sme: [1.2, 1.0, 0.9, 0.85, 0.8],
            corporates: [3.5, 3.2, 3.1, 3.0, 2.7],
            // أسباب التعثر مع الأيقونات
            reasons: {
                "📈 التضخم": 35,
                "👥 البطالة": 25,
                "💧 السيولة": 20,
                "📊 الفائدة": 15,
                "🚨 طوارئ": 5
            },
            // بيانات إضافية
            kpis: {
                currentNPL: 2.3,
                totalLoans: 3.3,
                improvement: 1.7,
                bankHealth: 87
            }
        };
        
        this.charts = {};
        this.currentCategory = 'all';
        this.currentTheme = 'light';
        this.refreshTimers = {};
        this.observedElements = new Set();
        
        this.init();
    }

    // تهيئة التطبيق مع التحسينات
    async init() {
        try {
            await this.showLoadingScreen();
            this.initializeTheme();
            this.setupEventListeners();
            this.setupLazyLoading();
            this.setupCategorySelector();
            this.initializeCharts();
            this.initPowerBIChart();
            this.animateKPICards();
            this.animateReasonBars();
            this.updateDataTable();
            this.hideLoadingScreen();
            this.showWelcomeNotification();
            this.updateLastUpdateTime();
            this.setupAutoRefresh();
        } catch (error) {
            console.error('خطأ في تهيئة التطبيق:', error);
            this.showNotification('فشل في تحميل التطبيق', 'error');
        }
    }

    // تهيئة وإعداد الثيم
    initializeTheme() {
        // تحديد الثيم الحالي من التفضيلات أو النظام
        const savedTheme = localStorage.getItem('npl-dashboard-theme');
        const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
        
        this.currentTheme = savedTheme || (systemPrefersDark ? 'dark' : 'light');
        this.applyTheme(this.currentTheme);
        
        // مراقبة تغييرات تفضيلات النظام
        window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
            if (!localStorage.getItem('npl-dashboard-theme')) {
                this.currentTheme = e.matches ? 'dark' : 'light';
                this.applyTheme(this.currentTheme);
            }
        });
    }

    // تطبيق الثيم
    applyTheme(theme) {
        document.documentElement.setAttribute('data-color-scheme', theme);
        this.updateThemeToggleButton(theme);
        this.currentTheme = theme;
        
        // حفظ الاختيار
        localStorage.setItem('npl-dashboard-theme', theme);
    }

    // تحديث زر تغيير الثيم
    updateThemeToggleButton(theme) {
        const sunIcon = document.querySelector('.sun-icon');
        const moonIcon = document.querySelector('.moon-icon');
        
        if (theme === 'light') {
            sunIcon?.classList.remove('hidden');
            moonIcon?.classList.add('hidden');
        } else {
            sunIcon?.classList.add('hidden');
            moonIcon?.classList.remove('hidden');
        }
    }

    // تبديل الثيم
    toggleTheme() {
        const newTheme = this.currentTheme === 'light' ? 'dark' : 'light';
        this.applyTheme(newTheme);
        
        const themeNames = {
            light: 'الوضع النهاري المشرق',
            dark: 'الوضع الليلي'
        };
        
        this.showNotification(`تم التبديل إلى ${themeNames[newTheme]}`, 'success');
    }

    // شاشة التحميل المتطورة
    async showLoadingScreen() {
        const stages = [
            'جاري تحميل البيانات...',
            'تهيئة مخططات Power BI...',
            'إعداد واجهة المستخدم...',
            'تحسين الأداء...'
        ];
        
        const progressRing = document.querySelector('.progress-ring-fill');
        const progressText = document.querySelector('.progress-text');
        const stageElements = document.querySelectorAll('.stage');
        
        let currentStage = 0;
        let progress = 0;
        
        const circumference = 2 * Math.PI * 52;
        if (progressRing) {
            progressRing.style.strokeDasharray = circumference;
            progressRing.style.strokeDashoffset = circumference;
        }
        
        return new Promise((resolve) => {
            const updateProgress = () => {
                progress += Math.random() * 12 + 8;
                progress = Math.min(progress, 100);
                
                if (progressRing && progressText) {
                    const offset = circumference - (progress / 100) * circumference;
                    progressRing.style.strokeDashoffset = offset;
                    progressText.textContent = Math.round(progress) + '%';
                }
                
                const newStage = Math.floor((progress / 100) * stages.length);
                if (newStage !== currentStage && newStage < stages.length) {
                    if (stageElements[currentStage]) {
                        stageElements[currentStage].classList.remove('active');
                    }
                    if (stageElements[newStage]) {
                        stageElements[newStage].classList.add('active');
                    }
                    currentStage = newStage;
                }
                
                if (progress < 100) {
                    setTimeout(updateProgress, 120);
                } else {
                    setTimeout(resolve, 800);
                }
            };
            
            setTimeout(updateProgress, 300);
        });
    }

    // إخفاء شاشة التحميل
    hideLoadingScreen() {
        const loadingScreen = document.getElementById('loadingScreen');
        if (loadingScreen) {
            loadingScreen.classList.add('hidden');
            setTimeout(() => {
                loadingScreen.style.display = 'none';
            }, 600);
        }
    }

    // إعداد التحميل الكسول للأداء المحسن
    setupLazyLoading() {
        if (!('IntersectionObserver' in window)) return;
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting && !this.observedElements.has(entry.target.id)) {
                    this.observedElements.add(entry.target.id);
                    this.initializeChartByContainer(entry.target);
                }
            });
        }, { 
            rootMargin: '50px',
            threshold: 0.1
        });
        
        // مراقبة حاويات المخططات
        document.querySelectorAll('.chart-container, .powerbi-chart-container').forEach(container => {
            observer.observe(container);
        });
    }

    // إعداد مستمعي الأحداث مع التحسين
    setupEventListeners() {
        // أزرار التحكم الرئيسية
        this.setupMainControls();
        
        // زر تغيير الثيم
        this.setupThemeToggle();
        
        // أزرار التحديث مع إصلاح chart.update()
        this.setupRefreshButtons();
        
        // أزرار المشاركة
        this.setupShareButtons();
        
        // دعم اللمس للأجهزة المحمولة
        this.setupTouchSupport();
    }

    // إعداد التحكم الرئيسي
    setupMainControls() {
        const shareBtn = document.getElementById('shareBtn');
        const refreshBtn = document.getElementById('refreshBtn');
        
        if (shareBtn) {
            shareBtn.addEventListener('click', () => this.shareFullDashboard());
        }
        
        if (refreshBtn) {
            refreshBtn.addEventListener('click', () => this.refreshAllData());
        }
    }

    // إعداد زر تغيير الثيم
    setupThemeToggle() {
        const themeToggle = document.getElementById('themeToggle');
        if (themeToggle) {
            themeToggle.addEventListener('click', () => {
                this.toggleTheme();
            });
        }
    }

    // إعداد مختار الفئات
    setupCategorySelector() {
        const categoryBtns = document.querySelectorAll('.category-btn');
        
        categoryBtns.forEach(btn => {
            btn.addEventListener('click', (e) => {
                // إزالة الحالة النشطة من جميع الأزرار
                categoryBtns.forEach(b => b.classList.remove('active'));
                
                // إضافة الحالة النشطة للزر المضغوط
                e.target.classList.add('active');
                
                // تحديث الفئة الحالية
                this.currentCategory = e.target.dataset.category;
                
                // تحديث المخططات والبيانات
                this.updateChartsForCategory(this.currentCategory);
                this.updateKPIsForCategory(this.currentCategory);
                this.updateDataTable();
                
                this.showNotification(`تم التبديل إلى فئة: ${this.getCategoryName(this.currentCategory)}`, 'success');
            });
        });
    }

    // إعداد أزرار التحديث مع الإصلاح
    setupRefreshButtons() {
        // أزرار KPI
        document.querySelectorAll('.refresh-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                const target = btn.dataset.target;
                this.refreshKPIData(target);
            });
        });

        // أزرار المخططات مع إصلاح chart.update()
        document.querySelectorAll('.refresh-chart-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                const chartName = btn.dataset.chart;
                this.refreshChartData(chartName);
            });
        });

        // أزرار الأقسام
        const refreshReasonsBtn = document.getElementById('refreshReasonsData');
        const refreshTableBtn = document.getElementById('refreshTableData');
        const refreshPowerBIBtn = document.getElementById('refreshPowerBIData');

        if (refreshReasonsBtn) {
            refreshReasonsBtn.addEventListener('click', () => this.refreshReasonsData());
        }

        if (refreshTableBtn) {
            refreshTableBtn.addEventListener('click', () => this.refreshTableData());
        }

        if (refreshPowerBIBtn) {
            refreshPowerBIBtn.addEventListener('click', () => this.refreshPowerBIData());
        }
    }

    // إعداد أزرار المشاركة
    setupShareButtons() {
        const shareButtons = [
            { id: 'shareReasonsBtn', target: 'reasonsSection' },
            { id: 'shareMultiTrendBtn', target: 'multiTrendContainer' },
            { id: 'shareHealthBtn', target: 'healthContainer' },
            { id: 'shareDistributionBtn', target: 'distributionContainer' },
            { id: 'shareTableBtn', target: 'dataTableSection' },
            { id: 'sharePowerBIBtn', target: 'powerBIContainer' }
        ];

        shareButtons.forEach(({ id, target }) => {
            const btn = document.getElementById(id);
            if (btn) {
                btn.addEventListener('click', () => this.shareSection(target));
            }
        });
    }

    // دعم اللمس مع passive listeners
    setupTouchSupport() {
        if ('ontouchstart' in window) {
            const passiveOptions = { passive: true };
            
            document.querySelectorAll('.kpi-card, .chart-container, .powerbi-card').forEach(element => {
                element.addEventListener('touchstart', (e) => {
                    element.classList.add('touch-active');
                }, passiveOptions);
                
                element.addEventListener('touchend', (e) => {
                    setTimeout(() => {
                        element.classList.remove('touch-active');
                    }, 150);
                }, passiveOptions);
            });
        }
    }

    // تهيئة جميع المخططات
    initializeCharts() {
        this.initMultiTrendChart();
        this.initHealthGaugeChart();
        this.initDistributionChart();
    }

    // تهيئة مخطط Power BI المتطور
    initPowerBIChart() {
        const ctx = document.getElementById('powerBIChart');
        if (!ctx || this.charts.powerBI) return;

        this.charts.powerBI = new Chart(ctx, {
            type: 'bar',
            data: {
                labels: this.data.years,
                datasets: [
                    {
                        label: '💰 إجمالي القروض (مليار جنيه)',
                        data: this.data.totalLoansInBillions,
                        backgroundColor: 'rgba(31, 184, 205, 0.7)',
                        borderColor: '#1FB8CD',
                        borderWidth: 2,
                        yAxisID: 'y',
                        type: 'bar',
                        barThickness: 40,
                        borderRadius: 6,
                        borderSkipped: false
                    },
                    {
                        label: '📉 القروض المتعثرة (مليار جنيه)',
                        data: this.data.nplAmounts,
                        backgroundColor: 'rgba(180, 65, 60, 0.7)',
                        borderColor: '#B4413C',
                        borderWidth: 2,
                        yAxisID: 'y',
                        type: 'bar',
                        barThickness: 40,
                        borderRadius: 6,
                        borderSkipped: false
                    },
                    {
                        label: '📊 نسبة NPL (%)',
                        data: this.data.overallNPL,
                        borderColor: '#FFC185',
                        backgroundColor: 'rgba(255, 193, 133, 0.2)',
                        borderWidth: 3,
                        type: 'line',
                        yAxisID: 'y1',
                        tension: 0.4,
                        pointBackgroundColor: '#FFC185',
                        pointBorderColor: '#ffffff',
                        pointBorderWidth: 2,
                        pointRadius: 6,
                        pointHoverRadius: 10,
                        fill: false
                    }
                ]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    title: {
                        display: true,
                        text: 'مقارنة إجمالي القروض مع القروض المتعثرة (2020-2024)',
                        font: {
                            family: 'Cairo',
                            size: 16,
                            weight: 'bold'
                        },
                        color: '#0d1b2a',
                        padding: 20
                    },
                    legend: {
                        position: 'top',
                        labels: {
                            usePointStyle: true,
                            padding: 20,
                            font: {
                                family: 'Cairo',
                                size: 13,
                                weight: '500'
                            }
                        }
                    },
                    tooltip: {
                        mode: 'index',
                        intersect: false,
                        backgroundColor: 'rgba(13, 27, 42, 0.9)',
                        titleColor: '#ffffff',
                        bodyColor: '#ffffff',
                        borderColor: '#1FB8CD',
                        borderWidth: 1,
                        titleFont: {
                            family: 'Cairo',
                            size: 14,
                            weight: 'bold'
                        },
                        bodyFont: {
                            family: 'Cairo',
                            size: 13
                        },
                        callbacks: {
                            label: (context) => {
                                const label = context.dataset.label;
                                const value = context.raw;
                                
                                if (context.datasetIndex === 2) {
                                    return `${label}: ${value}%`;
                                } else {
                                    return `${label}: ${value.toLocaleString('ar-EG')} مليار`;
                                }
                            },
                            afterBody: (tooltipItems) => {
                                const year = tooltipItems[0].label;
                                const yearIndex = this.data.years.indexOf(parseInt(year));
                                const nplRatio = this.data.overallNPL[yearIndex];
                                return [``, `💡 نسبة التعثر الإجمالية: ${nplRatio}%`];
                            }
                        }
                    }
                },
                scales: {
                    x: {
                        grid: {
                            color: 'rgba(13, 27, 42, 0.1)',
                            drawBorder: false
                        },
                        ticks: {
                            font: {
                                family: 'Cairo',
                                size: 12,
                                weight: '500'
                            },
                            color: '#0d1b2a'
                        }
                    },
                    y: {
                        type: 'linear',
                        display: true,
                        position: 'left',
                        title: {
                            display: true,
                            text: 'المبلغ (مليار جنيه)',
                            font: {
                                family: 'Cairo',
                                size: 13,
                                weight: 'bold'
                            },
                            color: '#0d1b2a'
                        },
                        grid: {
                            color: 'rgba(13, 27, 42, 0.1)',
                            drawBorder: false
                        },
                        ticks: {
                            font: {
                                family: 'Cairo',
                                size: 11
                            },
                            color: '#0d1b2a',
                            callback: (value) => value.toLocaleString('ar-EG')
                        },
                        beginAtZero: true,
                        max: Math.max(...this.data.totalLoansInBillions) * 1.1
                    },
                    y1: {
                        type: 'linear',
                        display: true,
                        position: 'right',
                        title: {
                            display: true,
                            text: 'نسبة NPL (%)',
                            font: {
                                family: 'Cairo',
                                size: 13,
                                weight: 'bold'
                            },
                            color: '#0d1b2a'
                        },
                        grid: {
                            drawOnChartArea: false,
                        },
                        ticks: {
                            font: {
                                family: 'Cairo',
                                size: 11
                            },
                            color: '#0d1b2a',
                            callback: (value) => value + '%'
                        },
                        min: 0,
                        max: 5.0
                    }
                },
                interaction: {
                    mode: 'index',
                    intersect: false,
                },
                animation: {
                    duration: 2500,
                    easing: 'easeOutCubic'
                }
            }
        });
    }

    // تهيئة مخطط حسب الحاوية (للتحميل الكسول)
    initializeChartByContainer(container) {
        const chartId = container.querySelector('canvas')?.id;
        
        switch(chartId) {
            case 'multiTrendChart':
                this.initMultiTrendChart();
                break;
            case 'healthGaugeChart':
                this.initHealthGaugeChart();
                break;
            case 'distributionChart':
                this.initDistributionChart();
                break;
            case 'powerBIChart':
                this.initPowerBIChart();
                break;
        }
    }

    // مخطط الاتجاه متعدد السلاسل - المحسن
    initMultiTrendChart() {
        const ctx = document.getElementById('multiTrendChart');
        if (!ctx || this.charts.multiTrend) return;

        this.charts.multiTrend = new Chart(ctx, {
            type: 'line',
            data: {
                labels: this.data.years,
                datasets: [
                    {
                        label: '👤 الأشخاص الطبيعيين',
                        data: this.data.persons,
                        borderColor: '#1FB8CD',
                        backgroundColor: 'rgba(31, 184, 205, 0.1)',
                        borderWidth: 3,
                        fill: false,
                        tension: 0.4,
                        pointBackgroundColor: '#1FB8CD',
                        pointBorderColor: '#ffffff',
                        pointBorderWidth: 2,
                        pointRadius: 6,
                        pointHoverRadius: 10
                    },
                    {
                        label: '🏢 الشركات الصغيرة والمتوسطة',
                        data: this.data.sme,
                        borderColor: '#FFC185',
                        backgroundColor: 'rgba(255, 193, 133, 0.1)',
                        borderWidth: 3,
                        fill: false,
                        tension: 0.4,
                        pointBackgroundColor: '#FFC185',
                        pointBorderColor: '#ffffff',
                        pointBorderWidth: 2,
                        pointRadius: 6,
                        pointHoverRadius: 10
                    },
                    {
                        label: '🏭 الشركات الكبيرة',
                        data: this.data.corporates,
                        borderColor: '#B4413C',
                        backgroundColor: 'rgba(180, 65, 60, 0.1)',
                        borderWidth: 3,
                        fill: false,
                        tension: 0.4,
                        pointBackgroundColor: '#B4413C',
                        pointBorderColor: '#ffffff',
                        pointBorderWidth: 2,
                        pointRadius: 6,
                        pointHoverRadius: 10
                    }
                ]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: 'top',
                        labels: {
                            usePointStyle: true,
                            padding: 20,
                            font: { family: 'Cairo', size: 12 }
                        }
                    },
                    tooltip: {
                        mode: 'index',
                        intersect: false,
                        backgroundColor: 'rgba(0, 0, 0, 0.8)',
                        titleColor: '#ffffff',
                        bodyColor: '#ffffff',
                        borderColor: '#1FB8CD',
                        borderWidth: 1,
                        callbacks: {
                            label: (context) => context.dataset.label + ': ' + context.raw + '%'
                        }
                    }
                },
                scales: {
                    x: {
                        grid: { color: 'rgba(0, 0, 0, 0.1)', drawBorder: false },
                        ticks: { font: { family: 'Cairo', size: 11 } }
                    },
                    y: {
                        beginAtZero: false,
                        min: 0.5,
                        max: 5.0,
                        grid: { color: 'rgba(0, 0, 0, 0.1)', drawBorder: false },
                        ticks: {
                            font: { family: 'Cairo', size: 11 },
                            callback: (value) => value + '%'
                        }
                    }
                },
                animation: {
                    duration: 2000,
                    easing: 'easeOutQuart'
                }
            }
        });
    }

    // مؤشر الصحة المصرفية
    initHealthGaugeChart() {
        const ctx = document.getElementById('healthGaugeChart');
        if (!ctx || this.charts.health) return;

        const healthValue = this.data.kpis.bankHealth;

        this.charts.health = new Chart(ctx, {
            type: 'doughnut',
            data: {
                datasets: [{
                    data: [healthValue, 100 - healthValue],
                    backgroundColor: ['#1FB8CD', 'rgba(180, 180, 180, 0.2)'],
                    borderWidth: 0,
                    circumference: Math.PI,
                    rotation: -Math.PI
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                cutout: '75%',
                plugins: {
                    legend: { display: false },
                    tooltip: { enabled: false }
                },
                animation: {
                    duration: 2500,
                    easing: 'easeOutCubic'
                }
            },
            plugins: [{
                id: 'gaugeText',
                afterDraw: (chart) => {
                    const { ctx, width, height } = chart;
                    ctx.restore();
                    const fontSize = Math.min(width, height) / 8;
                    ctx.font = `bold ${fontSize}px Cairo`;
                    ctx.textAlign = 'center';
                    ctx.textBaseline = 'middle';
                    ctx.fillStyle = '#1FB8CD';
                    ctx.fillText(healthValue + '%', width / 2, height / 1.5);
                    
                    const subFontSize = fontSize / 3;
                    ctx.font = `${subFontSize}px Cairo`;
                    ctx.fillStyle = '#666';
                    ctx.fillText('مؤشر الصحة المصرفية', width / 2, height / 1.3);
                    ctx.save();
                }
            }]
        });
    }

    // مخطط التوزيع
    initDistributionChart() {
        const ctx = document.getElementById('distributionChart');
        if (!ctx || this.charts.distribution) return;

        const distributionData = [65, 20, 15]; // النسب الافتراضية

        this.charts.distribution = new Chart(ctx, {
            type: 'doughnut',
            data: {
                labels: ['👤 الأشخاص الطبيعيين', '🏢 الشركات الصغيرة', '🏭 الشركات الكبيرة'],
                datasets: [{
                    data: distributionData,
                    backgroundColor: ['#1FB8CD', '#FFC185', '#B4413C'],
                    borderWidth: 2,
                    borderColor: '#ffffff',
                    hoverOffset: 15
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                cutout: '50%',
                plugins: {
                    legend: {
                        position: 'bottom',
                        labels: {
                            padding: 15,
                            usePointStyle: true,
                            font: { family: 'Cairo', size: 11 },
                            generateLabels: (chart) => {
                                const data = chart.data;
                                return data.labels.map((label, index) => ({
                                    text: label + ' (' + data.datasets[0].data[index] + '%)',
                                    fillStyle: data.datasets[0].backgroundColor[index],
                                    strokeStyle: data.datasets[0].backgroundColor[index],
                                    lineWidth: 0,
                                    pointStyle: 'circle'
                                }));
                            }
                        }
                    },
                    tooltip: {
                        backgroundColor: 'rgba(0, 0, 0, 0.8)',
                        titleColor: '#ffffff',
                        bodyColor: '#ffffff',
                        callbacks: {
                            label: (context) => context.label + ': ' + context.raw + '%'
                        }
                    }
                },
                animation: {
                    duration: 2000,
                    easing: 'easeOutBounce'
                }
            }
        });
    }

    // تحديث المخططات حسب الفئة
    updateChartsForCategory(category) {
        if (this.charts.multiTrend) {
            const chart = this.charts.multiTrend;
            
            // إخفاء/إظهار البيانات حسب الفئة
            chart.data.datasets.forEach((dataset, index) => {
                if (category === 'all') {
                    dataset.hidden = false;
                } else if (category === 'persons' && index === 0) {
                    dataset.hidden = false;
                } else if (category === 'sme' && index === 1) {
                    dataset.hidden = false;
                } else if (category === 'corporates' && index === 2) {
                    dataset.hidden = false;
                } else {
                    dataset.hidden = true;
                }
            });
            
            chart.update('active');
        }
    }

    // تحديث مؤشرات KPI حسب الفئة
    updateKPIsForCategory(category) {
        let currentValue, improvement;
        
        switch(category) {
            case 'persons':
                currentValue = this.data.persons[this.data.persons.length - 1];
                improvement = this.data.persons[0] - currentValue;
                break;
            case 'sme':
                currentValue = this.data.sme[this.data.sme.length - 1];
                improvement = this.data.sme[0] - currentValue;
                break;
            case 'corporates':
                currentValue = this.data.corporates[this.data.corporates.length - 1];
                improvement = this.data.corporates[0] - currentValue;
                break;
            default: // 'all'
                currentValue = this.data.kpis.currentNPL;
                improvement = this.data.kpis.improvement;
        }
        
        // تحديث القيم بالتحريك
        this.animateCounter('currentNPL', parseFloat(document.getElementById('currentNPL').textContent), currentValue, 1000);
        this.animateCounter('improvement', parseFloat(document.getElementById('improvement').textContent), improvement, 1000);
    }

    // تحديث جدول البيانات
    updateDataTable() {
        const tableBody = document.getElementById('dataTableBody');
        if (!tableBody) return;
        
        tableBody.innerHTML = '';
        
        for (let i = 0; i < this.data.years.length; i++) {
            const year = this.data.years[i];
            const personRate = this.data.persons[i];
            const smeRate = this.data.sme[i];
            const corporateRate = this.data.corporates[i];
            const overallRate = this.data.overallNPL[i];
            
            const row = document.createElement('tr');
            
            // إضافة تمييز للسنة الأولى والأخيرة
            if (i === 0) {
                row.classList.add('first-year');
            } else if (i === this.data.years.length - 1) {
                row.classList.add('last-year');
            }
            
            row.innerHTML = `
                <td>${year}</td>
                <td>${personRate}%</td>
                <td>${smeRate}%</td>
                <td>${corporateRate}%</td>
                <td>${overallRate}%</td>
            `;
            
            tableBody.appendChild(row);
        }
    }

    // تحريك بطاقات KPI
    animateKPICards() {
        this.animateCounter('currentNPL', 3.0, this.data.kpis.currentNPL, 2000);
        this.animateCounter('totalLoans', 3.0, this.data.kpis.totalLoans, 2500);
        this.animateCounter('improvement', 1.0, this.data.kpis.improvement, 2000);
        this.animateCounter('bankHealth', 70, this.data.kpis.bankHealth, 2200);
    }

    // تحريك العدادات
    animateCounter(elementId, startValue, endValue, duration) {
        const element = document.getElementById(elementId);
        if (!element) return;

        let startTime = null;
        const animate = (currentTime) => {
            if (!startTime) startTime = currentTime;
            const progress = Math.min((currentTime - startTime) / duration, 1);
            
            const currentValue = startValue + (endValue - startValue) * progress;
            element.textContent = currentValue.toFixed(1);
            
            if (progress < 1) {
                requestAnimationFrame(animate);
            } else {
                element.textContent = endValue.toFixed(1);
            }
        };
        
        requestAnimationFrame(animate);
    }

    // تحريك أشرطة الأسباب
    animateReasonBars() {
        const reasonBars = document.querySelectorAll('.reason-bar-fill');
        reasonBars.forEach((bar, index) => {
            setTimeout(() => {
                const percent = bar.dataset.percent;
                bar.style.width = percent + '%';
            }, index * 200);
        });
    }

    // تحديث بيانات Power BI
    refreshPowerBIData() {
        const powerBIContainer = document.querySelector('.powerbi-card');
        powerBIContainer.classList.add('loading');
        
        setTimeout(() => {
            // تحديث بسيط في البيانات
            this.data.totalLoansInBillions = this.data.totalLoansInBillions.map(v => 
                Math.max(2400, Math.min(3500, v + (Math.random() - 0.5) * 50))
            );
            this.data.nplAmounts = this.data.nplAmounts.map(v => 
                Math.max(70, Math.min(110, v + (Math.random() - 0.5) * 8))
            );
            
            // إعادة حساب نسب NPL
            this.data.overallNPL = this.data.totalLoansInBillions.map((total, index) => {
                const nplAmount = this.data.nplAmounts[index];
                return parseFloat(((nplAmount / total) * 100).toFixed(1));
            });
            
            if (this.charts.powerBI) {
                this.charts.powerBI.data.datasets[0].data = this.data.totalLoansInBillions;
                this.charts.powerBI.data.datasets[1].data = this.data.nplAmounts;
                this.charts.powerBI.data.datasets[2].data = this.data.overallNPL;
                this.charts.powerBI.update('active');
            }
            
            powerBIContainer.classList.remove('loading');
            this.showNotification('تم تحديث بيانات Power BI بنجاح', 'success');
        }, 1500);
    }

    // تحديث بيانات KPI مع إصلاح chart.update()
    refreshKPIData(target) {
        const element = document.getElementById(target);
        if (!element) return;

        element.classList.add('loading');
        
        setTimeout(() => {
            let newValue;
            const currentValue = parseFloat(element.textContent);
            
            switch(target) {
                case 'currentNPL':
                    newValue = Math.max(2.0, Math.min(3.0, currentValue + (Math.random() - 0.5) * 0.3));
                    this.data.kpis.currentNPL = newValue;
                    break;
                case 'totalLoans':
                    newValue = Math.max(3.2, Math.min(3.5, currentValue + (Math.random() - 0.5) * 0.1));
                    this.data.kpis.totalLoans = newValue;
                    break;
                case 'improvement':
                    newValue = Math.max(1.5, Math.min(2.0, currentValue + (Math.random() - 0.5) * 0.1));
                    this.data.kpis.improvement = newValue;
                    break;
                case 'bankHealth':
                    newValue = Math.max(85, Math.min(90, currentValue + (Math.random() - 0.5) * 2));
                    this.data.kpis.bankHealth = Math.round(newValue);
                    
                    // تحديث مخطط الصحة باستخدام chart.update()
                    if (this.charts.health) {
                        this.charts.health.data.datasets[0].data = [newValue, 100 - newValue];
                        this.charts.health.update('active');
                    }
                    break;
            }
            
            this.animateCounter(target, currentValue, newValue, 1000);
            element.classList.remove('loading');
            this.showNotification(`تم تحديث ${this.getKPIName(target)} بنجاح`, 'success');
        }, 1000);
    }

    // تحديث بيانات المخطط مع الإصلاح
    refreshChartData(chartName) {
        const chart = this.charts[chartName];
        if (!chart) return;

        const chartContainer = chart.canvas.closest('.chart-container');
        chartContainer.classList.add('loading');

        setTimeout(() => {
            switch(chartName) {
                case 'multiTrend':
                    // تحديث طفيف في البيانات
                    this.data.persons = this.data.persons.map(v => 
                        Math.max(2.4, Math.min(4.4, v + (Math.random() - 0.5) * 0.2))
                    );
                    this.data.sme = this.data.sme.map(v => 
                        Math.max(0.7, Math.min(1.3, v + (Math.random() - 0.5) * 0.1))
                    );
                    this.data.corporates = this.data.corporates.map(v => 
                        Math.max(2.5, Math.min(3.7, v + (Math.random() - 0.5) * 0.2))
                    );
                    
                    chart.data.datasets[0].data = this.data.persons;
                    chart.data.datasets[1].data = this.data.sme;
                    chart.data.datasets[2].data = this.data.corporates;
                    break;
                    
                case 'distribution':
                    // تحديث بيانات التوزيع
                    const newDistribution = [
                        Math.max(60, Math.min(70, 65 + (Math.random() - 0.5) * 6)),
                        Math.max(15, Math.min(25, 20 + (Math.random() - 0.5) * 4)),
                        Math.max(10, Math.min(20, 15 + (Math.random() - 0.5) * 4))
                    ];
                    
                    chart.data.datasets[0].data = newDistribution.map(v => Math.round(v));
                    break;
                    
                case 'health':
                    const newHealth = Math.max(85, Math.min(90, this.data.kpis.bankHealth + (Math.random() - 0.5) * 3));
                    this.data.kpis.bankHealth = Math.round(newHealth);
                    chart.data.datasets[0].data = [newHealth, 100 - newHealth];
                    break;
            }
            
            chart.update('active');
            chartContainer.classList.remove('loading');
            
            // تحديث الجدول والمؤشرات
            this.updateDataTable();
            this.updateKPIsForCategory(this.currentCategory);
            
            this.showNotification(`تم تحديث مخطط ${this.getChartName(chartName)} بنجاح`, 'success');
        }, 1500);
    }

    // تحديث بيانات الأسباب
    refreshReasonsData() {
        const reasonItems = document.querySelectorAll('.reason-bar-item');
        
        reasonItems.forEach(item => item.classList.add('loading'));
        
        setTimeout(() => {
            // تحديث نسب الأسباب
            const reasonKeys = Object.keys(this.data.reasons);
            let total = 0;
            
            reasonKeys.forEach(key => {
                const currentValue = this.data.reasons[key];
                const variation = (Math.random() - 0.5) * 4;
                this.data.reasons[key] = Math.max(3, Math.min(40, currentValue + variation));
                total += this.data.reasons[key];
            });
            
            // تطبيع القيم للمجموع 100
            reasonKeys.forEach(key => {
                this.data.reasons[key] = Math.round((this.data.reasons[key] / total) * 100);
            });
            
            // تحديث العرض
            const reasonValues = document.querySelectorAll('.reason-value');
            const reasonBars = document.querySelectorAll('.reason-bar-fill');
            const values = Object.values(this.data.reasons);
            
            reasonValues.forEach((element, index) => {
                if (values[index] !== undefined) {
                    element.textContent = values[index] + '%';
                }
            });
            
            reasonBars.forEach((bar, index) => {
                if (values[index] !== undefined) {
                    bar.style.width = '0%';
                    setTimeout(() => {
                        bar.style.width = values[index] + '%';
                        bar.dataset.percent = values[index];
                    }, 100);
                }
            });
            
            reasonItems.forEach(item => item.classList.remove('loading'));
            this.showNotification('تم تحديث أسباب التعثر بنجاح', 'success');
        }, 1000);
    }

    // تحديث بيانات الجدول
    refreshTableData() {
        const tableContainer = document.getElementById('dataTableSection');
        tableContainer.classList.add('loading');
        
        setTimeout(() => {
            // تحديث بسيط في البيانات
            this.data.persons = this.data.persons.map(v => 
                Math.max(2.4, Math.min(4.4, v + (Math.random() - 0.5) * 0.1))
            );
            this.data.sme = this.data.sme.map(v => 
                Math.max(0.7, Math.min(1.3, v + (Math.random() - 0.5) * 0.05))
            );
            this.data.corporates = this.data.corporates.map(v => 
                Math.max(2.5, Math.min(3.7, v + (Math.random() - 0.5) * 0.1))
            );
            
            this.updateDataTable();
            tableContainer.classList.remove('loading');
            this.showNotification('تم تحديث جدول البيانات بنجاح', 'success');
        }, 1200);
    }

    // مشاركة لوحة التحكم الكاملة
    shareFullDashboard() {
        this.shareSection('dashboard-content', 'لوحة-تحكم-NPL-كاملة');
    }

    // مشاركة قسم محدد
    shareSection(sectionId, filename = null) {
        const element = document.getElementById(sectionId) || document.querySelector(`.${sectionId}`);
        if (!element) {
            this.showNotification('لم يتم العثور على القسم المطلوب', 'error');
            return;
        }

        this.showNotification('جاري تحضير الصورة...', 'info');
        
        // إخفاء أزرار المشاركة مؤقتاً
        const shareButtons = element.querySelectorAll('[id*="share"], .btn--outline');
        shareButtons.forEach(btn => {
            btn.style.visibility = 'hidden';
        });

        const options = {
            backgroundColor: this.currentTheme === 'light' ? '#ffffff' : '#1f2121',
            scale: 2,
            useCORS: true,
            allowTaint: true,
            scrollX: 0,
            scrollY: 0,
            width: element.offsetWidth,
            height: element.offsetHeight
        };

        html2canvas(element, options).then(canvas => {
            // إظهار الأزرار مرة أخرى
            shareButtons.forEach(btn => {
                btn.style.visibility = 'visible';
            });

            // إنشاء رابط التحميل
            const link = document.createElement('a');
            link.download = filename || `NPL-Dashboard-${sectionId}-${new Date().toISOString().split('T')[0]}.png`;
            link.href = canvas.toDataURL('image/png');
            link.click();
            
            this.showNotification('تم تصدير الصورة بنجاح', 'success');
        }).catch(error => {
            // إظهار الأزرار في حالة الخطأ
            shareButtons.forEach(btn => {
                btn.style.visibility = 'visible';
            });
            
            console.error('خطأ في تصدير الصورة:', error);
            this.showNotification('فشل في تصدير الصورة', 'error');
        });
    }

    // تحديث جميع البيانات
    refreshAllData() {
        this.showNotification('جاري تحديث جميع البيانات...', 'info');
        
        // تحديث بيانات KPI
        ['currentNPL', 'totalLoans', 'improvement', 'bankHealth'].forEach((target, index) => {
            setTimeout(() => this.refreshKPIData(target), index * 300);
        });
        
        // تحديث المخططات
        Object.keys(this.charts).forEach((chartName, index) => {
            setTimeout(() => {
                if (chartName === 'powerBI') {
                    this.refreshPowerBIData();
                } else {
                    this.refreshChartData(chartName);
                }
            }, (index + 1) * 800);
        });
        
        // تحديث الأقسام
        setTimeout(() => this.refreshReasonsData(), 2000);
        setTimeout(() => this.refreshTableData(), 2500);
        
        setTimeout(() => {
            this.updateLastUpdateTime();
            this.showNotification('تم تحديث جميع البيانات بنجاح', 'success');
        }, 4000);
    }

    // إعداد التحديث التلقائي
    setupAutoRefresh() {
        // تحديث تلقائي كل 5 دقائق
        this.refreshTimers.autoRefresh = setInterval(() => {
            this.refreshAllData();
        }, 300000);
    }

    // تحديث وقت آخر تحديث
    updateLastUpdateTime() {
        const lastUpdate = document.getElementById('lastUpdate');
        if (lastUpdate) {
            const now = new Date();
            const options = { 
                year: 'numeric', 
                month: 'long', 
                day: 'numeric',
                hour: '2-digit',
                minute: '2-digit'
            };
            lastUpdate.textContent = now.toLocaleDateString('ar-EG', options);
        }
    }

    // مساعدات الأسماء
    getKPIName(target) {
        const names = {
            'currentNPL': 'نسبة القروض المتعثرة',
            'totalLoans': 'إجمالي القروض',
            'improvement': 'التحسن',
            'bankHealth': 'مؤشر الصحة المصرفية'
        };
        return names[target] || target;
    }

    getChartName(chartName) {
        const names = {
            'multiTrend': 'الاتجاه متعدد السلاسل',
            'distribution': 'توزيع المقترضين',
            'health': 'مؤشر الصحة',
            'powerBI': 'Power BI'
        };
        return names[chartName] || chartName;
    }

    getCategoryName(category) {
        const names = {
            'all': 'جميع الفئات',
            'persons': 'الأشخاص الطبيعيين',
            'sme': 'الشركات الصغيرة والمتوسطة',
            'corporates': 'الشركات الكبيرة'
        };
        return names[category] || category;
    }

    // عرض إشعار الترحيب
    showWelcomeNotification() {
        this.showNotification('مرحباً بك في لوحة تحكم NPL المحسنة - الإصدار Premium 2024', 'success', 5000);
    }

    // عرض الإشعارات المحسنة
    showNotification(message, type = 'info', duration = 3000) {
        const container = document.getElementById('notifications');
        if (!container) return;
        
        const notification = document.createElement('div');
        notification.className = `notification ${type}`;
        notification.textContent = message;
        
        container.appendChild(notification);
        
        setTimeout(() => {
            notification.style.opacity = '0';
            notification.style.transform = 'translateX(100%)';
            
            setTimeout(() => {
                if (container.contains(notification)) {
                    container.removeChild(notification);
                }
            }, 300);
        }, duration);
    }

    // تنظيف الموارد
    destroy() {
        // تنظيف المؤقتات
        Object.values(this.refreshTimers).forEach(timer => {
            if (timer) clearInterval(timer);
        });
        
        // تنظيف المخططات
        Object.values(this.charts).forEach(chart => {
            if (chart && chart.destroy) {
                chart.destroy();
            }
        });
        
        this.charts = {};
        this.refreshTimers = {};
        this.observedElements.clear();
    }
}

// تهيئة لوحة التحكم المتطورة عند تحميل الصفحة
document.addEventListener('DOMContentLoaded', () => {
    // التحقق من توفر المكتبات المطلوبة
    if (!window.Chart) {
        console.error('Chart.js غير محمل بشكل صحيح');
        return;
    }
    
    if (!window.html2canvas) {
        console.error('html2canvas غير محمل بشكل صحيح');
        return;
    }
    
    // إعداد Chart.js للغة العربية
    Chart.defaults.font.family = 'Cairo';
    Chart.defaults.color = '#0d1b2a';
    Chart.defaults.backgroundColor = [
        '#1FB8CD', '#FFC185', '#B4413C', '#ECEBD5', '#5D878F',
        '#DB4545', '#D2BA4C', '#964325', '#944454', '#13343B'
    ];
    
    // إنشاء مثيل لوحة التحكم المتطورة
    const dashboard = new AdvancedNPLDashboard();
    
    // حفظ المرجع عالمياً
    window.advancedNPLDashboard = dashboard;
    
    // تنظيف الموارد عند إغلاق الصفحة
    window.addEventListener('beforeunload', () => {
        dashboard.destroy();
    });
    
    console.log('تم تحميل لوحة تحكم NPL المحسنة - الإصدار Premium بنجاح');
});

// معالجة الأخطاء العامة المحسنة
window.addEventListener('error', (event) => {
    console.error('خطأ في التطبيق:', event.error);
    if (window.advancedNPLDashboard) {
        window.advancedNPLDashboard.showNotification('حدث خطأ في التطبيق', 'error');
    }
});

window.addEventListener('unhandledrejection', (event) => {
    console.error('خطأ غير معالج:', event.reason);
    event.preventDefault();
    if (window.advancedNPLDashboard) {
        window.advancedNPLDashboard.showNotification('حدث خطأ غير متوقع', 'error');
    }
});

// تحسين الأداء والاستجابة
if ('requestIdleCallback' in window) {
    requestIdleCallback(() => {
        console.log('Advanced NPL Dashboard Premium - Performance optimized');
    });
}

// دعم العمل دون اتصال (اختياري)
if ('serviceWorker' in navigator && 'caches' in window) {
    navigator.serviceWorker.register('/sw.js')
        .then(() => console.log('Service Worker registered'))
        .catch(() => console.log('Service Worker registration failed'));
}