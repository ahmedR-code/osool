import React, { useState } from 'react';
import { useLanguage } from '../i18n';
import { Link } from 'react-router-dom';

const ResetPassword: React.FC = () => {
    const { t } = useLanguage();
    const [submitted, setSubmitted] = useState(false);

    return (
        <div className="flex flex-col items-center justify-center min-h-[80vh] px-4">
            <div className="w-full max-w-md space-y-8">
                <div className="text-center">
                    <h1 className="text-2xl font-bold text-slate-100 tracking-tight mb-2">
                        {t.resetPassword.title}
                    </h1>
                </div>

                <div className="bg-slate-900 border border-slate-800 p-8 rounded-lg shadow-xl space-y-6">
                    {!submitted ? (
                        <>
                            <p className="text-sm text-slate-400 leading-relaxed text-center">
                                {t.resetPassword.instruction}
                            </p>
                            <div className="space-y-4">
                                <div className="space-y-2">
                                    <label className="text-sm font-medium text-slate-400 block">
                                        {t.resetPassword.emailLabel}
                                    </label>
                                    <input
                                        type="email"
                                        className="w-full bg-slate-950 border border-slate-800 rounded px-4 py-2.5 text-slate-200 focus:outline-none focus:border-slate-600 transition-colors"
                                        placeholder="name@company.com"
                                    />
                                </div>
                            </div>

                            <button
                                onClick={() => setSubmitted(true)}
                                className="w-full bg-slate-100 text-slate-950 font-bold py-3 rounded hover:bg-white transition-colors"
                            >
                                {t.resetPassword.submit}
                            </button>
                        </>
                    ) : (
                        <div className="text-center space-y-4 py-4">
                            <div className="w-12 h-12 bg-slate-800 rounded-full flex items-center justify-center mx-auto mb-4">
                                <div className="w-6 h-6 border-2 border-slate-100 border-t-transparent rounded-full animate-spin hidden" />
                                <svg className="w-6 h-6 text-slate-100" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                </svg>
                            </div>
                            <p className="text-slate-200 font-medium">
                                {t.resetPassword.successMessage}
                            </p>
                        </div>
                    )}
                </div>

                <div className="text-center pt-4">
                    <Link to="/login" title={t.resetPassword.backToLogin} className="text-sm text-slate-500 hover:text-slate-300 transition-colors">
                        {t.resetPassword.backToLogin}
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default ResetPassword;
