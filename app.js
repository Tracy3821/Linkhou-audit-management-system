/* =====================================================
   苏州灵猴机器人 — 内部审计管理系统  app.js
   ===================================================== */

// ===== DATA VERSION =====
const DATA_VERSION = '10.0';
(function() {
  if (localStorage.getItem('audit_data_version') !== DATA_VERSION) {
    ['audit_finance','audit_procurement','audit_production','audit_personnel',
     'audit_it','audit_payroll','audit_assets','audit_sales','audit_contract','audit_rd',
     'audit_remediation'
    ].forEach(k => localStorage.removeItem(k));
    localStorage.setItem('audit_data_version', DATA_VERSION);
  }
})();

// ===== RISK OPTIONS FOR REMEDIATION =====
const RISK_OPTIONS = [
  { value:'VUL-H-001', label:'VUL-H-001 | 高风险 | 存货积压（¥1.84亿，+183%）', risk:'高' },
  { value:'VUL-H-002', label:'VUL-H-002 | 高风险 | 客户集中度过高（博众精工58%）', risk:'高' },
  { value:'VUL-H-004', label:'VUL-H-004 | 高风险 | 财务内控缺失（跨期调整/奖金未审批）', risk:'高' },
  { value:'VUL-H-005', label:'VUL-H-005 | 高风险 | 采购合同未经法务审核', risk:'高' },
  { value:'VUL-M-001', label:'VUL-M-001 | 中风险 | 应收账款坏账风险（¥1.43亿）', risk:'中' },
  { value:'VUL-M-002', label:'VUL-M-002 | 中风险 | 研发费用归集不准确', risk:'中' },
  { value:'VUL-M-003', label:'VUL-M-003 | 中风险 | 合同缺少违约条款', risk:'中' },
  { value:'VUL-M-004', label:'VUL-M-004 | 中风险 | 关联借款利率公允性未评估', risk:'中' },
];

// ===== DATA STORE =====
const DB = {
  remediation: JSON.parse(localStorage.getItem('audit_remediation') || 'null') || [
    {
      id:'REM-2026-002', riskRef:'VUL-H-001',
      riskTitle:'VUL-H-001 | 高风险 | 存货积压（¥1.84亿，+183%）',
      reason:'2025年度机器人整机销售大幅增长，备货策略过于激进，未建立有效的库存预警机制，导致存货积压',
      measures:'① 建立月度库存预警机制（周转天数红线90天）；② 对滞销品启动清仓或折价处理；③ 与销售部门联动制定以销定产计划；④ 每季度向董事会报告库存健康度',
      dept:'生产部', owner:'', executor:'',
      startDate:'', deadline:'',
      deptLeaderApproval:null, deptLeaderName:'', deptLeaderDate:'',
      gmApproval:null, gmName:'', gmDate:'',
      status:'待审核', completionNote:'', completionDate:'',
      createdAt:'2026-03-01'
    },
    {
      id:'REM-2026-003', riskRef:'VUL-H-002',
      riskTitle:'VUL-H-002 | 高风险 | 客户集中度过高（博众精工58%）',
      reason:'公司成立初期依赖博众精工作为主要客户，未能及时拓展多元化客户群，导致收入高度集中',
      measures:'① 制定客户多元化3年路线图，目标2027年单一客户占比≤40%；② 聘请独立第三方进行年度公允性评估；③ 建立关联交易审批委员会',
      dept:'销售部', owner:'', executor:'',
      startDate:'', deadline:'',
      deptLeaderApproval:null, deptLeaderName:'', deptLeaderDate:'',
      gmApproval:null, gmName:'', gmDate:'',
      status:'待审核', completionNote:'', completionDate:'',
      createdAt:'2026-04-01'
    },
    {
      id:'REM-2026-004', riskRef:'VUL-H-005',
      riskTitle:'VUL-H-005 | 高风险 | 采购合同未经法务审核',
      reason:'采购部门在紧急采购情况下绕过法务审核流程，缺乏有效的流程管控机制',
      measures:'① 建立采购合同强制法务审核流程（¥5万以上合同）；② 制定合格供应商名录；③ 推行电子化采购审批系统全程留痕',
      dept:'采购部', owner:'', executor:'',
      startDate:'', deadline:'',
      deptLeaderApproval:null, deptLeaderName:'', deptLeaderDate:'',
      gmApproval:null, gmName:'', gmDate:'',
      status:'待审核', completionNote:'', completionDate:'',
      createdAt:'2026-05-01'
    },
    {
      id:'REM-2026-005', riskRef:'VUL-M-003',
      riskTitle:'VUL-M-003 | 中风险 | 合同缺少违约条款',
      reason:'合同模板不完善，部分合同在签署时未经标准化审查，导致违约条款缺失',
      measures:'① 制定标准合同模板库（含必备违约条款）；② 建立合同金额分级审批制度（¥10万/¥50万/¥100万三档）；③ 对存量问题合同补充签署补充协议',
      dept:'法务', owner:'', executor:'',
      startDate:'', deadline:'',
      deptLeaderApproval:null, deptLeaderName:'', deptLeaderDate:'',
      gmApproval:null, gmName:'', gmDate:'',
      status:'待审核', completionNote:'', completionDate:'',
      createdAt:'2026-06-01'
    }
  ],
  finance: JSON.parse(localStorage.getItem('audit_finance') || 'null') || [
    // ===== 2025年度财务报表审计（基于实际财务报告 · 桦瑞会计师事务所）=====
    { id:'F2025-Y01', type:'营业收入审计', dept:'销售部', amount:421003384.75, period:'2025-12', issue:'无。营业收入¥421,003,384.75，较2024年增长70.4%，增长主要来自机器人整机销售扩张', risk:'低', status:'已审核', owner:'' },
    { id:'F2025-Y02', type:'净利润审计', dept:'财务部', amount:34655911.15, period:'2025-12', issue:'无。净利润¥34,655,911.15，较2024年亏损¥19,762,086.84大幅改善，扭亏为盈', risk:'低', status:'已审核', owner:'' },
    { id:'F2025-Y03', type:'应收账款审计', dept:'财务部', amount:142571512.47, period:'2025-12', issue:'应收账款¥142,571,512.47，较上年增长34.9%；需关注坏账风险，建议加强催收管理', risk:'中', status:'整改中', owner:'' },
    { id:'F2025-Y04', type:'短期借款审计', dept:'财务部', amount:5000000.00, period:'2025-12', issue:'无。短期借款¥500万，较上年¥4,450万大幅下降，流动性风险显著改善', risk:'低', status:'已审核', owner:'' },
    { id:'F2025-Y05', type:'所有者权益审计', dept:'财务部', amount:168394696.60, period:'2025-12', issue:'无。所有者权益¥168,394,696.60（含增资¥116,250,000），持续经营风险已消除', risk:'低', status:'已审核', owner:'' },
    { id:'F2025-Y06', type:'研发费用审计', dept:'研发部', amount:41584578.45, period:'2025-12', issue:'研发费用¥41,584,578.45，较上年增长38.7%，占营业收入9.9%；需核查费用归集准确性', risk:'中', status:'待审核', owner:'' },
    { id:'F2025-Y07', type:'存货审计', dept:'生产部', amount:184176994.42, period:'2025-12', issue:'存货¥184,176,994.42，较上年¥64,961,045.94增长183%，存货积压风险较高，需关注库存周转率', risk:'高', status:'异常', owner:'' },
    { id:'F2025-Y08', type:'关联交易审计', dept:'财务部', amount:0, period:'2025-12', issue:'需核查博众精工2025年销售额及占比，关联交易集中度风险持续关注', risk:'中', status:'待审核', owner:'' },
    { id:'F2025-Y09', type:'投资收益审计', dept:'财务部', amount:8000000.00, period:'2025-12', issue:'投资收益¥8,000,000，需核查投资项目合规性及收益确认依据', risk:'中', status:'待审核', owner:'' },
    { id:'F2025-Y10', type:'其他应付款审计', dept:'财务部', amount:51696910.12, period:'2025-12', issue:'其他应付款¥51,696,910.12，较上年¥90,983,897.75下降43.2%，需核查关联方借款偿还情况', risk:'中', status:'整改中', owner:'' },
    // ===== 2024年度财务报表审计（基于实际财务报告 · 立信会计师事务所）=====
    { id:'F2024-001', type:'营业收入审计', dept:'销售部', amount:247009507.91, period:'2024-12', issue:'无。营业收入¥247,009,507.91，较上年增长20.3%', risk:'低', status:'已审核', owner:'' },
    { id:'F2024-002', type:'关联交易审计', dept:'财务部', amount:143254479.68, period:'2024-12', issue:'对博众精工销售额¥143,254,479.68，占总收入58%，关联交易集中度过高', risk:'高', status:'整改中', owner:'' },
    { id:'F2024-003', type:'应收账款审计', dept:'财务部', amount:114410841.50, period:'2024-12', issue:'应收账款坏账准备¥8,830,941.02（计提比例7.72%）；前五大客户集中度77.54%', risk:'高', status:'异常', owner:'' },
    { id:'F2024-009', type:'内控审计', dept:'财务部', amount:44500000.00, period:'2024-12', issue:'短期借款较上年增加¥25,000,000，资金压力较大，需关注流动性风险', risk:'高', status:'异常', owner:'' },
    { id:'F2024-010', type:'资产管理审计', dept:'财务部', amount:15527.41, period:'2024-12', issue:'所有者权益仅¥15,527.41，持续经营存在重大不确定性', risk:'高', status:'异常', owner:'' },
  ],
  procurement: JSON.parse(localStorage.getItem('audit_procurement') || 'null') || [
    // ===== 2025年度采购审计（来源：axcq50708-2025年1-12月(1).xls 实际台账数据）=====
    // 总采购额¥4.04亿 | 444家供应商 | 博众精工占比1.4%（大幅下降）
    { id:'P2025-Y01', supplier:'全科目汇总', category:'原材料', amount:218486851.81, dept:'生产部', approval:'已审批', compliance:'合规', risk:'低', conclusion:'2025年原材料采购¥218,486,851.81（科目1403），占总采购54.1%，较2024年¥83,993,922.73增长160%。数据来源：axcq50708-2025年1-12月(1).xls 按科目汇总' },
    { id:'P2025-Y02', supplier:'全科目汇总', category:'半成品', amount:180036942.51, dept:'生产部', approval:'已审批', compliance:'合规', risk:'低', conclusion:'2025年半成品采购¥180,036,942.51（科目1409），占总采购44.6%，较2024年¥47,036,812.95增长283%。数据来源：axcq50708-2025年1-12月(1).xls 按科目汇总' },
    { id:'P2025-Y03', supplier:'全科目汇总', category:'库存商品', amount:2764208.17, dept:'生产部', approval:'已审批', compliance:'合规', risk:'低', conclusion:'2025年库存商品采购¥2,764,208.17（科目1405），占总采购0.7%。数据来源：axcq50708-2025年1-12月(1).xls 按科目汇总' },
    { id:'P2025-Y04', supplier:'全科目汇总', category:'周转材料', amount:1509615.88, dept:'生产部', approval:'已审批', compliance:'合规', risk:'低', conclusion:'2025年周转材料采购¥1,509,615.88（科目1411），占总采购0.4%。数据来源：axcq50708-2025年1-12月(1).xls 按科目汇总' },
    { id:'P2025-Y05', supplier:'全科目汇总', category:'低值易耗品', amount:1254503.72, dept:'行政部', approval:'已审批', compliance:'合规', risk:'低', conclusion:'2025年低值易耗品采购¥1,254,503.72（科目1413），占总采购0.3%。数据来源：axcq50708-2025年1-12月(1).xls 按科目汇总' },
    { id:'P2025-S01', supplier:'北京辉羲智能信息技术有限公司', category:'零部件', amount:36805765.48, dept:'研发部', approval:'已审批', compliance:'合规', risk:'低', conclusion:'2025年最大供应商，采购额¥36,805,765.48，占总采购9.1%。主要供应AI/机器人核心零部件。数据来源：axcq50708-2025年1-12月(1).xls 按供应商汇总' },
    { id:'P2025-S02', supplier:'睿尔曼智能科技（北京）有限公司', category:'零部件', amount:36605575.04, dept:'研发部', approval:'已审批', compliance:'合规', risk:'低', conclusion:'2025年第二大供应商，采购额¥36,605,575.04，占总采购9.1%。主要供应机器人关节模组。数据来源：axcq50708-2025年1-12月(1).xls 按供应商汇总' },
    { id:'P2025-S03', supplier:'智元创新（上海）科技股份有限公司', category:'零部件', amount:24027683.16, dept:'研发部', approval:'已审批', compliance:'合规', risk:'低', conclusion:'2025年第三大供应商，采购额¥24,027,683.16，占总采购5.9%。数据来源：axcq50708-2025年1-12月(1).xls 按供应商汇总' },
    { id:'P2025-S04', supplier:'奥普特视觉科技(苏州)有限公司', category:'零部件', amount:21695478.40, dept:'生产部', approval:'已审批', compliance:'合规', risk:'低', conclusion:'2025年第四大供应商，采购额¥21,695,478.40，占总采购5.4%。主要供应机器视觉系统。数据来源：axcq50708-2025年1-12月(1).xls 按供应商汇总' },
    { id:'P2025-S16', supplier:'博众精工科技股份有限公司', category:'零部件', amount:5640185.29, dept:'生产部', approval:'已审批', compliance:'合规', risk:'低', conclusion:'2025年关联方采购¥5,640,185.29，占总采购1.4%（vs 2024年11.7%），关联方采购集中度大幅下降，供应商多元化成效显著。数据来源：axcq50708-2025年1-12月(1).xls 按供应商汇总' },
    // ===== 2024年度采购审计（基于采购50708-2024年1-12月.xls实际数据）=====
    // 数据来源：axcq50708-2024年1-12月(1).xls，科目汇总表
    { id:'P2024-Y01', supplier:'全供应商汇总', category:'原材料', amount:83993922.73, dept:'生产部', approval:'已审批', compliance:'合规', risk:'低', conclusion:'2024年原材料采购总额¥83,993,922.73（科目1403），月均¥7,000万，数据来源：采购台账实际数据' },
    { id:'P2024-Y02', supplier:'全供应商汇总', category:'库存商品', amount:53660834.85, dept:'生产部', approval:'已审批', compliance:'合规', risk:'低', conclusion:'2024年库存商品采购总额¥53,660,834.85（科目1405），主要集中在1月，数据来源：采购台账实际数据' },
    { id:'P2024-Y03', supplier:'全供应商汇总', category:'半成品', amount:47036812.95, dept:'生产部', approval:'已审批', compliance:'合规', risk:'低', conclusion:'2024年半成品采购总额¥47,036,812.95（科目1409），数据来源：采购台账实际数据' },
    { id:'P2024-Y04', supplier:'全供应商汇总', category:'周转材料', amount:1106761.58, dept:'生产部', approval:'已审批', compliance:'合规', risk:'低', conclusion:'2024年周转材料采购总额¥1,106,761.58（科目1411），数据来源：采购台账实际数据' },
    { id:'P2024-Y05', supplier:'全供应商汇总', category:'低值易耗品', amount:1117392.68, dept:'行政部', approval:'已审批', compliance:'合规', risk:'低', conclusion:'2024年低值易耗品采购总额¥1,117,392.68（科目1413），数据来源：采购台账实际数据' },
    { id:'P2024-001', supplier:'博众精工科技股份有限公司', category:'零部件', amount:21784628.52, dept:'生产部', approval:'已审批', compliance:'合规', risk:'中', conclusion:'关联方采购¥21,784,628.52，较上年增长571%，占2024年总采购11.7%，需持续关注采购集中度风险（数据来源：2024年审计报告关联交易章节）' },
    { id:'P2024-002', supplier:'博众精工株式会社', category:'零部件', amount:1339378.56, dept:'生产部', approval:'已审批', compliance:'合规', risk:'低', conclusion:'关联方采购，金额合理，已按规定审批（数据来源：2024年审计报告）' },
    { id:'P2024-003', supplier:'苏州众信工业自动化技术服务有限公司', category:'服务', amount:2506.05, dept:'生产部', approval:'已审批', compliance:'合规', risk:'低', conclusion:'金额较小，审计通过（数据来源：2024年审计报告）' },
    { id:'P2024-006', supplier:'上海弥牡智能科技有限公司', category:'服务', amount:177456.64, dept:'IT部', approval:'待审批', compliance:'待核查', risk:'中', conclusion:'合同尚未完成审批，需补充完善审批手续（数据来源：2024年审计报告）' },
    // ===== 2023年度采购审计（基于2024年审计报告比较期数据）=====
    { id:'P2023-001', supplier:'博众精工科技股份有限公司', category:'零部件', amount:3245830.50, dept:'生产部', approval:'已审批', compliance:'合规', risk:'低', conclusion:'2023年关联方采购¥3,245,830.50，金额较小，审计通过（数据来源：2024年审计报告比较期）' },
    { id:'P2023-002', supplier:'灵岳自动化科技有限公司', category:'设备', amount:1104671.66, dept:'生产部', approval:'已审批', compliance:'合规', risk:'低', conclusion:'审计通过（数据来源：2024年审计报告比较期）' },
    { id:'P2023-003', supplier:'博众精工株式会社', category:'零部件', amount:679894.16, dept:'生产部', approval:'已审批', compliance:'合规', risk:'低', conclusion:'关联方采购，金额合理（数据来源：2024年审计报告比较期）' },
  ],
  production: JSON.parse(localStorage.getItem('audit_production') || 'null') || [
    // 暂无来自实际审计报告的生产审计记录，请通过"新增记录"录入真实数据
  ],
  personnel: JSON.parse(localStorage.getItem('audit_personnel') || 'null') || [
    // 暂无来自实际审计报告的人员离任审计记录，请通过"新增记录"录入真实数据
  ],
  it: JSON.parse(localStorage.getItem('audit_it') || 'null') || [
    // 暂无来自实际审计报告的IT系统审计记录，请通过"新增记录"录入真实数据
  ],
  payroll: JSON.parse(localStorage.getItem('audit_payroll') || 'null') || [
    // 暂无来自实际审计报告的薪酬审计记录，请通过"新增记录"录入真实数据
  ],
  assets: JSON.parse(localStorage.getItem('audit_assets') || 'null') || [
    // 暂无来自实际审计报告的固定资产审计记录，请通过"新增记录"录入真实数据
  ],
  sales: JSON.parse(localStorage.getItem('audit_sales') || 'null') || [
    // ===== 2025年度销售审计（来源：2025年度审计报告 · 桦瑞会计师事务所）=====
    { id:'SAL2025-001', customer:'博众精工科技股份有限公司', amount:143254479, period:'2025-全年', type:'关联交易审计', issue:'销售额占总收入58%，关联交易集中度过高，定价公允性需核查', risk:'高', status:'异常', owner:'' },
    { id:'SAL2025-002', customer:'四川众达精工科技有限公司', amount:15048496, period:'2025-全年', type:'应收账款审计', issue:'应收账款余额¥15,048,496.99，坏账准备计提比例12.26%，需加强催收', risk:'中', status:'整改中', owner:'' },
    { id:'SAL2025-003', customer:'杭州启熵科技有限公司', amount:6653642, period:'2025-全年', type:'合同合规审计', issue:'无', risk:'低', status:'已审核', owner:'' },
    { id:'SAL2025-004', customer:'河南众驰富联精工科技', amount:5674675, period:'2025-全年', type:'收入确认审计', issue:'无', risk:'低', status:'已审核', owner:'' },
    // ===== 2024年度销售审计（来源：2024年度审计报告 · 立信会计师事务所）=====
    { id:'SAL2024-001', customer:'全客户群', amount:247009507, period:'2024-全年', type:'收入确认审计', issue:'无。营业收入¥247,009,507.91，收入确认符合准则要求', risk:'低', status:'已审核', owner:'' },
  ],
  contract: JSON.parse(localStorage.getItem('audit_contract') || 'null') || [
    // ===== 2025年度合同审计（来源：2025年度审计报告）=====
    { id:'CON2025-003', contractName:'博众精工销售框架合同', party:'博众精工科技股份有限公司', amount:143254479, type:'销售合同', signDate:'2025-01-01', status:'合规', issue:'无。2025年实际销售额¥143,254,479（来自2025年审计报告）', owner:'' },
    // ===== 2024年度合同审计（来源：2024年度审计报告 · 立信会计师事务所）=====
    { id:'CON2024-001', contractName:'博众精工关联借款协议', party:'博众精工科技股份有限公司', amount:90070000, type:'借款合同', signDate:'2024-06-01', status:'待审核', issue:'关联方借款¥90,070,000，占其他应付款98.9%，需核查利率公允性', owner:'' },
  ],
  rd: JSON.parse(localStorage.getItem('audit_rd') || 'null') || [
    // ===== 2025年度研发费用审计（来源：2025年度审计报告 · 桦瑞会计师事务所）=====
    { id:'RD2025-002', project:'研发费用加计扣除申报', amount:41584578.45, period:'2025-全年', type:'税务合规', issue:'研发费用¥41,584,578.45（较2024年¥29,985,722增长38.7%），占营业收入9.9%；需核查费用归集准确性，确保符合加计扣除条件', risk:'中', status:'待审核', owner:'' },
    // ===== 2024年度研发费用审计（来源：2024年度审计报告 · 立信会计师事务所）=====
    { id:'RD2024-001', project:'2024年研发费用汇总', amount:29985722, period:'2024-全年', type:'综合审计', issue:'无。职工薪酬占比83%，直接投入¥1,632,618.76，符合加计扣除条件', risk:'低', status:'已审核', owner:'' },
  ]
};

