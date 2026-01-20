import React from 'react';
import { useLanguage } from '../i18n';
import { Link } from 'react-router-dom';

export const Header: React.FC = () => {
    const { t, toggleLanguage } = useLanguage();

    return (
        <header className="bg-slate-900 border-b border-slate-800 px-6 py-4 flex items-center justify-between">
            <Link to="/" className="text-xl font-bold text-slate-100 tracking-tight">
                {t.common.appName}
            </Link>

            <div className="flex items-center gap-6">
                <nav className="flex items-center gap-4">
                    <Link to="/login" className="text-sm text-slate-400 hover:text-slate-200 transition-colors">
                        {t.common.login}
                    </Link>
                    <Link to="/register" className="text-sm text-slate-400 hover:text-slate-200 transition-colors">
                        {t.common.register}
                    </Link>
                </nav>

                <button
                    onClick={toggleLanguage}
                    className="px-3 py-1 rounded border border-slate-700 text-xs font-medium text-slate-300 hover:bg-slate-800 transition-all"
                >
                    {t.common.toggleLanguage}
                </button>
            </div>
        </header>
    );
};
