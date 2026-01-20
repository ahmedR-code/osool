import React from 'react';
import { useLanguage } from '../i18n';
import { Link } from 'react-router-dom';

const Register: React.FC = () => {
    const { t } = useLanguage();

    return (
        <div className="flex flex-col items-center justify-center min-h-[80vh] px-4 py-12">
            <div className="w-full max-w-md space-y-8">
                <div className="text-center">
                    <h1 className="text-2xl font-bold text-slate-100 tracking-tight mb-2">
                        {t.register.title}
                    </h1>
                    <p className="text-xs text-slate-500 italic">
                        {t.register.privacyNote}
                    </p>
                </div>

                <div className="bg-slate-900 border border-slate-800 p-8 rounded-lg shadow-xl space-y-6">
                    <div className="space-y-4">
                        <div className="space-y-2">
                            <label className="text-sm font-medium text-slate-400 block">
                                {t.register.fullNameLabel}
                            </label>
                            <input
                                type="text"
                                className="w-full bg-slate-950 border border-slate-800 rounded px-4 py-2.5 text-slate-200 focus:outline-none focus:border-slate-600 transition-colors"
                            />
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-medium text-slate-400 block">
                                {t.register.emailLabel}
                            </label>
                            <input
                                type="email"
                                className="w-full bg-slate-950 border border-slate-800 rounded px-4 py-2.5 text-slate-200 focus:outline-none focus:border-slate-600 transition-colors"
                                placeholder="name@company.com"
                            />
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-medium text-slate-400 block">
                                {t.register.passwordLabel}
                            </label>
                            <input
                                type="password"
                                className="w-full bg-slate-950 border border-slate-800 rounded px-4 py-2.5 text-slate-200 focus:outline-none focus:border-slate-600 transition-colors"
                            />
                            {/* Password Strength Indicator Placeholder */}
                            <div className="flex gap-1 pt-1">
                                <div className="h-1 flex-1 bg-slate-800 rounded-full" />
                                <div className="h-1 flex-1 bg-slate-800 rounded-full" />
                                <div className="h-1 flex-1 bg-slate-800 rounded-full" />
                                <div className="h-1 flex-1 bg-slate-800 rounded-full" />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-medium text-slate-400 block">
                                {t.register.confirmPasswordLabel}
                            </label>
                            <input
                                type="password"
                                className="w-full bg-slate-950 border border-slate-800 rounded px-4 py-2.5 text-slate-200 focus:outline-none focus:border-slate-600 transition-colors"
                            />
                        </div>

                        <div className="flex items-start gap-3 pt-2">
                            <input
                                type="checkbox"
                                className="mt-1 w-4 h-4 rounded border-slate-800 bg-slate-950 text-slate-100 focus:ring-0 focus:ring-offset-0"
                            />
                            <label className="text-xs text-slate-500 leading-relaxed">
                                {t.register.termsLabel}
                            </label>
                        </div>
                    </div>

                    <button className="w-full bg-slate-100 text-slate-950 font-bold py-3 rounded hover:bg-white transition-colors">
                        {t.register.submit}
                    </button>
                </div>

                <div className="text-center pt-4">
                    <p className="text-sm text-slate-500">
                        {t.register.haveAccount}{' '}
                        <Link to="/login" title={t.register.signIn} className="text-slate-300 hover:text-white font-medium transition-colors">
                            {t.register.signIn}
                        </Link>
                    </p>
                </div>
            </div>
        </div>
    );
};

export default Register;
