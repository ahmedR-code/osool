import React from 'react';
import { Header } from '../components/Header';
import { Outlet } from 'react-router-dom';

export const AppLayout: React.FC = () => {
    return (
        <div className="min-h-screen bg-slate-950 text-slate-200 flex flex-col">
            <Header />
            <main className="flex-1 p-6">
                <div className="max-w-7xl mx-auto">
                    <Outlet />
                </div>
            </main>
        </div>
    );
};
