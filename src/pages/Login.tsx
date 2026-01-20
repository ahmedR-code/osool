import React from 'react';
import { useLanguage } from '../i18n';
import { Link } from 'react-router-dom';
import { ShieldCheck } from 'lucide-react';

const Login: React.FC = () => {
    const { t } = useLanguage();

    return (
        <div className="flex flex-col items-center justify-center min-h-[80vh] px-4">
            <div className="w-full max-w-md space-y-8">
                <div className="text-center">
                    <h1 className="text-2xl font-bold text-slate-100 tracking-tight mb-2">
                        {t.login.title}
                    </h1>
                </div>

                <div className="bg-slate-900 border border-slate-800 p-8 rounded-lg shadow-xl space-y-6">
                    <div className="space-y-4">
                        <div className="space-y-2">
                            <label className="text-sm font-medium text-slate-400 block">
                                {t.login.emailLabel}
                            </label>
                            <input
                                type="email"
                                className="w-full bg-slate-950 border border-slate-800 rounded px-4 py-2.5 text-slate-200 focus:outline-none focus:border-slate-600 transition-colors"
                                placeholder="name@company.com"
                            />
                        </div>

                        <div className="space-y-2">
                            <div className="flex justify-between items-center">
                                <label className="text-sm font-medium text-slate-400 block">
                                    {t.login.passwordLabel}
                                </label>
                                <Link to="/reset-password" title={t.login.forgotPassword} className="text-xs text-slate-500 hover:text-slate-300 transition-colors">
                                    {t.login.forgotPassword}
                                </Link>
                            </div>
                            <input
                                type="password"
                                className="w-full bg-slate-950 border border-slate-800 rounded px-4 py-2.5 text-slate-200 focus:outline-none focus:border-slate-600 transition-colors"
                            />
                        </div>
                    </div>

                    <button className="w-full bg-slate-100 text-slate-950 font-bold py-3 rounded hover:bg-white transition-colors">
                        {t.login.submit}
                    </button>

                    <div className="flex items-center justify-center gap-2 text-[10px] uppercase tracking-widest text-slate-600 font-bold pt-2">
                        <ShieldCheck size={14} />
                        {t.login.encryptionNote}
                    </div>
                </div>

                <div className="text-center pt-4">
                    <p className="text-sm text-slate-500">
                        {t.login.noAccount}{' '}
                        <Link to="/register" title={t.login.requestAccess} className="text-slate-300 hover:text-white font-medium transition-colors">
                            {t.login.requestAccess}
                        </Link>
                    </p>
                </div>
            </div>
        </div>
    );
};

export default Login;
