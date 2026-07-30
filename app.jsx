import React, { useState, useMemo, useEffect } from 'react';

// ==========================================
// 1. I18N DICTIONARY & LOCALIZATION ENGINE
// ==========================================
const translations = {
  'us': {
    title: 'GRIDLESS OS // TERRASTACK',
    subtitle: 'OFF-GRID HOMESTEAD ARCHITECTURE',
    module1: 'LAND INVENTORY & ZONING MATRIX',
    module2: 'SOLAR MICROGRID TELEMETRY',
    module3: 'HYDROLOGICAL AUTOMATION',
    state: 'State',
    county: 'County',
    zoning: 'Zoning Laws',
    hydro: 'Hydro-Rights',
    socal: '📍 SoCal Stocked',
    grid_view: 'GRID VIEW',
    matrix_view: 'MATRIX VIEW',
    buy_price: 'Buy Price',
    ask_price: 'Ask Price',
    margin: 'Margin',
    action: 'Action',
    log_view: 'LOG VIEW',
    load: 'System Load (Watts)',
    runtime: 'Target Run Time (Hours)',
    insolation: 'Solar Insolation (Peak Hours)',
    array_size: 'Min. Array Sizing',
    battery_12v: 'LiFePO4 Storage (12V)',
    battery_48v: 'LiFePO4 Storage (48V)',
    profile: 'Recommended Profile',
    cad_diagram: 'SYSTEM ARCHITECTURE CAD',
    code_block: 'EDGE-SENSOR IRRIGATION LOOP',
    brand_dhs: 'DHS',
    brand_butterfly: 'Butterfly',
    all: 'ALL'
  },
  'cn': {
    title: '无网操作系统 // TERRASTACK',
    subtitle: '离网家园架构',
    module1: '土地库存与分区矩阵',
    module2: '太阳能微电网遥测',
    module3: '水文自动化',
    state: '州',
    county: '县',
    zoning: '分区法',
    hydro: '水权',
    socal: '📍 南加州库存',
    grid_view: '网格视图',
    matrix_view: '矩阵视图',
    buy_price: '买入价',
    ask_price: '卖出价',
    margin: '利润率',
    action: '操作',
    log_view: '查看日志',
    load: '系统负载 (瓦特)',
    runtime: '目标运行时间 (小时)',
    insolation: '太阳辐射 (高峰小时)',
    array_size: '最小阵列尺寸',
    battery_12v: '磷酸铁锂储能 (12V)',
    battery_48v: '磷酸铁锂储能 (48V)',
    profile: '推荐配置',
    cad_diagram: '系统架构 CAD',
    code_block: '边缘传感器灌溉循环',
    brand_dhs: '紅雙喜 (DHS)',
    brand_butterfly: '蝴蝶 (Butterfly)',
    all: '全部'
  },
  'hk': {
    title: '無網操作系統 // TERRASTACK',
    subtitle: '離網家園架構',
    module1: '土地庫存與分區矩陣',
    module2: '太陽能微電網遙測',
    module3: '水文自動化',
    state: '州',
    county: '縣',
    zoning: '分區法',
    hydro: '水權',
    socal: '📍 南加州庫存',
    grid_view: '網格視圖',
    matrix_view: '矩陣視圖',
    buy_price: '買入價',
    ask_price: '賣出價',
    margin: '利潤率',
    action: '操作',
    log_view: '查看日誌',
    load: '系統負載 (瓦特)',
    runtime: '目標運行時間 (小時)',
    insolation: '太陽輻射 (高峰小時)',
    array_size: '最小陣列尺寸',
    battery_12v: '磷酸鐵鋰儲能 (12V)',
    battery_48v: '磷酸鐵鋰儲能 (48V)',
    profile: '推薦配置',
    cad_diagram: '系統架構 CAD',
    code_block: '邊緣傳感器灌溉循環',
    brand_dhs: '紅雙喜 (DHS)',
    brand_butterfly: '蝴蝶 (Butterfly)',
    all: '全部'
  },
  'es': {
    title: 'SISTEMA OPERATIVO SIN RED // TERRASTACK',
    subtitle: 'ARQUITECTURA DE GRANJA FUERA DE LA RED',
    module1: 'INVENTARIO DE TIERRAS Y MATRIZ DE ZONIFICACIÓN',
    module2: 'TELEMETRÍA DE MICRORED SOLAR',
    module3: 'AUTOMATIZACIÓN HIDROLÓGICA',
    state: 'Estado',
    county: 'Condado',
    zoning: 'Leyes de Zonificación',
    hydro: 'Derechos de Agua',
    socal: '📍 Inventario SoCal',
    grid_view: 'VISTA CUADRÍCULA',
    matrix_view: 'VISTA MATRIZ',
    buy_price: 'Precio Compra',
    ask_price: 'Precio Venta',
    margin: 'Margen',
    action: 'Acción',
    log_view: 'VER REGISTRO',
    load: 'Carga del Sistema (Vatios)',
    runtime: 'Tiempo de Ejecución (Horas)',
    insolation: 'Insolación Solar (Horas Pico)',
    array_size: 'Tamaño Mín. de Matriz',
    battery_12v: 'Almacenamiento LiFePO4 (12V)',
    battery_48v: 'Almacenamiento LiFePO4 (48V)',
    profile: 'Perfil Recomendado',
    cad_diagram: 'CAD DE ARQUITECTURA DEL SISTEMA',
    code_block: 'BUCLE DE RIEGO POR SENSOR',
    brand_dhs: 'DHS',
    brand_butterfly: 'Butterfly',
    all: 'TODO'
  }
};