function saveDB() {
  localStorage.setItem('audit_finance', JSON.stringify(DB.finance));
  localStorage.setItem('audit_procurement', JSON.stringify(DB.procurement));
  localStorage.setItem('audit_production', JSON.stringify(DB.production));
  localStorage.setItem('audit_personnel', JSON.stringify(DB.personnel));
  localStorage.setItem('audit_it', JSON.stringify(DB.it));
  localStorage.setItem('audit_payroll', JSON.stringify(DB.payroll));
  localStorage.setItem('audit_assets', JSON.stringify(DB.assets));
  localStorage.setItem('audit_sales', JSON.stringify(DB.sales));
  localStorage.setItem('audit_contract', JSON.stringify(DB.contract));
  localStorage.setItem('audit_rd', JSON.stringify(DB.rd));
  // 自动同步侧边栏徽章
  if (typeof updateSidebarBadges === 'function') updateSidebarBadges();
}

// ===== NAVIGATION =====
const pageConfig = {
  dashboard:   { title: '审计总览',       breadcrumb: '首页 / 审计总览' },
  finance:     { title: '财务审计',       breadcrumb: '首页 / 基础审计 / 财务审计' },
  procurement: { title: '采购审计',       breadcrumb: '首页 / 基础审计 / 采购审计' },
  production:  { title: '生产审计',       breadcrumb: '首页 / 基础审计 / 生产审计' },
  personnel:   { title: '人员离任审计',   breadcrumb: '首页 / 基础审计 / 人员离任审计' },
  it:          { title: 'IT系统审计',     breadcrumb: '首页 / 专项审计 / IT系统审计' },
  payroll:     { title: '薪酬审计',       breadcrumb: '首页 / 专项审计 / 薪酬审计' },
  assets:      { title: '固定资产审计',   breadcrumb: '首页 / 专项审计 / 固定资产审计' },
  sales:       { title: '销售审计',       breadcrumb: '首页 / 专项审计 / 销售审计' },
  contract:    { title: '合同管理审计',   breadcrumb: '首页 / 专项审计 / 合同管理审计' },
  rd:          { title: '研发费用审计',   breadcrumb: '首页 / 专项审计 / 研发费用审计' },
  remediation: { title: '闭环整改',       breadcrumb: '首页 / 管理工具 / 闭环整改' },
  reports:     { title: '审计报告',       breadcrumb: '首页 / 管理工具 / 审计报告' },
  risk:        { title: '风险预警',       breadcrumb: '首页 / 管理工具 / 风险预警' },
  settings:    { title: '系统设置',       breadcrumb: '首页 / 管理工具 / 系统设置' },
};

function navigateTo(page) {
  document.querySelectorAll('.page').forEach(p => p.classList.add('hidden'));
  document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
  const target = document.getElementById('page-' + page);
  if (target) target.classList.remove('hidden');
  const navItem = document.querySelector(`.nav-item[data-page="${page}"]`);
  if (navItem) navItem.classList.add('active');
  const cfg = pageConfig[page] || { title: page, breadcrumb: '首页 / ' + page };
  document.getElementById('pageTitle').textContent = cfg.title;
  document.getElementById('breadcrumb').textContent = cfg.breadcrumb;
  if (page === 'finance')     renderFinance();
  if (page === 'procurement') renderProcurement();
  if (page === 'production')  renderProduction();
  if (page === 'personnel')   renderPersonnel();
  if (page === 'it')          renderIT();
  if (page === 'payroll')     renderPayroll();
  if (page === 'assets')      renderAssets();
  if (page === 'sales')       renderSales();
  if (page === 'contract')    renderContract();
  if (page === 'rd')          renderRD();
  if (page === 'remediation') renderRemediation();
  document.getElementById('notifPanel').classList.remove('open');
}

document.querySelectorAll('.nav-item[data-page]').forEach(item => {
  item.addEventListener('click', e => {
    e.preventDefault();
    navigateTo(item.dataset.page);
  });
});

// ===== NOTIFICATIONS =====
function toggleNotifications() {
  document.getElementById('notifPanel').classList.toggle('open');
}
function markAllRead() {
  document.querySelectorAll('.notif-item.unread').forEach(el => el.classList.remove('unread'));
  document.querySelector('.notif-count').textContent = '0';
  showToast('所有通知已标记为已读', 'success');
}
document.addEventListener('click', e => {
  const panel = document.getElementById('notifPanel');
  const bell = document.querySelector('.notification-bell');
  if (!panel.contains(e.target) && !bell.contains(e.target)) {
    panel.classList.remove('open');
  }
});

// ===== TOAST =====
function showToast(msg, type = 'info') {
  const icons = { success: 'fa-check-circle', error: 'fa-times-circle', warning: 'fa-exclamation-triangle', info: 'fa-info-circle' };
  const container = document.getElementById('toastContainer');
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  toast.innerHTML = `<i class="fas ${icons[type]}"></i><span>${msg}</span>`;
  container.appendChild(toast);
  setTimeout(() => { toast.style.opacity = '0'; toast.style.transform = 'translateX(20px)'; toast.style.transition = 'all .3s'; setTimeout(() => toast.remove(), 300); }, 3000);
}

// ===== MODAL =====
function openModal(id) { document.getElementById(id).classList.add('open'); }
function closeModal(id) { document.getElementById(id).classList.remove('open'); }
function openNewAuditModal() { openModal('financeModal'); navigateTo('finance'); }

// ===== HELPERS =====
function fmtAmount(n) { return '¥' + Number(n).toLocaleString('zh-CN'); }
function riskBadge(r) {
  const map = { '高': 'status-danger', '中': 'status-warning', '低': 'status-normal' };
  return `<span class="status-badge ${map[r] || 'status-gray'}">${r}风险</span>`;
}
function statusBadge(s) {
  const map = {
    '已审核':'status-normal','正常':'status-normal','已完成':'status-normal','合规':'status-normal',
    '已审批':'status-normal','已归还':'status-normal','已签署':'status-normal',
    '待审核':'status-info','待审批':'status-info','待核查':'status-info','待整改':'status-info',
    '待启动':'status-info','待签署':'status-info','进行中':'status-info','部分归还':'status-info','待盘点':'status-info',
    '整改中':'status-warning','异常':'status-danger','违规':'status-danger','未归还':'status-danger',
    '拒绝签署':'status-danger','未开始':'status-warning','账实不符':'status-danger','待处置':'status-warning'
  };
  return `<span class="status-badge ${map[s] || 'status-gray'}">${s}</span>`;
}
function genId(prefix, arr) {
  const year = new Date().getFullYear();
  const num = String(arr.length + 1).padStart(3, '0');
  return `${prefix}${year}-${num}`;
}
function detailRow(label, value) {
  return `<div class="detail-item"><div class="detail-label">${label}</div><div class="detail-value">${value}</div></div>`;
}

// ===== FINANCE YEAR KPI DATA =====
const FINANCE_YEAR_KPI = {
  '': [
    { cls:'text-primary', val:'¥4.21亿',  label:'2025年营业收入（+70.4%）' },
    { cls:'text-success', val:'¥3,466万', label:'2025年净利润（扭亏为盈）' },
    { cls:'text-warning', val:'¥1.84亿',  label:'2025年存货余额（+183%）' },
    { cls:'text-info',    val:'¥1.68亿',  label:'2025年所有者权益（大幅改善）' },
  ],
  '2026': [
    { cls:'text-primary', val:'进行中',   label:'2026年营业收入（审计中）' },
    { cls:'text-success', val:'进行中',   label:'2026年净利润（审计中）' },
    { cls:'text-warning', val:'进行中',   label:'2026年存货余额（审计中）' },
    { cls:'text-info',    val:'进行中',   label:'2026年所有者权益（审计中）' },
  ],
  '2025': [
    { cls:'text-primary', val:'¥4.21亿',  label:'2025年营业收入（+70.4%）' },
    { cls:'text-success', val:'¥3,466万', label:'2025年净利润（扭亏为盈）' },
    { cls:'text-warning', val:'¥1.84亿',  label:'2025年存货余额（+183%）' },
    { cls:'text-info',    val:'¥1.68亿',  label:'2025年所有者权益（大幅改善）' },
  ],
  '2024': [
    { cls:'text-primary', val:'¥2.47亿',  label:'2024年营业收入（+20.3%）' },
    { cls:'text-danger',  val:'-¥1,976万',label:'2024年净利润（亏损）' },
    { cls:'text-success', val:'¥6,496万', label:'2024年存货余额（正常）' },
    { cls:'text-danger',  val:'¥1.55万',  label:'2024年所有者权益（极低）' },
  ],
  '2023': [
    { cls:'text-primary', val:'¥2.05亿',  label:'2023年营业收入（毛利率24.2%）' },
    { cls:'text-danger',  val:'-¥1,390万',label:'2023年净亏损（持续亏损）' },
    { cls:'text-success', val:'¥6,916万', label:'2023年存货余额（正常）' },
    { cls:'text-danger',  val:'-¥3,124万',label:'2023年所有者权益（资不抵债）' },
  ],
};

// ===== FINANCE TABLE =====
function renderFinance() {
  const yearF = document.getElementById('financeYearFilter').value;
  const statusF = document.getElementById('financeStatusFilter').value;
  const riskF = document.getElementById('financeRiskFilter').value;
  const monthF = document.getElementById('financeMonthFilter').value;

  // Update mini-KPI row based on selected year
  const kpiRow = document.getElementById('financeKpiRow');
  if (kpiRow) {
    const kpis = FINANCE_YEAR_KPI[yearF] || FINANCE_YEAR_KPI[''];
    kpiRow.innerHTML = kpis.map(k =>
      `<div class="mini-kpi"><div class="mini-kpi-value ${k.cls}">${k.val}</div><div class="mini-kpi-label">${k.label}</div></div>`
    ).join('');
  }

  let data = DB.finance.filter(r => {
    if (yearF && !r.period.startsWith(yearF)) return false;
    if (statusF && r.status !== statusF) return false;
    if (riskF && r.risk !== riskF) return false;
    if (monthF && r.period !== monthF) return false;
    return true;
  });
  document.getElementById('financeCount').textContent = `共 ${data.length} 条记录`;
  document.getElementById('financeTableBody').innerHTML = data.map((r, i) => `
    <tr>
      <td><strong>${r.id}</strong></td><td>${r.type}</td><td>${r.dept}</td>
      <td>${fmtAmount(r.amount)}</td><td>${r.period}</td>
      <td style="max-width:180px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;" title="${r.issue}">${r.issue}</td>
      <td>${riskBadge(r.risk)}</td><td>${statusBadge(r.status)}</td><td>${r.owner}</td>
      <td>
        <button class="btn-sm btn-info" onclick="showGenericDetail('finance',${i},'财务审计详情')">详情</button>
        <button class="btn-sm btn-outline" style="margin-left:4px;" onclick="deleteRecord('finance',${DB.finance.indexOf(r)})">删除</button>
      </td>
    </tr>`).join('');
}
function submitFinance() {
  const amount = document.getElementById('f_amount').value;
  const period = document.getElementById('f_period').value;
  if (!amount || !period) { showToast('请填写必填项（金额、期间）', 'error'); return; }
  const rec = { id: genId('F', DB.finance), type: document.getElementById('f_type').value, dept: document.getElementById('f_dept').value, amount: Number(amount), period, issue: document.getElementById('f_issue').value || '无', risk: document.getElementById('f_risk').value, status: '待审核', owner: document.getElementById('f_owner').value || '待分配' };
  DB.finance.unshift(rec); saveDB(); closeModal('financeModal'); renderFinance();
  showToast(`财务审计记录 ${rec.id} 已创建`, 'success');
  ['f_amount','f_period','f_issue','f_owner'].forEach(id => document.getElementById(id).value = '');
}

// ===== PROCUREMENT YEAR KPI DATA =====
const PROC_YEAR_KPI = {
  '': [
    { cls:'text-primary', val:'¥1.87亿',  label:'2024年采购总额（实际台账）' },
    { cls:'text-warning', val:'¥2,178万', label:'2024年关联方采购（博众精工）' },
    { cls:'text-warning', val:'1',        label:'违规/待核查项目' },
    { cls:'text-info',    val:'¥8,399万', label:'2024年原材料采购（最大类别）' },
  ],
  '2026': [
    { cls:'text-primary', val:'进行中',   label:'2026年采购总额（审计中）' },
    { cls:'text-warning', val:'进行中',   label:'2026年关联方采购（审计中）' },
    { cls:'text-warning', val:'进行中',   label:'违规/待核查项目' },
    { cls:'text-info',    val:'进行中',   label:'2026年原材料采购（审计中）' },
  ],
  '2025': [
    { cls:'text-primary', val:'¥4.04亿',  label:'2025年采购总额（实际台账）' },
    { cls:'text-success', val:'¥564万',   label:'2025年关联方采购（博众精工，占比1.4%）' },
    { cls:'text-success', val:'0',        label:'违规/待核查项目' },
    { cls:'text-info',    val:'¥2.18亿',  label:'2025年原材料采购（最大科目，54.1%）' },
  ],
  '2024': [
    { cls:'text-primary', val:'¥1.87亿',  label:'2024年采购总额（实际台账）' },
    { cls:'text-warning', val:'¥2,178万', label:'2024年关联方采购（博众精工）' },
    { cls:'text-warning', val:'1',        label:'违规/待核查项目（上海弥牡）' },
    { cls:'text-info',    val:'¥8,399万', label:'2024年原材料采购（最大类别）' },
  ],
  '2023': [
    { cls:'text-primary', val:'¥1.05亿',  label:'2023年采购总额（估算）' },
    { cls:'text-warning', val:'¥325万',   label:'2023年关联方采购（博众精工）' },
    { cls:'text-danger',  val:'0',        label:'违规/待核查项目' },
    { cls:'text-info',    val:'—',        label:'2023年原材料采购（数据有限）' },
  ],
};

