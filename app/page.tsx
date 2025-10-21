'use client';

import React, { useState, useEffect } from 'react';

// Componente de la página principal para Stable.ar
const StableARPage = () => {
    // --- State Management ---
    const [isWalletConnected, setWalletConnected] = useState(false);
    const [usdcBalance, setUsdcBalance] = useState(1500.00);
    const [arstBalance, setArstBalance] = useState(0.00);
    const [activeTab, setActiveTab] = useState<'swap' | 'borrow'>('swap');
    
    // State for inputs
    const [usdcAmount, setUsdcAmount] = useState('');
    const [arstAmount, setArstAmount] = useState('');

    // State for notification
    const [notification, setNotification] = useState({ show: false, message: '', isError: false });

    const RATE = 1050; // Tasa de cambio fija para la simulación

    // --- Effects ---
    // Efecto para calcular el monto de ARST al cambiar el input de USDC
    useEffect(() => {
        const usdc = parseFloat(usdcAmount);
        if (!isNaN(usdc) && usdc > 0) {
            setArstAmount((usdc * RATE).toFixed(2));
        } else {
            setArstAmount('');
        }
    }, [usdcAmount]);

    // Efecto para ocultar la notificación después de un tiempo
    useEffect(() => {
        if (notification.show) {
            const timer = setTimeout(() => {
                setNotification({ ...notification, show: false });
            }, 3000);
            return () => clearTimeout(timer);
        }
    }, [notification]);

    // --- Handlers ---
    const handleConnectWallet = () => {
        setWalletConnected(!isWalletConnected);
    };

    const handleSwap = () => {
        if (!isWalletConnected) {
             showNotification('Por favor, conecta tu wallet', true);
            return;
        }
        const usdcToSpend = parseFloat(usdcAmount);
        if (isNaN(usdcToSpend) || usdcToSpend <= 0) {
            showNotification('Ingresa un monto válido', true);
            return;
        }
        if (usdcToSpend > usdcBalance) {
            showNotification('Fondos insuficientes en USDC', true);
            return;
        }

        const arstToReceive = usdcToSpend * RATE;
        setUsdcBalance(prev => prev - usdcToSpend);
        setArstBalance(prev => prev + arstToReceive);

        showNotification('¡Compra exitosa!');
        setUsdcAmount('');
    };
    
    // Función para mostrar notificaciones
    const showNotification = (message: string, isError = false) => {
        setNotification({ show: true, message, isError });
    };

    // --- Render ---
    return (
        <>
            {/* En un proyecto Next.js real, los estilos globales y las fuentes
              se importarían en el archivo layout.tsx o _app.tsx.
              Incluyo la etiqueta <style> aquí para mantenerlo todo en un solo archivo.
            */}
            <style jsx global>{`
                body {
                    font-family: 'Inter', sans-serif;
                    background-color: #0F172A;
                    color: #FFFFFF;
                }
                .glass-card {
                    background: rgba(30, 41, 59, 0.6);
                    backdrop-filter: blur(10px);
                    border: 1px solid rgba(51, 65, 85, 0.5);
                }
                .btn-primary {
                    background-color: #1D4ED8;
                    transition: background-color 0.3s ease, transform 0.2s ease;
                }
                .btn-primary:hover {
                    background-color: #2563EB;
                    transform: translateY(-2px);
                }
                .btn-secondary {
                    background-color: #334155;
                    transition: background-color 0.3s ease;
                }
                .btn-secondary:hover {
                    background-color: #475569;
                }
                .tab-active {
                    border-color: #1D4ED8;
                    background-color: #1E293B;
                    color: #FFFFFF;
                }
                .tab-inactive {
                    border-color: transparent;
                    color: #94A3B8;
                }
                .input-glass {
                    background-color: rgba(15, 23, 42, 0.7);
                    border: 1px solid #334155;
                }
                .input-glass:focus {
                    outline: none;
                    border-color: #1D4ED8;
                    box-shadow: 0 0 0 2px #1D4ED8;
                }
                .hero-bg {
                    background-image: radial-gradient(circle at 20% 20%, rgba(29, 78, 216, 0.2) 0%, transparent 40%),
                                      radial-gradient(circle at 80% 80%, rgba(56, 189, 248, 0.15) 0%, transparent 40%);
                }
                .notification {
                    transition: opacity 0.5s, transform 0.5s;
                }
            `}</style>

            <div className="min-h-screen hero-bg">
                <div id="app" className="container mx-auto p-4 md:p-8">
                    <header className="flex justify-between items-center mb-12">
                        <div className="flex items-center space-x-3">
                            <div className="w-10 h-10 bg-blue-700 rounded-full flex items-center justify-center font-bold text-lg text-white">
                                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 10v-1m0 0c-1.11 0-2.08-.402-2.599-1M9.401 16c-.519-.598-.9-1.49-.9-2.5 0-1.01.381-1.902.9-2.5m5.2 5c.519-.598.9-1.49.9-2.5 0-1.01-.381-1.902.9-2.5"></path></svg>
                            </div>
                            <h1 className="text-2xl font-bold text-white">stable.ar</h1>
                        </div>
                        <button onClick={handleConnectWallet} className={`${isWalletConnected ? 'btn-secondary' : 'btn-primary'} text-white font-semibold py-2 px-5 rounded-lg`}>
                            {isWalletConnected ? 'So1...aR5t' : 'Conectar Wallet'}
                        </button>
                    </header>

                    <main>
                        <div className="text-center max-w-3xl mx-auto">
                            <h2 className="text-4xl md:text-6xl font-extrabold mb-4 leading-tight">
                                El Peso Argentino, <span className="text-sky-400">estable y global</span>
                            </h2>
                            <p className="text-lg md:text-xl text-slate-300 mb-10">
                                Opera, envía y ahorra en una moneda digital 1:1 con el peso, potenciada por la velocidad y seguridad de la blockchain de Solana.
                            </p>
                        </div>

                        <div className="max-w-md mx-auto glass-card rounded-2xl p-6 shadow-2xl">
                            <div className="flex border-b border-slate-700 mb-6">
                                <button onClick={() => setActiveTab('swap')} className={`flex-1 py-3 text-center font-semibold border-b-2 ${activeTab === 'swap' ? 'tab-active' : 'tab-inactive'}`}>
                                    Comprar / Vender
                                </button>
                                <button onClick={() => setActiveTab('borrow')} className={`flex-1 py-3 text-center font-semibold border-b-2 ${activeTab === 'borrow' ? 'tab-active' : 'tab-inactive'}`}>
                                    Préstamos
                                </button>
                            </div>
                            
                            {activeTab === 'swap' && (
                                <div id="swap-content" className="space-y-4">
                                    <div className="glass-card rounded-lg p-3">
                                        <div className="flex justify-between items-center mb-1">
                                            <span className="text-sm text-slate-400">Vendes</span>
                                            <span className="text-sm text-slate-400">Balance: {usdcBalance.toLocaleString('es-AR')} USDC</span>
                                        </div>
                                        <div className="flex items-center">
                                            <input type="number" value={usdcAmount} onChange={(e) => setUsdcAmount(e.target.value)} placeholder="0.0" className="w-full bg-transparent text-2xl font-bold focus:outline-none" />
                                            <div className="flex items-center space-x-2 bg-slate-800 p-2 rounded-lg shrink-0">
                                                <img src="https://raw.githubusercontent.com/solana-labs/token-list/main/assets/mainnet/EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v/logo.png" alt="USDC" className="w-6 h-6" />
                                                <span className="font-semibold">USDC</span>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="flex justify-center my-2">
                                        <button className="p-2 bg-slate-800 rounded-full border-4 border-slate-900">
                                            <svg className="w-5 h-5 text-sky-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4"></path></svg>
                                        </button>
                                    </div>
                                    <div className="glass-card rounded-lg p-3">
                                        <div className="flex justify-between items-center mb-1">
                                            <span className="text-sm text-slate-400">Recibes</span>
                                            <span className="text-sm text-slate-400">Balance: {arstBalance.toLocaleString('es-AR')} ARST</span>
                                        </div>
                                        <div className="flex items-center">
                                            <input type="number" value={arstAmount} placeholder="0.0" className="w-full bg-transparent text-2xl font-bold focus:outline-none" readOnly />
                                            <div className="flex items-center space-x-2 bg-slate-800 p-2 rounded-lg shrink-0">
                                                <div className="w-6 h-6 bg-blue-700 rounded-full flex items-center justify-center font-bold text-xs">ARST</div>
                                                <span className="font-semibold">ARST</span>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="text-center text-sm text-slate-400 pt-2">
                                        1 USDC ≈ {RATE} ARST (Tasa de cambio)
                                    </div>
                                    <button onClick={handleSwap} className="w-full btn-primary text-white font-bold py-3 rounded-lg mt-4 disabled:opacity-50 disabled:cursor-not-allowed" disabled={!isWalletConnected}>
                                        {isWalletConnected ? 'Comprar ARST' : 'Conecta tu wallet'}
                                    </button>
                                </div>
                            )}

                            {activeTab === 'borrow' && (
                                <div id="borrow-content" className="space-y-5">
                                    <div>
                                        <label className="text-sm font-medium text-slate-400 mb-2 block">1. Deposita tu Colateral (USDC)</label>
                                        <div className="relative">
                                            <input type="number" placeholder="0.0" className="w-full input-glass p-3 rounded-lg text-lg" />
                                            <span className="absolute right-3 top-3 text-slate-400 font-semibold">USDC</span>
                                        </div>
                                        <div className="text-xs text-slate-500 mt-1 text-right">Balance: {usdcBalance.toLocaleString('es-AR')} USDC</div>
                                    </div>
                                    <div>
                                        <label className="text-sm font-medium text-slate-400 mb-2 block">2. Pide ARST prestado</label>
                                        <div className="relative">
                                            <input type="number" placeholder="0.0" className="w-full input-glass p-3 rounded-lg text-lg" />
                                            <span className="absolute right-3 top-3 text-slate-400 font-semibold">ARST</span>
                                        </div>
                                        <div className="text-xs text-slate-500 mt-1 text-right">Máximo a pedir: 78,750 ARST</div>
                                    </div>
                                    <div className="glass-card rounded-lg p-4 space-y-2 text-sm">
                                        <div className="flex justify-between"><span className="text-slate-400">Tasa de Interés (APR)</span><span className="font-semibold">5.0%</span></div>
                                        <div className="flex justify-between"><span className="text-slate-400">Factor de Salud</span><span className="font-semibold text-green-400">Seguro</span></div>
                                        <div className="flex justify-between"><span className="text-slate-400">Precio de Liquidación</span><span className="font-semibold">~ $0.85 / USDC</span></div>
                                    </div>
                                    <button className="w-full btn-primary text-white font-bold py-3 rounded-lg mt-2">
                                        Solicitar Préstamo
                                    </button>
                                </div>
                            )}
                        </div>
                    </main>
                </div>

                {/* Notification */}
                <div className={`fixed bottom-5 right-5 text-white py-2 px-5 rounded-lg shadow-lg notification ${notification.show ? 'opacity-100 transform translate-y-0' : 'opacity-0 transform translate-y-10'} ${notification.isError ? 'bg-red-500' : 'bg-green-500'}`}>
                    <p>{notification.message}</p>
                </div>
            </div>
        </>
    );
};

export default StableARPage;
