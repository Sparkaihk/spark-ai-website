import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowRight, Database, FileCheck2, ShieldCheck, Hospital, Network, Microscope, Layers3, Mail, CheckCircle2, LockKeyhole, HardDrive, FileSearch } from "lucide-react";
import { Container } from "@/components/design-system/container";
import { LocalizedText } from "@/components/site/localized-text";
import { copy, pathology as p, type PathologyCopy } from "@/lib/pathology-cloud";

const primary = "inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-blue-700 px-5 py-3 text-center text-sm font-semibold text-white transition hover:bg-blue-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-700";
const secondary = "inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-blue-200 bg-white px-5 py-3 text-center text-sm font-semibold text-blue-800 transition hover:bg-blue-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-700";
const panel = "rounded-2xl border border-sky-100 bg-white p-6 sm:p-7 shadow-sm";
const heading = "text-3xl font-semibold leading-tight text-slate-950 sm:text-4xl";
const paragraph = "text-base leading-7 text-slate-600";
const section = "py-16 sm:py-20";

function Text({ value }: { value: PathologyCopy }) {
  return <LocalizedText zh={value.zh} en={value.en} zhTW={value.zhTW} />;
}

function SectionTitle({ value, children }: { value: PathologyCopy; children?: ReactNode }) {
  return <div className="max-w-3xl"><h2 className={heading}><Text value={value} /></h2>{children}</div>;
}

function Architecture({ compact = false }: { compact?: boolean }) {
  const icons = [Microscope, ShieldCheck, HardDrive, FileSearch];
  return (
    <div className="rounded-2xl border border-blue-200 bg-white/90 p-5 shadow-sm sm:p-7">
      <div className="flex items-center gap-2 text-sm font-semibold text-blue-800"><Hospital className="size-5" aria-hidden="true"/><Text value={copy("院内隔离环境 · 参考架构", "Isolated hospital environment · reference architecture", "院內隔離環境 · 參考架構")} /></div>
      <div className="mt-4 rounded-xl border border-dashed border-blue-300 bg-sky-50/50 p-4">
        <ol className={compact ? "grid gap-2" : "grid gap-3 md:grid-cols-2 xl:grid-cols-4"}>
          {p.stages.map((item, i) => {
            const Icon = icons[i];
            return (
              <li key={item.title.en} className="flex min-w-0 items-start gap-3 rounded-xl border border-sky-100 bg-white p-4">
                <Icon className="mt-0.5 size-5 shrink-0 text-blue-700" aria-hidden="true"/>
                <div className="min-w-0"><h3 className="font-semibold leading-snug text-slate-900"><Text value={item.title}/></h3>{!compact && <p className="mt-2 text-sm leading-6 text-slate-600"><Text value={item.body}/></p>}</div>
              </li>
            );
          })}
        </ol>
        <div className="mt-4 flex items-start gap-2 rounded-lg bg-blue-100/80 p-3 text-sm leading-6 text-blue-950"><LockKeyhole className="mt-0.5 size-4 shrink-0" aria-hidden="true"/><Text value={copy("原始影像、身份映射和密钥由院方控制", "Original images, identity mappings and keys remain under hospital control", "原始影像、身份映射和密鑰由院方控制")}/></div>
      </div>
    </div>
  );
}

export function PathologyTeaser() {
  return (
    <section className="border-y border-sky-100 bg-[#edf6fc] py-12 sm:py-16" aria-labelledby="pathology-teaser-title">
      <Container>
        <div className="grid items-center gap-6 rounded-3xl border border-blue-100 bg-white p-6 sm:p-9 lg:grid-cols-[1fr_auto]">
          <div>
            <div className="flex items-center gap-2 text-sm font-semibold text-blue-800"><Microscope className="size-5" aria-hidden="true"/><Text value={p.name}/></div>
            <h2 id="pathology-teaser-title" className="mt-3 max-w-3xl text-2xl font-semibold leading-tight sm:text-3xl"><Text value={p.title}/></h2>
            <p className="mt-3 max-w-3xl text-sm leading-7 text-slate-600"><Text value={p.subtitle}/></p>
          </div>
          <Link href="/solutions/pathology-cloud" className={primary}><Text value={copy("了解病理云方案", "Explore pathology cloud", "了解病理雲方案")}/><ArrowRight className="size-4 shrink-0" aria-hidden="true"/></Link>
        </div>
      </Container>
    </section>
  );
}