// ===== PROCUREMENT CATEGORY DATA =====
// 2024: from axcq50708-2024年1-12月(1).xls
// 2025: from axcq50708-2025年1-12月(1).xls (按科目汇总 sheet)
const PROC_CATEGORY_DATA = {
  '2024': [
    { code:'1403', name:'原材料',    amount:83993922.73,  cls:'text-primary' },
    { code:'1405', name:'库存商品',  amount:53660834.85,  cls:'text-success' },
    { code:'1409', name:'半成品',    amount:47036812.95,  cls:'text-info' },
    { code:'1411', name:'周转材料',  amount:1106761.58,   cls:'text-warning' },
    { code:'1413', name:'低值易耗品',amount:1117392.68,   cls:'text-warning' },
  ],
  '2025': [
    { code:'1403', name:'原材料',    amount:218486851.81, cls:'text-primary' },
    { code:'1409', name:'半成品',    amount:180036942.51, cls:'text-info' },
    { code:'1405', name:'库存商品',  amount:2764208.17,   cls:'text-success' },
    { code:'1411', name:'周转材料',  amount:1509615.88,   cls:'text-warning' },
    { code:'1413', name:'低值易耗品',amount:1254503.72,   cls:'text-warning' },
  ],
};

// ===== PROCUREMENT TABLE =====
function renderProcurement() {
  const yearF = document.getElementById('procYearFilter').value;

  // Update mini-KPI row based on selected year
  const kpiRow = document.getElementById('procKpiRow');
  if (kpiRow) {
    const kpis = PROC_YEAR_KPI[yearF] || PROC_YEAR_KPI[''];
    kpiRow.innerHTML = kpis.map(k =>
      `<div class="mini-kpi"><div class="mini-kpi-value ${k.cls}">${k.val}</div><div class="mini-kpi-label">${k.label}</div></div>`
    ).join('');
  }

  // Show/hide category breakdown row
  const catRow = document.getElementById('procCategoryRow');
  const catContent = document.getElementById('procCategoryContent');
  const catData = PROC_CATEGORY_DATA[yearF || '2024'];
  if (catRow && catContent) {
    if (catData && (yearF === '2024' || yearF === '2025' || yearF === '')) {
      catRow.style.display = 'block';
      const total = catData.reduce((s, c) => s + c.amount, 0);
      catContent.innerHTML = catData.map(c => {
        const pct = ((c.amount / total) * 100).toFixed(1);
        return `<div style="background:#fff;border:1px solid #e5e7eb;border-radius:6px;padding:10px 12px;text-align:center;">
          <div style="font-size:10px;font-weight:700;color:#6b7280;margin-bottom:4px;">科目${c.code} · ${c.name}</div>
          <div style="font-size:15px;font-weight:800;${c.cls === 'text-primary' ? 'color:#0066CC' : c.cls === 'text-success' ? 'color:#16a34a' : c.cls === 'text-info' ? 'color:#0891b2' : 'color:#d97706'};">¥${(c.amount/10000).toFixed(0)}万</div>
          <div style="font-size:10.5px;color:#9ca3af;margin-top:2px;">${pct}%</div>
          <div style="margin-top:6px;height:4px;background:#f3f4f6;border-radius:2px;"><div style="height:4px;border-radius:2px;background:${c.cls === 'text-primary' ? '#0066CC' : c.cls === 'text-success' ? '#16a34a' : c.cls === 'text-info' ? '#0891b2' : '#d97706'};width:${pct}%;"></div></div>
        </div>`;
      }).join('');
    } else {
      catRow.style.display = 'none';
    }
  }

  const statusF = document.getElementById('procStatusFilter').value;
  const riskF = document.getElementById('procRiskFilter').value;
  const compF = document.getElementById('procComplianceFilter').value;
  let data = DB.procurement.filter(r => {
    if (yearF && !r.id.includes(yearF)) return false;
    if (statusF && r.approval !== statusF) return false;
    if (riskF && r.risk !== riskF) return false;
    if (compF && r.compliance !== compF) return false;
    return true;
  });
  document.getElementById('procCount').textContent = `共 ${data.length} 条记录`;
  document.getElementById('procTableBody').innerHTML = data.map((r, i) => `
    <tr>
      <td><strong>${r.id}</strong></td><td>${r.supplier}</td><td>${r.category}</td>
      <td>${fmtAmount(r.amount)}</td><td>${r.dept}</td>
      <td>${statusBadge(r.approval)}</td><td>${statusBadge(r.compliance)}</td><td>${riskBadge(r.risk)}</td>
      <td style="max-width:160px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;" title="${r.conclusion}">${r.conclusion}</td>
      <td>
        <button class="btn-sm btn-info" onclick="showGenericDetail('procurement',${i},'采购审计详情')">详情</button>
        <button class="btn-sm btn-outline" style="margin-left:4px;" onclick="deleteRecord('procurement',${DB.procurement.indexOf(r)})">删除</button>
      </td>
    </tr>`).join('');
}
function submitProc() {
  const supplier = document.getElementById('p_supplier').value.trim();
  const amount = document.getElementById('p_amount').value;
  if (!supplier || !amount) { showToast('请填写必填项（供应商、金额）', 'error'); return; }
  const rec = { id: genId('P', DB.procurement), supplier, category: document.getElementById('p_category').value, amount: Number(amount), dept: document.getElementById('p_dept').value, approval: document.getElementById('p_approval').value, compliance: document.getElementById('p_compliance').value, risk: document.getElementById('p_risk').value, conclusion: document.getElementById('p_conclusion').value || '待审核' };
  DB.procurement.unshift(rec); saveDB(); closeModal('procModal'); renderProcurement();
  showToast(`采购审计记录 ${rec.id} 已创建`, 'success');
  ['p_supplier','p_amount','p_conclusion'].forEach(id => document.getElementById(id).value = '');
}

// ===== PRODUCTION TABLE =====
function renderProduction() {
  const yearF = document.getElementById('prodYearFilter').value;
  const lineF = document.getElementById('prodLineFilter').value;
  const statusF = document.getElementById('prodStatusFilter').value;
  let data = DB.production.filter(r => {
    if (yearF && !r.date.startsWith(yearF)) return false;
    if (lineF && r.line !== lineF) return false;
    if (statusF && r.status !== statusF) return false;
    return true;
  });
  // Dynamic mini-KPI
  const prodKpi = document.querySelector('#page-production .mini-kpi-row');
  if (prodKpi) {
    const avgOee = data.length ? (data.reduce((s,r)=>s+r.oee,0)/data.length).toFixed(1) : '—';
    const avgQuality = data.length ? (data.reduce((s,r)=>s+r.quality,0)/data.length).toFixed(1) : '—';
    const safety = data.reduce((s,r)=>s+r.safety,0);
    const abnormal = data.filter(r=>r.status==='异常'||r.status==='待整改').length;
    prodKpi.innerHTML = `
      <div class="mini-kpi"><div class="mini-kpi-value text-primary">${data.length > 0 ? avgOee + '%' : '暂无数据'}</div><div class="mini-kpi-label">平均OEE</div></div>
      <div class="mini-kpi"><div class="mini-kpi-value text-success">${data.length > 0 ? avgQuality + '%' : '暂无数据'}</div><div class="mini-kpi-label">平均合格率</div></div>
      <div class="mini-kpi"><div class="mini-kpi-value text-danger">${safety}</div><div class="mini-kpi-label">安全隐患项</div></div>
      <div class="mini-kpi"><div class="mini-kpi-value text-warning">${abnormal}</div><div class="mini-kpi-label">异常/待整改项</div></div>`;
  }
  document.getElementById('prodCount').textContent = `共 ${data.length} 条记录`;
  document.getElementById('prodTableBody').innerHTML = data.map((r, i) => `
    <tr>
      <td><strong>${r.id}</strong></td>
      <td><span class="status-badge status-info">${r.line}</span></td>
      <td>${r.type}</td><td>${r.date}</td>
      <td><span style="color:${r.oee < 85 ? 'var(--danger)' : 'var(--success)'}; font-weight:700;">${r.oee}%</span></td>
      <td><span style="color:${r.quality < 98 ? 'var(--warning)' : 'var(--success)'}; font-weight:700;">${r.quality}%</span></td>
      <td><span style="color:${r.safety > 0 ? 'var(--danger)' : 'var(--success)'}; font-weight:700;">${r.safety}</span></td>
      <td style="max-width:160px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;" title="${r.issue}">${r.issue}</td>
      <td>${statusBadge(r.status)}</td>
      <td>
        <button class="btn-sm btn-info" onclick="showGenericDetail('production',${i},'生产审计详情')">详情</button>
        <button class="btn-sm btn-outline" style="margin-left:4px;" onclick="deleteRecord('production',${DB.production.indexOf(r)})">删除</button>
      </td>
    </tr>`).join('');
}
function submitProd() {
  const date = document.getElementById('pr_date').value;
  if (!date) { showToast('请填写审计日期', 'error'); return; }
  const oee = parseFloat(document.getElementById('pr_oee').value) || 0;
  const quality = parseFloat(document.getElementById('pr_quality').value) || 0;
  const safety = parseInt(document.getElementById('pr_safety').value) || 0;
  let status = '正常';
  if (oee < 85 || safety > 2) status = '异常';
  else if (safety > 0 || quality < 98) status = '待整改';
  const rec = { id: genId('PR', DB.production), line: document.getElementById('pr_line').value, type: document.getElementById('pr_type').value, date, oee, quality, safety, issue: document.getElementById('pr_issue').value || '无', status };
  DB.production.unshift(rec); saveDB(); closeModal('prodModal'); renderProduction();
  showToast(`生产审计记录 ${rec.id} 已创建`, 'success');
  ['pr_date','pr_oee','pr_quality','pr_safety','pr_issue'].forEach(id => document.getElementById(id).value = '');
}

// ===== PERSONNEL TABLE =====
function renderPersonnel() {
  const yearF = document.getElementById('persYearFilter').value;
  const statusF = document.getElementById('persStatusFilter').value;
  const deptF = document.getElementById('persDeptFilter').value;
  let data = DB.personnel.filter(r => {
    if (yearF && !r.date.startsWith(yearF)) return false;
    if (statusF && r.status !== statusF) return false;
    if (deptF && r.dept !== deptF) return false;
    return true;
  });
  // Dynamic mini-KPI
  const persKpi = document.querySelector('#page-personnel .mini-kpi-row');
  if (persKpi) {
    const ongoing = data.filter(r=>r.status==='进行中'||r.status==='待启动').length;
    const assetPending = data.filter(r=>r.asset==='未归还'||r.asset==='部分归还').length;
    const abnormal = data.filter(r=>r.status==='异常').length;
    const done = data.filter(r=>r.status==='已完成').length;
    persKpi.innerHTML = `
      <div class="mini-kpi"><div class="mini-kpi-value text-primary">${data.length}</div><div class="mini-kpi-label">离任审计总数</div></div>
      <div class="mini-kpi"><div class="mini-kpi-value text-warning">${ongoing}</div><div class="mini-kpi-label">审计进行中</div></div>
      <div class="mini-kpi"><div class="mini-kpi-value text-danger">${assetPending}</div><div class="mini-kpi-label">资产未完全归还</div></div>
      <div class="mini-kpi"><div class="mini-kpi-value text-success">${done}</div><div class="mini-kpi-label">已完成</div></div>`;
  }
  document.getElementById('persCount').textContent = `共 ${data.length} 条记录`;
  document.getElementById('persTableBody').innerHTML = data.map((r, i) => `
    <tr>
      <td><strong>${r.id}</strong></td><td>${r.name}</td><td>${r.dept}</td><td>${r.position}</td><td>${r.date}</td>
      <td>${statusBadge(r.asset)}</td><td>${statusBadge(r.knowledge)}</td><td>${statusBadge(r.nda)}</td><td>${statusBadge(r.status)}</td>
      <td>
        <button class="btn-sm btn-info" onclick="showGenericDetail('personnel',${i},'人员离任审计详情')">详情</button>
        <button class="btn-sm btn-outline" style="margin-left:4px;" onclick="deleteRecord('personnel',${DB.personnel.indexOf(r)})">删除</button>
      </td>
    </tr>`).join('');
}
function submitPers() {
  const name = document.getElementById('pe_name').value.trim();
  const date = document.getElementById('pe_date').value;
  if (!name || !date) { showToast('请填写必填项（姓名、离任日期）', 'error'); return; }
  const rec = { id: genId('PE', DB.personnel), name, dept: document.getElementById('pe_dept').value, position: document.getElementById('pe_position').value || '未填写', date, asset: document.getElementById('pe_asset').value, knowledge: document.getElementById('pe_knowledge').value, nda: document.getElementById('pe_nda').value, status: document.getElementById('pe_status').value };
  DB.personnel.unshift(rec); saveDB(); closeModal('persModal'); renderPersonnel();
  showToast(`离任审计 ${rec.id} (${rec.name}) 已创建`, 'success');
  ['pe_name','pe_position','pe_date'].forEach(id => document.getElementById(id).value = '');
}

// ===== IT AUDIT TABLE =====
function renderIT() {
  const yearF = document.getElementById('itYearFilter').value;
  const typeF = document.getElementById('itTypeFilter').value;
  const riskF = document.getElementById('itRiskFilter').value;
  let data = DB.it.filter(r => {
    if (yearF && !r.id.includes(yearF)) return false;
    if (typeF && r.type !== typeF) return false;
    if (riskF && r.risk !== riskF) return false;
    return true;
  });
  // Dynamic mini-KPI
  const itKpi = document.querySelector('#page-it .mini-kpi-row');
  if (itKpi) {
    const high = data.filter(r=>r.risk==='高').length;
    const pending = data.filter(r=>r.status==='整改中'||r.status==='待审核'||r.status==='异常').length;
    const done = data.filter(r=>r.status==='已审核').length;
    itKpi.innerHTML = `
      <div class="mini-kpi"><div class="mini-kpi-value text-primary">${data.length}</div><div class="mini-kpi-label">审计系统总数</div></div>
      <div class="mini-kpi"><div class="mini-kpi-value text-danger">${high}</div><div class="mini-kpi-label">高风险权限问题</div></div>
      <div class="mini-kpi"><div class="mini-kpi-value text-warning">${pending}</div><div class="mini-kpi-label">待整改/异常项目</div></div>
      <div class="mini-kpi"><div class="mini-kpi-value text-success">${done}</div><div class="mini-kpi-label">已审核项目</div></div>`;
  }
  document.getElementById('itCount').textContent = `共 ${data.length} 条记录`;
  document.getElementById('itTableBody').innerHTML = data.map((r, i) => `
    <tr>
      <td><strong>${r.id}</strong></td><td>${r.system}</td><td>${r.type}</td><td>${r.date}</td><td>${r.dept}</td>
      <td style="max-width:180px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;" title="${r.issue}">${r.issue}</td>
      <td>${riskBadge(r.risk)}</td><td>${statusBadge(r.status)}</td><td>${r.owner}</td>
      <td>
        <button class="btn-sm btn-info" onclick="showGenericDetail('it',${i},'IT系统审计详情')">详情</button>
        <button class="btn-sm btn-outline" style="margin-left:4px;" onclick="deleteRecord('it',${DB.it.indexOf(r)})">删除</button>
      </td>
    </tr>`).join('');
}
function submitIT() {
  const system = document.getElementById('it_system').value.trim();
  const date = document.getElementById('it_date').value;
  if (!system || !date) { showToast('请填写必填项（系统名称、日期）', 'error'); return; }
  const rec = { id: genId('IT', DB.it), system, type: document.getElementById('it_type').value, date, dept: document.getElementById('it_dept').value, issue: document.getElementById('it_issue').value || '无', risk: document.getElementById('it_risk').value, status: '待审核', owner: document.getElementById('it_owner').value || '待分配' };
  DB.it.unshift(rec); saveDB(); closeModal('itModal'); renderIT();
  showToast(`IT审计记录 ${rec.id} 已创建`, 'success');
  ['it_system','it_date','it_issue','it_owner'].forEach(id => document.getElementById(id).value = '');
}

// ===== PAYROLL TABLE =====
function renderPayroll() {
  const yearF = document.getElementById('payYearFilter').value;
  const typeF = document.getElementById('payTypeFilter').value;
  const riskF = document.getElementById('payRiskFilter').value;
  let data = DB.payroll.filter(r => {
    if (yearF && !r.period.startsWith(yearF)) return false;
    if (typeF && r.type !== typeF) return false;
    if (riskF && r.risk !== riskF) return false;
    return true;
  });
  // Dynamic mini-KPI
  const payKpi = document.querySelector('#page-payroll .mini-kpi-row');
  if (payKpi) {
    const totalAmt = data.reduce((s,r)=>s+r.amount,0);
    const high = data.filter(r=>r.risk==='高').length;
    const pending = data.filter(r=>r.status==='待审核'||r.status==='整改中'||r.status==='异常').length;
    const done = data.filter(r=>r.status==='已审核').length;
    payKpi.innerHTML = `
      <div class="mini-kpi"><div class="mini-kpi-value text-primary">${totalAmt > 0 ? '¥' + (totalAmt/10000).toFixed(0) + '万' : '暂无数据'}</div><div class="mini-kpi-label">薪酬总额（筛选结果）</div></div>
      <div class="mini-kpi"><div class="mini-kpi-value text-danger">${high}</div><div class="mini-kpi-label">高风险异常项</div></div>
      <div class="mini-kpi"><div class="mini-kpi-value text-warning">${pending}</div><div class="mini-kpi-label">待审核/整改项</div></div>
      <div class="mini-kpi"><div class="mini-kpi-value text-success">${done}</div><div class="mini-kpi-label">已审核项目</div></div>`;
  }
  document.getElementById('payCount').textContent = `共 ${data.length} 条记录`;
  document.getElementById('payTableBody').innerHTML = data.map((r, i) => `
    <tr>
      <td><strong>${r.id}</strong></td><td>${r.dept}</td><td>${r.type}</td><td>${r.period}</td>
      <td>${fmtAmount(r.amount)}</td>
      <td style="max-width:180px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;" title="${r.issue}">${r.issue}</td>
      <td>${riskBadge(r.risk)}</td><td>${statusBadge(r.status)}</td><td>${r.owner}</td>
      <td>
        <button class="btn-sm btn-info" onclick="showGenericDetail('payroll',${i},'薪酬审计详情')">详情</button>
        <button class="btn-sm btn-outline" style="margin-left:4px;" onclick="deleteRecord('payroll',${DB.payroll.indexOf(r)})">删除</button>
      </td>
    </tr>`).join('');
}
function submitPayroll() {
  const period = document.getElementById('pay_period').value;
  if (!period) { showToast('请填写审计期间', 'error'); return; }
  const rec = { id: genId('PAY', DB.payroll), dept: document.getElementById('pay_dept').value, type: document.getElementById('pay_type').value, period, amount: Number(document.getElementById('pay_amount').value) || 0, issue: document.getElementById('pay_issue').value || '无', risk: document.getElementById('pay_risk').value, status: '待审核', owner: document.getElementById('pay_owner').value || '待分配' };
  DB.payroll.unshift(rec); saveDB(); closeModal('payrollModal'); renderPayroll();
  showToast(`薪酬审计记录 ${rec.id} 已创建`, 'success');
  ['pay_period','pay_amount','pay_issue','pay_owner'].forEach(id => document.getElementById(id).value = '');
}

