import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/routing";
import { setRequestLocale } from "next-intl/server";

const BASE_URL = "https://www.wxgreenelectric.com";
const WHATSAPP_URL = "https://wa.me/message/LPSEBG7DV3REC1";

const TITLES: Record<string, string> = {
  en: "Regional Spec-in Advisor Programme - Green Electric Lightning Protection & Earthing",
  zh: "区域技术锁定顾问计划 - 格林电工防雷接地",
  ar: "برنامج المستشار الإقليمي للإدراج في المواصفات - جرين إلكتريك",
};

const DESCRIPTIONS: Record<string, string> = {
  en: "We are not recruiting distributors. Green Electric works with individuals in the UAE, Saudi Arabia, Germany, Singapore and Malaysia who can connect IEC 62561 and UL 467 compliant lightning protection and earthing systems to owners and consultants, paid on specification lock-in.",
  zh: "格林电工区域技术锁定顾问计划：不招经销商，找能在阿联酋、沙特、德国、新加坡和马来西亚把业主与顾问资源对接进来的个人，按技术入围节点支付顾问费，无需备货、无独家要求。",
  ar: "لا نبحث عن موزّعين. يعمل جرين إلكتريك مع أفراد في الإمارات والسعودية وألمانيا وسنغافورة وماليزيا يستطيعون ربط أنظمة الحماية من الصواعق والتأريض المطابقة لـ IEC 62561 و UL 467 بالمالكين والمكاتب الاستشارية، مقابل عائد على الإدراج في المواصفات.",
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;

  return {
    title: TITLES[locale] || TITLES.en,
    description: DESCRIPTIONS[locale] || DESCRIPTIONS.en,
    keywords:
      locale === "ar"
        ? [
            "مستشار تأريض",
            "الحماية من الصواعق",
            "قائمة الموردين المعتمدين",
            "IEC 62561",
            "الإمارات",
            "السعودية",
          ]
        : locale === "zh"
        ? [
            "防雷接地顾问",
            "技术锁定",
            "入围供应商",
            "EPC项目",
            "IEC 62561",
            "区域顾问合作",
          ]
        : [
            "spec-in advisor",
            "lightning protection representative",
            "earthing consultant partner",
            "approved vendor list",
            "IEC 62561",
            "grounding supplier partnership",
          ],
    alternates: {
      canonical: `${BASE_URL}/${locale}/partner-consultant`,
      languages: {
        en: `${BASE_URL}/en/partner-consultant`,
        zh: `${BASE_URL}/zh/partner-consultant`,
        ar: `${BASE_URL}/ar/partner-consultant`,
        "x-default": `${BASE_URL}/en/partner-consultant`,
      },
    },
  };
}

export function generateStaticParams() {
  return [{ locale: "en" }, { locale: "zh" }, { locale: "ar" }];
}

type TextItem = { title: string; description: string };
type StepItem = { number: string; title: string; description: string };
type RegionItem = { name: string; note: string };
type FaqItem = { question: string; answer: string };

