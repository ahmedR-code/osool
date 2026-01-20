import React from 'react';
import { Shield, BarChart3, Layers, Lock, Eye, ArrowRight, Database, Globe } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../i18n';

// import heroImage from '../hero-finance.png';

// Placeholder for the hero image. 
// ACTION REQUIRED: Move the generated 'hero_finance_dashboard.png' to 'src/hero-finance.png' and uncomment the import above.
const heroImage = "data:image/svg+xml,%3Csvg width='800' height='600' xmlns='http://www.w3.org/2000/svg'%3E%3Cdefs%3E%3ClinearGradient id='g' x1='0%25' y1='0%25' x2='100%25' y2='100%25'%3E%3Cstop offset='0%25' stop-color='%230f172a'/%3E%3Cstop offset='100%25' stop-color='%231e293b'/%3E%3C/linearGradient%3E%3C/defs%3E%3Crect width='100%25' height='100%25' fill='url(%23g)'/%3E%3Cpath d='M0,500 Q200,400 400,500 T800,400' fill='none' stroke='%23334155' stroke-width='2'/%3E%3Cpath d='M0,550 Q200,450 400,550 T800,450' fill='none' stroke='%23334155' stroke-width='2' opacity='0.5'/%3E%3Ctext x='50%25' y='50%25' fill='%2394a3b8' font-family='sans-serif' font-size='24' text-anchor='middle'%3EFinancial Intelligence Dashboard%3C/text%3E%3C/svg%3E";