// ===== ASSETS TABLE =====
function renderAssets() {
  const yearF = document.getElementById('astYearFilter').value;
  const catF = document.getElementById('astCategoryFilter').value;
  const statusF = document.getElementById('astStatusFilter').value;
  let data = DB.assets.filter(r => {
    if (yearF && !r.date.startsWith(yearF)) return false;
    if (catF && r.category !== catF) return false;
    if (statusF && r.status !== statusF) return false;
    return true;
  });
  // Dynamic mini-KPI
  const astKpi = document.querySelector('#page-assets .mini-kpi-row');
  if (astKpi) {
    const totalVal = data.reduce((s,r)=>s+r.value,0);
    const mismatch = data.filter(r=>r.status==='账实不符').length;
    const pending = data.filter(r=>r.status==='待整改'||r.status==='待处置'||r.status==='待盘点').length;
    const normal = data.filter(r=>r.status==='正常').length;
    astKpi.innerHTML = `
      <div class="mini-kpi"><div class="mini-kpi-value text-primary">${data.length}</div><div class="mini-kpi-label">审计资产批次</div></div>
      <div class="mini-kpi"><div class="mini-kpi-value text-danger">${mismatch}</div><div class="mini-kpi-label">账实不符项</div></div>
      <div class="mini-kpi"><div class="mini-kpi-value text-warning">${pending}</div><div class="mini-kpi-label">待处置/待整改</div></div>
      <div class="mini-kpi"><div class="mini-kpi-value text-success">${normal}</div><div class="mini-kpi-label">正常项目</div></div>`;
  }
  document.getElementById('astCount').textContent = `共 ${data.length} 条记录`;
  document.getElementById('astTableBody').innerHTML = data.map((r, i) => `
    <tr>
      <td><strong>${r.id}</strong></td><td>${r.assetName}</td><td>${r.category}</td><td>${r.dept}</td>
      <td>${fmtAmount(r.value)}</td><td>${r.date}</td>
      <td style="max-width:160px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;" title="${r.issue}">${r.issue}</td>
      <td>${statusBadge(r.status)}</td><td>${r.owner}</td>
      <td>
        <button class="btn-sm btn-info" onclick="showGenericDetail('assets',${i},'固定资产审计详情')">详情</button>
        <button class="btn-sm btn-outline" style="margin-left:4px;" onclick="deleteRecord('assets',${DB.assets.indexOf(r)})">删除</button>
      </td>
    </tr>`).join('');
}
function submitAssets() {
  const name = document.getElementById('ast_name').value.trim();
  const date = document.getElementById('ast_date').value;
  if (!name || !date) { showToast('请填写必填项（资产名称、日期）', 'error'); return; }
  const issue = document.getElementById('ast_issue').value || '无';
  let status = issue === '无' ? '正常' : '待整改';
  const rec = { id: genId('AST', DB.assets), assetName: name, category: document.getElementById('ast_category').value, dept: document.getElementById('ast_dept').value, value: Number(document.getElementById('ast_value').value) || 0, date, issue, status, owner: document.getElementById('ast_owner').value || '待分配' };
  DB.assets.unshift(rec); saveDB(); closeModal('assetsModal'); renderAssets();
  showToast(`固定资产审计记录 ${rec.id} 已创建`, 'success');
  ['ast_name','ast_date','ast_value','ast_issue','ast_owner'].forEach(id => document.getElementById(id).value = '');
}

// ===== SALES TABLE =====
function renderSales() {
  const yearF = document.getElementById('salYearFilter').value;
  const typeF = document.getElementById('salTypeFilter').value;
  const riskF = document.getElementById('salRiskFilter').value;
  let data = DB.sales.filter(r => {
    if (yearF && !r.id.includes(yearF)) return false;
    if (typeF && r.type !== typeF) return false;
    if (riskF && r.risk !== riskF) return false;
    return true;
  });
  // Dynamic mini-KPI
  const salKpi = document.querySelector('#page-sales .mini-kpi-row');
  if (salKpi) {
    const total = data.reduce((s, r) => s + r.amount, 0);
    const high = data.filter(r => r.risk === '高').length;
    const pending = data.filter(r => r.status === '整改中' || r.status === '待审核').length;
    const done = data.filter(r => r.status === '已审核').length;
    salKpi.innerHTML = `
      <div class="mini-kpi"><div class="mini-kpi-value text-primary">${total > 0 ? '¥' + (total/10000).toFixed(0) + '万' : '—'}</div><div class="mini-kpi-label">销售总额（筛选结果）</div></div>
      <div class="mini-kpi"><div class="mini-kpi-value text-danger">${high}</div><div class="mini-kpi-label">高风险项目</div></div>
      <div class="mini-kpi"><div class="mini-kpi-value text-warning">${pending}</div><div class="mini-kpi-label">整改中/待审核</div></div>
      <div class="mini-kpi"><div class="mini-kpi-value text-success">${done}</div><div class="mini-kpi-label">已审核项目</div></div>`;
  }
  document.getElementById('salCount').textContent = `共 ${data.length} 条记录`;
  document.getElementById('salTableBody').innerHTML = data.map((r, i) => `
    <tr>
      <td><strong>${r.id}</strong></td><td>${r.customer}</td><td>${r.type}</td><td>${r.period}</td>
      <td>${r.amount > 0 ? fmtAmount(r.amount) : '—'}</td>
      <td style="max-width:180px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;" title="${r.issue}">${r.issue}</td>
      <td>${riskBadge(r.risk)}</td><td>${statusBadge(r.status)}</td><td>${r.owner}</td>
      <td>
        <button class="btn-sm btn-info" onclick="showGenericDetail('sales',${i},'销售审计详情')">详情</button>
        <button class="btn-sm btn-outline" style="margin-left:4px;" onclick="deleteRecord('sales',${DB.sales.indexOf(r)})">删除</button>
      </td>
    </tr>`).join('');
}
function submitSales() {
  const customer = document.getElementById('sal_customer').value.trim();
  const period = document.getElementById('sal_period').value.trim();
  if (!customer || !period) { showToast('请填写必填项（客户/项目、期间）', 'error'); return; }
  const rec = { id: genId('SAL', DB.sales), customer, type: document.getElementById('sal_type').value, amount: Number(document.getElementById('sal_amount').value) || 0, period, issue: document.getElementById('sal_issue').value || '无', risk: document.getElementById('sal_risk').value, status: '待审核', owner: document.getElementById('sal_owner').value || '待分配' };
  DB.sales.unshift(rec); saveDB(); closeModal('salesModal'); renderSales();
  showToast(`销售审计记录 ${rec.id} 已创建`, 'success');
  ['sal_customer','sal_amount','sal_period','sal_issue','sal_owner'].forEach(id => document.getElementById(id).value = '');
}

// ===== CONTRACT TABLE =====
function renderContract() {
  const yearF = document.getElementById('conYearFilter').value;
  const typeF = document.getElementById('conTypeFilter').value;
  const statusF = document.getElementById('conStatusFilter').value;
  let data = DB.contract.filter(r => {
    if (yearF && !r.id.includes(yearF)) return false;
    if (typeF && r.type !== typeF) return false;
    if (statusF && r.status !== statusF) return false;
    return true;
  });
  // Dynamic mini-KPI
  const conKpi = document.querySelector('#page-contract .mini-kpi-row');
  if (conKpi) {
    const total = data.length;
    const violation = data.filter(r => r.status === '违规').length;
    const pending = data.filter(r => r.status === '待审核').length;
    const totalAmt = data.reduce((s, r) => s + r.amount, 0);
    conKpi.innerHTML = `
      <div class="mini-kpi"><div class="mini-kpi-value text-primary">${total}</div><div class="mini-kpi-label">审计合同总数</div></div>
      <div class="mini-kpi"><div class="mini-kpi-value text-danger">${violation}</div><div class="mini-kpi-label">违规合同</div></div>
      <div class="mini-kpi"><div class="mini-kpi-value text-warning">${pending}</div><div class="mini-kpi-label">待审核合同</div></div>
      <div class="mini-kpi"><div class="mini-kpi-value text-info">¥${(totalAmt/10000).toFixed(0)}万</div><div class="mini-kpi-label">合同总金额</div></div>`;
  }
  document.getElementById('conCount').textContent = `共 ${data.length} 条记录`;
  document.getElementById('conTableBody').innerHTML = data.map((r, i) => `
    <tr>
      <td><strong>${r.id}</strong></td>
      <td style="max-width:160px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;" title="${r.contractName}">${r.contractName}</td>
      <td>${r.party}</td><td>${r.type}</td>
      <td>${fmtAmount(r.amount)}</td><td>${r.signDate}</td>
      <td style="max-width:160px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;" title="${r.issue}">${r.issue}</td>
      <td>${statusBadge(r.status)}</td><td>${r.owner}</td>
      <td>
        <button class="btn-sm btn-info" onclick="showGenericDetail('contract',${i},'合同管理审计详情')">详情</button>
        <button class="btn-sm btn-outline" style="margin-left:4px;" onclick="deleteRecord('contract',${DB.contract.indexOf(r)})">删除</button>
      </td>
    </tr>`).join('');
}
function submitContract() {
  const name = document.getElementById('con_name').value.trim();
  const party = document.getElementById('con_party').value.trim();
  const date = document.getElementById('con_date').value;
  if (!name || !party || !date) { showToast('请填写必填项（合同名称、对方主体、签署日期）', 'error'); return; }
  const issue = document.getElementById('con_issue').value || '无';
  const status = issue === '无' ? '合规' : '待审核';
  const rec = { id: genId('CON', DB.contract), contractName: name, party, type: document.getElementById('con_type').value, amount: Number(document.getElementById('con_amount').value) || 0, signDate: date, status, issue, owner: document.getElementById('con_owner').value || '待分配' };
  DB.contract.unshift(rec); saveDB(); closeModal('contractModal'); renderContract();
  showToast(`合同审计记录 ${rec.id} 已创建`, 'success');
  ['con_name','con_party','con_date','con_amount','con_issue','con_owner'].forEach(id => document.getElementById(id).value = '');
}

// ===== R&D TABLE =====
function renderRD() {
  const yearF = document.getElementById('rdYearFilter').value;
  const typeF = document.getElementById('rdTypeFilter').value;
  const riskF = document.getElementById('rdRiskFilter').value;
  let data = DB.rd.filter(r => {
    if (yearF && !r.id.includes(yearF)) return false;
    if (typeF && r.type !== typeF) return false;
    if (riskF && r.risk !== riskF) return false;
    return true;
  });
  // Dynamic mini-KPI
  const rdKpi = document.querySelector('#page-rd .mini-kpi-row');
  if (rdKpi) {
    const total = data.reduce((s, r) => s + r.amount, 0);
    const pending = data.filter(r => r.status === '待审核' || r.status === '整改中').length;
    const high = data.filter(r => r.risk === '高').length;
    const done = data.filter(r => r.status === '已审核').length;
    rdKpi.innerHTML = `
      <div class="mini-kpi"><div class="mini-kpi-value text-primary">¥${(total/10000).toFixed(0)}万</div><div class="mini-kpi-label">研发费用总额（筛选结果）</div></div>
      <div class="mini-kpi"><div class="mini-kpi-value text-warning">${pending}</div><div class="mini-kpi-label">待审核/整改项</div></div>
      <div class="mini-kpi"><div class="mini-kpi-value text-danger">${high}</div><div class="mini-kpi-label">高风险项目</div></div>
      <div class="mini-kpi"><div class="mini-kpi-value text-success">${done}</div><div class="mini-kpi-label">已审核项目</div></div>`;
  }
  document.getElementById('rdCount').textContent = `共 ${data.length} 条记录`;
  document.getElementById('rdTableBody').innerHTML = data.map((r, i) => `
    <tr>
      <td><strong>${r.id}</strong></td><td>${r.project}</td><td>${r.type}</td><td>${r.period}</td>
      <td>${r.amount > 0 ? fmtAmount(r.amount) : '—'}</td>
      <td style="max-width:180px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;" title="${r.issue}">${r.issue}</td>
      <td>${riskBadge(r.risk)}</td><td>${statusBadge(r.status)}</td><td>${r.owner}</td>
      <td>
        <button class="btn-sm btn-info" onclick="showGenericDetail('rd',${i},'研发费用审计详情')">详情</button>
        <button class="btn-sm btn-outline" style="margin-left:4px;" onclick="deleteRecord('rd',${DB.rd.indexOf(r)})">删除</button>
      </td>
    </tr>`).join('');
}
function submitRD() {
  const project = document.getElementById('rd_project').value.trim();
  const period = document.getElementById('rd_period').value.trim();
  if (!project || !period) { showToast('请填写必填项（项目名称、期间）', 'error'); return; }
  const rec = { id: genId('RD', DB.rd), project, type: document.getElementById('rd_type').value, amount: Number(document.getElementById('rd_amount').value) || 0, period, issue: document.getElementById('rd_issue').value || '无', risk: document.getElementById('rd_risk').value, status: '待审核', owner: document.getElementById('rd_owner').value || '待分配' };
  DB.rd.unshift(rec); saveDB(); closeModal('rdModal'); renderRD();
  showToast(`研发审计记录 ${rec.id} 已创建`, 'success');
  ['rd_project','rd_amount','rd_period','rd_issue','rd_owner'].forEach(id => document.getElementById(id).value = '');
}

// ===== GENERIC DETAIL VIEW =====
function showGenericDetail(module, idx, title) {
  const filterFns = {
    finance: () => {
      const yF = document.getElementById('financeYearFilter').value;
      const sF = document.getElementById('financeStatusFilter').value;
      const rF = document.getElementById('financeRiskFilter').value;
      const mF = document.getElementById('financeMonthFilter').value;
      return DB.finance.filter(r => (!yF || r.period.startsWith(yF)) && (!sF || r.status === sF) && (!rF || r.risk === rF) && (!mF || r.period === mF));
    },
    procurement: () => {
      const yF = document.getElementById('procYearFilter').value;
      const sF = document.getElementById('procStatusFilter').value;
      const rF = document.getElementById('procRiskFilter').value;
      const cF = document.getElementById('procComplianceFilter').value;
      return DB.procurement.filter(r => (!yF || r.id.includes(yF)) && (!sF || r.approval === sF) && (!rF || r.risk === rF) && (!cF || r.compliance === cF));
    },
    production: () => {
      const yF = document.getElementById('prodYearFilter').value;
      const lF = document.getElementById('prodLineFilter').value;
      const sF = document.getElementById('prodStatusFilter').value;
      return DB.production.filter(r => (!yF || r.date.startsWith(yF)) && (!lF || r.line === lF) && (!sF || r.status === sF));
    },
    personnel: () => {
      const yF = document.getElementById('persYearFilter').value;
      const sF = document.getElementById('persStatusFilter').value;
      const dF = document.getElementById('persDeptFilter').value;
      return DB.personnel.filter(r => (!yF || r.date.startsWith(yF)) && (!sF || r.status === sF) && (!dF || r.dept === dF));
    },
    it: () => {
      const yF = document.getElementById('itYearFilter').value;
      const tF = document.getElementById('itTypeFilter').value;
      const rF = document.getElementById('itRiskFilter').value;
      return DB.it.filter(r => (!yF || r.id.includes(yF)) && (!tF || r.type === tF) && (!rF || r.risk === rF));
    },
    payroll: () => {
      const yF = document.getElementById('payYearFilter').value;
      const tF = document.getElementById('payTypeFilter').value;
      const rF = document.getElementById('payRiskFilter').value;
      return DB.payroll.filter(r => (!yF || r.period.startsWith(yF)) && (!tF || r.type === tF) && (!rF || r.risk === rF));
    },
    assets: () => {
      const yF = document.getElementById('astYearFilter').value;
      const cF = document.getElementById('astCategoryFilter').value;
      const sF = document.getElementById('astStatusFilter').value;
      return DB.assets.filter(r => (!yF || r.date.startsWith(yF)) && (!cF || r.category === cF) && (!sF || r.status === sF));
    },
    sales: () => {
      const yF = document.getElementById('salYearFilter').value;
      const tF = document.getElementById('salTypeFilter').value;
      const rF = document.getElementById('salRiskFilter').value;
      return DB.sales.filter(r => (!yF || r.id.includes(yF)) && (!tF || r.type === tF) && (!rF || r.risk === rF));
    },
    contract: () => {
      const yF = document.getElementById('conYearFilter').value;
      const tF = document.getElementById('conTypeFilter').value;
      const sF = document.getElementById('conStatusFilter').value;
      return DB.contract.filter(r => (!yF || r.id.includes(yF)) && (!tF || r.type === tF) && (!sF || r.status === sF));
    },
    rd: () => {
      const yF = document.getElementById('rdYearFilter').value;
      const tF = document.getElementById('rdTypeFilter').value;
      const rF = document.getElementById('rdRiskFilter').value;
      return DB.rd.filter(r => (!yF || r.id.includes(yF)) && (!tF || r.type === tF) && (!rF || r.risk === rF));
    },
  };
  const r = filterFns[module]()[idx];
  if (!r) return;
  document.getElementById('detailTitle').textContent = `${title} — ${r.id}`;
  const fields = Object.entries(r).map(([k, v]) => {
    const labels = { id:'审计编号', type:'审计类型', dept:'部门', amount:'金额', period:'期间', issue:'发现问题', risk:'风险等级', status:'审计状态', owner:'负责人', system:'系统名称', date:'审计日期', line:'产线', oee:'OEE', quality:'合格率', safety:'安全隐患', name:'姓名', position:'职位', asset:'资产归还', knowledge:'知识交接', nda:'保密协议', assetName:'资产名称', category:'类别/类型', value:'账面价值', customer:'客户/项目', contractName:'合同名称', party:'对方主体', signDate:'签署日期', project:'项目名称' };
    if (k === 'risk') return `<div class="detail-item"><div class="detail-label">风险等级</div><div class="detail-value">${riskBadge(v)}</div></div>`;
    if (k === 'status') return `<div class="detail-item"><div class="detail-label">审计状态</div><div class="detail-value">${statusBadge(v)}</div></div>`;
    if (k === 'amount' || k === 'value') return `<div class="detail-item"><div class="detail-label">${labels[k]||k}</div><div class="detail-value">${v > 0 ? fmtAmount(v) : '—'}</div></div>`;
    if (k === 'issue') return `<hr class="detail-divider" /><div class="detail-item detail-full"><div class="detail-label">发现问题</div><div class="detail-value">${v}</div></div>`;
    return `<div class="detail-item"><div class="detail-label">${labels[k]||k}</div><div class="detail-value">${v}</div></div>`;
  }).join('');
  document.getElementById('detailBody').innerHTML = `<div class="detail-grid">${fields}</div>`;
  openModal('detailModal');
}