export function PathologyCloudPage() {
  const scenarioIcons = [Hospital, Microscope, Database];
  const ecoIcons = [Network, Layers3, FileCheck2];
  return (
    <main className="overflow-x-hidden bg-[#f7fafc] pt-24 text-slate-950">
      <section className="border-b border-sky-100 bg-gradient-to-br from-white via-[#f4f9fd] to-[#e6f1fa] py-14 sm:py-20">
        <Container>
          <div className="grid items-center gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:gap-12">
            <div>
              <p className="text-sm font-semibold text-blue-800"><Text value={p.name}/></p>
              <h1 className="mt-4 max-w-3xl text-3xl font-semibold leading-[1.24] tracking-tight sm:text-4xl lg:text-[2.85rem]"><Text value={p.title}/></h1>
              <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-700"><Text value={p.subtitle}/></p>
              <div className="mt-7 flex flex-col flex-wrap gap-3 sm:flex-row">
                <Link href="#pilot" className={primary}><Text value={p.apply}/><ArrowRight className="size-4 shrink-0" aria-hidden="true"/></Link>
                <Link href="#dlsm-architecture" className={secondary}><Text value={p.architecture}/></Link>
              </div>
              <p className="mt-6 max-w-2xl text-sm leading-6 text-slate-600"><Text value={p.scope}/></p>
            </div>
            <Architecture compact/>
          </div>
        </Container>
      </section>
      <section className={section}>
        <Container>
          <SectionTitle value={p.scenarioTitle}/>
          <div className="mt-8 grid gap-5 lg:grid-cols-3">
            {p.scenarios.map((item, i) => {
              const Icon = scenarioIcons[i];
              return <article key={item.title.en} className={panel}><Icon className="size-7 text-blue-700" aria-hidden="true"/><h3 className="mt-5 text-xl font-semibold"><Text value={item.title}/></h3><ul className="mt-4 space-y-4">{item.items.map(v=><li className="flex items-start gap-2 text-sm leading-7 text-slate-700" key={v.en}><CheckCircle2 className="mt-1 size-4 shrink-0 text-blue-700" aria-hidden="true"/><Text value={v}/></li>)}</ul></article>;
            })}
          </div>
        </Container>
      </section>
      <section id="engagement" className={section+" border-y border-sky-100 bg-white"}>
        <Container>
          <SectionTitle value={p.flowTitle}/>
          <ol className="mt-9 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {p.steps.map((step,i)=><li key={step.title.en} className="relative border-l-2 border-blue-200 pl-5 md:border-l-0 md:border-t-2 md:pl-0 md:pt-6"><div className="flex items-center gap-3"><span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-blue-700 text-sm font-semibold text-white">{i+1}</span><span className="font-semibold text-blue-800"><Text value={step.duration}/></span></div><h3 className="mt-4 text-lg font-semibold"><Text value={step.title}/></h3><p className="mt-3 text-sm leading-7 text-slate-700"><Text value={step.body}/></p></li>)}
          </ol>
          <div className="mt-10 grid gap-3 rounded-2xl border border-blue-100 bg-blue-50 p-5 sm:p-6 lg:grid-cols-3">
            {p.commitments.map(v=><div key={v.en} className="flex items-start gap-3 text-sm font-semibold leading-7 text-blue-950"><CheckCircle2 className="mt-1 size-5 shrink-0 text-blue-700" aria-hidden="true"/><Text value={v}/></div>)}
          </div>
        </Container>
      </section>
      <section id="dlsm-architecture" className={section}>
        <Container>
          <SectionTitle value={p.architecture}><p className={"mt-4 "+paragraph}><Text value={copy("DLSM（数据生命周期管理）作为治理控制平面，和院方现有设备及业务系统协同，明确数据接入、保全、存取、恢复与处置责任。", "DLSM (Data Lifecycle Management) is the governance control plane alongside existing hospital equipment and clinical systems, defining responsibilities for ingestion, preservation, access, recovery and disposition.", "DLSM（數據生命週期管理）作為治理控制平面，和院方現有設備及業務系統協同，明確數據接入、保全、存取、恢復與處置責任。")}/></p></SectionTitle>
          <div className="mt-8"><Architecture/></div>
          <Link href="/knowledge-services" className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-blue-800 hover:underline"><Text value={copy("查看 Spark AI 知识基础设施运营服务", "Explore Spark AI managed knowledge infrastructure", "查看 Spark AI 知識基礎設施營運服務")}/><ArrowRight className="size-4" aria-hidden="true"/></Link>
        </Container>
      </section>
      <section className={section+" border-y border-sky-100 bg-white"}>
        <Container>
          <div className="grid gap-6 lg:grid-cols-[1fr_0.8fr] lg:items-center">
            <div><ShieldCheck className="size-8 text-blue-700" aria-hidden="true"/><h2 className={"mt-4 "+heading}><Text value={p.securityTitle}/></h2><p className={"mt-4 "+paragraph}><Text value={copy("医疗数据默认留院，以院方审批、最小权限、可核验审计、合规留存和无损退出作为试点设计约束。", "Hospital data stays on site by default, with institutional approvals, least privilege, verifiable audit, compliant retention and lossless exit as pilot design constraints.", "醫療數據默認留院，以院方審批、最小權限、可核驗審計、合規留存和無損退出作為試點設計約束。")}/></p></div>
            <div className="rounded-2xl bg-sky-50 p-6">
              <h3 className="text-lg font-semibold text-blue-950"><Text value={copy("三不出、三分离", "Three data boundaries, three separations", "三不出、三分離")}/></h3>
              <p className="mt-3 text-sm leading-7 text-slate-700"><Text value={copy("原始影像及身份映射不出院、境外人员默认不访问、未授权不用于训练；验收、经费、采购各自独立。", "Original images and mappings stay on premises, overseas access is denied by default, and unauthorized training is prohibited; acceptance, funding and procurement remain separate.", "原始影像及身份映射不出院、境外人員默認不存取、未授權不用於訓練；驗收、經費、採購各自獨立。")}/></p>
              <Link href="/solutions/pathology-cloud/security" className={"mt-5 "+secondary}><Text value={copy("查看安全与合规专页", "View security & compliance", "查看安全與合規專頁")}/><ArrowRight className="size-4 shrink-0" aria-hidden="true"/></Link>
            </div>
          </div>
        </Container>
      </section>
      <section className={section}>
        <Container>
          <SectionTitle value={p.ecosystemTitle}/>
          <div className="mt-8 grid gap-5 lg:grid-cols-3">
            {p.ecosystem.map((item,i)=>{const Icon=ecoIcons[i];return <article key={item.title.en} className={panel}><Icon className="size-7 text-blue-700" aria-hidden="true"/><h3 className="mt-4 text-xl font-semibold"><Text value={item.title}/></h3><p className="mt-3 text-sm leading-7 text-slate-700"><Text value={item.body}/></p></article>;})}
          </div>
        </Container>
      </section>
      <section id="pilot" className="border-t border-blue-100 bg-[#eaf3fa] py-16 sm:py-20">
        <Container>
          <div className="grid gap-8 rounded-3xl border border-blue-100 bg-white p-6 sm:p-10 lg:grid-cols-2">
            <div><h2 className={heading}><Text value={copy("关于光慧科技", "About Spark AI", "關於光慧科技")}/></h2><p className={"mt-5 "+paragraph}><Text value={p.about}/></p><Link href="/about" className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-blue-800 hover:underline"><Text value={copy("了解公司", "About the company", "了解公司")}/><ArrowRight className="size-4" aria-hidden="true"/></Link></div>
            <div className="rounded-2xl border border-sky-100 bg-sky-50 p-5 sm:p-6"><h2 className="text-2xl font-semibold"><Text value={p.apply}/></h2><p className="mt-3 text-sm leading-7 text-slate-700"><Text value={p.contact}/></p><a href="mailto:info.sparkaitech@gmail.com?subject=Digital%20Pathology%20Cloud%20Pilot%20Inquiry" className={"mt-5 "+primary}><Mail className="size-4 shrink-0" aria-hidden="true"/><Text value={copy("发送试点咨询邮件", "Email a pilot inquiry", "發送試點諮詢電郵")}/></a><p className="mt-3 break-all text-sm text-slate-600">info.sparkaitech@gmail.com</p><Link href="/contact" className="mt-3 inline-flex text-sm font-semibold text-blue-800 hover:underline"><Text value={copy("其他联系渠道", "Other contact options", "其他聯絡渠道")}/></Link></div>
          </div>
        </Container>
      </section>
    </main>
  );
}

