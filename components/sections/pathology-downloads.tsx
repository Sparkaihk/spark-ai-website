import { BookOpenText, Download, FileSpreadsheet } from "lucide-react";

import { Container } from "@/components/design-system/container";
import { LocalizedText } from "@/components/site/localized-text";

const resources = [
  {
    title: { zh: "Spark AI 数智病理云 90 天轻量验证实施方案", en: "Spark AI Digital Pathology Cloud 90-Day Pilot Plan", zhTW: "Spark AI 數智病理雲 90 天輕量驗證實施方案" },
    summary: { zh: "试点流程、实施计划、责任分工、验收和退出安排。", en: "Pilot workflow, implementation plan, responsibilities, acceptance and exit arrangements.", zhTW: "試點流程、實施計劃、責任分工、驗收和退出安排。" },
    href: "/downloads/pathology/pathology-pilot-90-days-v1.0.pdf",
    format: "PDF",
    icon: BookOpenText,
  },
  {
    title: { zh: "DLSM 医疗影像生命周期治理技术白皮书", en: "DLSM Medical Imaging Lifecycle Governance White Paper", zhTW: "DLSM 醫療影像生命週期治理技術白皮書" },
    summary: { zh: "院内影像治理参考架构、生命周期控制、安全和互操作设计。", en: "Reference architecture for on-premises image governance, lifecycle controls, security and interoperability.", zhTW: "院內影像治理參考架構、生命週期控制、安全和互操作設計。" },
    href: "/downloads/pathology/dlsm-medical-imaging-whitepaper-v1.0.pdf",
    format: "PDF",
    icon: BookOpenText,
  },
  {
    title: { zh: "数智病理云 TCO 测算与试点验收指标表", en: "Digital Pathology Cloud TCO and Pilot Acceptance Worksheet", zhTW: "數智病理雲 TCO 測算與試點驗收指標表" },
    summary: { zh: "可填写的成本基线、TCO 对比和院方试点指标登记工作簿。", en: "Editable cost baseline, TCO comparison and hospital pilot acceptance register.", zhTW: "可填寫的成本基線、TCO 對比和院方試點指標登記工作簿。" },
    href: "/downloads/pathology/pathology-tco-acceptance-v1.0.xlsx",
    format: "Excel",
    icon: FileSpreadsheet,
  },
] as const;

export function PathologyDownloads() {
  return (
    <section id="pathology-resources" className="border-y border-sky-100 bg-white py-16 sm:py-20" aria-labelledby="pathology-resources-title">
      <Container>
        <p className="text-sm font-semibold text-blue-800"><LocalizedText zh="医院资料" en="Hospital resources" zhTW="醫院資料" /></p>
        <div className="mt-3 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 id="pathology-resources-title" className="text-3xl font-semibold leading-tight text-slate-950 sm:text-4xl"><LocalizedText zh="数智病理云技术资料中心" en="Digital Pathology Cloud Resource Center" zhTW="數智病理雲技術資料中心" /></h2>
            <p className="mt-4 max-w-3xl text-base leading-7 text-slate-600"><LocalizedText zh="面向医院业务部门、信息部门和项目团队，提供实施、技术评估与试点验收资料。" en="Implementation, technical assessment and pilot acceptance materials for hospital teams." zhTW="面向醫院業務部門、資訊部門和項目團隊，提供實施、技術評估與試點驗收資料。" /></p>
          </div>
          <span className="inline-flex w-fit rounded-full border border-blue-100 bg-blue-50 px-3 py-1.5 text-xs font-semibold text-blue-800"><LocalizedText zh="V1.0 · 中文资料 · 免费下载" en="V1.0 · Chinese materials · Free download" zhTW="V1.0 · 中文資料 · 免費下載" /></span>
        </div>
        <div className="mt-8 grid gap-5 lg:grid-cols-3">
          {resources.map((resource) => {
            const Icon = resource.icon;
            return (
              <article key={resource.href} className="flex h-full flex-col rounded-2xl border border-sky-100 bg-[#f8fbff] p-6 shadow-sm">
                <div className="flex size-11 items-center justify-center rounded-xl bg-blue-100 text-blue-800"><Icon className="size-5" aria-hidden="true" /></div>
                <div className="mt-5 flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-slate-500"><span>{resource.format}</span><span aria-hidden="true">·</span><span>V1.0</span></div>
                <h3 className="mt-3 text-lg font-semibold leading-7 text-slate-950"><LocalizedText zh={resource.title.zh} en={resource.title.en} zhTW={resource.title.zhTW} /></h3>
                <p className="mt-3 flex-1 text-sm leading-6 text-slate-600"><LocalizedText zh={resource.summary.zh} en={resource.summary.en} zhTW={resource.summary.zhTW} /></p>
                <div className="mt-6 flex flex-wrap gap-2">
                  {resource.format === "PDF" && <a href={resource.href} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-10 items-center gap-2 rounded-lg border border-blue-200 bg-white px-3 py-2 text-sm font-semibold text-blue-800 hover:bg-blue-50"><LocalizedText zh="在线阅读" en="Read online" zhTW="線上閱讀" /></a>}
                  <a href={resource.href} download className="inline-flex min-h-10 items-center gap-2 rounded-lg bg-blue-700 px-3 py-2 text-sm font-semibold text-white hover:bg-blue-800"><Download className="size-4" aria-hidden="true" /><LocalizedText zh={resource.format === "PDF" ? "下载 PDF" : "下载 Excel"} en={resource.format === "PDF" ? "Download PDF" : "Download Excel"} zhTW={resource.format === "PDF" ? "下載 PDF" : "下載 Excel"} /></a>
                </div>
              </article>
            );
          })}
        </div>
        <p className="mt-6 max-w-5xl text-xs leading-6 text-slate-500"><LocalizedText zh="资料为中文版本，免注册下载。本文档供方案沟通与技术评估使用，具体设备兼容性、性能目标、成本口径和合规责任以院方调研、书面约定及验收结果为准。请勿通过网站提交患者信息、真实影像、身份映射表或密钥。" en="Chinese-language materials, available without registration. These documents support planning and technical assessment. Equipment compatibility, performance targets, TCO scope and compliance responsibilities depend on hospital discovery, written agreement and acceptance. Do not submit patient information, real images, identity mappings or keys through this website." zhTW="資料為中文版本，免註冊下載。本文檔供方案溝通與技術評估使用，具體設備兼容性、性能目標、成本口徑和合規責任以院方調研、書面約定及驗收結果為準。請勿透過網站提交患者信息、真實影像、身份映射表或密鑰。" /></p>
      </Container>
    </section>
  );
}