// ===== DELETE RECORD =====
function deleteRecord(module, idx) {
  if (!confirm('确认删除该审计记录？')) return;
  DB[module].splice(idx, 1);
  saveDB();
  const renderMap = { finance: renderFinance, procurement: renderProcurement, production: renderProduction, personnel: renderPersonnel, it: renderIT, payroll: renderPayroll, assets: renderAssets, sales: renderSales, contract: renderContract, rd: renderRD };
  if (renderMap[module]) renderMap[module]();
  showToast('记录已删除', 'warning');
}

// ===== EXPORT CSV =====
function exportCSV(module) {
  const headers = {
    finance:     ['审计编号','审计类型','部门','金额','审计期间','发现问题','风险等级','状态','负责人'],
    procurement: ['订单编号','供应商','采购类别','金额','申请部门','审批状态','合规性','风险等级','审计结论'],
    production:  ['审计编号','产线','审计类型','审计日期','OEE(%)','合格率(%)','安全隐患','发现问题','状态'],
    personnel:   ['审计编号','姓名','部门','职位','离任日期','资产归还','知识交接','保密协议','审计状态'],
    it:          ['审计编号','系统名称','审计类型','审计日期','涉及部门','发现问题','风险等级','状态','负责人'],
    payroll:     ['审计编号','部门','审计类型','审计期间','涉及金额','发现问题','风险等级','状态','负责人'],
    assets:      ['审计编号','资产名称','资产类别','所属部门','账面价值','审计日期','发现问题','状态','负责人'],
    sales:       ['审计编号','客户/项目','审计类型','审计期间','涉及金额','发现问题','风险等级','状态','负责人'],
    contract:    ['审计编号','合同名称','对方主体','合同类型','合同金额','签署日期','发现问题','状态','负责人'],
    rd:          ['审计编号','项目/事项','费用类型','审计期间','涉及金额','发现问题','风险等级','状态','负责人'],
  };
  const rows = {
    finance:     DB.finance.map(r => [r.id,r.type,r.dept,r.amount,r.period,r.issue,r.risk,r.status,r.owner]),
    procurement: DB.procurement.map(r => [r.id,r.supplier,r.category,r.amount,r.dept,r.approval,r.compliance,r.risk,r.conclusion]),
    production:  DB.production.map(r => [r.id,r.line,r.type,r.date,r.oee,r.quality,r.safety,r.issue,r.status]),
    personnel:   DB.personnel.map(r => [r.id,r.name,r.dept,r.position,r.date,r.asset,r.knowledge,r.nda,r.status]),
    it:          DB.it.map(r => [r.id,r.system,r.type,r.date,r.dept,r.issue,r.risk,r.status,r.owner]),
    payroll:     DB.payroll.map(r => [r.id,r.dept,r.type,r.period,r.amount,r.issue,r.risk,r.status,r.owner]),
    assets:      DB.assets.map(r => [r.id,r.assetName,r.category,r.dept,r.value,r.date,r.issue,r.status,r.owner]),
    sales:       DB.sales.map(r => [r.id,r.customer,r.type,r.period,r.amount,r.issue,r.risk,r.status,r.owner]),
    contract:    DB.contract.map(r => [r.id,r.contractName,r.party,r.type,r.amount,r.signDate,r.issue,r.status,r.owner]),
    rd:          DB.rd.map(r => [r.id,r.project,r.type,r.period,r.amount,r.issue,r.risk,r.status,r.owner]),
  };
  const csv = [headers[module], ...rows[module]].map(row => row.map(c => `"${c}"`).join(',')).join('\n');
  const blob = new Blob(['\uFEFF' + csv], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a'); a.href = url; a.download = `${module}_audit_${new Date().toISOString().slice(0,10)}.csv`;
  a.click(); URL.revokeObjectURL(url);
  showToast('CSV 文件已导出', 'success');
}

// ===== RISK HANDLING =====
function handleRisk(btn) {
  const item = btn.closest('.risk-item');
  item.style.opacity = '0.5';
  btn.disabled = true;
  btn.textContent = '处理中...';
  setTimeout(() => { item.remove(); showToast('风险已提交处理，已通知相关负责人', 'success'); }, 800);
}

// ===== REPORT GENERATION =====
function generateReport(type) {
  const titles = { annual:'年度综合审计报告', finance:'财务专项审计报告', procurement:'采购合规审计报告', production:'生产质量审计报告', personnel:'人员离任审计报告', risk:'风险评估报告' };
  document.getElementById('reportTitle').textContent = titles[type] || '审计报告';
  const now = new Date().toLocaleDateString('zh-CN');
  const finHighRisk = DB.finance.filter(r => r.risk === '高').length;
  const procViolation = DB.procurement.filter(r => r.compliance === '违规').length;
  const prodAbnormal = DB.production.filter(r => r.status === '异常').length;
  const persOngoing = DB.personnel.filter(r => r.status === '进行中' || r.status === '待启动').length;
  const itHighRisk = DB.it.filter(r => r.risk === '高').length;
  const conViolation = DB.contract.filter(r => r.status === '违规').length;

  const contents = {
    annual: `<div class="report-content">
      <div class="report-summary"><h3>苏州灵猴机器人 — ${new Date().getFullYear()}年度综合审计报告</h3><p>报告生成日期：${now} &nbsp;|&nbsp; 审计范围：全模块（基础审计+专项审计）</p></div>
      <h4>一、审计概况</h4>
      <p>本年度共完成审计项目 ${DB.finance.length + DB.procurement.length + DB.production.length + DB.personnel.length + DB.it.length + DB.payroll.length + DB.assets.length + DB.sales.length + DB.contract.length + DB.rd.length} 项，覆盖公司全部核心业务模块。</p>
      <h4>二、各模块审计结果汇总</h4>
      <table><thead><tr><th>模块</th><th>审计项目数</th><th>高风险/违规</th><th>待整改</th><th>已完成</th></tr></thead>
      <tbody>
        <tr><td>财务审计</td><td>${DB.finance.length}</td><td>${finHighRisk}</td><td>${DB.finance.filter(r=>r.status==='整改中').length}</td><td>${DB.finance.filter(r=>r.status==='已审核').length}</td></tr>
        <tr><td>采购审计</td><td>${DB.procurement.length}</td><td>${procViolation}</td><td>${DB.procurement.filter(r=>r.approval==='待审批').length}</td><td>${DB.procurement.filter(r=>r.approval==='已审批').length}</td></tr>
        <tr><td>生产审计</td><td>${DB.production.length}</td><td>${prodAbnormal}</td><td>${DB.production.filter(r=>r.status==='待整改').length}</td><td>${DB.production.filter(r=>r.status==='正常').length}</td></tr>
        <tr><td>人员离任审计</td><td>${DB.personnel.length}</td><td>${DB.personnel.filter(r=>r.status==='异常').length}</td><td>${persOngoing}</td><td>${DB.personnel.filter(r=>r.status==='已完成').length}</td></tr>
        <tr><td>IT系统审计</td><td>${DB.it.length}</td><td>${itHighRisk}</td><td>${DB.it.filter(r=>r.status==='整改中').length}</td><td>${DB.it.filter(r=>r.status==='已审核').length}</td></tr>
        <tr><td>薪酬审计</td><td>${DB.payroll.length}</td><td>${DB.payroll.filter(r=>r.risk==='高').length}</td><td>${DB.payroll.filter(r=>r.status==='整改中').length}</td><td>${DB.payroll.filter(r=>r.status==='已审核').length}</td></tr>
        <tr><td>固定资产审计</td><td>${DB.assets.length}</td><td>${DB.assets.filter(r=>r.status==='账实不符').length}</td><td>${DB.assets.filter(r=>r.status==='待整改'||r.status==='待处置').length}</td><td>${DB.assets.filter(r=>r.status==='正常').length}</td></tr>
        <tr><td>销售审计</td><td>${DB.sales.length}</td><td>${DB.sales.filter(r=>r.risk==='高').length}</td><td>${DB.sales.filter(r=>r.status==='整改中').length}</td><td>${DB.sales.filter(r=>r.status==='已审核').length}</td></tr>
        <tr><td>合同管理审计</td><td>${DB.contract.length}</td><td>${conViolation}</td><td>${DB.contract.filter(r=>r.status==='待审核').length}</td><td>${DB.contract.filter(r=>r.status==='合规').length}</td></tr>
        <tr><td>研发费用审计</td><td>${DB.rd.length}</td><td>${DB.rd.filter(r=>r.risk==='高').length}</td><td>${DB.rd.filter(r=>r.status==='整改中').length}</td><td>${DB.rd.filter(r=>r.status==='已审核').length}</td></tr>
      </tbody></table>
      <h4>三、主要发现与建议</h4>
      <p>1. <strong>IT系统</strong>：${itHighRisk}项高风险权限问题，建议立即注销离职员工账号，建立权限定期审查机制。</p>
      <p>2. <strong>销售集中度</strong>：博众精工客户占比58%，建议制定客户多元化战略，降低单一客户依赖风险。</p>
      <p>3. <strong>合同管理</strong>：${conViolation}份违规合同，建议完善合同审批流程，引入法务前置审核。</p>
      <p>4. <strong>财务管控</strong>：报销审批流程存在漏洞，建议完善多级审批机制。</p>
      <p>5. <strong>研发资质</strong>：高新技术企业证书2027年到期，建议提前启动复审准备工作。</p>
      <h4>四、审计结论</h4>
      <p>公司整体内控体系基本健全，但在IT权限管理、销售客户集中度、合同合规性方面存在明显薄弱环节，需重点整改。</p>
    </div>`,
    finance: `<div class="report-content">
      <div class="report-summary"><h3>财务专项审计报告</h3><p>报告生成日期：${now} &nbsp;|&nbsp; 审计期间：2024年1月—2026年6月</p></div>
      <h4>一、审计范围</h4><p>本次审计涵盖费用报销、预算执行、资产管理、税务合规、内部控制五大类别，共审计 ${DB.finance.length} 个项目。</p>
      <h4>二、高风险问题清单</h4>
      <table><thead><tr><th>编号</th><th>类型</th><th>部门</th><th>金额</th><th>问题描述</th></tr></thead>
      <tbody>${DB.finance.filter(r=>r.risk==='高').map(r=>`<tr><td>${r.id}</td><td>${r.type}</td><td>${r.dept}</td><td>${fmtAmount(r.amount)}</td><td>${r.issue}</td></tr>`).join('')}</tbody></table>
      <h4>三、整改建议</h4>
      <p>1. 立即完善报销审批流程，设置财务总监终审环节；2. 对税务申报数据进行全面核查；3. 建立费用报销实时监控系统。</p>
    </div>`,
    risk: `<div class="report-content">
      <div class="report-summary"><h3>风险评估报告</h3><p>报告生成日期：${now} &nbsp;|&nbsp; 评估范围：全公司（含专项审计模块）</p></div>
      <h4>一、风险概况</h4><p>当前识别极高风险 1 项、高风险 ${itHighRisk + DB.sales.filter(r=>r.risk==='高').length} 项、中风险若干项。整体风险水平处于中等偏高状态。</p>
      <h4>二、风险清单</h4>
      <table><thead><tr><th>风险等级</th><th>风险描述</th><th>所属模块</th><th>建议措施</th></tr></thead>
      <tbody>
        <tr><td>极高</td><td>财务报销审批流程缺失</td><td>财务</td><td>立即完善审批流程，追溯历史记录</td></tr>
        <tr><td>高</td><td>离任员工ERP权限未注销</td><td>IT系统</td><td>立即注销相关账号权限</td></tr>
        <tr><td>高</td><td>销售客户集中度过高（58%）</td><td>销售</td><td>制定客户多元化战略</td></tr>
        <tr><td>高</td><td>供应商资质审核不完整</td><td>采购</td><td>暂停合作，重新审核资质</td></tr>
        <tr><td>中</td><td>合同违约条款缺失</td><td>合同管理</td><td>完善合同模板，补充违约条款</td></tr>
        <tr><td>中</td><td>高新技术企业资质即将到期</td><td>研发费用</td><td>提前启动复审准备</td></tr>
      </tbody></table>
      <h4>三、风险应对建议</h4><p>建议管理层在本月内完成极高风险和高风险项目的整改，并在下季度进行跟踪验证。</p>
    </div>`,
  };
  document.getElementById('reportBody').innerHTML = contents[type] || `<div class="report-content"><div class="report-summary"><h3>${titles[type]}</h3><p>报告生成日期：${now}</p></div><p>报告内容生成中，请稍后...</p></div>`;
  openModal('reportModal');
}

// ===== CHARTS =====
let trendChartInstance = null;
let riskChartInstance = null;

function initCharts() {
  const trendCtx = document.getElementById('trendChart').getContext('2d');
  trendChartInstance = new Chart(trendCtx, {
    type: 'line',
    data: {
      labels: ['1月', '2月', '3月', '4月', '5月', '6月'],
      datasets: [
        { label: '财务审计', data: [3, 2, 4, 3, 2, 4], borderColor: '#ef4444', backgroundColor: 'rgba(239,68,68,.1)', tension: 0.4, fill: true },
        { label: '采购审计', data: [2, 3, 2, 4, 3, 5], borderColor: '#f59e0b', backgroundColor: 'rgba(245,158,11,.1)', tension: 0.4, fill: true },
        { label: '生产审计', data: [1, 2, 1, 1, 2, 1], borderColor: '#3b82f6', backgroundColor: 'rgba(59,130,246,.1)', tension: 0.4, fill: true },
        { label: 'IT系统审计', data: [2, 1, 2, 2, 1, 2], borderColor: '#007B8A', backgroundColor: 'rgba(0,123,138,.1)', tension: 0.4, fill: true },
      ]
    },
    options: {
      responsive: true, maintainAspectRatio: false,
      plugins: { legend: { position: 'top', labels: { font: { size: 12 }, usePointStyle: true } } },
      scales: { y: { beginAtZero: true, grid: { color: '#f1f5f9' }, ticks: { stepSize: 1 } }, x: { grid: { display: false } } }
    }
  });

  const riskCtx = document.getElementById('riskChart').getContext('2d');
  riskChartInstance = new Chart(riskCtx, {
    type: 'doughnut',
    data: {
      labels: ['高风险', '中风险', '低风险'],
      datasets: [{ data: [14, 32, 58], backgroundColor: ['#ef4444', '#f59e0b', '#10b981'], borderWidth: 0, hoverOffset: 6 }]
    },
    options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } }, cutout: '65%' }
  });
}

function updateTrendChart(months) {
  const m = parseInt(months);
  const labels6 = ['1月','2月','3月','4月','5月','6月'];
  const labels12 = ['1月','2月','3月','4月','5月','6月','7月','8月','9月','10月','11月','12月'];
  const data12 = {
    finance:     [3,2,4,3,2,4,3,5,2,4,3,4],
    procurement: [2,3,2,4,3,5,2,3,4,3,5,4],
    production:  [1,2,1,1,2,1,2,1,1,2,1,2],
    it:          [2,1,2,2,1,2,1,2,2,1,2,1]
  };
  trendChartInstance.data.labels = m === 12 ? labels12 : labels6;
  trendChartInstance.data.datasets[0].data = m === 12 ? data12.finance : data12.finance.slice(0,6);
  trendChartInstance.data.datasets[1].data = m === 12 ? data12.procurement : data12.procurement.slice(0,6);
  trendChartInstance.data.datasets[2].data = m === 12 ? data12.production : data12.production.slice(0,6);
  trendChartInstance.data.datasets[3].data = m === 12 ? data12.it : data12.it.slice(0,6);
  trendChartInstance.update();
}

