import React from 'react';
import { useLanguage } from '../i18n';

const Dashboard: React.FC = () => {
    const { t } = useLanguage();
    return (
        <div className="flex flex-col items-center justify-center h-[60vh]">
            <h1 className="text-3xl font-bold text-slate-100 mb-4">{t.dashboard.title}</h1>
            <p className="text-slate-400">{t.common.dashboard} placeholder page</p>
        </div>
    );
};

export default Dashboard;