// ==========================================
// 2. HARDCODED JSON DATABASE & DICTIONARIES
// ==========================================
const geoDictionary = {
  'California': ['San Bernardino County', 'Riverside County', 'Inyo County'],
  'Texas': ['Brewster County', 'El Paso County', 'Hudspeth County'],
  'Florida': ['Polk County', 'Osceola County', 'Okeechobee County']
};

const zoningOptions = ['Agricultural Exemption', 'Unincorporated', 'Off-Grid Prohibited'];
const hydroOptions = ['Riparian Rights', 'Ground Water Drilling Approved', 'Rainwater Catchment Only'];

const mockInventory = [
  { id: 'TX-01', state: 'Texas', county: 'Brewster County', zoning: 'Agricultural Exemption', hydro: 'Ground Water Drilling Approved', buy: 15000, ask: 25000, brand: 'DHS' },
  { id: 'CA-01', state: 'California', county: 'San Bernardino County', zoning: 'Unincorporated', hydro: 'Rainwater Catchment Only', buy: 12000, ask: 28000, brand: 'Butterfly' },
  { id: 'CA-02', state: 'California', county: 'Riverside County', zoning: 'Agricultural Exemption', hydro: 'Riparian Rights', buy: 45000, ask: 75000, brand: 'DHS' },
  { id: 'FL-01', state: 'Florida', county: 'Polk County', zoning: 'Off-Grid Prohibited', hydro: 'Ground Water Drilling Approved', buy: 30000, ask: 35000, brand: 'Butterfly' },
  { id: 'TX-02', state: 'Texas', county: 'Hudspeth County', zoning: 'Unincorporated', hydro: 'Rainwater Catchment Only', buy: 5000, ask: 12000, brand: 'DHS' },
  { id: 'CA-03', state: 'California', county: 'Inyo County', zoning: 'Unincorporated', hydro: 'Ground Water Drilling Approved', buy: 18000, ask: 32000, brand: 'Butterfly' },
];