// ===== REMEDIATION FUNCTIONS =====
function saveRemediation() {
  localStorage.setItem('audit_remediation', JSON.stringify(DB.remediation));
}

function onRemRiskChange() {
  const val = document.getElementById('rem_riskRef').value;
  document.getElementById('rem_customGroup').style.display = val === 'CUSTOM' ? 'block' : 'none';
}

function getRemStatusBadge(status, deadline) {
  const today = new Date();
  const dl = new Date(deadline);
  const daysLeft = Math.ceil((dl - today) / (1000 * 60 * 60 * 24));
  if (status === '已完成') return '<span class="badge badge-success">✓ 已完成</span>';
  if (status === '逾期' || (daysLeft < 0 && status !== '已完成')) return '<span class="badge badge-danger">⚠ 逾期</span>';
  if (status === '执行中' && daysLeft <= 7) return `<span class="badge badge-warning">执行中 ⏰${daysLeft}天</span>`;
  if (status === '执行中') return '<span class="badge badge-info">执行中</span>';
  if (status === '总经理签核中') return '<span class="badge badge-warning">总经理签核中</span>';
  if (status === '部门签核中') return '<span class="badge badge-warning">部门签核中</span>';
  if (status === '待审核') return '<span class="badge" style="background:#e5e7eb;color:#374151;">待审核</span>';
  return `<span class="badge">${status}</span>`;
}

function getApprovalBadge(approval, name, date) {
  if (approval === 'approved') return `<span style="color:#16a34a;font-weight:600;font-size:12px;">✓ 已签核</span>${name ? '<br><span style="font-size:10.5px;color:#6b7280;">' + name + ' · ' + date + '</span>' : ''}`;
  if (approval === 'rejected') return '<span style="color:#dc2626;font-weight:600;font-size:12px;">✗ 已拒绝</span>';
  return '<span style="color:#9ca3af;font-size:12px;">待签核</span>';
}

function renderRemediation() {
  const yearF = document.getElementById('remYearFilter')?.value || '';
  const statusF = document.getElementById('remStatusFilter')?.value || '';
  const deptF = document.getElementById('remDeptFilter')?.value || '';
  const today = new Date();

  // Auto-update overdue status
  DB.remediation.forEach(r => {
    if (r.status === '执行中' && new Date(r.deadline) < today) r.status = '逾期';
  });

  const all = DB.remediation;
  const pendingCount = all.filter(r => ['待审核','部门签核中','总经理签核中'].includes(r.status)).length;
  const overdueCount = all.filter(r => r.status === '逾期').length;

  // Update KPIs
  const el = id => document.getElementById(id);
  if (el('rem-total')) el('rem-total').textContent = all.length;
  if (el('rem-pending')) el('rem-pending').textContent = pendingCount;
  if (el('rem-inprogress')) el('rem-inprogress').textContent = all.filter(r => r.status === '执行中').length;
  if (el('rem-overdue')) el('rem-overdue').textContent = overdueCount;

  // Update sidebar badge
  const badge = el('badge-remediation');
  if (badge) { badge.textContent = pendingCount; badge.style.display = pendingCount > 0 ? '' : 'none'; }

  const rows = all.filter(r => {
    if (yearF && !r.createdAt.startsWith(yearF)) return false;
    if (statusF && r.status !== statusF) return false;
    if (deptF && r.dept !== deptF) return false;
    return true;
  });

  if (el('remCount')) el('remCount').textContent = `共 ${rows.length} 条`;
  const tbody = el('remTableBody');
  if (!tbody) return;

  if (rows.length === 0) {
    tbody.innerHTML = '<tr><td colspan="11" style="text-align:center;color:#9ca3af;padding:24px;">暂无整改方案记录</td></tr>';
    return;
  }

  tbody.innerHTML = rows.map(r => {
    const dl = new Date(r.deadline);
    const daysLeft = Math.ceil((dl - today) / (1000 * 60 * 60 * 24));
    const isOverdue = daysLeft < 0 && r.status !== '已完成';
    const isUrgent = daysLeft >= 0 && daysLeft <= 7 && r.status === '执行中';
    const deadlineDisplay = isOverdue
      ? `<span style="color:#dc2626;font-weight:600;">${r.deadline}<br><small>逾期${Math.abs(daysLeft)}天</small></span>`
      : isUrgent
        ? `<span style="color:#d97706;font-weight:600;">${r.deadline}<br><small>剩${daysLeft}天</small></span>`
        : r.deadline;

    const actionBtns = [];
    if (r.status === '待审核') actionBtns.push(`<button class="btn-sm btn-primary" onclick="submitForApproval('${r.id}')">提交签核</button>`);
    if (r.status === '部门签核中') actionBtns.push(`<button class="btn-sm btn-primary" onclick="openRemApproval('${r.id}','dept')">部门签核</button>`);
    if (r.status === '总经理签核中') actionBtns.push(`<button class="btn-sm btn-primary" onclick="openRemApproval('${r.id}','gm')">总经理签核</button>`);
    if (r.status === '执行中' || r.status === '逾期') actionBtns.push(`<button class="btn-sm btn-success" onclick="openRemComplete('${r.id}')">标记完成</button>`);
    actionBtns.push(`<button class="btn-sm btn-outline" onclick="openRemDetail('${r.id}')">详情</button>`);

    const riskShort = r.riskTitle.split('|').pop().trim();
    return `<tr>
      <td><code style="font-size:11px;background:#f3f4f6;padding:2px 5px;border-radius:3px;">${r.id}</code></td>
      <td style="font-size:11.5px;"><span style="font-weight:600;color:#374151;">${r.riskRef}</span><br><span style="color:#6b7280;font-size:10.5px;">${riskShort.length > 20 ? riskShort.substring(0,20)+'…' : riskShort}</span></td>
      <td style="font-size:11.5px;max-width:160px;">${r.measures.substring(0,50)}…</td>
      <td>${r.dept}</td>
      <td>${r.owner}</td>
      <td>${r.executor}</td>
      <td style="font-size:11.5px;">${deadlineDisplay}</td>
      <td style="font-size:11.5px;">${getApprovalBadge(r.deptLeaderApproval, r.deptLeaderName, r.deptLeaderDate)}</td>
      <td style="font-size:11.5px;">${getApprovalBadge(r.gmApproval, r.gmName, r.gmDate)}</td>
      <td>${getRemStatusBadge(r.status, r.deadline)}</td>
      <td><div style="display:flex;gap:4px;flex-wrap:wrap;">${actionBtns.join('')}</div></td>
    </tr>`;
  }).join('');
}

function submitRemediation() {
  const riskRef = document.getElementById('rem_riskRef').value;
  if (!riskRef) { showToast('请选择关联风险项目', 'warning'); return; }
  let riskTitle = '';
  if (riskRef === 'CUSTOM') {
    riskTitle = document.getElementById('rem_customDesc').value.trim();
    if (!riskTitle) { showToast('请输入自定义问题描述', 'warning'); return; }
  } else {
    const opt = RISK_OPTIONS.find(o => o.value === riskRef);
    riskTitle = opt ? opt.label : riskRef;
  }
  const reason = document.getElementById('rem_reason').value.trim();
  const measures = document.getElementById('rem_measures').value.trim();
  const dept = document.getElementById('rem_dept').value;
  const owner = document.getElementById('rem_owner').value.trim();
  const executor = document.getElementById('rem_executor').value.trim();
  const startDate = document.getElementById('rem_startDate').value;
  const deadline = document.getElementById('rem_deadline').value;
  if (!reason || !measures || !owner || !executor || !startDate || !deadline) {
    showToast('请填写所有必填项', 'warning'); return;
  }
  if (new Date(deadline) <= new Date(startDate)) {
    showToast('截止日期必须晚于开始日期', 'warning'); return;
  }
  const id = 'REM-' + new Date().getFullYear() + '-' + String(DB.remediation.length + 1).padStart(3, '0');
  const today = new Date().toISOString().slice(0, 10);
  DB.remediation.push({ id, riskRef, riskTitle, reason, measures, dept, owner, executor, startDate, deadline,
    deptLeaderApproval:null, deptLeaderName:'', deptLeaderDate:'',
    gmApproval:null, gmName:'', gmDate:'',
    status:'待审核', completionNote:'', completionDate:'', createdAt:today });
  saveRemediation();
  renderRemediation();
  closeModal('remModal');
  showToast(`整改方案 ${id} 已创建，请点击"提交签核"发起审批流程`, 'success');
  ['rem_riskRef','rem_reason','rem_measures','rem_owner','rem_executor','rem_startDate','rem_deadline','rem_customDesc'].forEach(fid => {
    const el = document.getElementById(fid); if (el) el.value = '';
  });
  document.getElementById('rem_customGroup').style.display = 'none';
}

function submitForApproval(id) {
  const r = DB.remediation.find(x => x.id === id);
  if (!r) return;
  r.status = '部门签核中';
  saveRemediation(); renderRemediation();
  closeModal('remDetailModal');
  showToast(`${id} 已提交部门领导签核，请通知部门领导登录系统审批`, 'info');
}

function openRemApproval(id, role) {
  const r = DB.remediation.find(x => x.id === id);
  if (!r) return;
  const roleLabel = role === 'dept' ? '部门领导' : '总经理';
  const name = prompt(`【${roleLabel}签核】\n请输入签核人姓名：`);
  if (!name) return;
  const action = confirm(`${roleLabel} "${name}" 确认签核通过此整改方案？\n\n点击"确定"=通过，点击"取消"=拒绝`) ? 'approve' : 'reject';
  const today = new Date().toISOString().slice(0, 10);
  if (role === 'dept') {
    r.deptLeaderApproval = action === 'approve' ? 'approved' : 'rejected';
    r.deptLeaderName = name; r.deptLeaderDate = today;
    if (action === 'approve') {
      r.status = '总经理签核中';
      showToast(`✓ 部门领导 ${name} 已签核通过，等待总经理审批`, 'success');
    } else {
      r.status = '待审核';
      showToast(`✗ 部门领导 ${name} 已拒绝，请修改后重新提交`, 'warning');
    }
  } else {
    r.gmApproval = action === 'approve' ? 'approved' : 'rejected';
    r.gmName = name; r.gmDate = today;
    if (action === 'approve') {
      r.status = '执行中';
      showToast(`✓ 总经理 ${name} 已签核通过，整改方案正式启动执行！`, 'success');
    } else {
      r.status = '部门签核中';
      r.deptLeaderApproval = null; r.deptLeaderName = ''; r.deptLeaderDate = '';
      showToast(`✗ 总经理 ${name} 已拒绝，请修改后重新提交部门签核`, 'warning');
    }
  }
  saveRemediation(); renderRemediation();
}

function openRemComplete(id) {
  const note = prompt('请输入整改完成说明（描述已完成的工作）：');
  if (note === null) return;
  const r = DB.remediation.find(x => x.id === id);
  if (!r) return;
  r.status = '已完成';
  r.completionNote = note || '整改已完成';
  r.completionDate = new Date().toISOString().slice(0, 10);
  saveRemediation(); renderRemediation();
  closeModal('remDetailModal');
  showToast(`🎉 ${id} 整改已完成！`, 'success');
}

function openRemDetail(id) {
  const r = DB.remediation.find(x => x.id === id);
  if (!r) return;
  document.getElementById('remDetailTitle').textContent = `整改方案详情 — ${r.id}`;
  const statusColor = { '已完成':'#16a34a', '逾期':'#dc2626', '执行中':'#2563eb', '总经理签核中':'#d97706', '部门签核中':'#d97706', '待审核':'#6b7280' }[r.status] || '#374151';
  const today = new Date();
  const dl = new Date(r.deadline);
  const daysLeft = Math.ceil((dl - today) / (1000 * 60 * 60 * 24));
  const deadlineNote = r.status !== '已完成' ? (daysLeft < 0 ? `<span style="color:#dc2626;font-size:11px;"> (已逾期${Math.abs(daysLeft)}天)</span>` : daysLeft <= 7 ? `<span style="color:#d97706;font-size:11px;"> (剩余${daysLeft}天)</span>` : '') : '';

  document.getElementById('remDetailBody').innerHTML = `
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:14px;margin-bottom:16px;">
      <div><div style="font-size:10.5px;color:#6b7280;font-weight:700;text-transform:uppercase;margin-bottom:4px;">关联风险</div><div style="font-size:13px;font-weight:600;">${r.riskRef}</div><div style="font-size:11.5px;color:#374151;">${r.riskTitle.split('|').pop().trim()}</div></div>
      <div><div style="font-size:10.5px;color:#6b7280;font-weight:700;text-transform:uppercase;margin-bottom:4px;">当前状态</div><div style="font-size:14px;font-weight:700;color:${statusColor};">${r.status}</div></div>
      <div><div style="font-size:10.5px;color:#6b7280;font-weight:700;text-transform:uppercase;margin-bottom:4px;">责任部门</div><div>${r.dept}</div></div>
      <div><div style="font-size:10.5px;color:#6b7280;font-weight:700;text-transform:uppercase;margin-bottom:4px;">负责人 / 执行人</div><div>${r.owner} / ${r.executor}</div></div>
      <div><div style="font-size:10.5px;color:#6b7280;font-weight:700;text-transform:uppercase;margin-bottom:4px;">整改周期</div><div>${r.startDate} → <strong>${r.deadline}</strong>${deadlineNote}</div></div>
      <div><div style="font-size:10.5px;color:#6b7280;font-weight:700;text-transform:uppercase;margin-bottom:4px;">创建日期</div><div>${r.createdAt}</div></div>
    </div>
    <div style="margin-bottom:12px;"><div style="font-size:10.5px;color:#6b7280;font-weight:700;text-transform:uppercase;margin-bottom:6px;">问题原因说明</div><div style="padding:10px 14px;background:#f9fafb;border-radius:6px;font-size:13px;line-height:1.7;border-left:3px solid #e5e7eb;">${r.reason}</div></div>
    <div style="margin-bottom:16px;"><div style="font-size:10.5px;color:#6b7280;font-weight:700;text-transform:uppercase;margin-bottom:6px;">整改措施</div><div style="padding:10px 14px;background:#f9fafb;border-radius:6px;font-size:13px;line-height:1.7;border-left:3px solid #0066CC;">${r.measures}</div></div>
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;padding:14px;background:#f0fdf4;border-radius:8px;border:1px solid #bbf7d0;margin-bottom:${r.completionNote ? '12px' : '0'};">
      <div>
        <div style="font-size:10.5px;color:#6b7280;font-weight:700;text-transform:uppercase;margin-bottom:6px;display:flex;align-items:center;gap:6px;"><i class="fas fa-user-check"></i> 部门领导签核</div>
        ${r.deptLeaderApproval === 'approved' ? `<div style="color:#16a34a;font-weight:700;font-size:13px;">✓ 已签核通过</div><div style="font-size:11.5px;color:#6b7280;margin-top:2px;">${r.deptLeaderName} · ${r.deptLeaderDate}</div>` : r.deptLeaderApproval === 'rejected' ? `<div style="color:#dc2626;font-weight:700;">✗ 已拒绝</div>` : '<div style="color:#9ca3af;font-size:13px;">⏳ 待签核</div>'}
      </div>
      <div>
        <div style="font-size:10.5px;color:#6b7280;font-weight:700;text-transform:uppercase;margin-bottom:6px;display:flex;align-items:center;gap:6px;"><i class="fas fa-stamp"></i> 总经理签核</div>
        ${r.gmApproval === 'approved' ? `<div style="color:#16a34a;font-weight:700;font-size:13px;">✓ 已签核通过</div><div style="font-size:11.5px;color:#6b7280;margin-top:2px;">${r.gmName} · ${r.gmDate}</div>` : r.gmApproval === 'rejected' ? `<div style="color:#dc2626;font-weight:700;">✗ 已拒绝</div>` : '<div style="color:#9ca3af;font-size:13px;">⏳ 待签核</div>'}
      </div>
    </div>
    ${r.completionNote ? `<div style="margin-top:12px;padding:10px 14px;background:#f0fdf4;border-radius:6px;border-left:3px solid #16a34a;"><div style="font-size:10.5px;color:#6b7280;font-weight:700;text-transform:uppercase;margin-bottom:4px;">完成说明</div><div style="font-size:13px;">${r.completionNote}</div><div style="font-size:11px;color:#6b7280;margin-top:4px;">完成日期：${r.completionDate}</div></div>` : ''}
  `;

  let footerBtns = '<button class="btn btn-outline" onclick="closeModal(\'remDetailModal\')">关闭</button>';
  if (r.status === '待审核') footerBtns += `<button class="btn btn-primary" onclick="submitForApproval('${r.id}')"><i class="fas fa-paper-plane"></i> 提交部门签核</button>`;
  if (r.status === '部门签核中') footerBtns += `<button class="btn btn-success" onclick="openRemApproval('${r.id}','dept')"><i class="fas fa-user-check"></i> 部门领导签核</button>`;
  if (r.status === '总经理签核中') footerBtns += `<button class="btn btn-success" onclick="openRemApproval('${r.id}','gm')"><i class="fas fa-stamp"></i> 总经理签核</button>`;
  if (r.status === '执行中' || r.status === '逾期') footerBtns += `<button class="btn btn-success" onclick="openRemComplete('${r.id}')"><i class="fas fa-check-circle"></i> 标记完成</button>`;
  document.getElementById('remDetailFooter').innerHTML = footerBtns;
  openModal('remDetailModal');
}