const Home: React.FC = () => {
    const { t } = useLanguage();

    return (
        <div className="space-y-32 pb-20">
            {/* 1. Hero Section */}
            <section className="pt-16 max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
                <div className="max-w-4xl">
                    <h1 className="text-5xl font-bold text-slate-100 tracking-tight leading-tight mb-6">
                        {t.home.hero.title}
                    </h1>
                    <p className="text-xl text-slate-400 leading-relaxed mb-10 max-w-2xl">
                        {t.home.hero.subtitle}
                    </p>
                    <div className="flex gap-4">
                        <Link
                            to="/register"
                            className="px-6 py-3 bg-slate-100 text-slate-950 font-semibold rounded hover:bg-white transition-colors flex items-center gap-2"
                        >
                            {t.home.hero.getStarted} <ArrowRight size={18} />
                        </Link>
                        <Link
                            to="/login"
                            className="px-6 py-3 bg-slate-800 text-slate-100 font-semibold rounded border border-slate-700 hover:bg-slate-700 transition-colors"
                        >
                            {t.home.hero.signIn}
                        </Link>
                    </div>
                </div>
                <div className="relative hidden md:block">
                    <div className="absolute inset-0 bg-gradient-to-tr from-slate-950/50 to-transparent z-10" />
                    <img
                        src={heroImage}
                        alt="Financial Intelligence Dashboard"
                        className="w-full h-auto rounded-lg shadow-2xl border border-slate-800 opacity-90 hover:opacity-100 transition-opacity"
                    />
                </div>
            </section>

            {/* 2. Methodology (Explainability) */}
            <section className="space-y-12">
                <div className="max-w-2xl">
                    <h2 className="text-sm font-bold uppercase tracking-widest text-slate-500 mb-4">{t.home.methodology.title}</h2>
                    <p className="text-2xl text-slate-200 font-medium">
                        {t.home.methodology.subtitle}
                    </p>
                </div>

                <div className="grid md:grid-cols-3 gap-8">
                    {[
                        {
                            icon: <Database className="text-slate-400" />,
                            title: t.home.methodology.steps.ingestion.title,
                            desc: t.home.methodology.steps.ingestion.desc
                        },
                        {
                            icon: <Layers className="text-slate-400" />,
                            title: t.home.methodology.steps.normalization.title,
                            desc: t.home.methodology.steps.normalization.desc
                        },
                        {
                            icon: <Eye className="text-slate-400" />,
                            title: t.home.methodology.steps.intelligence.title,
                            desc: t.home.methodology.steps.intelligence.desc
                        }
                    ].map((step, i) => (
                        <div key={i} className="p-8 bg-slate-900/50 border border-slate-800 rounded-lg space-y-4">
                            <div className="w-10 h-10 rounded bg-slate-800 flex items-center justify-center">
                                {step.icon}
                            </div>
                            <h3 className="text-lg font-bold text-slate-100">{step.title}</h3>
                            <p className="text-slate-400 text-sm leading-relaxed">{step.desc}</p>
                        </div>
                    ))}
                </div>
            </section>

            {/* 3. Asset Coverage */}
            <section className="space-y-12">
                <div className="max-w-2xl">
                    <h2 className="text-sm font-bold uppercase tracking-widest text-slate-500 mb-4">{t.home.assetCoverage.title}</h2>
                    <p className="text-2xl text-slate-200 font-medium">
                        {t.home.assetCoverage.subtitle}
                    </p>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {t.home.assetCoverage.assets.map((asset: string) => (
                        <div key={asset} className="px-6 py-4 border border-slate-800 rounded bg-slate-900/30 text-slate-300 text-sm font-medium">
                            {asset}
                        </div>
                    ))}
                </div>
            </section>

            {/* 4. Governance & Control */}
            <section className="grid md:grid-cols-2 gap-16 items-center">
                <div className="space-y-6">
                    <h2 className="text-sm font-bold uppercase tracking-widest text-slate-500">{t.home.governance.title}</h2>
                    <h3 className="text-3xl font-bold text-slate-100">{t.home.governance.subtitle}</h3>
                    <p className="text-slate-400 leading-relaxed">
                        {t.home.governance.desc}
                    </p>
                    <ul className="space-y-4">
                        {t.home.governance.list.map((item: string) => (
                            <li key={item} className="flex items-center gap-3 text-slate-300 text-sm">
                                <div className="w-1.5 h-1.5 rounded-full bg-slate-500" />
                                {item}
                            </li>
                        ))}
                    </ul>
                </div>
                <div className="bg-slate-900 border border-slate-800 p-8 rounded-lg shadow-2xl">
                    <div className="space-y-4 opacity-50">
                        <div className="h-4 w-3/4 bg-slate-800 rounded" />
                        <div className="h-4 w-1/2 bg-slate-800 rounded" />
                        <div className="h-20 w-full border border-slate-700 rounded flex items-center justify-center text-xs text-slate-500 italic">
                            {t.home.governance.viz}
                        </div>
                    </div>
                </div>
            </section>

            {/* 5. Security & Data Sovereignty */}
            <section className="p-12 bg-slate-900 border border-slate-800 rounded-lg flex flex-col md:flex-row gap-12 items-center">
                <div className="w-16 h-16 rounded-full bg-slate-800 flex items-center justify-center flex-shrink-0">
                    <Shield className="text-slate-100" size={32} />
                </div>
                <div className="space-y-4">
                    <h3 className="text-xl font-bold text-slate-100">{t.home.security.title}</h3>
                    <p className="text-slate-400 text-sm leading-relaxed max-w-2xl">
                        {t.home.security.desc}
                    </p>
                    <div className="flex gap-6 pt-2">
                        <div className="flex items-center gap-2 text-xs font-mono text-slate-500">
                            <Lock size={14} /> {t.home.security.aes}
                        </div>
                        <div className="flex items-center gap-2 text-xs font-mono text-slate-500">
                            <Globe size={14} /> {t.home.security.soc2}
                        </div>
                    </div>
                </div>
            </section>

            {/* 6. Reporting & Intelligence */}
            <section className="space-y-12">
                <div className="max-w-2xl">
                    <h2 className="text-sm font-bold uppercase tracking-widest text-slate-500 mb-4">{t.home.reporting.title}</h2>
                    <p className="text-2xl text-slate-200 font-medium">
                        {t.home.reporting.subtitle}
                    </p>
                </div>

                <div className="grid md:grid-cols-2 gap-8">
                    {t.home.reporting.items.map((report: { title: string; desc: string }, i: number) => (
                        <div key={i} className="flex gap-6 p-6 hover:bg-slate-900/30 transition-colors rounded">
                            <BarChart3 className="text-slate-500 flex-shrink-0" size={24} />
                            <div className="space-y-1">
                                <h4 className="text-slate-100 font-bold">{report.title}</h4>
                                <p className="text-slate-400 text-sm leading-relaxed">{report.desc}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* Footer */}
            <footer className="pt-20 border-t border-slate-900 flex flex-col md:flex-row justify-between gap-8 items-start">
                <div className="space-y-4">
                    <span className="text-xl font-bold text-slate-100 tracking-tight">{t.common.appName}</span>
                    <p className="text-slate-500 text-sm max-w-xs">
                        {t.home.footer.desc}
                    </p>
                </div>
                <div className="grid grid-cols-2 gap-16">
                    <div className="space-y-4">
                        <h4 className="text-xs font-bold uppercase text-slate-400 tracking-widest">{t.home.footer.platform}</h4>
                        <ul className="space-y-2 text-sm text-slate-500">
                            <li><Link to="/login" className="hover:text-slate-300">{t.common.login}</Link></li>
                            <li><Link to="/register" className="hover:text-slate-300">{t.common.register}</Link></li>
                            <li><Link to="/dashboard" className="hover:text-slate-300">{t.common.dashboard}</Link></li>
                        </ul>
                    </div>
                    <div className="space-y-4">
                        <h4 className="text-xs font-bold uppercase text-slate-400 tracking-widest">{t.home.footer.support}</h4>
                        <ul className="space-y-2 text-sm text-slate-500">
                            <li><a href="#" className="hover:text-slate-300">{t.home.footer.links.docs}</a></li>
                            <li><a href="#" className="hover:text-slate-300">{t.home.footer.links.contact}</a></li>
                            <li><a href="#" className="hover:text-slate-300">{t.home.footer.links.security}</a></li>
                        </ul>
                    </div>
                </div>
            </footer>
        </div>
    );
};

export default Home;