// ==========================================
// 3. SVG ICONS (PURE HTML5)
// ==========================================
const IconGlobe = () => <svg className="w-4 h-4 inline-block mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>;
const IconGrid = () => <svg className="w-4 h-4 inline-block mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z"></path></svg>;
const IconList = () => <svg className="w-4 h-4 inline-block mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 10h16M4 14h16M4 18h16"></path></svg>;
const IconZap = () => <svg className="w-5 h-5 inline-block mr-2 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path></svg>;
const IconDroplet = () => <svg className="w-5 h-5 inline-block mr-2 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 2.252A8.014 8.014 0 0117.748 8H12V2.252z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>;

// ==========================================
// 4. MAIN APPLICATION COMPONENT
// ==========================================
export default function GridlessOS() {
  const [locale, setLocale] = useState('us');
  const t = (key) => translations[locale][key] || key;

  return (
    <div className="min-h-screen bg-[#121212] text-gray-300 font-mono selection:bg-green-500 selection:text-black">
      {/* TOP NAVIGATION */}
      <header className="border-b border-gray-800 bg-[#1E1E1E] px-6 py-4 flex flex-col md:flex-row justify-between items-center sticky top-0 z-50">
        <div className="flex items-center space-x-3 mb-4 md:mb-0">
          <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
          <h1 className="text-xl font-bold tracking-widest text-white">{t('title')}</h1>
        </div>
        
        <div className="flex items-center space-x-4">
          <IconGlobe />
          <select 
            className="bg-[#121212] border border-gray-700 text-sm rounded px-3 py-1 focus:outline-none focus:border-green-500 transition-colors cursor-pointer"
            value={locale}
            onChange={(e) => setLocale(e.target.value)}
          >
            <option value="us">us English</option>
            <option value="cn">CN 简体中文</option>
            <option value="hk">HK 繁體中文</option>
            <option value="es">es Español</option>
          </select>
        </div>
      </header>

      {/* MAIN DASHBOARD GRID */}
      <main className="p-6 max-w-[1600px] mx-auto grid grid-cols-1 xl:grid-cols-12 gap-6">
        
        {/* LEFT COLUMN: MODULE 1 (LAND MATRIX) */}
        <div className="xl:col-span-7 space-y-6">
          <section className="bg-[#1E1E1E] border border-gray-800 rounded-lg p-5 shadow-2xl">
            <h2 className="text-green-500 font-bold tracking-widest mb-4 flex items-center border-b border-gray-800 pb-2">
              <IconGrid /> {t('module1')}
            </h2>
            <LandMatrixModule t={t} locale={locale} />
          </section>
        </div>

        {/* RIGHT COLUMN: MODULE 2 & 3 */}
        <div className="xl:col-span-5 space-y-6">
          
          {/* MODULE 2: SOLAR CALCULATOR */}
          <section className="bg-[#1E1E1E] border border-gray-800 rounded-lg p-5 shadow-2xl">
            <h2 className="text-green-500 font-bold tracking-widest mb-4 flex items-center border-b border-gray-800 pb-2">
              <IconZap /> {t('module2')}
            </h2>
            <SolarCalculatorModule t={t} />
          </section>

          {/* MODULE 3: HYDROLOGICAL AUTOMATION */}
          <section className="bg-[#1E1E1E] border border-gray-800 rounded-lg p-5 shadow-2xl">
            <h2 className="text-blue-400 font-bold tracking-widest mb-4 flex items-center border-b border-gray-800 pb-2">
              <IconDroplet /> {t('module3')}
            </h2>
            <HydroAutomationModule t={t} />
          </section>

        </div>
      </main>
    </div>
  );
}