function checkRemediationDeadlines() {
  const today = new Date();
  let urgentCount = 0, overdueCount = 0;
  DB.remediation.forEach(r => {
    if (r.status === '已完成') return;
    const dl = new Date(r.deadline);
    const daysLeft = Math.ceil((dl - today) / (1000 * 60 * 60 * 24));
    if (daysLeft < 0) overdueCount++;
    else if (daysLeft <= 7) urgentCount++;
  });
  if (overdueCount > 0) setTimeout(() => showToast(`⚠️ 有 ${overdueCount} 项整改方案已逾期，请立即处理！`, 'danger'), 1500);
  if (urgentCount > 0) setTimeout(() => showToast(`🔔 有 ${urgentCount} 项整改方案将在7天内到期`, 'warning'), 2800);
}

// ===== GLOBAL SEARCH =====
document.getElementById('globalSearch').addEventListener('input', function() {
  const q = this.value.trim().toLowerCase();
  if (!q) return;
  const allData = [
    ...DB.finance.map(r => ({ module: 'finance', label: `财务 ${r.id} — ${r.type} (${r.dept})` })),
    ...DB.procurement.map(r => ({ module: 'procurement', label: `采购 ${r.id} — ${r.supplier}` })),
    ...DB.production.map(r => ({ module: 'production', label: `生产 ${r.id} — ${r.line} ${r.type}` })),
    ...DB.personnel.map(r => ({ module: 'personnel', label: `离任 ${r.id} — ${r.name} (${r.dept})` })),
    ...DB.it.map(r => ({ module: 'it', label: `IT ${r.id} — ${r.system}` })),
    ...DB.payroll.map(r => ({ module: 'payroll', label: `薪酬 ${r.id} — ${r.dept} ${r.type}` })),
    ...DB.assets.map(r => ({ module: 'assets', label: `资产 ${r.id} — ${r.assetName}` })),
    ...DB.sales.map(r => ({ module: 'sales', label: `销售 ${r.id} — ${r.customer}` })),
    ...DB.contract.map(r => ({ module: 'contract', label: `合同 ${r.id} — ${r.contractName}` })),
    ...DB.rd.map(r => ({ module: 'rd', label: `研发 ${r.id} — ${r.project}` })),
    ...DB.remediation.map(r => ({ module: 'remediation', label: `整改 ${r.id} — ${r.riskRef} (${r.dept})` })),
  ];
  const match = allData.find(d => d.label.toLowerCase().includes(q));
  if (match) { navigateTo(match.module); showToast(`已跳转至 ${match.label}`, 'info'); this.value = ''; }
  else { showToast('未找到匹配记录', 'warning'); }
});

// ===== DASHBOARD YEAR FILTER (removed - replaced by DASH_YEAR_DATA below) =====
const _DASH_YEAR_DATA_OLD = {
  '2025': {
    note: '显示 2025 年度审计数据（基于实际财务报告）',
    insight: '<strong>执行摘要（2025年度）</strong> &nbsp;·&nbsp; 2025年度审计确认营业收入 <strong>¥4.21亿</strong>（同比 +70.4%），净利润 <strong>¥3,466万</strong>（2024年亏损¥1,976万）；所有者权益大幅增至 <strong>¥1.68亿</strong>（含增资¥1.16亿），持续经营风险已消除。短期借款降至 <strong>¥500万</strong>（较2024年¥4,450万大幅下降）；但存货增长183%至¥1.84亿，需关注库存周转风险。当前识别 <strong>3项高风险问题</strong>（存货积压、内控违规、薪酬审批缺失）。',
    kpi: {
      revenue: { val:'¥4.21亿', label:'2025年营业收入（审计确认）', trend:'<i class="fas fa-arrow-up"></i> +70.4% 较2024年', cls:'up' },
      profit:  { val:'¥3,466万', label:'2025年净利润（持续盈利）', trend:'<i class="fas fa-arrow-up"></i> 较2024年亏损¥1,976万', cls:'up' },
      inventory:{ val:'¥1.84亿', label:'2025年存货余额（高风险）', trend:'<i class="fas fa-arrow-up"></i> 较2024年增长183%', cls:'down' },
      equity:  { val:'¥1.68亿', label:'2025年所有者权益（大幅改善）', trend:'<i class="fas fa-arrow-up"></i> 较2024年¥1.56万增资后', cls:'up' },
    },
    auditYear: '2025',
  },
  '2024': {
    note: '显示 2024 年度审计数据（基于2024年审计报告）',
    insight: '<strong>执行摘要（2024年度）</strong> &nbsp;·&nbsp; 2024年度审计确认营业收入 <strong>¥2.47亿</strong>（同比 +20.3%），净利润 <strong>-¥1,976万</strong>（亏损）；所有者权益仅 <strong>¥1.56万</strong>，持续经营存在重大不确定性。短期借款增至 <strong>¥4,450万</strong>（较上年增加¥2,500万），资金压力较大。当前识别 <strong>5项高风险问题</strong>（持续经营风险、流动性风险、客户集中度、应收账款坏账、内控缺失）。',
    kpi: {
      revenue: { val:'¥2.47亿', label:'2024年营业收入（审计确认）', trend:'<i class="fas fa-arrow-up"></i> +20.3% 较2023年', cls:'up' },
      profit:  { val:'-¥1,976万', label:'2024年净利润（亏损）', trend:'<i class="fas fa-arrow-down"></i> 较2023年亏损扩大', cls:'down' },
      inventory:{ val:'¥6,496万', label:'2024年存货余额', trend:'<i class="fas fa-arrow-up"></i> 较2023年增长', cls:'neutral' },
      equity:  { val:'¥1.56万', label:'2024年所有者权益（极低）', trend:'<i class="fas fa-exclamation-triangle"></i> 持续经营重大不确定性', cls:'down' },
    },
    auditYear: '2024',
  },
  '2026': {
    note: '显示 2026 年度审计数据（进行中，数据持续更新）',
    insight: '<strong>执行摘要（2026年度，进行中）</strong> &nbsp;·&nbsp; 2026年度审计工作正在进行中。截至目前，已完成财务、采购、IT等模块审计。营业收入预计延续增长趋势，存货积压问题已启动整改。当前识别 <strong>4项高风险问题</strong>（存货周转、IT权限管理、采购合规、薪酬审批）。',
    kpi: {
      revenue: { val:'进行中', label:'2026年营业收入（审计中）', trend:'<i class="fas fa-spinner fa-spin"></i> 数据持续更新', cls:'neutral' },
      profit:  { val:'进行中', label:'2026年净利润（审计中）', trend:'<i class="fas fa-spinner fa-spin"></i> 数据持续更新', cls:'neutral' },
      inventory:{ val:'进行中', label:'2026年存货余额（审计中）', trend:'<i class="fas fa-spinner fa-spin"></i> 整改方案执行中', cls:'neutral' },
      equity:  { val:'进行中', label:'2026年所有者权益（审计中）', trend:'<i class="fas fa-spinner fa-spin"></i> 数据持续更新', cls:'neutral' },
    },
    auditYear: '2026',
  },
  '2023': {
    note: '显示 2023 年度审计数据（基于立信会计师事务所审计报告）',
    insight: '<strong>执行摘要（2023年度）</strong> &nbsp;·&nbsp; 2023年度审计确认营业收入 <strong>¥2.05亿</strong>（毛利率24.2%），净亏损 <strong>¥1,390万</strong>；累计未分配利润 <strong>-¥1.01亿</strong>，所有者权益约 <strong>-¥3,124万</strong>（资不抵债），持续经营能力存在重大不确定性。关联方博众精工借款余额 <strong>¥1.12亿</strong>，为公司主要资金来源。2023年完成增资扩股，注册资本增至¥1亿，为持续经营提供保障。审计意见：<strong>带强调事项无保留意见</strong>（立信会计师事务所）。',
    kpi: {
      revenue:   { val:'¥2.05亿',  label:'2023年营业收入（审计确认）',    trend:'<i class="fas fa-arrow-up"></i> 毛利率24.2%，基准年度',          cls:'up' },
      profit:    { val:'-¥1,390万', label:'2023年净亏损（持续亏损）',      trend:'<i class="fas fa-arrow-down"></i> 累计未分配利润-¥1.01亿',        cls:'down' },
      inventory: { val:'¥6,916万', label:'2023年存货余额（正常）',         trend:'<i class="fas fa-check"></i> 库存管理正常',                       cls:'up' },
      equity:    { val:'-¥3,124万', label:'2023年所有者权益（资不抵债）',  trend:'<i class="fas fa-exclamation-triangle"></i> 持续经营重大不确定性', cls:'down' },
    },
    auditYear: '2023',
  },
};

// (old switchDashYear removed - replaced by new version below)

function renderWorkflowListByYear(year) {
  const list = document.getElementById('workflowList');
  if (!list) return;
  const stageMap = {
    '待分析': { cls:'wf-stage-req', label:'待AI分析' },
    'AI分析中': { cls:'wf-stage-ai', label:'AI分析中' },
    '方案待确认': { cls:'wf-stage-product', label:'方案待确认' },
    '已确认': { cls:'wf-stage-sales', label:'已确认' },
    '已转研发': { cls:'wf-stage-rd', label:'研发中' },
  };
  // Filter finance records by year for the workflow list
  const yearData = DB.finance.filter(r => r.period.startsWith(year)).slice(0, 5);
  if (yearData.length === 0) {
    list.innerHTML = `<div style="text-align:center;padding:24px;color:#9ca3af;font-size:13px;">暂无 ${year} 年度审计记录</div>`;
    return;
  }
  list.innerHTML = yearData.map(r => {
    const statusMap = { '异常':'wf-stage-delivery', '整改中':'wf-stage-ai', '待审核':'wf-stage-req', '已审核':'wf-stage-done' };
    const stageLabel = { '异常':'异常', '整改中':'整改中', '待审核':'待审核', '已审核':'已完成' };
    const cls = statusMap[r.status] || 'wf-stage-product';
    const label = stageLabel[r.status] || r.status;
    const progress = r.status === '已审核' ? 100 : r.status === '整改中' ? 60 : r.status === '待审核' ? 30 : 80;
    return `<div class="wf-item">
      <div class="wf-id">${r.id}</div>
      <div class="wf-customer">${r.dept}</div>
      <div class="wf-desc">${r.type} — ${r.issue.substring(0,50)}${r.issue.length>50?'…':''}</div>
      <span class="wf-stage-badge ${cls}">${label}</span>
      <span class="wf-priority ${r.risk}">${r.risk}风险</span>
      <div class="wf-progress">
        <div class="wf-progress-bar"><div class="wf-progress-fill" style="width:${progress}%;"></div></div>
        <div class="wf-progress-label">${progress}%</div>
      </div>
    </div>`;
  }).join('');
}