export default async function PartnerConsultantPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations({ locale, namespace: "partnerConsultant" });

  const roles = t.raw("looking.roles") as TextItem[];
  const notThisItems = t.raw("looking.notThis.items") as string[];
  const steps = t.raw("how.steps") as StepItem[];
  const supportItems = t.raw("support.items") as TextItem[];
  const whyPoints = t.raw("why.points") as TextItem[];
  const regions = t.raw("markets.regions") as RegionItem[];
  const sectors = t.raw("markets.sectors") as string[];
  const faqItems = t.raw("faq.items") as FaqItem[];

  return (
    <main className="min-h-screen bg-white">
      <section className="relative py-24 bg-gradient-to-br from-industrial-950 via-industrial-900 to-green-electric-900 overflow-hidden">
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='80' height='80' viewBox='0 0 80 80'%3E%3Cg fill='none' stroke='%23ffffff' stroke-width='1'%3E%3Cpath d='M0 40h80M40 0v80'/%3E%3C/g%3E%3C/svg%3E")`,
          }}
        />
        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <div className="animate-scale-in inline-block px-4 py-1.5 bg-green-electric-600/20 text-green-electric-400 rounded-full text-sm font-semibold mb-6">
              {t("hero.badge")}
            </div>
            <h1
              className="animate-slide-up text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 text-balance"
              style={{ transitionDelay: "100ms" }}
            >
              {t("hero.title")}
            </h1>
            <p
              className="animate-slide-up text-lg md:text-xl text-industrial-300 leading-relaxed max-w-3xl mx-auto"
              style={{ transitionDelay: "200ms" }}
            >
              {t("hero.subtitle")}
            </p>
            <div
              className="animate-slide-up flex flex-col sm:flex-row items-center justify-center gap-4 mt-10"
              style={{ transitionDelay: "300ms" }}
            >
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto px-8 py-4 bg-green-electric-600 hover:bg-green-electric-500 text-white font-semibold rounded-lg transition-all duration-300 text-center"
              >
                {t("hero.primaryCta")}
              </a>
              <Link
                href="/contact"
                className="w-full sm:w-auto px-8 py-4 border-2 border-industrial-600 hover:border-green-electric-500 text-white font-semibold rounded-lg transition-all duration-300 text-center"
              >
                {t("hero.secondaryCta")}
              </Link>
            </div>
            <p
              className="animate-slide-up text-sm text-industrial-400 mt-6"
              style={{ transitionDelay: "400ms" }}
            >
              {t("hero.note")}
            </p>
          </div>
        </div>
      </section>

      <section className="py-24">
        <div className="container mx-auto px-6">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <span className="inline-block px-4 py-1.5 bg-green-electric-100 text-green-electric-700 rounded-full text-sm font-semibold mb-4">
              {t("looking.badge")}
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-industrial-900 mb-4">
              {t("looking.title")}
            </h2>
            <p className="text-industrial-600 leading-relaxed">
              {t("looking.description")}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
            {roles.map((role) => (
              <div
                key={role.title}
                className="border border-industrial-200 rounded-xl p-8 hover:border-green-electric-400 hover:shadow-lg transition-all duration-300"
              >
                <h3 className="text-xl font-semibold text-industrial-900 mb-3">
                  {role.title}
                </h3>
                <p className="text-industrial-600 leading-relaxed">
                  {role.description}
                </p>
              </div>
            ))}
          </div>

          <div className="max-w-5xl mx-auto mt-12 bg-industrial-50 border border-industrial-200 rounded-xl p-8 md:p-10">
            <h3 className="text-xl font-bold text-industrial-900 mb-6">
              {t("looking.notThis.title")}
            </h3>
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {notThisItems.map((item) => (
                <li key={item} className="flex items-start">
                  <svg
                    className="w-5 h-5 me-3 mt-0.5 text-industrial-400 flex-shrink-0"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M6 18L18 6M6 6l12 12"
                    />
                  </svg>
                  <span className="text-industrial-600">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="py-24 bg-industrial-950">
        <div className="container mx-auto px-6">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <span className="inline-block px-4 py-1.5 bg-green-electric-600/20 text-green-electric-400 rounded-full text-sm font-semibold mb-4">
              {t("how.badge")}
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-white">
              {t("how.title")}
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {steps.map((step) => (
              <div
                key={step.number}
                className="relative border border-industrial-800 rounded-xl p-8 bg-industrial-900/50"
              >
                <span className="text-5xl font-bold text-green-electric-600/40 absolute top-6 end-6">
                  {step.number}
                </span>
                <h3 className="text-xl font-semibold text-white mb-4 pe-12">
                  {step.title}
                </h3>
                <p className="text-industrial-300 leading-relaxed">
                  {step.description}
                </p>
              </div>
            ))}
          </div>

          <p className="max-w-3xl mx-auto text-center text-industrial-400 text-sm mt-12 leading-relaxed">
            {t("how.note")}
          </p>
        </div>
      </section>

      <section className="py-24">
        <div className="container mx-auto px-6">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <span className="inline-block px-4 py-1.5 bg-green-electric-100 text-green-electric-700 rounded-full text-sm font-semibold mb-4">
              {t("support.badge")}
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-industrial-900 mb-4">
              {t("support.title")}
            </h2>
            <p className="text-industrial-600">{t("support.description")}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {supportItems.map((item) => (
              <div
                key={item.title}
                className="flex gap-4 p-6 rounded-xl bg-industrial-50 border border-industrial-100"
              >
                <svg
                  className="w-6 h-6 text-green-electric-600 flex-shrink-0 mt-0.5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622"
                  />
                </svg>
                <div>
                  <h3 className="font-semibold text-industrial-900 mb-2">
                    {item.title}
                  </h3>
                  <p className="text-sm text-industrial-600 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-industrial-50">
        <div className="container mx-auto px-6">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <span className="inline-block px-4 py-1.5 bg-white text-green-electric-700 rounded-full text-sm font-semibold mb-4 border border-green-electric-200">
              {t("why.badge")}
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-industrial-900">
              {t("why.title")}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {whyPoints.map((point) => (
              <div key={point.title} className="bg-white rounded-xl p-8 border border-industrial-200">
                <h3 className="text-lg font-semibold text-green-electric-700 mb-3">
                  {point.title}
                </h3>
                <p className="text-industrial-600 leading-relaxed">
                  {point.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 max-w-6xl mx-auto">
            <div>
              <span className="inline-block px-4 py-1.5 bg-green-electric-100 text-green-electric-700 rounded-full text-sm font-semibold mb-4">
                {t("markets.badge")}
              </span>
              <h2 className="text-3xl md:text-4xl font-bold text-industrial-900 mb-4">
                {t("markets.title")}
              </h2>
              <p className="text-industrial-600 mb-8 leading-relaxed">
                {t("markets.description")}
              </p>
              <ul className="space-y-4">
                {regions.map((region) => (
                  <li
                    key={region.name}
                    className="flex items-start gap-4 pb-4 border-b border-industrial-100 last:border-0"
                  >
                    <div className="w-2.5 h-2.5 rounded-full bg-green-electric-500 mt-2 flex-shrink-0" />
                    <div>
                      <div className="font-semibold text-industrial-900">
                        {region.name}
                      </div>
                      <div className="text-sm text-industrial-500">
                        {region.note}
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-industrial-900 rounded-2xl p-8 md:p-10 text-white self-start">
              <h3 className="text-xl font-semibold mb-6">
                {t("markets.sectorsTitle")}
              </h3>
              <div className="flex flex-wrap gap-3">
                {sectors.map((sector) => (
                  <span
                    key={sector}
                    className="px-4 py-2 bg-industrial-800 border border-industrial-700 rounded-lg text-sm text-industrial-200"
                  >
                    {sector}
                  </span>
                ))}
              </div>
              <div className="mt-10 pt-8 border-t border-industrial-800">
                <div className="flex flex-wrap gap-x-6 gap-y-3 text-sm text-industrial-300">
                  <span>IEC 62305</span>
                  <span>IEC 62561</span>
                  <span>UL 467</span>
                  <span>IEEE 80</span>
                  <span>Saudi Aramco SAES</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 bg-industrial-50">
        <div className="container mx-auto px-6">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <span className="inline-block px-4 py-1.5 bg-white text-green-electric-700 rounded-full text-sm font-semibold mb-4 border border-green-electric-200">
              {t("faq.badge")}
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-industrial-900">
              {t("faq.title")}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
            {faqItems.map((item) => (
              <div
                key={item.question}
                className="bg-white rounded-xl p-8 border border-industrial-200"
              >
                <h3 className="font-semibold text-industrial-900 mb-3">
                  {item.question}
                </h3>
                <p className="text-industrial-600 text-sm leading-relaxed">
                  {item.answer}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-gradient-to-br from-green-electric-700 via-green-electric-800 to-industrial-900">
        <div className="container mx-auto px-6">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6 leading-snug text-balance">
              {t("cta.title")}
            </h2>
            <p className="text-lg text-green-electric-100 mb-10 leading-relaxed">
              {t("cta.description")}
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto px-8 py-4 bg-white text-green-electric-800 font-semibold rounded-lg hover:bg-green-electric-50 transition-colors duration-300 text-center"
              >
                {t("cta.primary")}
              </a>
              <Link
                href="/contact"
                className="w-full sm:w-auto px-8 py-4 border-2 border-white/40 hover:border-white text-white font-semibold rounded-lg transition-colors duration-300 text-center"
              >
                {t("cta.secondary")}
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