// ==========================================
// MODULE 1: LAND MATRIX & GEOLOCATION
// ==========================================
function LandMatrixModule({ t, locale }) {
  const [state, setState] = useState('');
  const [county, setCounty] = useState('');
  const [zoning, setZoning] = useState('');
  const [hydro, setHydro] = useState('');
  const [viewMode, setViewMode] = useState('MATRIX'); // 'GRID' | 'MATRIX'

  // Dynamic County Options based on State
  const countyOptions = state ? geoDictionary[state] : [];

  // Reset county when state changes
  useEffect(() => { setCounty(''); }, [state]);

  const handleSoCalStocked = () => {
    setState('California');
    // We leave county blank to show both San Bernardino and Riverside, 
    // but we will filter specifically in the useMemo below.
    setCounty('SoCal_Macro'); 
    setZoning('');
    setHydro('');
  };

  const filteredInventory = useMemo(() => {
    return mockInventory.filter(item => {
      if (county === 'SoCal_Macro') {
        if (item.state !== 'California') return false;
        if (item.county !== 'San Bernardino County' && item.county !== 'Riverside County') return false;
      } else {
        if (state && item.state !== state) return false;
        if (county && item.county !== county) return false;
      }
      if (zoning && item.zoning !== zoning) return false;
      if (hydro && item.hydro !== hydro) return false;
      return true;
    });
  }, [state, county, zoning, hydro]);

  const formatCurrency = (val) => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(val);
  const getBrandName = (brand) => {
    if (brand === 'DHS') return t('brand_dhs');
    if (brand === 'Butterfly') return t('brand_butterfly');
    return brand;
  };

  return (
    <div className="space-y-5">
      {/* FILTERS */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <select className="bg-[#121212] border border-gray-700 text-sm rounded p-2 focus:border-green-500 outline-none" value={state} onChange={e => setState(e.target.value)}>
          <option value="">-- {t('state')} --</option>
          {Object.keys(geoDictionary).map(s => <option key={s} value={s}>{s}</option>)}
        </select>

        <select className="bg-[#121212] border border-gray-700 text-sm rounded p-2 focus:border-green-500 outline-none disabled:opacity-50" value={county === 'SoCal_Macro' ? '' : county} onChange={e => setCounty(e.target.value)} disabled={!state || county === 'SoCal_Macro'}>
          <option value="">-- {t('county')} --</option>
          {countyOptions.map(c => <option key={c} value={c}>{c}</option>)}
        </select>

        <select className="bg-[#121212] border border-gray-700 text-sm rounded p-2 focus:border-green-500 outline-none" value={zoning} onChange={e => setZoning(e.target.value)}>
          <option value="">-- {t('zoning')} --</option>
          {zoningOptions.map(z => <option key={z} value={z}>{z}</option>)}
        </select>

        <select className="bg-[#121212] border border-gray-700 text-sm rounded p-2 focus:border-green-500 outline-none" value={hydro} onChange={e => setHydro(e.target.value)}>
          <option value="">-- {t('hydro')} --</option>
          {hydroOptions.map(h => <option key={h} value={h}>{h}</option>)}
        </select>
      </div>

      {/* ACTION BAR */}
      <div className="flex flex-wrap justify-between items-center gap-4 bg-[#121212] p-3 rounded border border-gray-800">
        <button onClick={handleSoCalStocked} className="bg-green-500/10 text-green-500 border border-green-500/50 hover:bg-green-500 hover:text-black transition-all px-4 py-1.5 rounded text-xs font-bold tracking-wider">
          {t('socal')}
        </button>

        <div className="flex space-x-2 bg-black rounded p-1 border border-gray-800">
          <button onClick={() => setViewMode('GRID')} className={`px-3 py-1 text-xs font-bold rounded flex items-center transition-colors ${viewMode === 'GRID' ? 'bg-gray-800 text-white' : 'text-gray-500 hover:text-white'}`}>
            <IconGrid /> {t('grid_view')}
          </button>
          <button onClick={() => setViewMode('MATRIX')} className={`px-3 py-1 text-xs font-bold rounded flex items-center transition-colors ${viewMode === 'MATRIX' ? 'bg-gray-800 text-white' : 'text-gray-500 hover:text-white'}`}>
            <IconList /> {t('matrix_view')}
          </button>
        </div>
      </div>

      {/* VIEWS */}
      <div className="min-h-[400px]">
        {filteredInventory.length === 0 ? (
          <div className="flex items-center justify-center h-64 text-gray-600 border border-dashed border-gray-700 rounded">
            NO PARCELS MATCH CURRENT PARAMETERS
          </div>
        ) : viewMode === 'MATRIX' ? (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="border-b border-gray-700 text-gray-500 uppercase tracking-wider text-xs">
                  <th className="p-3 font-medium">ID</th>
                  <th className="p-3 font-medium">{t('state')} / {t('county')}</th>
                  <th className="p-3 font-medium">{t('buy_price')}</th>
                  <th className="p-3 font-medium">{t('ask_price')}</th>
                  <th className="p-3 font-medium">{t('margin')}</th>
                  <th className="p-3 font-medium text-right">{t('action')}</th>
                </tr>
              </thead>
              <tbody>
                {filteredInventory.map(item => {
                  const margin = ((item.ask - item.buy) / item.buy * 100).toFixed(0);
                  return (
                    <tr key={item.id} className="border-b border-gray-800/50 hover:bg-[#1a1a1a] transition-colors group">
                      <td className="p-3 text-gray-400 font-bold">{item.id}</td>
                      <td className="p-3">
                        <div className="text-white">{item.county}</div>
                        <div className="text-xs text-gray-500">{item.state} • {getBrandName(item.brand)}</div>
                      </td>
                      <td className="p-3 text-red-400">{formatCurrency(item.buy)}</td>
                      <td className="p-3 text-green-400">{formatCurrency(item.ask)}</td>
                      <td className="p-3 text-blue-400">+{margin}%</td>
                      <td className="p-3 text-right">
                        <button className="text-xs bg-transparent border border-green-500 text-green-500 px-3 py-1 rounded opacity-0 group-hover:opacity-100 hover:bg-green-500 hover:text-black transition-all">
                          {t('log_view')}
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredInventory.map(item => {
              const margin = ((item.ask - item.buy) / item.buy * 100).toFixed(0);
              return (
                <div key={item.id} className="border border-gray-700 bg-[#121212] rounded p-4 hover:border-green-500 transition-colors relative overflow-hidden group">
                  <div className="absolute top-0 right-0 bg-gray-800 text-xs px-2 py-1 rounded-bl text-gray-400">{item.id}</div>
                  
                  {/* Minimalist Line-Art Placeholder */}
                  <div className="w-full h-24 border border-dashed border-gray-700 mb-4 flex items-center justify-center text-gray-700 group-hover:border-green-900 transition-colors">
                    <svg className="w-8 h-8 opacity-50" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"></path></svg>
                  </div>

                  <h3 className="text-white font-bold truncate">{item.county}</h3>
                  <p className="text-xs text-gray-500 mb-3">{item.state} • {getBrandName(item.brand)}</p>
                  
                  <div className="grid grid-cols-2 gap-2 text-sm mb-4">
                    <div className="bg-black p-2 rounded border border-gray-800">
                      <div className="text-gray-500 text-[10px] uppercase">{t('buy_price')}</div>
                      <div className="text-red-400">{formatCurrency(item.buy)}</div>
                    </div>
                    <div className="bg-black p-2 rounded border border-gray-800">
                      <div className="text-gray-500 text-[10px] uppercase">{t('ask_price')}</div>
                      <div className="text-green-400">{formatCurrency(item.ask)}</div>
                    </div>
                  </div>

                  <button className="w-full bg-gray-800 hover:bg-green-500 hover:text-black text-white text-xs font-bold py-2 rounded transition-colors">
                    {t('log_view')} (+{margin}%)
                  </button>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}

// ==========================================
// MODULE 2: SOLAR MICROGRID CALCULATOR
// ==========================================
function SolarCalculatorModule({ t }) {
  const [load, setLoad] = useState(1500);
  const [runTime, setRunTime] = useState(12);
  const [insolation, setInsolation] = useState(4.0);

  // Real-time Math
  const dailyEnergyWh = load * runTime;
  // Array size = (Daily Energy / Insolation) * 1.2 (20% inefficiency buffer)
  const arraySizeW = Math.ceil((dailyEnergyWh / insolation) * 1.2);
  const battery12vAh = Math.ceil(dailyEnergyWh / 12);
  const battery48vAh = Math.ceil(dailyEnergyWh / 48);

  let profile = "Standard Homestead";
  if (load > 3000 && runTime > 12) profile = "Heavy Industrial / High-Burn";
  else if (load < 500) profile = "Ultra-Low Power Edge Node";

  // Progress bar calculations (relative to max slider values)
  const loadPct = (load / 5000) * 100;
  const timePct = (runTime / 24) * 100;
  const insPct = ((insolation - 2) / 4) * 100;

  return (
    <div className="space-y-6">
      {/* INPUTS */}
      <div className="space-y-4">
        <div>
          <div className="flex justify-between text-xs mb-1">
            <span className="text-gray-400 uppercase">{t('load')}</span>
            <span className="text-green-400 font-bold">{load} W</span>
          </div>
          <input type="range" min="100" max="5000" step="100" value={load} onChange={e => setLoad(Number(e.target.value))} className="w-full h-1 bg-gray-700 rounded-lg appearance-none cursor-pointer accent-green-500" />
          <div className="w-full bg-gray-800 h-1 mt-1 rounded overflow-hidden"><div className="bg-green-500 h-full" style={{ width: `${loadPct}%` }}></div></div>
        </div>

        <div>
          <div className="flex justify-between text-xs mb-1">
            <span className="text-gray-400 uppercase">{t('runtime')}</span>
            <span className="text-green-400 font-bold">{runTime} h</span>
          </div>
          <input type="range" min="1" max="24" step="1" value={runTime} onChange={e => setRunTime(Number(e.target.value))} className="w-full h-1 bg-gray-700 rounded-lg appearance-none cursor-pointer accent-green-500" />
          <div className="w-full bg-gray-800 h-1 mt-1 rounded overflow-hidden"><div className="bg-green-500 h-full" style={{ width: `${timePct}%` }}></div></div>
        </div>

        <div>
          <div className="flex justify-between text-xs mb-1">
            <span className="text-gray-400 uppercase">{t('insolation')}</span>
            <span className="text-green-400 font-bold">{insolation.toFixed(1)} x</span>
          </div>
          <input type="range" min="2.0" max="6.0" step="0.1" value={insolation} onChange={e => setInsolation(Number(e.target.value))} className="w-full h-1 bg-gray-700 rounded-lg appearance-none cursor-pointer accent-green-500" />
          <div className="w-full bg-gray-800 h-1 mt-1 rounded overflow-hidden"><div className="bg-green-500 h-full" style={{ width: `${insPct}%` }}></div></div>
        </div>
      </div>

      {/* OUTPUTS */}
      <div className="bg-[#121212] border border-gray-700 rounded p-4 space-y-3">
        <div className="flex justify-between items-center border-b border-gray-800 pb-2">
          <span className="text-xs text-gray-500 uppercase">{t('array_size')}</span>
          <span className="text-lg text-white font-bold">{arraySizeW.toLocaleString()} W</span>
        </div>
        <div className="flex justify-between items-center border-b border-gray-800 pb-2">
          <span className="text-xs text-gray-500 uppercase">{t('battery_12v')}</span>
          <span className="text-lg text-white font-bold">{battery12vAh.toLocaleString()} Ah</span>
        </div>
        <div className="flex justify-between items-center border-b border-gray-800 pb-2">
          <span className="text-xs text-gray-500 uppercase">{t('battery_48v')}</span>
          <span className="text-lg text-white font-bold">{battery48vAh.toLocaleString()} Ah</span>
        </div>
        <div className="pt-2">
          <span className="text-[10px] text-gray-500 uppercase block mb-1">{t('profile')}</span>
          <span className="inline-block bg-green-500/20 text-green-400 border border-green-500/50 px-2 py-1 rounded text-xs font-bold tracking-wide">
            {profile}
          </span>
        </div>
      </div>
    </div>
  );
}

// ==========================================
// MODULE 3: HYDROLOGICAL AUTOMATION
// ==========================================
function HydroAutomationModule({ t }) {
  const codeSnippet = `// MicroPython ESP32 Edge-Sensor Loop
from machine import ADC, Pin
import time

sensor = ADC(Pin(34))
sensor.atten(ADC.ATTN_11V) # 3.3V range
relay = Pin(2, Pin.OUT)

THRESHOLD_PCT = 45.0
DRY_VAL = 4095
WET_VAL = 1500

def get_moisture():
    val = sensor.read()
    pct = 100 - ((val - WET_VAL) / (DRY_VAL - WET_VAL) * 100)
    return max(0, min(100, pct))

while True:
    moisture = get_moisture()
    if moisture < THRESHOLD_PCT:
        relay.value(1) # OPEN VALVE
        print(f"Moisture {moisture:.1f}% -> RELAY ON")
    else:
        relay.value(0) # CLOSE VALVE
        print(f"Moisture {moisture:.1f}% -> RELAY OFF")
    time.sleep(60)`;

  return (
    <div className="space-y-6">
      {/* CAD DIAGRAM (CSS Based) */}
      <div>
        <h3 className="text-xs text-gray-500 uppercase tracking-widest mb-3">{t('cad_diagram')}</h3>
        <div className="bg-[#121212] border border-gray-700 rounded p-4 flex flex-col items-center relative overflow-hidden">
          
          {/* Grid Background Pattern */}
          <div className="absolute inset-0 opacity-10 pointer-events-none" style={{ backgroundImage: 'linear-gradient(#333 1px, transparent 1px), linear-gradient(90deg, #333 1px, transparent 1px)', backgroundSize: '20px 20px' }}></div>

          <div className="flex items-center justify-between w-full max-w-sm relative z-10">
            <div className="flex flex-col items-center">
              <div className="w-12 h-16 border-2 border-blue-500 rounded-t-lg bg-blue-500/10 flex items-center justify-center">
                <IconDroplet />
              </div>
              <span className="text-[10px] text-gray-400 mt-1">TANK</span>
            </div>

            <div className="flex-1 h-0.5 bg-blue-500/50 relative">
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-4 h-4 bg-[#1E1E1E] border-2 border-green-500 rounded-full z-20"></div>
              <span className="absolute -top-4 left-1/2 -translate-x-1/2 text-[8px] text-green-400">RELAY</span>
            </div>

            <div className="flex flex-col items-center">
              <div className="w-12 h-12 border-2 border-gray-600 rounded bg-gray-800 flex items-center justify-center">
                <svg className="w-5 h-5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z"></path></svg>
              </div>
              <span className="text-[10px] text-gray-400 mt-1">SOIL / SENSOR</span>
            </div>
          </div>
          
          {/* Feedback Loop Arrow */}
          <div className="w-full max-w-sm h-8 border-b-2 border-l-2 border-r-2 border-dashed border-gray-600 mt-2 rounded-b-lg relative z-10">
            <span className="absolute -bottom-2 left-1/2 -translate-x-1/2 bg-[#121212] px-2 text-[8px] text-gray-500">EVENT TRIGGER &lt; 45%</span>
          </div>
        </div>
      </div>

      {/* CODE BLOCK */}
      <div>
        <h3 className="text-xs text-gray-500 uppercase tracking-widest mb-3">{t('code_block')}</h3>
        <div className="relative group">
          <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity">
            <button className="bg-gray-800 hover:bg-green-500 hover:text-black text-xs px-2 py-1 rounded text-gray-300 transition-colors" onClick={() => navigator.clipboard.writeText(codeSnippet)}>
              COPY
            </button>
          </div>
          <pre className="bg-black border border-gray-800 rounded p-4 overflow-x-auto text-[11px] leading-relaxed text-green-400 font-mono shadow-inner">
            <code>{codeSnippet}</code>
          </pre>
        </div>
      </div>
    </div>
  );
}