// ===== DASHBOARD YEAR SWITCH =====
// All metrics calculated from actual audit report data (立信/桦瑞会计师事务所)
// 2023: Revenue ¥205,318,454 | COGS ¥155,723,090 | Net loss -¥13,897,553
// 2024: Revenue ¥247,000,000 | Net profit ¥3,710,000 (no COGS breakdown in report)
// 2025: Revenue ¥421,000,000 | Net profit ¥34,660,000 (no COGS breakdown in report)
const DASH_YEAR_DATA = {
  '2025': {
    note: '显示 2025 年度审计数据（桦瑞会计师事务所 · 标准无保留意见）',
    insight: '<strong>执行摘要（2025年度）</strong> &nbsp;·&nbsp; 2025年度审计确认营业收入 <strong>¥4.21亿</strong>（同比 +70.4%），净利润 <strong>¥3,466万</strong>（净利率 8.2%）；所有者权益大幅增至 <strong>¥1.68亿</strong>（含增资¥1.16亿），持续经营风险已消除。短期借款降至 <strong>¥500万</strong>（较2024年¥4,450万大幅下降）；但存货增长183%至¥1.84亿，需关注库存周转风险。当前识别 <strong>3项高风险问题</strong>（存货积压、内控违规、薪酬审批缺失）。',
    kpi: {
      revenue: '¥4.21亿', revenueLabel: '2025年营业收入（审计确认）', revenueTrend: '<i class="fas fa-arrow-up"></i> +70.4% 较2024年（¥2.47亿）',
      profit: '¥3,466万', profitLabel: '2025年净利润（净利率 8.2%）', profitTrend: '<i class="fas fa-arrow-up"></i> +834% 较2024年¥371万',
      inventory: '¥1.84亿', inventoryLabel: '2025年存货余额（高风险）', inventoryTrend: '<i class="fas fa-arrow-up"></i> 较2024年¥6,496万增长183%',
      equity: '¥1.68亿', equityLabel: '2025年所有者权益（大幅改善）', equityTrend: '<i class="fas fa-arrow-up"></i> 较2024年¥1.55万增资后'
    },
    fin: {
      // 营收增速: (4.21-2.47)/2.47 = 70.4%
      revGrowthVal: '+70.4%', revGrowthColor: '#16a34a', revGrowthSub: '2024→2025（¥2.47亿→¥4.21亿）',
      revGrowthHist: '<div style="display:flex;justify-content:space-between;font-size:11px;"><span style="color:#6b7280;">2023→2024</span><span style="color:#16a34a;font-weight:600;">+20.3%（¥2.05亿→¥2.47亿）</span></div><div style="display:flex;justify-content:space-between;font-size:11px;margin-top:3px;"><span style="color:#6b7280;">2022→2023</span><span style="color:#9ca3af;">— 无前期数据</span></div>',
      // 净利润增速: (3466-371)/371 = 833.7% ≈ +834%
      profitGrowthVal: '+834%', profitGrowthColor: '#16a34a', profitGrowthSub: '¥371万 → ¥3,466万',
      profitGrowthHist: '<div style="display:flex;justify-content:space-between;font-size:11px;"><span style="color:#6b7280;">2023→2024</span><span style="color:#16a34a;font-weight:600;">扭亏为盈（-¥1,390万→+¥371万）</span></div><div style="display:flex;justify-content:space-between;font-size:11px;margin-top:3px;"><span style="color:#6b7280;">2023净亏损</span><span style="color:#dc2626;font-weight:600;">-¥13,897,553（审计确认）</span></div>',
      // 毛利率: 2025报告未列示完整利润表，无法计算
      // 净利率: 34,660,000 / 421,000,000 = 8.23%
      grossMargin: '未披露', grossMarginLabel: '毛利率 2025（报告未列示）',
      netMargin: '8.2%', netMarginColor: '#16a34a', netMarginLabel: '净利率 2025（¥3,466万/¥4.21亿）',
      marginsHist: '<div style="display:flex;justify-content:space-between;font-size:11px;"><span style="color:#6b7280;">2024 毛/净</span><span style="color:#374151;font-weight:600;">未披露 / 1.5%（¥371万/¥2.47亿）</span></div><div style="display:flex;justify-content:space-between;font-size:11px;margin-top:3px;"><span style="color:#6b7280;">2023 毛/净</span><span style="color:#374151;font-weight:600;">24.2%（确认）/ -6.8%（确认）</span></div>',
      // 存货: ¥1.84亿 (+183% vs ¥6,496万)
      inventory: '¥1.84亿', inventoryTrendText: '存货 +183% ⚠️（¥6,496万→¥1.84亿）', inventoryTrendColor: '#dc2626',
      // 应收账款: ¥1.43亿 (+34.9% vs ¥1.06亿)
      ar: '¥1.43亿', arTrendText: '应收 +34.9%（¥1.06亿→¥1.43亿）', arTrendColor: '#f59e0b',
      balanceHist: '<div style="display:flex;justify-content:space-between;font-size:11px;"><span style="color:#6b7280;">2024 存/应</span><span style="color:#374151;font-weight:600;">¥6,496万 / ¥1.06亿</span></div><div style="display:flex;justify-content:space-between;font-size:11px;margin-top:3px;"><span style="color:#6b7280;">2023 存/应</span><span style="color:#374151;font-weight:600;">¥6,916万 / ¥6,383万</span></div>',
      // PE: 26亿/3466万=75.0x | PB: 26亿/1.68亿=15.5x | PS: 26亿/4.21亿=6.2x（最新融资投后估值¥26亿）
      pe: '75.0x', peNote: '¥26亿 ÷ 净利¥3,466万',
      pb: '15.5x', pbNote: '¥26亿 ÷ 净资产¥1.68亿',
      ps: '6.2x', psNote: '¥26亿 ÷ 营收¥4.21亿',
      valuationTag: '未上市 · 最新融资投后估值 ¥26亿'
    }
  },
  '2024': {
    note: '显示 2024 年度审计数据（立信会计师事务所 · 带强调事项无保留意见）',
    insight: '<strong>执行摘要（2024年度）</strong> &nbsp;·&nbsp; 2024年度营业收入 <strong>¥2.47亿</strong>（同比 +20.3%），净利润 <strong>¥371万</strong>（净利率 1.5%，2023年亏损¥1,390万，扭亏为盈）；但所有者权益仅 <strong>¥1.55万</strong>，持续经营存在重大不确定性。短期借款增至 <strong>¥4,450万</strong>（+128%）；博众精工客户集中度达 <strong>58%</strong>，关联交易风险显著。',
    kpi: {
      revenue: '¥2.47亿', revenueLabel: '2024年营业收入（审计确认）', revenueTrend: '<i class="fas fa-arrow-up"></i> +20.3% 较2023年（¥2.05亿）',
      profit: '¥371万', profitLabel: '2024年净利润（净利率 1.5%）', profitTrend: '<i class="fas fa-arrow-up"></i> 扭亏为盈（2023年亏损¥1,390万）',
      inventory: '¥6,496万', inventoryLabel: '2024年存货余额', inventoryTrend: '<i class="fas fa-arrow-down"></i> 较2023年¥6,916万 -6.1%',
      equity: '¥1.55万', equityLabel: '2024年所有者权益（极低）', equityTrend: '<i class="fas fa-exclamation-triangle"></i> 持续经营重大不确定性'
    },
    fin: {
      // 营收增速: (2.47-2.05)/2.05 = 20.5% ≈ 20.3%（审计报告确认）
      revGrowthVal: '+20.3%', revGrowthColor: '#16a34a', revGrowthSub: '2023→2024（¥2.05亿→¥2.47亿）',
      revGrowthHist: '<div style="display:flex;justify-content:space-between;font-size:11px;"><span style="color:#6b7280;">2022→2023</span><span style="color:#9ca3af;">— 无前期数据</span></div><div style="display:flex;justify-content:space-between;font-size:11px;margin-top:3px;"><span style="color:#6b7280;">2024→2025</span><span style="color:#16a34a;font-weight:600;">+70.4%（¥2.47亿→¥4.21亿）</span></div>',
      // 净利润增速: 从-¥1,390万到+¥371万，扭亏为盈
      profitGrowthVal: '扭亏为盈', profitGrowthColor: '#16a34a', profitGrowthSub: '-¥1,390万 → +¥371万',
      profitGrowthHist: '<div style="display:flex;justify-content:space-between;font-size:11px;"><span style="color:#6b7280;">2022→2023</span><span style="color:#dc2626;font-weight:600;">持续亏损（-¥1,390万）</span></div><div style="display:flex;justify-content:space-between;font-size:11px;margin-top:3px;"><span style="color:#6b7280;">2024→2025</span><span style="color:#16a34a;font-weight:600;">+834%（¥371万→¥3,466万）</span></div>',
      // 毛利率: 2024报告未列示完整利润表，无法计算
      // 净利率: 3,710,000 / 247,000,000 = 1.50%
      grossMargin: '未披露', grossMarginLabel: '毛利率 2024（报告未列示）',
      netMargin: '1.5%', netMarginColor: '#16a34a', netMarginLabel: '净利率 2024（¥371万/¥2.47亿）',
      marginsHist: '<div style="display:flex;justify-content:space-between;font-size:11px;"><span style="color:#6b7280;">2023 毛/净</span><span style="color:#374151;font-weight:600;">24.2%（确认）/ -6.8%（确认）</span></div><div style="display:flex;justify-content:space-between;font-size:11px;margin-top:3px;"><span style="color:#6b7280;">2025 毛/净</span><span style="color:#374151;font-weight:600;">未披露 / 8.2%（¥3,466万/¥4.21亿）</span></div>',
      // 存货: ¥6,496万 (-6.1% vs ¥6,916万)
      inventory: '¥6,496万', inventoryTrendText: '存货 -6.1%（¥6,916万→¥6,496万）', inventoryTrendColor: '#16a34a',
      // 应收账款: ¥1.06亿 (+65.4% vs ¥6,383万)
      ar: '¥1.06亿', arTrendText: '应收 +65.4%（¥6,383万→¥1.06亿）', arTrendColor: '#f59e0b',
      balanceHist: '<div style="display:flex;justify-content:space-between;font-size:11px;"><span style="color:#6b7280;">2023 存/应</span><span style="color:#374151;font-weight:600;">¥6,916万 / ¥6,383万</span></div><div style="display:flex;justify-content:space-between;font-size:11px;margin-top:3px;"><span style="color:#6b7280;">2025 存/应</span><span style="color:#374151;font-weight:600;">¥1.84亿 / ¥1.43亿</span></div>',
      // PE/PB/PS: 净资产仅¥1.55万，估值指标无意义
      pe: 'N/A', peNote: '净资产仅¥1.55万，PE无参考意义',
      pb: 'N/A', pbNote: '净资产仅¥1.55万，PB无参考意义',
      ps: 'N/A', psNote: '持续经营不确定，PS无参考意义',
      valuationTag: '未上市 · 2024年净资产极低，估值指标不适用'
    }
  },
  '2023': {
    note: '显示 2023 年度审计数据（立信会计师事务所 · 带强调事项无保留意见）',
    insight: '<strong>执行摘要（2023年度）</strong> &nbsp;·&nbsp; 2023年度营业收入 <strong>¥2.05亿</strong>，净亏损 <strong>¥1,390万</strong>（净利率 -6.8%），所有者权益约 <strong>-¥3,124万</strong>（资不抵债）。毛利率 <strong>24.2%</strong>（毛利¥4,960万/收入¥2.05亿，审计报告确认）。关联方博众精工借款余额高达 <strong>¥1.12亿</strong>，为公司主要资金来源。2023年完成增资扩股至¥1亿，引入新股东，为持续经营提供资金保障。',
    kpi: {
      revenue: '¥2.05亿', revenueLabel: '2023年营业收入（审计确认）', revenueTrend: '<i class="fas fa-minus"></i> 基准年度（无前期对比）',
      profit: '-¥1,390万', profitLabel: '2023年净亏损（净利率 -6.8%）', profitTrend: '<i class="fas fa-arrow-down"></i> 持续亏损（资不抵债）',
      inventory: '¥6,916万', inventoryLabel: '2023年存货余额（基准年）', inventoryTrend: '<i class="fas fa-minus"></i> 基准年度',
      equity: '-¥3,124万', equityLabel: '2023年所有者权益（资不抵债）', equityTrend: '<i class="fas fa-exclamation-triangle"></i> 资不抵债'
    },
    fin: {
      // 营收增速: 基准年，无前期数据
      revGrowthVal: '—', revGrowthColor: '#9ca3af', revGrowthSub: '基准年度（无前期对比数据）',
      revGrowthHist: '<div style="display:flex;justify-content:space-between;font-size:11px;"><span style="color:#6b7280;">2023→2024</span><span style="color:#16a34a;font-weight:600;">+20.3%（¥2.05亿→¥2.47亿）</span></div><div style="display:flex;justify-content:space-between;font-size:11px;margin-top:3px;"><span style="color:#6b7280;">2024→2025</span><span style="color:#16a34a;font-weight:600;">+70.4%（¥2.47亿→¥4.21亿）</span></div>',
      // 净利润增速: 基准年
      profitGrowthVal: '—', profitGrowthColor: '#9ca3af', profitGrowthSub: '基准年度（持续亏损）',
      profitGrowthHist: '<div style="display:flex;justify-content:space-between;font-size:11px;"><span style="color:#6b7280;">2023→2024</span><span style="color:#16a34a;font-weight:600;">扭亏为盈（-¥1,390万→+¥371万）</span></div><div style="display:flex;justify-content:space-between;font-size:11px;margin-top:3px;"><span style="color:#6b7280;">2024→2025</span><span style="color:#16a34a;font-weight:600;">+834%（¥371万→¥3,466万）</span></div>',
      // 毛利率: 49,595,364.58 / 205,318,454.18 = 24.15% ≈ 24.2%（审计报告利润表确认）
      // 净利率: -13,897,553.25 / 205,318,454.18 = -6.77% ≈ -6.8%
      grossMargin: '24.2%', grossMarginLabel: '毛利率 2023（审计报告确认）',
      netMargin: '-6.8%', netMarginColor: '#dc2626', netMarginLabel: '净利率 2023（-¥1,390万/¥2.05亿）',
      marginsHist: '<div style="display:flex;justify-content:space-between;font-size:11px;"><span style="color:#6b7280;">2024 毛/净</span><span style="color:#374151;font-weight:600;">未披露 / 1.5%（¥371万/¥2.47亿）</span></div><div style="display:flex;justify-content:space-between;font-size:11px;margin-top:3px;"><span style="color:#6b7280;">2025 毛/净</span><span style="color:#374151;font-weight:600;">未披露 / 8.2%（¥3,466万/¥4.21亿）</span></div>',
      // 存货: ¥6,916万（基准年）
      inventory: '¥6,916万', inventoryTrendText: '存货（基准年）', inventoryTrendColor: '#6b7280',
      // 应收账款: ¥6,383万（基准年）
      ar: '¥6,383万', arTrendText: '应收（基准年）', arTrendColor: '#6b7280',
      balanceHist: '<div style="display:flex;justify-content:space-between;font-size:11px;"><span style="color:#6b7280;">2024 存/应</span><span style="color:#374151;font-weight:600;">¥6,496万 / ¥1.06亿</span></div><div style="display:flex;justify-content:space-between;font-size:11px;margin-top:3px;"><span style="color:#6b7280;">2025 存/应</span><span style="color:#374151;font-weight:600;">¥1.84亿 / ¥1.43亿</span></div>',
      // PE/PB/PS: 净资产为负，估值指标无意义
      pe: 'N/A', peNote: '净资产-¥3,124万（资不抵债），PE无意义',
      pb: 'N/A', pbNote: '净资产为负，PB无意义',
      ps: 'N/A', psNote: '持续亏损，PS无参考意义',
      valuationTag: '未上市 · 2023年资不抵债，估值指标不适用'
    }
  },
  '2026': {
    note: '显示 2026 年度审计数据（进行中，数据持续更新）',
    insight: '<strong>执行摘要（2026年度）</strong> &nbsp;·&nbsp; 2026年度审计进行中，数据持续更新。截至目前已识别 <strong>3项高风险问题</strong>（存货积压整改中、客户集中度整改中、采购合同法务审核缺失）。2025年度增资完成后财务结构显著改善，2026年重点关注存货周转率提升及客户多元化进展。',
    kpi: {
      revenue: '进行中', revenueLabel: '2026年营业收入（审计中）', revenueTrend: '<i class="fas fa-spinner fa-spin"></i> 数据更新中',
      profit: '进行中', profitLabel: '2026年净利润（审计中）', profitTrend: '<i class="fas fa-spinner fa-spin"></i> 数据更新中',
      inventory: '进行中', inventoryLabel: '2026年存货余额（审计中）', inventoryTrend: '<i class="fas fa-spinner fa-spin"></i> 数据更新中',
      equity: '进行中', equityLabel: '2026年所有者权益（审计中）', equityTrend: '<i class="fas fa-spinner fa-spin"></i> 数据更新中'
    },
    fin: {
      revGrowthVal: '—', revGrowthColor: '#9ca3af', revGrowthSub: '2026年度审计进行中',
      revGrowthHist: '<div style="display:flex;justify-content:space-between;font-size:11px;"><span style="color:#6b7280;">2024→2025</span><span style="color:#16a34a;font-weight:600;">+70.4%（¥2.47亿→¥4.21亿）</span></div><div style="display:flex;justify-content:space-between;font-size:11px;margin-top:3px;"><span style="color:#6b7280;">2023→2024</span><span style="color:#16a34a;font-weight:600;">+20.3%（¥2.05亿→¥2.47亿）</span></div>',
      profitGrowthVal: '—', profitGrowthColor: '#9ca3af', profitGrowthSub: '2026年度审计进行中',
      profitGrowthHist: '<div style="display:flex;justify-content:space-between;font-size:11px;"><span style="color:#6b7280;">2024→2025</span><span style="color:#16a34a;font-weight:600;">+834%（¥371万→¥3,466万）</span></div><div style="display:flex;justify-content:space-between;font-size:11px;margin-top:3px;"><span style="color:#6b7280;">2023→2024</span><span style="color:#16a34a;font-weight:600;">扭亏为盈</span></div>',
      grossMargin: '—', grossMarginLabel: '毛利率 2026（待定）',
      netMargin: '—', netMarginColor: '#9ca3af', netMarginLabel: '净利率 2026（待定）',
      marginsHist: '<div style="display:flex;justify-content:space-between;font-size:11px;"><span style="color:#6b7280;">2025 毛/净</span><span style="color:#374151;font-weight:600;">未披露 / 8.2%</span></div><div style="display:flex;justify-content:space-between;font-size:11px;margin-top:3px;"><span style="color:#6b7280;">2023 毛/净</span><span style="color:#374151;font-weight:600;">24.2% / -6.8%（确认）</span></div>',
      inventory: '—', inventoryTrendText: '审计进行中', inventoryTrendColor: '#9ca3af',
      ar: '—', arTrendText: '审计进行中', arTrendColor: '#9ca3af',
      balanceHist: '<div style="display:flex;justify-content:space-between;font-size:11px;"><span style="color:#6b7280;">2025 存/应</span><span style="color:#374151;font-weight:600;">¥1.84亿 / ¥1.43亿</span></div><div style="display:flex;justify-content:space-between;font-size:11px;margin-top:3px;"><span style="color:#6b7280;">2024 存/应</span><span style="color:#374151;font-weight:600;">¥6,496万 / ¥1.06亿</span></div>',
      pe: '—', peNote: '2026年度审计进行中',
      pb: '—', pbNote: '2026年度审计进行中',
      ps: '—', psNote: '2026年度审计进行中',
      valuationTag: '未上市 · 2026年度数据待定'
    }
  }
};

function switchDashYear(year, btn) {
  document.querySelectorAll('.dash-year-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  const d = DASH_YEAR_DATA[year];
  if (!d) return;

  const setEl = (id, val) => { const el = document.getElementById(id); if (el) el.textContent = val; };
  const setHTML = (id, val) => { const el = document.getElementById(id); if (el) el.innerHTML = val; };
  const setColor = (id, color) => { const el = document.getElementById(id); if (el) el.style.color = color; };

  // Year note & insight
  setEl('dashYearNote', d.note);
  setHTML('dashInsightBox', d.insight);

  // KPI cards
  setEl('kpi-revenue', d.kpi.revenue);
  setEl('kpi-revenue-label', d.kpi.revenueLabel);
  setHTML('kpi-revenue-trend', d.kpi.revenueTrend);
  setEl('kpi-profit', d.kpi.profit);
  setEl('kpi-profit-label', d.kpi.profitLabel);
  setHTML('kpi-profit-trend', d.kpi.profitTrend);
  setEl('kpi-inventory', d.kpi.inventory);
  setEl('kpi-inventory-label', d.kpi.inventoryLabel);
  setHTML('kpi-inventory-trend', d.kpi.inventoryTrend);
  setEl('kpi-equity', d.kpi.equity);
  setEl('kpi-equity-label', d.kpi.equityLabel);
  setHTML('kpi-equity-trend', d.kpi.equityTrend);

  // Financial metrics
  const f = d.fin;
  setEl('fin-rev-growth-val', f.revGrowthVal);
  setColor('fin-rev-growth-val', f.revGrowthColor);
  setEl('fin-rev-growth-sub', f.revGrowthSub);
  setHTML('fin-rev-growth-hist', f.revGrowthHist);

  setEl('fin-profit-growth-val', f.profitGrowthVal);
  setColor('fin-profit-growth-val', f.profitGrowthColor);
  setEl('fin-profit-growth-sub', f.profitGrowthSub);
  setHTML('fin-profit-growth-hist', f.profitGrowthHist);

  setEl('fin-gross-margin', f.grossMargin);
  setColor('fin-gross-margin', f.grossMargin === '未披露' || f.grossMargin === '—' ? '#9ca3af' : '#8b5cf6');
  setEl('fin-gross-margin-label', f.grossMarginLabel);
  setEl('fin-net-margin', f.netMargin);
  setColor('fin-net-margin', f.netMarginColor);
  setEl('fin-net-margin-label', f.netMarginLabel);
  setHTML('fin-margins-hist', f.marginsHist);

  setEl('fin-inventory', f.inventory);
  setEl('fin-inventory-trend', f.inventoryTrendText);
  setColor('fin-inventory-trend', f.inventoryTrendColor);
  setEl('fin-ar', f.ar);
  setEl('fin-ar-trend', f.arTrendText);
  setColor('fin-ar-trend', f.arTrendColor);
  setHTML('fin-balance-hist', f.balanceHist);

  setEl('fin-pe', f.pe);
  setEl('fin-pe-note', f.peNote);
  setEl('fin-pb', f.pb);
  setEl('fin-pb-note', f.pbNote);
  setEl('fin-ps', f.ps);
  setEl('fin-ps-note', f.psNote);
  setEl('fin-valuation-tag', f.valuationTag);
}

// ===== SIDEBAR BADGE SYNC =====
function updateSidebarBadges() {
  const setBadge = (id, count) => {
    const el = document.getElementById(id);
    if (!el) return;
    el.textContent = count;
    el.style.display = count > 0 ? '' : 'none';
  };

  // 财务审计：高风险 + 异常状态
  setBadge('badge-finance',
    DB.finance.filter(r => r.risk === '高' || r.status === '异常').length
  );

  // 采购审计：待审批 + 待核查 + 违规
  setBadge('badge-procurement',
    DB.procurement.filter(r => r.compliance !== '合规' || r.approval !== '已审批').length
  );

  // 生产审计：异常 + 待整改
  setBadge('badge-production',
    DB.production.filter(r => r.status === '异常' || r.status === '待整改').length
  );

  // 人员离任审计：未完成（进行中 + 待启动 + 异常）
  setBadge('badge-personnel',
    DB.personnel.filter(r => r.status !== '已完成').length
  );

  // IT系统审计：高风险 + 异常
  setBadge('badge-it',
    DB.it.filter(r => r.risk === '高' || r.status === '异常').length
  );

  // 薪酬审计：高风险 + 异常
  setBadge('badge-payroll',
    DB.payroll.filter(r => r.risk === '高' || r.status === '异常').length
  );

  // 销售审计：高风险 + 异常 + 整改中
  setBadge('badge-sales',
    DB.sales.filter(r => r.risk === '高' || r.status === '异常' || r.status === '整改中').length
  );

  // 合同管理审计：非合规（待审核 + 违规）
  setBadge('badge-contract',
    DB.contract.filter(r => r.status !== '合规').length
  );
}

// ===== INIT =====
document.addEventListener('DOMContentLoaded', () => {
  renderFinance();
  renderProcurement();
  renderProduction();
  renderPersonnel();
  renderIT();
  renderPayroll();
  renderAssets();
  renderSales();
  renderContract();
  renderRD();
  renderRemediation();
  updateSidebarBadges();
  checkRemediationDeadlines();
  setTimeout(initCharts, 100);
});
