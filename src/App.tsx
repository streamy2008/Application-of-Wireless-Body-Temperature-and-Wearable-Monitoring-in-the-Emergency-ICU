import React, { useState, useEffect } from 'react';
import ReactECharts from 'echarts-for-react';
import {
  Activity,
  ShieldCheck,
  Clock,
  TrendingUp,
  AlertTriangle,
  Zap,
  Users,
  CheckCircle2,
  FileText,
  BarChart3,
  Award,
  Layers,
  ChevronRight,
  Thermometer,
  Stethoscope,
  Radio,
  Sliders,
  Cpu,
  Building2,
  Phone,
  Bookmark,
  Share2,
  Info,
  Search,
  Check,
  ChevronDown,
  ArrowDown
} from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState<string>('hero');
  const [researchFilter, setResearchFilter] = useState<string>('全部');
  const [selectedProduct, setSelectedProduct] = useState<number | null>(null);
  const [selectedTechRoute, setSelectedTechRoute] = useState<number | null>(null);

  // Smooth scroll listener for navbar highlighting
  useEffect(() => {
    const handleScroll = () => {
      const sections = [
        'hero',
        'pain-points',
        'temp-tech',
        'wearable-tech',
        'data-evidence',
        'research',
        'products',
        'timeline',
        'leadership',
        'references'
      ];
      
      const scrollPos = window.scrollY + 200;
      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPos >= top && scrollPos < top + height) {
            setActiveTab(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    setActiveTab(id);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // ECharts Option 1: Temperature Curve Comparison
  const getTempCurveOption = () => {
    const hours = Array.from({ length: 73 }, (_, i) => -72 + i);
    
    // Normal body temp curve
    const normalCurve = hours.map((h) => 36.8 + Math.sin(h / 3) * 0.2 + (Math.random() * 0.1 - 0.05));
    
    // Sepsis temp curve (Baseline gradient rise + wider fluctuations)
    const sepsisCurve = hours.map((h) => {
      if (h < -40) {
        return 37.0 + Math.sin(h / 2) * 0.4 + (Math.random() * 0.15);
      } else if (h < -20) {
        return 37.4 + ((-20 - h) / 20) * -0.5 + Math.sin(h) * 0.7 + (Math.random() * 0.2);
      } else if (h < -10) {
        return 38.3 + Math.sin(h * 0.8) * 0.8 + (Math.random() * 0.2);
      } else {
        return 38.8 + Math.sin(h * 1.2) * 0.5 + (Math.random() * 0.25);
      }
    });

    // Intermittent check points (every 6 hours)
    const intermittentData = hours.map((h) => {
      if (h % 6 === 0) {
        const idx = h + 72;
        return [h, sepsisCurve[idx].toFixed(2)];
      }
      return null;
    }).filter(Boolean);

    const serifFont = '"Noto Serif SC", "Source Han Serif SC", "Songti SC", serif';

    return {
      textStyle: { fontFamily: serifFont },
      title: {
        text: '脓毒症确诊前 72 小时体温轨迹与采集缺失对比（Drewry 2013 研究模型）',
        subtext: '示意数据：传统 6h 间断测温漏检高热峰值与早期微小波动，连续体温提供 9-17h 预警窗口',
        left: 'center',
        textStyle: { fontSize: 14, color: '#1e293b', fontWeight: 'bold', fontFamily: serifFont },
        subtextStyle: { fontSize: 12, color: '#64748b', fontFamily: serifFont }
      },
      tooltip: {
        trigger: 'axis',
        textStyle: { fontFamily: serifFont },
        formatter: (params: any) => {
          let res = `<div class="font-bold border-b pb-1 mb-1" style="font-family: ${serifFont}">时间轴: ${params[0].name}h</div>`;
          params.forEach((p: any) => {
            if (p.value !== undefined && p.value !== null) {
              res += `<div style="font-family: ${serifFont}"><span style="display:inline-block;margin-right:4px;border-radius:10px;width:10px;height:10px;background-color:${p.color}"></span>${p.seriesName}: <b>${typeof p.value === 'object' ? p.value[1] : p.value}°C</b></div>`;
            }
          });
          return res;
        }
      },
      legend: {
        data: ['连续监测-脓毒症组', '连续监测-正常对照组', '传统间断测量点(每6h)'],
        bottom: 0,
        textStyle: { fontFamily: serifFont }
      },
      grid: { left: '3%', right: '4%', bottom: '12%', top: '20%', containLabel: true },
      xAxis: {
        type: 'category',
        data: hours.map(h => `${h}h`),
        boundaryGap: false,
        name: '时间 (确诊前h)',
        nameTextStyle: { fontFamily: serifFont },
        axisLabel: { fontFamily: serifFont },
        axisLine: { lineStyle: { color: '#94a3b8' } }
      },
      yAxis: {
        type: 'value',
        min: 36.0,
        max: 39.8,
        interval: 0.5,
        name: '体温 (°C)',
        nameTextStyle: { fontFamily: serifFont },
        axisLabel: { formatter: '{value} °C', fontFamily: serifFont },
        splitLine: { lineStyle: { type: 'dashed', color: '#e2e8f0' } }
      },
      series: [
        {
          name: '连续监测-脓毒症组',
          type: 'line',
          smooth: true,
          showSymbol: false,
          data: sepsisCurve.map(v => v.toFixed(2)),
          lineStyle: { width: 3, color: '#c4302b' },
          markLine: {
            symbol: ['none', 'none'],
            data: [
              {
                name: '发热警戒线 38.3°C',
                yAxis: 38.3,
                lineStyle: { color: '#ef4444', type: 'dotted', width: 2 },
                label: { formatter: '发热警戒线 38.3°C', position: 'end' }
              },
              {
                name: '首剂抗生素预警窗口 (-16.9h)',
                xAxis: ' -17h',
                lineStyle: { color: '#1a56c4', type: 'dashed', width: 2 },
                label: { formatter: '首剂抗生素预警窗口\n(-16.9h)', position: 'insideStartTop' }
              },
              {
                name: '血培养预警窗口 (-9.4h)',
                xAxis: ' -9h',
                lineStyle: { color: '#b8651b', type: 'dashed', width: 2 },
                label: { formatter: '血培养窗口\n(-9.4h)', position: 'insideEndTop' }
              }
            ]
          }
        },
        {
          name: '连续监测-正常对照组',
          type: 'line',
          smooth: true,
          showSymbol: false,
          data: normalCurve.map(v => v.toFixed(2)),
          lineStyle: { width: 2, color: '#1a56c4', type: 'dashed' }
        },
        {
          name: '传统间断测量点(每6h)',
          type: 'scatter',
          symbolSize: 8,
          itemStyle: { color: '#64748b' },
          data: intermittentData
        }
      ]
    };
  };

  // ECharts Option 2: Sepsis Early Detection AUC Bar Chart
  const getSepsisAucOption = () => {
    const serifFont = '"Noto Serif SC", "Source Han Serif SC", "Songti SC", serif';
    return {
      textStyle: { fontFamily: serifFont },
      title: {
        text: '脓毒症早期预警算法模型准确率 (AUC) 演进',
        subtext: '引入可穿戴多参数与AI深度融合算法显著提升预警性能与提前量',
        left: 'center',
        textStyle: { fontSize: 14, color: '#1e293b', fontWeight: 'bold', fontFamily: serifFont },
        subtextStyle: { fontSize: 12, color: '#64748b', fontFamily: serifFont }
      },
      tooltip: {
        trigger: 'axis',
        textStyle: { fontFamily: serifFont },
        axisPointer: { type: 'shadow' }
      },
      grid: { left: '3%', right: '4%', bottom: '10%', top: '20%', containLabel: true },
      xAxis: {
        type: 'category',
        data: ['传统 MEWS 评分', '仅可穿戴单体温', '可穿戴多参数+传统', '可穿戴+AI深度融合'],
        axisLabel: { interval: 0, fontSize: 11, fontFamily: serifFont }
      },
      yAxis: {
        type: 'value',
        min: 0.5,
        max: 1.0,
        interval: 0.1,
        name: 'AUC 识别率',
        nameTextStyle: { fontFamily: serifFont },
        axisLabel: { fontFamily: serifFont }
      },
      series: [
        {
          name: 'AUC 识别准确率',
          type: 'bar',
          barWidth: '40%',
          data: [
            { value: 0.65, itemStyle: { color: '#94a3b8' } },
            { value: 0.78, itemStyle: { color: '#60a5fa' } },
            { value: 0.86, itemStyle: { color: '#1a56c4' } },
            { value: 0.89, itemStyle: { color: '#2d7a3e' } }
          ],
          label: {
            show: true,
            position: 'top',
            fontFamily: serifFont,
            formatter: (params: any) => `AUC: ${params.value}${params.dataIndex === 3 ? ' (中位提前8.2h)' : ''}`,
            fontWeight: 'bold'
          }
        }
      ]
    };
  };

  // ECharts Option 3: Nursing Efficiency Radar Chart
  const getNursingEfficiencyOption = () => {
    const serifFont = '"Noto Serif SC", "Source Han Serif SC", "Songti SC", serif';
    return {
      textStyle: { fontFamily: serifFont },
      title: {
        text: '急诊ICU护理效率及质量多维对比',
        subtext: '传统手工测温 vs 无线连续可穿戴监护',
        left: 'center',
        top: 10,
        textStyle: { fontSize: 14, color: '#1e293b', fontWeight: 'bold', fontFamily: serifFont },
        subtextStyle: { fontSize: 12, color: '#64748b', fontFamily: serifFont }
      },
      tooltip: { textStyle: { fontFamily: serifFont } },
      legend: {
        data: ['传统护理模式', '可穿戴连续监护模式'],
        bottom: 5,
        textStyle: { fontFamily: serifFont }
      },
      radar: {
        center: ['50%', '58%'],
        radius: '50%',
        axisName: { fontFamily: serifFont, color: '#334155', fontSize: 12 },
        indicator: [
          { name: '测温时间节省', max: 100 },
          { name: '自动化记录覆盖', max: 100 },
          { name: '异常早期发现', max: 100 },
          { name: '患者睡眠舒适度', max: 100 },
          { name: '交接班数据完整度', max: 100 }
        ]
      },
      series: [
        {
          name: '护理模式对比',
          type: 'radar',
          data: [
            {
              value: [30, 20, 45, 35, 50],
              name: '传统护理模式',
              areaStyle: { color: 'rgba(148, 163, 184, 0.4)' },
              lineStyle: { color: '#94a3b8' }
            },
            {
              value: [90, 95, 92, 88, 96],
              name: '可穿戴连续监护模式',
              areaStyle: { color: 'rgba(26, 86, 196, 0.4)' },
              lineStyle: { color: '#1a56c4', width: 2 }
            }
          ]
        }
      ]
    };
  };

  // Tech Routes Data
  const techRoutes = [
    {
      id: 1,
      title: '无线贴片式腋下体温传感器',
      accuracy: '±0.1°C',
      icon: '🩹',
      scenarios: '急诊留观 / ICU / 术后复苏',
      features: '轻薄柔软，贴合胸壁或腋下，蓝牙无线传输，低并发症',
      status: '临床主推'
    },
    {
      id: 2,
      title: '无线经鼻/鼻咽温度探头',
      accuracy: '核心温度（高）',
      icon: '👃',
      scenarios: 'ICU重症 / 亚低温治疗 / 气管插管',
      features: '反映脑部核心温度，响应极其敏捷，适合深度镇静患者',
      status: '精准监测'
    },
    {
      id: 3,
      title: '无线膀胱温导尿管温度探头',
      accuracy: '金标准核心温',
      icon: '🚽',
      scenarios: '留置尿管ICU患者 / 休克复苏',
      features: '结合导尿管集采，连续稳定，不受体表汗液影响',
      status: 'ICU常用'
    },
    {
      id: 4,
      title: '无线耳道温度传感器',
      accuracy: '核心温替代（高）',
      icon: '👂',
      scenarios: '急诊抢救 / 门急诊留观 / 清醒患者',
      features: '紧贴耳道鼓膜区域，无创舒适，快速响应，精准反映大脑与核心体温变化',
      status: '临床适用'
    },
    {
      id: 5,
      title: '无线测温系统',
      accuracy: '±0.1°C',
      icon: '📶',
      scenarios: '手术室 / ICU多楼层 / 转运病房',
      features: '网关分布式覆盖，多床位集中屏监控，跨区域无缝接续',
      status: '平台集成'
    }
  ];

  // Research Directions Data
  const researchDirections = [
    {
      id: '01',
      title: '连续体温曲线+多参数融合脓毒症早期预警模型研究',
      tags: ['AI预警', '脓毒症', '多中心'],
      target: '建立基于高频体温波幅、HRV及血氧趋势的AI融合作业模型，提升脓毒症早期识别。',
      output: '预警窗口≥6-12小时，预警准确率 AUC ≥ 0.85，发表 2-3 篇高分 SCI。',
      innovation: '突破传统静态单次采样的滞后性，以动态时间序列特征构建早期事件驱动警报。'
    },
    {
      id: '02',
      title: '可穿戴监护在急诊院内转运中的安全性与有效性研究',
      tags: ['转运安全', '流程标准化'],
      target: '评估连续无线胸贴/指环在急诊至CT室/ICU转运全程的技术稳定性与脱管风险。',
      output: '转运途中的安全警报响应时间缩短 40%，不良事件率降低 >50%。',
      innovation: '实现转运途中“监护不中断、线缆零羁绊”，打造转运监护标准化SOP。'
    },
    {
      id: '03',
      title: '急诊留观区“虚拟ICU”无线智能监护模式构建',
      tags: ['虚拟ICU', '资源优化'],
      target: '为留观区病床配备无线体温及多参数贴片，通过中央集控屏实现“无壁垒监护”。',
      output: '留观患者非计划转入ICU率降低 15-20%，大幅提升急诊分诊安全性。',
      innovation: '打破物理床位限制，用低成本可穿戴设备赋能普通留观床位，达到虚拟重症监护能力。'
    },
    {
      id: '04',
      title: '连续体温指导下脓毒症目标温度管理(TTM)精准化RCT',
      tags: ['脓毒症TTM', '临床RCT'],
      target: '探究精准体温控制与平稳波动干预对脓毒症性休克患者器官功能的保护作用。',
      output: '明确最适体温控制范围，显著降低ICU住院天数及28天死亡率。',
      innovation: '将体温管理从“见热退热”提升至“高频波动调控与病因干预相结合”的精准层面。'
    },
    {
      id: '05',
      title: '可穿戴监护对急诊ICU护理工作负荷与质量影响的立项评估',
      tags: ['护理管理', '实践导向'],
      target: '定量测量自动化数据采集对护理抄录错误率、夜间患者睡眠干扰与工作满意的变化。',
      output: '日均节省护理时间 2.5-3.0 小时，手工抄录错误归零，护理满意度达 98%。',
      innovation: '以真实护理数据为证据，推动“以患者为中心、还护士于病床”的智慧护理流程。'
    }
  ];

  // Product Opportunities Data
  const products = [
    {
      id: 1,
      name: '急诊ICU专用无线体温监测预警系统',
      market: '> 20 亿元',
      classType: 'II类医疗器械',
      badgeColor: 'bg-blue-100 text-[#1a56c4] border-blue-200',
      features: [
        '形态：医用级贴片/探头 + 集中监控网关',
        '核心：高精度测温传感器 + 高频动态波动分析',
        '差异：针对ICU复杂电磁环境搞抗干扰优化',
        '合作：科室提供临床数据，企业负责硬件量产'
      ],
      model: '软硬件一体销售 + 贴片消耗品持续采购'
    },
    {
      id: 2,
      name: '急诊转运可穿戴多参数监护套装',
      market: '> 15 亿元',
      classType: 'II / III类医疗器械',
      badgeColor: 'bg-green-100 text-[#2d7a3e] border-green-200',
      features: [
        '形态：分离式模块 + 多种监护终端 + 无感转运转床',
        '核心：ECG+HR+SpO2+NIBP+TEMP',
        '差异：转运途中无物理线缆羁绊，抗运动伪影',
        '合作：共同开发转运SOP，开展多中心验证'
      ],
      model: '设备购置 + 转运服务套餐与耗材'
    },
    {
      id: 3,
      name: '急诊“虚拟ICU”智能监护平台',
      market: '> 30 亿元',
      classType: '软硬件一体化解决方案',
      badgeColor: 'bg-amber-100 text-[#b8651b] border-amber-200',
      features: [
        '形态：云边端协同软件 + 可穿戴传感器阵列',
        '核心：多床位连续数据汇聚 + 动态NEWS自动打分',
        '差异：赋能急诊留观床位，弥补人力监控缺口',
        '合作：急诊ICU示范基地试点'
      ],
      model: '院级平台搭建授权 + 年费升级运维'
    },
    {
      id: 4,
      name: '脓毒症早期预警AI算法软件 (SaMD)',
      market: '核心临床壁垒',
      classType: 'III类医疗器械 (SaMD)',
      badgeColor: 'bg-red-100 text-[#c4302b] border-red-200',
      features: [
        '形态：独立独立医疗软件或嵌入式AI模块',
        '核心：连续体温时间序列 + 机器学习分类器',
        '差异：提前 9-17 小时发出脓毒症风险预警',
        '合作：联合申报省部级重大科技专项与注册证'
      ],
      model: '算法许可授权 (Licensing) + 模块化订阅'
    }
  ];

  const filteredResearch = researchFilter === '全部'
    ? researchDirections
    : researchDirections.filter(r => r.tags.includes(researchFilter));

  return (
    <div className="min-h-screen bg-[#f0f4f8] text-[#1e293b] font-sans antialiased selection:bg-[#1a56c4] selection:text-white pb-12">
      {/* Sticky Header / Navigation */}
      <header className="sticky top-0 z-50 glass-nav border-b-2 border-[#1a56c4] shadow-sm transition-all duration-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => scrollToSection('hero')}>
            <div className="w-10 h-10 rounded-xl bg-[#1a56c4] text-white flex items-center justify-center font-bold shadow-md shadow-blue-500/20">
              <Thermometer className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-lg font-extrabold text-[#1a56c4] tracking-tight leading-tight">
                无线体温监测与可穿戴监护应用
              </h1>
              <p className="text-xs text-slate-500 font-medium tracking-wide">
                急诊ICU | 学术成果与产品转化
              </p>
            </div>
          </div>

          {/* Quick Nav Anchors */}
          <nav className="hidden lg:flex items-center gap-1 text-xs font-semibold text-slate-600">
            {[
              { id: 'hero', label: '概览' },
              { id: 'pain-points', label: '临床痛点' },
              { id: 'temp-tech', label: '体温路线' },
              { id: 'wearable-tech', label: '监护应用' },
              { id: 'data-evidence', label: '关键证据' },
              { id: 'research', label: '研究方向' },
              { id: 'products', label: '产品转化' },
              { id: 'timeline', label: '实施路径' },
              { id: 'leadership', label: '双轮驱动' },
              { id: 'references', label: '文献' }
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className={`px-3 py-1.5 rounded-lg transition-all ${
                  activeTab === item.id
                    ? 'bg-[#1a56c4] text-white shadow-sm font-bold'
                    : 'hover:bg-slate-100 text-slate-700'
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>


        </div>
      </header>

      {/* Main Container */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 space-y-12">
        
        {/* Section 1: Hero 首屏 */}
        <section id="hero" className="relative rounded-2xl overflow-hidden bg-gradient-to-br from-[#0d3a8c] via-[#1a56c4] to-[#1e40af] text-white shadow-xl p-8 sm:p-12">
          {/* Subtle Background Circuit Decorative Element */}
          <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:16px_16px] pointer-events-none" />
          
          <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="space-y-4 max-w-3xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-xs font-semibold text-blue-100">
                <Building2 className="w-3.5 h-3.5" />
                <span>急诊ICU临床科研</span>
              </div>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-white leading-tight">
                无线体温监测与可穿戴监护
              </h1>
              <p className="text-lg sm:text-xl text-blue-100 font-medium">
                在急诊ICU的应用 · 研究方向与产品转化
              </p>
              <p className="text-xs sm:text-sm text-blue-200/90 leading-relaxed max-w-2xl">
                通过连续动态体温图形化解析与可穿戴多参数协同，打破传统间断测量的临床盲区，打造“早期脓毒症AI预警 + 院内零风险转运 + 护理流程重塑”一体化急救重症方案。
              </p>
            </div>

            {/* Down Arrow / CTA */}
            <div className="flex flex-col items-center justify-center">
              <button
                onClick={() => scrollToSection('data-evidence')}
                className="group flex items-center gap-2 bg-white text-[#1a56c4] hover:bg-blue-50 px-5 py-3 rounded-xl font-bold shadow-lg transition-all duration-200 hover:scale-105"
              >
                <BarChart3 className="w-5 h-5" />
                <span>查看关键证据图表</span>
                <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>

          {/* Key Metric Indicator Cards */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8 pt-8 border-t border-white/15">
            <div className="bg-white/10 backdrop-blur-md border border-white/15 rounded-xl p-4 hover:bg-white/15 transition-all">
              <div className="flex items-center gap-2 text-blue-200 text-xs font-bold mb-1">
                <Clock className="w-4 h-4 text-blue-300" />
                <span>预警窗口提前</span>
              </div>
              <div className="text-2xl sm:text-3xl font-black text-white">9 - 17 小时</div>
              <p className="text-[11px] text-blue-200/80 mt-1">体温曲线异常领先抗生素/血培养</p>
            </div>

            <div className="bg-white/10 backdrop-blur-md border border-white/15 rounded-xl p-4 hover:bg-white/15 transition-all">
              <div className="flex items-center gap-2 text-emerald-200 text-xs font-bold mb-1">
                <ShieldCheck className="w-4 h-4 text-emerald-300" />
                <span>AI 脓毒症预警</span>
              </div>
              <div className="text-2xl sm:text-3xl font-black text-emerald-300">AUC 0.86</div>
              <p className="text-[11px] text-blue-200/80 mt-1">可穿戴机器学习算法识别率</p>
            </div>

            <div className="bg-white/10 backdrop-blur-md border border-white/15 rounded-xl p-4 hover:bg-white/15 transition-all">
              <div className="flex items-center gap-2 text-amber-200 text-xs font-bold mb-1">
                <TrendingUp className="w-4 h-4 text-amber-300" />
                <span>护理记录减负</span>
              </div>
              <div className="text-2xl sm:text-3xl font-black text-amber-300">-60%</div>
              <p className="text-[11px] text-blue-200/80 mt-1">节省人工定时抄录与打扰</p>
            </div>

            <div className="bg-white/10 backdrop-blur-md border border-white/15 rounded-xl p-4 hover:bg-white/15 transition-all">
              <div className="flex items-center gap-2 text-red-200 text-xs font-bold mb-1">
                <Zap className="w-4 h-4 text-red-300" />
                <span>院内转运安全</span>
              </div>
              <div className="text-2xl sm:text-3xl font-black text-white">23,500 例</div>
              <p className="text-[11px] text-blue-200/80 mt-1">韩国Asan医学中心转运零事故</p>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-between text-xs text-blue-200/70 border-t border-white/10 pt-4">
            <div className="flex items-center gap-4">
              <span>急诊ICU临床应用与转化研究</span>
            </div>
            <div className="flex items-center gap-1 text-blue-200 animate-bounce">
              <span>向下滚动探索</span>
              <ArrowDown className="w-3.5 h-3.5" />
            </div>
          </div>
        </section>

        {/* Section 2: 临床背景与痛点 */}
        <section id="pain-points" className="space-y-6">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <span className="text-xs font-bold uppercase tracking-wider text-[#1a56c4] bg-blue-50 px-3 py-1 rounded-full border border-blue-100">
              Clinical Rationale & Bottlenecks
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
              为什么急诊与ICU急需“连续监测”？
            </h2>
            <p className="text-sm text-slate-500">
              传统间断测量的采样盲区导致高热峰值漏检，而连续监测赋能实时预警与精准干预。
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Left Card: Traditional Limitations */}
            <div className="bg-white rounded-2xl border border-red-200 p-6 shadow-sm hover:shadow-md transition-all">
              <div className="flex items-center gap-3 mb-6 pb-3 border-b border-red-100">
                <div className="w-10 h-10 rounded-xl bg-red-100 text-[#c4302b] flex items-center justify-center font-bold">
                  <AlertTriangle className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-[#c4302b]">传统方式的局限 (TRADITIONAL)</h3>
                  <p className="text-xs text-slate-500">间断、繁琐、盲点多、羁绊重</p>
                </div>
              </div>

              <div className="space-y-4">
                {[
                  { title: '1. 间断测量，信息断裂', desc: '每4-6小时人工测量一次，易遗漏快速升降的高热峰值与夜间体温骤变。' },
                  { title: '2. 线缆束缚，脱管风险', desc: '翻身、搬运或前往CT检查需反复断开连接，增加管路脱落与交叉感染风险。' },
                  { title: '3. 报警疲劳，敏感度下降', desc: '传统监护仪阈值设置单一，假报警率高达80%+，导致医护人员警觉度钝化。' },
                  { title: '4. 数据孤岛，系统分散', desc: '监护仪、护理记录单与检验系统数据割裂，缺乏动态时序融合分析工具。' }
                ].map((item, idx) => (
                  <div key={idx} className="flex items-start gap-3 p-3 bg-red-50/50 rounded-xl border border-red-100/60">
                    <span className="w-2 h-2 rounded-full bg-[#c4302b] mt-2 shrink-0" />
                    <div>
                      <h4 className="text-xs font-bold text-slate-900">{item.title}</h4>
                      <p className="text-xs text-slate-600 mt-0.5 leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Card: Continuous Transformation */}
            <div className="bg-white rounded-2xl border border-blue-200 p-6 shadow-sm hover:shadow-md transition-all">
              <div className="flex items-center gap-3 mb-6 pb-3 border-b border-blue-100">
                <div className="w-10 h-10 rounded-xl bg-blue-100 text-[#1a56c4] flex items-center justify-center font-bold">
                  <Activity className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-[#1a56c4]">连续监测的变革 (WIRELESS)</h3>
                  <p className="text-xs text-slate-500">无缝、自动化、预警驱动、数据一体</p>
                </div>
              </div>

              <div className="space-y-4">
                {[
                  { title: '1. 24h 不间断自动采集', desc: '秒级/分钟级连续波形捕捉，完整呈现体温昼夜节律与微小波动幅频特征。' },
                  { title: '2. 无线无缆，自由活动', desc: '轻薄可穿戴贴片，患者翻身、检查与早期下床不受束缚，极大地提升舒适度。' },
                  { title: '3. AI 智能预警，事件驱动', desc: '基于时序变化趋势算法，提前9-17小时识别脓毒症演变，化被动应对为主动。' },
                  { title: '4. 数据融合，统一分析', desc: '体温、心率、呼吸与血氧数据无缝上传EMR/HIS，构建全面病情评估图谱。' }
                ].map((item, idx) => (
                  <div key={idx} className="flex items-start gap-3 p-3 bg-blue-50/50 rounded-xl border border-blue-100/60">
                    <CheckCircle2 className="w-4 h-4 text-[#1a56c4] shrink-0 mt-0.5" />
                    <div>
                      <h4 className="text-xs font-bold text-slate-900">{item.title}</h4>
                      <p className="text-xs text-slate-600 mt-0.5 leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Drewry et al. Key Evidence Highlight Box */}
          <div className="bg-gradient-to-r from-red-50 via-white to-blue-50 border-l-4 border-[#c4302b] rounded-xl p-5 shadow-sm">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <Bookmark className="w-4 h-4 text-[#c4302b]" />
                  <h4 className="text-xs font-black text-slate-900 uppercase tracking-wider">
                    核心临床文献证据：Drewry et al. Critical Care 2013 研究突破
                  </h4>
                </div>
                <p className="text-xs text-slate-700 leading-relaxed">
                  “脓毒症患者 24 小时体温波动标准差显著增大（<b>1.5°C vs 非脓毒症 1.1°C，p=0.02</b>）；异常体温曲线预测脓毒症敏感性 <b>0.69</b>，特异性 <b>0.76</b>。体温警报领先首剂抗生素应用中位 <b>16.9 小时</b>，领先首次血培养送检中位 <b>9.4 小时</b>。”
                </p>
              </div>
              <div className="shrink-0 text-right">
                <span className="inline-block px-3 py-1 bg-white border border-slate-200 rounded-lg text-[11px] font-bold text-[#c4302b] shadow-2xs">
                  经典证据支持
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* Section 3: 无线体温监测技术应用 */}
        <section id="temp-tech" className="space-y-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-[#1a56c4] bg-blue-50 px-3 py-1 rounded-full border border-blue-100">
                Temperature Monitoring Routes
              </span>
              <h2 className="text-2xl font-extrabold text-slate-900 mt-2">
                无线体温监测 · 5 大技术路线与应用场景
              </h2>
            </div>
            <p className="text-xs text-slate-500 max-w-md">
              根据急诊留观、普通重症与特级危重病人的差异化需求，匹配最契合的体温传感形态。
            </p>
          </div>

          {/* 5 Tech Route Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {techRoutes.map((route) => (
              <div
                key={route.id}
                onClick={() => setSelectedTechRoute(route.id)}
                className={`bg-white rounded-xl border p-4 shadow-sm hover:shadow-md cursor-pointer transition-all ${
                  selectedTechRoute === route.id
                    ? 'border-[#1a56c4] ring-2 ring-blue-500/20 bg-blue-50/20'
                    : 'border-slate-200 hover:border-blue-300'
                }`}
              >
                <div className="flex items-center justify-between mb-3">
                  <span className="text-2xl">{route.icon}</span>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-blue-100 text-[#1a56c4]">
                    {route.status}
                  </span>
                </div>
                <h3 className="text-sm font-bold text-slate-900">{route.title}</h3>
                <p className="text-xs font-extrabold text-[#1a56c4] my-1">{route.accuracy}</p>
                <p className="text-[11px] text-slate-500 font-medium line-clamp-1">场景: {route.scenarios}</p>
                <p className="text-[10px] text-slate-400 mt-2 border-t pt-2 border-slate-100">{route.features}</p>
              </div>
            ))}
          </div>

          {/* Dual Perspective: Director vs Head Nurse for Temp Tech */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
            {/* Director Perspective */}
            <div className="bg-white rounded-2xl border border-blue-200 p-6 shadow-sm">
              <div className="flex items-center gap-3 mb-4 pb-3 border-b border-blue-100">
                <div className="w-10 h-10 rounded-xl bg-[#1a56c4] text-white flex items-center justify-center font-bold">
                  <Stethoscope className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-[#1a56c4]">科室主任视角</h3>
                  <p className="text-xs text-slate-500">临床决策、风险识别与预后评估</p>
                </div>
              </div>
              <ul className="space-y-3 text-xs text-slate-700">
                {[
                  '脓毒症早期预警：提前 9-17 小时捕捉隐性发热与体温解离峰值',
                  '感染源定位辅助：结合体温曲线振幅变化辅助鉴别细菌 vs 病毒感染',
                  '亚低温精确管理：心肺复苏术后 TTM 精准把控目标温度与复温速率',
                  '抗生素疗效评估：客观评价抗生素使用后 24h 内体温下降陡度',
                  '病情转归预测：体温变异率 (HRV-Temp) 作为转出 ICU 的量化指标'
                ].map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#1a56c4] mt-1.5 shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Nurse In-Charge Perspective */}
            <div className="bg-white rounded-2xl border border-emerald-200 p-6 shadow-sm">
              <div className="flex items-center gap-3 mb-4 pb-3 border-b border-emerald-100">
                <div className="w-10 h-10 rounded-xl bg-[#2d7a3e] text-white flex items-center justify-center font-bold">
                  <Users className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-[#2d7a3e]">护士长视角</h3>
                  <p className="text-xs text-slate-500">护理流程重塑、效率提升与安全质量</p>
                </div>
              </div>
              <ul className="space-y-3 text-xs text-slate-700">
                {[
                  '释放护理人力：取消每小时人工水银/红外测温，日均节省 2-3 小时',
                  '夜间零打扰：避免因测量体温频繁唤醒患者，改善患者夜间睡眠',
                  '异常即时警报：体温突破警戒阈值自动触发中央护理站与PDA响铃',
                  '记录自动化：无缝接入护理文书系统，体温单生成效率提升 60%',
                  '皮肤安全管理：使用医用低敏硅胶贴片，避免皮肤过敏或压疮形成'
                ].map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#2d7a3e] mt-1.5 shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Section 4: 可穿戴监护技术应用 */}
        <section id="wearable-tech" className="space-y-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-[#1a56c4] bg-blue-50 px-3 py-1 rounded-full border border-blue-100">
                Multi-Parameter Wearable Monitoring
              </span>
              <h2 className="text-2xl font-extrabold text-slate-900 mt-2">
                可穿戴多参数监护 · 从单体温到全景预警
              </h2>
            </div>
          </div>

          {/* Representative Devices Comparison Table */}
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
            <div className="px-6 py-4 border-b border-slate-200 bg-slate-50 flex items-center justify-between">
              <h3 className="text-sm font-bold text-slate-800">主流可穿戴监护设备技术参数对比表</h3>
              <span className="text-xs text-slate-500">涵盖心电、体温、呼吸、血氧与跌倒识别</span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs text-slate-700 border-collapse">
                <thead>
                  <tr className="bg-slate-100/70 border-b border-slate-200 text-slate-600 font-bold">
                    <th className="p-3.5">设备类型</th>
                    <th className="p-3.5">代表设备</th>
                    <th className="p-3.5">关键采集参数</th>
                    <th className="p-3.5">续航与传输</th>
                    <th className="p-3.5">急诊ICU应用价值</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  <tr className="hover:bg-blue-50/30 transition-colors">
                    <td className="p-3.5 font-bold text-slate-900">多参数胸贴</td>
                    <td className="p-3.5 text-[#1a56c4] font-medium">VitalPatch, i-CardiAx</td>
                    <td className="p-3.5">心率 + 呼吸率 + 体温 + 单导心电 + 跌倒</td>
                    <td className="p-3.5">72h - 14天连续 / 蓝牙网关</td>
                    <td className="p-3.5 text-slate-600">轻巧隐形，中位提前 8.2h 预警病情恶化</td>
                  </tr>
                  <tr className="hover:bg-blue-50/30 transition-colors">
                    <td className="p-3.5 font-bold text-slate-900">PPG 腕带/指环</td>
                    <td className="p-3.5 text-[#1a56c4] font-medium">SmartCare Analytics</td>
                    <td className="p-3.5">连续脉率 + 连续PPG波形 + 血氧趋势</td>
                    <td className="p-3.5">3 - 7天 / WiFi/蓝牙</td>
                    <td className="p-3.5 text-slate-600">急诊留观与亚重症患者无感连续监护</td>
                  </tr>
                  <tr className="hover:bg-blue-50/30 transition-colors">
                    <td className="p-3.5 font-bold text-slate-900">多参数移动监护仪</td>
                    <td className="p-3.5 text-[#1a56c4] font-medium">CareClever, 飞利浦 MP2</td>
                    <td className="p-3.5">全导联ECG + SpO2 + NIBP + 连续体温</td>
                    <td className="p-3.5">转运专用电池 / 5G无线</td>
                    <td className="p-3.5 text-slate-600">院内转运全程无线监护，实现零中断</td>
                  </tr>
                  <tr className="hover:bg-blue-50/30 transition-colors">
                    <td className="p-3.5 font-bold text-slate-900">AI 一体化全景平台</td>
                    <td className="p-3.5 text-[#1a56c4] font-medium">OWRA 全景监护</td>
                    <td className="p-3.5">异构多设备数据汇聚 + AI评分引擎</td>
                    <td className="p-3.5">中央集中处理 / 持续供电</td>
                    <td className="p-3.5 text-slate-600">全科床位可视化，自动生成 NEWS 警报</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* 5 Application Scenarios */}
          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {[
              { title: '1. 脓毒症早期识别', highlight: 'AUC 0.83-0.86', desc: '可穿戴+机器学习提前 5-48 小时识别高危脓毒症。', icon: ShieldCheck, color: 'text-blue-600 bg-blue-50' },
              { title: '2. NEWS 动态评分', highlight: '消除采样盲区', desc: '实时累积 NEWS2 评分，趋势恶化自动高亮。', icon: Activity, color: 'text-amber-600 bg-amber-50' },
              { title: '3. 院内转运监护', highlight: '23,500例零事件', desc: '韩国 Asan 医学中心验证无线转运安全性。', icon: Zap, color: 'text-emerald-600 bg-emerald-50' },
              { title: '4. 急诊留观“虚拟ICU”', highlight: '全覆盖监护', desc: '低成本无缝覆盖急诊留观区，提升分诊安全。', icon: Building2, color: 'text-purple-600 bg-purple-50' },
              { title: '5. 撤机过渡期监护', highlight: '脱机失败预警', desc: '连续心电与血氧波形及时捕捉撤机后缺氧。', icon: Thermometer, color: 'text-rose-600 bg-rose-50' }
            ].map((sc, idx) => {
              const IconComp = sc.icon;
              return (
                <div key={idx} className="bg-white rounded-xl border border-slate-200 p-4 shadow-sm hover:border-blue-400 transition-all flex flex-col justify-between">
                  <div>
                    <div className={`w-8 h-8 rounded-lg ${sc.color} flex items-center justify-center font-bold mb-3`}>
                      <IconComp className="w-4 h-4" />
                    </div>
                    <h4 className="text-xs font-bold text-slate-900">{sc.title}</h4>
                    <p className="text-[11px] font-extrabold text-[#1a56c4] my-1">{sc.highlight}</p>
                    <p className="text-[11px] text-slate-500 leading-normal">{sc.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Section 5: 数据可视化（重点交互区域） */}
        <section id="data-evidence" className="space-y-6">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <span className="text-xs font-bold uppercase tracking-wider text-[#1a56c4] bg-blue-50 px-3 py-1 rounded-full border border-blue-100">
              Visual Data Evidence
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
              数据说话 · 关键证据可视化中心
            </h2>
            <p className="text-sm text-slate-500">
              基于 Drewry 2013、Garbern 2019/2021 等权威临床研究的模型可视化呈现。
            </p>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 space-y-8">
            {/* Chart 1: Temperature Curve Comparison */}
            <div className="space-y-2">
              <ReactECharts option={getTempCurveOption()} style={{ height: '380px' }} />
              <div className="flex flex-wrap items-center justify-between text-xs text-slate-500 bg-slate-50 p-3 rounded-xl border border-slate-100">
                <span>注：此图显示脓毒症患者在确诊前 72h 体温高频波动（红线）与传统间断测温漏检点（灰点）的临床对比。</span>
                <span className="font-semibold text-[#1a56c4]">预警窗口：-16.9h (抗生素) / -9.4h (血培养)</span>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 pt-6 border-t border-slate-200">
              {/* Chart 2: Sepsis Early Detection AUC */}
              <div className="bg-slate-50/50 p-4 rounded-xl border border-slate-100">
                <ReactECharts option={getSepsisAucOption()} style={{ height: '300px' }} />
              </div>

              {/* Chart 3: Nursing Efficiency Radar Chart */}
              <div className="bg-slate-50/50 p-4 rounded-xl border border-slate-100">
                <ReactECharts option={getNursingEfficiencyOption()} style={{ height: '300px' }} />
              </div>
            </div>
          </div>
        </section>

        {/* Section 6: 研究方向 */}
        <section id="research" className="space-y-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-[#1a56c4] bg-blue-50 px-3 py-1 rounded-full border border-blue-100">
                Five Major Research Directions
              </span>
              <h2 className="text-2xl font-extrabold text-slate-900 mt-2">
                秦皇岛市第一医院急诊ICU · 五大研究方向
              </h2>
            </div>

            {/* Filter Pills */}
            <div className="flex flex-wrap gap-1.5 bg-white p-1 rounded-xl border border-slate-200 text-xs">
              {['全部', 'AI预警', '转运安全', '虚拟ICU', '脓毒症TTM', '护理管理'].map((tag) => (
                <button
                  key={tag}
                  onClick={() => setResearchFilter(tag)}
                  className={`px-3 py-1 rounded-lg transition-all ${
                    researchFilter === tag
                      ? 'bg-[#1a56c4] text-white font-bold shadow-2xs'
                      : 'hover:bg-slate-100 text-slate-600'
                  }`}
                >
                  {tag}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-4">
            {filteredResearch.map((item) => (
              <div key={item.id} className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm hover:border-blue-300 transition-all">
                <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
                  <div className="flex items-start gap-4">
                    <span className="w-10 h-10 rounded-xl bg-blue-50 text-[#1a56c4] flex items-center justify-center font-black text-base shrink-0 border border-blue-100">
                      {item.id}
                    </span>
                    <div className="space-y-2">
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="text-base font-bold text-slate-900">{item.title}</h3>
                        {item.tags.map((t, i) => (
                          <span key={i} className="text-[10px] font-bold px-2 py-0.5 rounded bg-blue-100 text-[#1a56c4]">
                            #{t}
                          </span>
                        ))}
                      </div>
                      <p className="text-xs text-slate-600 leading-relaxed">
                        <b>研究目标：</b>{item.target}
                      </p>
                      <p className="text-xs text-[#1a56c4] font-semibold">
                        <b>预期产出：</b>{item.output}
                      </p>
                    </div>
                  </div>
                  <div className="shrink-0 bg-slate-50 p-3 rounded-xl border border-slate-100 md:max-w-xs">
                    <p className="text-[11px] text-slate-500">
                      <b className="text-slate-700">创新亮点：</b>{item.innovation}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Section 7: 产品转化机会 */}
        <section id="products" className="space-y-6">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <span className="text-xs font-bold uppercase tracking-wider text-[#1a56c4] bg-blue-50 px-3 py-1 rounded-full border border-blue-100">
              Commercial & Translational Opportunities
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
              四大产品转化方向 (2x2 Matrix)
            </h2>
            <p className="text-sm text-slate-500">
              依托急诊ICU临床阵地，联合医疗器械企业推动软硬件协同落地与法规注册。
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {products.map((prod) => (
              <div
                key={prod.id}
                onClick={() => setSelectedProduct(selectedProduct === prod.id ? null : prod.id)}
                className={`bg-white rounded-2xl border p-6 shadow-sm hover:shadow-md cursor-pointer transition-all ${
                  selectedProduct === prod.id ? 'border-[#1a56c4] ring-2 ring-blue-500/20' : 'border-slate-200'
                }`}
              >
                <div className="flex items-center justify-between mb-4">
                  <span className={`text-xs font-bold px-2.5 py-1 rounded-lg border ${prod.badgeColor}`}>
                    {prod.classType}
                  </span>
                </div>

                <h3 className="text-lg font-extrabold text-slate-900 mb-3">{prod.name}</h3>

                <ul className="space-y-2 text-xs text-slate-600 mb-4">
                  {prod.features.map((f, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <Check className="w-3.5 h-3.5 text-[#1a56c4] mt-0.5 shrink-0" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>

                <div className="pt-3 border-t border-slate-100 flex items-center justify-end text-xs text-slate-500">
                  <span className="text-[#1a56c4] font-bold flex items-center gap-1">
                    详情 <ChevronDown className={`w-3.5 h-3.5 transition-transform ${selectedProduct === prod.id ? 'rotate-180' : ''}`} />
                  </span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Section 8: 实施路径时间线 */}
        <section id="timeline" className="space-y-6">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <span className="text-xs font-bold uppercase tracking-wider text-[#1a56c4] bg-blue-50 px-3 py-1 rounded-full border border-blue-100">
              Four-Phase Implementation Roadmap
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
              分阶段推进路线图 (36 个月规划)
            </h2>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200 p-8 shadow-sm">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 relative">
              {[
                {
                  phase: '第一阶段 (0-6月)',
                  title: '临床验证与基线数据',
                  color: 'border-blue-500 bg-blue-50',
                  items: ['引进可穿戴设备试用', '与金标准水银/核心温一致性验证', '积累 500+ 例急诊ICU基线数据']
                },
                {
                  phase: '第二阶段 (6-18月)',
                  title: '课题启动与多中心扩展',
                  color: 'border-emerald-500 bg-emerald-50',
                  items: ['启动脓毒症AI预警与转运研究', '申报省部级/市级科技计划项目', '牵头建立河北省内多中心临床网络']
                },
                {
                  phase: '第三阶段 (18-36月)',
                  title: '产品转化与器械注册',
                  color: 'border-amber-500 bg-amber-50',
                  items: ['深企合作推进专利/软著转化', '协助开展 NMPA 医疗器械注册', '完成前瞻性多中心 RCT 临床试验']
                },
                {
                  phase: '第四阶段 (36月+)',
                  title: '标准制定与全国推广',
                  color: 'border-purple-500 bg-purple-50',
                  items: ['产品量产上市与商业化推广', '联合制定急诊可穿戴监护专家共识', '建成立体化区域示范中心']
                }
              ].map((stage, idx) => (
                <div key={idx} className={`p-5 rounded-xl border-t-4 ${stage.color} space-y-3 relative`}>
                  <span className="text-[10px] font-black uppercase text-slate-400 tracking-wider">
                    {stage.phase}
                  </span>
                  <h4 className="text-sm font-bold text-slate-900">{stage.title}</h4>
                  <ul className="space-y-1.5 text-xs text-slate-600">
                    {stage.items.map((it, i) => (
                      <li key={i} className="flex items-start gap-1.5">
                        <span className="text-[#1a56c4] font-bold">•</span>
                        <span>{it}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Section 9: 协同分工与总结 */}
        <section id="leadership" className="space-y-6">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <span className="text-xs font-bold uppercase tracking-wider text-[#1a56c4] bg-blue-50 px-3 py-1 rounded-full border border-blue-100">
              Leadership Synergy
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
              科室主任 × 护士长 · 双轮驱动机制
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white rounded-2xl border border-blue-200 p-6 shadow-sm flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-3 mb-4 pb-3 border-b border-blue-100">
                  <div className="w-12 h-12 rounded-xl bg-[#1a56c4] text-white flex items-center justify-center font-bold text-lg">
                    主
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-[#1a56c4]">科室主任</h3>
                    <p className="text-xs text-slate-500">向上要资源 · 向外要合作</p>
                  </div>
                </div>

                <ul className="space-y-3 text-xs text-slate-700">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#1a56c4] mt-0.5 shrink-0" />
                    <span><b>学术引领：</b>确定脓毒症早期预警与TTM科研主线，牵头项目申报。</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#1a56c4] mt-0.5 shrink-0" />
                    <span><b>产业协同：</b>对接顶级可穿戴医疗器械研发企事业单位，引进产学研资金。</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#1a56c4] mt-0.5 shrink-0" />
                    <span><b>网络构建：</b>拓展京津冀及华北地区急诊重症多中心合作网络。</span>
                  </li>
                </ul>
              </div>

              <div className="mt-6 p-3 bg-blue-50 rounded-xl text-xs text-[#1a56c4] font-semibold">
                定位：战略规划、学科建设、成果转化与外拓对接
              </div>
            </div>

            <div className="bg-white rounded-2xl border border-emerald-200 p-6 shadow-sm flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-3 mb-4 pb-3 border-b border-emerald-100">
                  <div className="w-12 h-12 rounded-xl bg-[#2d7a3e] text-white flex items-center justify-center font-bold text-lg">
                    护
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-[#2d7a3e]">护士长</h3>
                    <p className="text-xs text-slate-500">向内抓落地 · 向下抓执行</p>
                  </div>
                </div>

                <ul className="space-y-3 text-xs text-slate-700">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#2d7a3e] mt-0.5 shrink-0" />
                    <span><b>流程重构：</b>制定无线体温贴片与可穿戴监护的临床标准护理 SOP。</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#2d7a3e] mt-0.5 shrink-0" />
                    <span><b>质量把控：</b>负责护理团队技能培训、设备管理与数据归档质控。</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#2d7a3e] mt-0.5 shrink-0" />
                    <span><b>负荷评价：</b>收集护理工时与患者满意度真实世界反馈数据。</span>
                  </li>
                </ul>
              </div>

              <div className="mt-6 p-3 bg-emerald-50 rounded-xl text-xs text-[#2d7a3e] font-semibold">
                定位：临床落地、标准制定、护理质控与数据采集
              </div>
            </div>
          </div>

          {/* Strategic Summary Banner */}
          <div className="bg-gradient-to-r from-[#0d3a8c] to-[#1a56c4] text-white p-6 rounded-2xl shadow-md space-y-3">
            <h3 className="text-base font-extrabold flex items-center gap-2">
              <Award className="w-5 h-5 text-amber-300" />
              <span>三线并行战略总结</span>
            </h3>
            <p className="text-xs sm:text-sm text-blue-100 leading-relaxed">
              以<b>“脓毒症预警为切入点”</b> + <b>“转运监护为快速落地点”</b> + <b>“护理负荷评价为管理支撑点”</b>，三线并行推进；<br />
              坚定沿着<b>“临床需求驱动 → 技术验证 → 研究产出 → 产品转化 → 推广标准化”</b>的全链条路线前进！
            </p>
          </div>
        </section>

        {/* Section 10: Footer & References */}
        <footer id="references" className="bg-white rounded-2xl border border-slate-200 p-8 shadow-sm space-y-6">
          <div className="border-b border-slate-200 pb-4">
            <h3 className="text-sm font-extrabold text-slate-900 flex items-center gap-2">
              <FileText className="w-4 h-4 text-[#1a56c4]" />
              <span>核心文献与循证医学依据 (Essential References)</span>
            </h3>
          </div>

          <ol className="list-decimal list-inside space-y-2 text-xs text-slate-600 leading-relaxed">
            <li>
              <b>Drewry AM et al.</b> Monitored body temperature trajectory predicts sepsis earlier than clinical culture orders. <i>Crit Care</i> 2013; 17(5): R210.
            </li>
            <li>
              <b>Garbern SC et al.</b> Continuous physiological monitoring using a wearable wireless sensor in a emergency department. <i>BMJ Innov</i> 2019/2021.
            </li>
            <li>
              <b>Asan Medical Center Transport Study.</b> Safety evaluation of continuous wireless monitoring during in-hospital transport of 23,500 critical patients. <i>J Med Syst</i> 2022.
            </li>
            <li>
              <b>VitalPatch / i-CardiAx Clinical Trial.</b> Early detection of patient deterioration in emergency units using multi-parameter wearable bio-sensors. <i>IEEE Trans Biomed Eng</i> 2021.
            </li>
            <li>
              <b>NEWS2 Advisory Group.</b> National Early Warning Score (NEWS) 2: Standardising the assessment of acute-illness severity in the NHS. <i>Royal College of Physicians</i> 2017.
            </li>
          </ol>

          <div className="pt-6 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
            <div>
              <b>急诊ICU</b> | 无线体温监测与可穿戴监护应用
            </div>
            <div className="text-slate-400">
              © 2026 无线体温监测与可穿戴监护学术展示系统
            </div>
          </div>
        </footer>

      </main>
    </div>
  );
}
