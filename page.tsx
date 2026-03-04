"use client";
import { useState, useEffect } from 'react';
import { Copy, Check, ExternalLink, TrendingUp, Zap, Lock, DollarSign, Fuel } from 'lucide-react';

export default function ArbUltimate() {
  const [isAuth, setIsAuth] = useState(false);
  const [data, setData] = useState<any>({ ranked: [], gas: {} });
  const [amount, setAmount] = useState(1000);
  const [copied, setCopied] = useState("");

  // ... (handleLogin and useEffect for auth remains same)

  return (
    <div className="min-h-screen bg-[#050505] text-white p-4">
      <div className="max-w-6xl mx-auto">
        {/* Gas Tracker Header */}
        <div className="flex overflow-x-auto gap-4 mb-8 pb-2 no-scrollbar">
          {Object.entries(data.gas || {}).map(([key, val]: any) => (
            <div key={key} className="flex-shrink-0 bg-slate-900/50 border border-slate-800 px-4 py-2 rounded-lg flex items-center gap-3">
              <div className={w-2 h-2 rounded-full ${val.estGas > 5 ? 'bg-orange-500' : 'bg-emerald-500 animate-pulse'}} />
              <div>
                <p className="text-[10px] text-slate-500 font-bold uppercase">{val.name}</p>
                <p className="text-xs font-mono font-bold">${val.estGas} Gas</p>
              </div>
            </div>
          ))}
        </div>

        {/* Action Bar */}
        <div className="flex flex-col md:flex-row justify-between items-center mb-10 gap-4 bg-slate-900 p-6 rounded-2xl border border-slate-800">
          <div className="flex items-center gap-4">
            <h1 className="text-3xl font-black tracking-tighter text-blue-500 underline decoration-blue-500/30">RANKER</h1>
            <div className="h-8 w-px bg-slate-800" />
            <div className="flex items-center gap-2">
              <DollarSign className="w-4 h-4 text-emerald-500" />
              <input 
                type="number" value={amount} 
                onChange={(e) => setAmount(Number(e.target.value))}
                className="bg-black text-emerald-400 font-bold w-24 p-1 rounded border border-slate-700 outline-none focus:border-emerald-500"
              />
            </div>
          </div>
          <p className="text-xs text-slate-500 font-medium">Scanning 2,400+ Pools across 7 EVM Chains...</p>
        </div>

        {/* Rankings */}
        <div className="space-y-4">
          {data.ranked.map((item: any, idx: number) => {
            const grossProfit = amount * (item.spread / 100);
            const netProfit = grossProfit - item.totalGasEst - (amount * 0.003); // Spread - Gas - DEX Fees
            
            return (
              <div key={idx} className={relative group bg-slate-900 border ${idx === 0 ? 'border-yellow-500/40' : 'border-slate-800'} rounded-2xl p-6 hover:bg-slate-800/40 transition-all}>
                <div className="flex flex-col lg:flex-row gap-8 items-center">
                  
                  {/* Rank & Symbol */}
                  <div className="w-full lg:w-48">
                    <span className={text-[10px] font-black px-2 py-0.5 rounded ${idx === 0 ? 'bg-yellow-500 text-black' : 'bg-slate-700 text-slate-300'}}>
                      RANK #{idx + 1}
                    </span>
                    <h2 className="text-3xl font-black mt-2 tracking-tighter">{item.symbol}</h2>
                    <button 
                      onClick={() => { navigator.clipboard.writeText(item.tokenAddress); setCopied(item.symbol); setTimeout(()=>setCopied(""), 2000); }}
                      className="text-[10px] font-mono text-slate-500 flex items-center gap-2 hover:text-blue-400 transition-colors"
                    >
                      {item.tokenAddress.slice(0,10)}... {copied === item.symbol ? <Check size={12}/> : <Copy size={12}/>}
                    </button>
                  </div>{/* Execution Path */}
                  <div className="flex-1 grid grid-cols-3 gap-2 w-full">
                    <div className="bg-black/40 p-3 rounded-xl border border-slate-800 text-center">
                      <span className="text-[9px] text-blue-400 font-bold block">{item.buy.chain}</span>
                      <p className="text-[11px] truncate text-slate-400 font-bold">{item.buy.dex}</p>
                      <p className="font-mono text-emerald-400 text-sm font-bold">${item.buy.price.toFixed(6)}</p>
                    </div>
                    <div className="flex flex-col items-center justify-center opacity-20">
                      <TrendingUp className="w-6 h-6" />
                      <div className="w-full h-px bg-slate-100" />
                    </div>
                    <div className="bg-black/40 p-3 rounded-xl border border-slate-800 text-center">
                      <span className="text-[9px] text-purple-400 font-bold block">{item.sell.chain}</span>
                      <p className="text-[11px] truncate text-slate-400 font-bold">{item.sell.dex}</p>
                      <p className="font-mono text-rose-400 text-sm font-bold">${item.sell.price.toFixed(6)}</p>
                    </div>
                  </div>

                  {/* Profit Payout */}
                  <div className="w-full lg:w-56 text-right">
                    <p className="text-[10px] text-slate-500 font-black uppercase">Net Profit (After Fees)</p>
                    <div className={text-3xl font-black ${netProfit > 0 ? 'text-emerald-400' : 'text-rose-500'}}>
                      ${netProfit.toFixed(2)}
                    </div>
                    <div className="flex justify-end gap-2 mt-1">
                      <span className="text-[10px] bg-blue-500/10 text-blue-400 px-2 py-0.5 rounded font-bold">SPREAD: {item.spread}%</span>
                      <span className={text-[10px] px-2 py-0.5 rounded font-bold ${netProfit < 0 ? 'bg-red-500/10 text-red-500' : 'bg-slate-800 text-slate-400'}}>
                        GAS: ${item.totalGasEst.toFixed(2)}
                      </span>
                    </div>
                    <a href={item.buy.link} target="_blank" className="mt-4 w-full flex items-center justify-center gap-2 py-3 bg-white text-black font-black text-xs rounded-lg hover:bg-blue-500 hover:text-white transition-all">
                      EXECUTE TRADE <ExternalLink size={14}/>
                    </a>
                  </div>

                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}