export function PathologySecurityPage() {
  const laws=[
    { label:copy("《中华人民共和国个人信息保护法》", "Personal Information Protection Law of the PRC", "《中華人民共和國個人信息保護法》"), href:"https://www.samr.gov.cn/zw/zfxxgk/fdzdgknr/bgt/art/2023/art_f374e8245320413181742e6d1baf4366.html"},
    { label:copy("《医疗卫生机构网络安全管理办法》", "Cybersecurity Management Measures for Medical and Health Institutions", "《醫療衛生機構網絡安全管理辦法》"), href:"https://app.www.gov.cn/govdata/gov/202208/31/488953/article.html"}
  ];
  return <main className="bg-[#f7fafc] pt-24 text-slate-950">
    <section className="border-b border-sky-100 bg-gradient-to-br from-white to-sky-50 py-14 sm:py-20">
      <Container><Link href="/solutions/pathology-cloud" className="inline-flex text-sm font-semibold text-blue-800 hover:underline"><Text value={copy("返回数智病理云", "Back to digital pathology cloud", "返回數智病理雲")}/></Link><ShieldCheck className="mt-7 size-9 text-blue-700" aria-hidden="true"/><h1 className="mt-4 max-w-4xl text-3xl font-semibold leading-tight sm:text-5xl"><Text value={p.securityTitle}/></h1><p className={"mt-5 max-w-4xl "+paragraph}><Text value={p.reference}/></p><div className="mt-5 flex flex-wrap gap-3">{laws.map(law=><a key={law.href} href={law.href} className={secondary} target="_blank" rel="noopener noreferrer"><Text value={law.label}/></a>)}</div></Container>
    </section>
    <section className={section}><Container><div className="grid gap-5 lg:grid-cols-2">{[{title:copy("三不出：数据与访问边界", "Three data boundaries", "三不出：數據與存取邊界"),items:p.restrictions},{title:copy("三分离：技术、经费与采购", "Three separations", "三分離：技術、經費與採購"),items:p.separations}].map(group=><article key={group.title.en} className={panel}><h2 className="text-2xl font-semibold"><Text value={group.title}/></h2><ul className="mt-5 space-y-5">{group.items.map(v=><li key={v.en} className="flex items-start gap-3 text-base leading-7 text-slate-700"><CheckCircle2 className="mt-1 size-5 shrink-0 text-blue-700" aria-hidden="true"/><Text value={v}/></li>)}</ul></article>)}</div></Container></section>
    <section className="border-t border-sky-100 bg-white py-14"><Container><SectionTitle value={copy("可核验的安全交付证据", "Verifiable security deliverables", "可核驗的安全交付證據")}/><div className="mt-6 grid gap-3 sm:grid-cols-2">{[
      copy("数据清单、分类分级和权限审批记录", "Data inventory, classification and authorization records", "數據清單、分類分級和權限審批記錄"),
      copy("完整性校验记录、访问日志与恢复演练报告", "Integrity verification, access logs and recovery-drill report", "完整性校驗記錄、存取日誌與恢復演練報告"),
      copy("目录导出与脱离平台独立重建验证", "Catalogue export and independent reconstruction validation", "目錄匯出與脫離平台獨立重建驗證"),
      copy("经授权可删除副本的处置证明及残留风险核查；法定留存数据不得违规删除", "Disposal evidence and residual-risk checks for authorized deletable copies; mandatory-retention data must not be unlawfully deleted", "經授權可刪除副本的處置證明及殘留風險核查；法定留存數據不得違規刪除")
      ].map(v=><div className="flex items-start gap-3 rounded-xl border border-sky-100 p-5 text-sm leading-7 text-slate-700" key={v.en}><FileCheck2 className="mt-1 size-5 shrink-0 text-blue-700" aria-hidden="true"/><Text value={v}/></div>)}</div><p className={"mt-6 max-w-4xl "+paragraph}><Text value={copy("上述证据及能力须由院方、供应商或独立评估方在试点协议中确定范围、指标、责任和验收方式，不以本网站替代法律审查、采购程序或技术测评。", "The scope, metrics, responsibilities and acceptance methods for these capabilities and deliverables must be agreed in the pilot protocol with the hospital, vendors or independent evaluator. This website is not a substitute for legal review, procurement procedures or technical assessment.", "上述證據及能力須由院方、供應商或獨立評估方在試點協議中確定範圍、指標、責任和驗收方式，不以本網站替代法律審查、採購程序或技術測評。")}/></p><Link href="/solutions/pathology-cloud#pilot" className={"mt-7 "+primary}><Text value={p.apply}/><ArrowRight className="size-4 shrink-0" aria-hidden="true"/></Link></Container></section>
  </main>;
}
