import Controls from './Controls';
import { useRef, useState } from 'react';
const icons = {
    plane: <path d="M22 2 9 15m13-13-4 20-5-9-9-5 18-6Z"/>,
    flight: <path d="M17 21v-8l-5-3V4a2 2 0 0 0-4 0v6l-5 3v3l5-1v4l-2 1v2l4-1 4 1v-2l-2-1v-4l5 1Z" transform="translate(1 0)"/>,
    arrow: <path d="M4 12h15m-6-6 6 6-6 6"/>,
    back: <path d="M20 12H5m6-6-6 6 6 6"/>,
    swap: <path d="M4 8h15m-4-4 4 4-4 4m5 4H5m4-4-4 4 4 4"/>,
    calendar: <><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 10h18"/></>,
    user: <><circle cx="12" cy="8" r="3"/><path d="M5 21v-2a7 7 0 0 1 14 0v2"/></>,
    pin: <><path d="M20 10c0 6-8 11-8 11s-8-5-8-11a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/></>,
    chevron: <path d="m6 9 6 6 6-6"/>,
    globe: <><circle cx="12" cy="12" r="9"/><ellipse cx="12" cy="12" rx="4" ry="9"/><path d="M3 12h18"/></>,
    bag: <><rect x="4" y="7" width="16" height="14" rx="2"/><path d="M9 7V4h6v3M8 11v6m8-6v6"/></>,
    check: <path d="m5 12 4 4L19 6"/>,
    sparkle: <path d="M12 2c0 7 3 10 10 10-7 0-10 3-10 10 0-7-3-10-10-10 7 0 10-3 10-10Z"/>,
    menu: <path d="M4 6h16M4 12h16M4 18h16"/>,
    close: <path d="m6 6 12 12M18 6 6 18"/>,
    seat: <path d="M5 12V6a3 3 0 0 1 3-3h8a3 3 0 0 1 3 3v6m-14 0H3v5a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-5h-2m-14 0v3h14v-3m-13 7v2m12-2v2"/>,
    ticket: <path d="M3 6h18v4a2 2 0 1 0 0 4v4H3v-4a2 2 0 1 0 0-4V6Zm11 0v2m0 3v2m0 3v2"/>,
    chart: <path d="M4 3v17h17M8 15v-4m5 4V7m5 8V4"/>,
};
function Icon({ name, size = 20, className = '' }) {
    return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className={className}>{icons[name]}</svg>;
}
function Wing({ size = 42 }) {
    return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 48 48" fill="currentColor"><path d="M3 33c9 1 16-2 22-9L45 8c-6 11-14 21-22 26-6 4-13 5-20-1Z"/><path d="M10 38c10 0 17-3 24-10-4 8-9 13-16 13-3 0-6-1-8-3ZM14 28c5-1 10-5 15-9l8-6c-5 8-13 15-23 15Z"/></svg>;
}
function Brand() {
    return <span className="flex items-center gap-2.5 text-white"><span className="text-[#e5bc78]"><Wing /></span><span className="text-[20px] font-semibold tracking-[.17em] whitespace-nowrap">SKYLINE <span className="text-[#e5bc78]">AIR</span></span></span>;
}
const air = [
    { code: 'LHR', city: 'London', name: 'Heathrow Airport' },
    { code: 'DXB', city: 'Dubai', name: 'Dubai International' },
    { code: 'CDG', city: 'Paris', name: 'Charles de Gaulle' },
    { code: 'IST', city: 'Istanbul', name: 'Istanbul Airport' },
    { code: 'JFK', city: 'New York', name: 'John F. Kennedy International' },
    { code: 'DOH', city: 'Doha', name: 'Hamad International' },
    { code: 'SIN', city: 'Singapore', name: 'Changi Airport' },
    { code: 'HND', city: 'Tokyo', name: 'Haneda Airport' },
];
const cities = [
    { code: 'DXB', country: 'UNITED ARAB EMIRATES', fare: 489 },
    { code: 'CDG', country: 'FRANCE', fare: 159 },
    { code: 'IST', country: 'TÜRKİYE', fare: 289 },
];
const classes = ['Economy', 'Business', 'First Class'];
const timeOptions = ['Any time', 'Morning', 'Afternoon', 'Evening'];
const airlines = ['Skyline Air', 'Skyline Connect'];
const extraRoutes = ['JFK', 'DOH', 'SIN', 'HND'].map((code, i) => ({ code, fare: [449, 529, 729, 829][i] }));
const routes = [...cities, ...extraRoutes];
const initialFlights = routes.flatMap(({ code, fare }, idx) => [['LHR', code], [code, 'LHR']].flatMap(([from, to], dir) => Array.from({ length: 3 }, (_, i) => ({
    id: `${i === 2 ? 'SC' : 'SK'}${210 + idx * 12 + dir * 3 + i}`, from, to, airline: airlines[i === 2 ? 1 : 0], time: ['09:15', '14:40', '21:10'][i], minutes: [420, 80, 235, 465, 405, 780, 840][idx] + i * 10, plane: ['Boeing 787-9', 'Airbus A350-900', 'Airbus A330-300'][i], price: fare + [0, 75, 130][i], blocked: [],
}))));
const nav = [['home', 'Home'], ['results', 'Book Flight'], ['bookings', 'My Bookings'], ['destinations', 'Destinations'], ['about', 'About Us'], ['contact', 'Contact']];
const seatIds = Array.from({ length: 10 }, (_, i) => 'ABCDEF'.split('').map(letter => `${i + 1}${letter}`));
const money = (n) => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(n);
const airport = (code) => air.find(a => a.code === code);
const day = (ahead = 0) => { const d = new Date(); d.setDate(d.getDate() + ahead); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };
const pretty = (value) => new Date(`${value}T12:00`).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
const duration = (m) => `${Math.floor(m / 60)}h ${m % 60}m`;
function arrival(f, date = day()) {
    const [h, m] = f.time.split(':').map(Number);
    const zones = { LHR: 'Europe/London', DXB: 'Asia/Dubai', CDG: 'Europe/Paris', IST: 'Europe/Istanbul', JFK: 'America/New_York', DOH: 'Asia/Qatar', SIN: 'Asia/Singapore', HND: 'Asia/Tokyo' };
    const offset = (zone) => { const label = new Intl.DateTimeFormat('en', { timeZone: zone, timeZoneName: 'longOffset' }).formatToParts(new Date(`${date}T12:00:00Z`)).find(p => p.type === 'timeZoneName')?.value ?? ''; const match = label.match(/([+-])(\d{2}):(\d{2})/); return match ? (match[1] === '-' ? -1 : 1) * (Number(match[2]) * 60 + Number(match[3])) : 0; };
    const total = h * 60 + m + f.minutes + offset(zones[f.to]) - offset(zones[f.from]), local = ((total % 1440) + 1440) % 1440;
    return `${String(Math.floor(local / 60)).padStart(2, '0')}:${String(local % 60).padStart(2, '0')}${total >= 1440 ? ' +1' : total < 0 ? ' −1' : ''}`;
}
const fare = (f, cabin) => Math.round(f.price * ([1, 2.35, 4.2][classes.indexOf(cabin)] ?? 1));
const seatKind = (s) => 'AF'.includes(s.slice(-1)) ? 'Window' : 'CD'.includes(s.slice(-1)) ? 'Aisle' : 'Middle';
const seatPrice = (s) => Number(s.slice(0, -1)) <= 2 ? 49 : seatKind(s) === 'Middle' ? 15 : 29;
const blankPassenger = () => ({ first: '', last: '', dob: '', passport: '', nationality: '', email: '', phone: '' });
const btn = 'inline-flex min-h-12 items-center justify-center gap-3 rounded-lg px-5 py-2.5 text-sm font-bold transition hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-55 disabled:hover:translate-y-0';
const goldBtn = btn + ' bg-[#dfb772] text-[#16243a] hover:bg-[#edca8d]';
const navyBtn = btn + ' bg-navy text-white hover:bg-[#243957]';
const outlineBtn = btn + ' border border-[#d7dde5] bg-white text-navy hover:bg-[#f3f5f8]';
const panel = 'rounded-2xl border border-[#e4e4e3] bg-white shadow-[0_5px_24px_#14223808]';
const inputClass = 'mt-2 min-h-12 w-full rounded-lg border border-[#d8dde4] bg-white px-3 text-sm text-navy';
const wrap = 'mx-auto w-full max-w-[1392px] px-5 sm:px-8 lg:px-14';
const eyebrow = 'text-sm font-bold uppercase tracking-[.21em] text-[#805920]';
function Photo({ src, alt, className }) {
    const [failed, setFailed] = useState(false);
    return failed ? <div role="img" aria-label={alt} className={`${className} grid place-items-center bg-[#24354c] text-[#e5bc78]`}><Wing size={90}/></div> : <img src={src} alt={alt} className={className} onError={() => setFailed(true)}/>;
}
function Field({ label, children }) {
    return <label className="block text-sm font-semibold text-navy">{label}{children}</label>;
}
function SearchField({ label, icon, children }) {
    return <label className="relative flex min-w-0 items-center gap-2 rounded-lg border border-[#e2e4e8] bg-[#fbfbfc] px-2.5 py-2.5 hover:border-[#b68b45]"><Icon name={icon} size={17} className={`shrink-0 text-[#805920] ${icon === 'calendar' ? 'hidden min-[400px]:block xl:hidden min-[1350px]:block' : ''}`}/><span className="min-w-0 flex-1"><span className="block text-sm font-medium text-[#4c5869]">{label}</span>{children}</span></label>;
}
function Heading({ tag, title, description }) {
    return <div><p className={eyebrow}>{tag}</p><h1 className="mt-2 font-display text-4xl font-medium leading-tight text-navy sm:text-5xl">{title}</h1>{description && <p className="mt-3 max-w-2xl leading-relaxed text-slate-600">{description}</p>}</div>;
}
export default function App() {
    const [page, setPage] = useState('home');
    const [menu, setMenu] = useState(false);
    const [search, setSearch] = useState({ from: 'LHR', to: 'DXB', depart: day(14), back: day(21), round: true, count: 1, cabin: 'Economy' });
    const [error, setError] = useState('');
    const [filters, setFilters] = useState({ price: 'Any price', time: 'Any time', airline: 'All airlines' });
    const [flights, setFlights] = useState(initialFlights);
    const [legs, setLegs] = useState([]);
    const [seatLeg, setSeatLeg] = useState(0);
    const [people, setPeople] = useState([]);
    const [bookings, setBookings] = useState([]);
    const [active, setActive] = useState(null);
    const [confirming, setConfirming] = useState(false);
    const [lookup, setLookup] = useState('');
    const [admin, setAdmin] = useState('Overview');
    const [editId, setEditId] = useState('');
    const [notice, setNotice] = useState('');
    const bookingForm = useRef(null);
    const main = useRef(null);
    const set = (patch) => { setSearch(s => ({ ...s, ...patch })); setError(''); };
    function go(next) {
        setPage(next);
        setMenu(false);
        setNotice('');
        window.scrollTo({ top: 0, behavior: 'instant' });
        requestAnimationFrame(() => main.current?.focus({ preventScroll: true }));
    }
    function book() {
        if (page !== 'home') {
            go('home');
            requestAnimationFrame(() => bookingForm.current?.scrollIntoView({ block: 'center' }));
        }
        else
            bookingForm.current?.scrollIntoView({ block: 'center' });
        requestAnimationFrame(() => bookingForm.current?.querySelector('select')?.focus({ preventScroll: true }));
    }
    function searchFlights(e) {
        e.preventDefault();
        if (search.from === search.to) {
            setError('Choose a different destination airport.');
            return;
        }
        if (search.depart < day() || (search.round && search.back < search.depart)) {
            setError('Check that your travel dates are in the correct order.');
            return;
        }
        setLegs([]);
        setFilters({ price: 'Any price', time: 'Any time', airline: 'All airlines' });
        go('results');
    }
    function useDestination(code) {
        set({ from: 'LHR', to: code });
        book();
    }
    const blockedStatus = (f, date, seat) => {
        const row = Number(seat.slice(0, -1)), col = 'ABCDEF'.indexOf(seat.slice(-1));
        if (f.blocked.includes(seat) || (row === 10 && (col === 0 || col === 5)))
            return 'Unavailable';
        if ((row * 7 + col * 3 + Number(f.id.slice(-1))) % 7 === 0 || (row * 11 + col * 7 + Number(f.id.slice(-1))) % 17 === 0 || bookings.some(b => b.legs.some(l => l.flight.id === f.id && l.date === date && l.seats.includes(seat))))
            return 'Occupied';
        return 'Available';
    };
    const available = (f, date) => seatIds.flat().filter(s => blockedStatus(f, date, s) === 'Available').length;
    const total = legs.reduce((sum, l) => sum + fare(l.flight, search.cabin) * search.count + l.seats.reduce((s, x) => s + seatPrice(x), 0), 0);
    const returning = search.round && legs.length === 1;
    const origin = returning ? search.to : search.from, dest = returning ? search.from : search.to, travelDate = returning ? search.back : search.depart;
    const matches = flights.filter(f => f.from === origin && f.to === dest);
    const results = matches.filter(f => {
        const hour = Number(f.time.slice(0, 2));
        return (filters.price === 'Any price' || fare(f, search.cabin) <= Number(filters.price)) && (filters.airline === 'All airlines' || f.airline === filters.airline) && (filters.time === 'Any time' || (hour < 12 ? 'Morning' : hour < 18 ? 'Afternoon' : 'Evening') === filters.time);
    }).sort((a, b) => a.price - b.price);
    function choose(f) {
        setLegs(l => [...l, { flight: f, date: travelDate, seats: [] }]);
        if (!search.round || returning) {
            setSeatLeg(0);
            go('seats');
        }
        else {
            setFilters({ price: 'Any price', time: 'Any time', airline: 'All airlines' });
            go('results');
        }
    }
    function confirm(e) {
        e.preventDefault();
        if (confirming)
            return;
        const b = { ref: `SK${Date.now().toString(36).slice(-6).toUpperCase()}`, legs, people, cabin: search.cabin, total };
        setConfirming(true);
        window.setTimeout(() => { setBookings(list => [b, ...list]); setActive(b); setConfirming(false); go('ticket'); }, 420);
    }
    function toggleSeat(s) {
        setLegs(l => l.map((leg, i) => i !== seatLeg ? leg : { ...leg, seats: leg.seats.includes(s) ? leg.seats.filter(x => x !== s) : leg.seats.length < search.count ? [...leg.seats, s] : leg.seats }));
    }
    const leg = legs[seatLeg];
    const slots = legs.every(l => l.seats.length === search.count);
    const shownBookings = bookings.filter(b => b.ref.toLowerCase().includes(lookup.trim().toLowerCase()) || b.people.some(p => p.last.toLowerCase().includes(lookup.trim().toLowerCase())));
    function destinationCards() {
        return <div className="grid gap-5 sm:grid-cols-3">{cities.map(({ code, country, fare: price }, i) => <button key={code} onClick={() => useDestination(code)} className="group relative isolate h-[302px] overflow-hidden rounded-2xl bg-navy text-left text-white"><Photo src={`/skyline-city-${i}.webp`} alt={`${airport(code).city} skyline`} className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-105"/><span className="absolute inset-0 bg-gradient-to-t from-[#071120] via-[#071120]/25 to-transparent"/><span className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-2 p-5 sm:p-6"><span><span className="block text-xs font-bold tracking-[.16em] text-[#f3d69d]">{country}</span><span className="mt-1 block font-display text-4xl">{airport(code).city}</span><span className="mt-1 block text-sm">From {money(price)}</span></span><span className="grid size-11 shrink-0 place-items-center rounded-full border border-white/65 bg-[#0c182b]/75 group-hover:bg-[#9b692d]"><Icon name="arrow" size={18}/></span></span></button>)}</div>;
    }
    function ticketSummary(b) {
        return <div className={`${panel} overflow-hidden`}><div className="flex flex-wrap items-center justify-between gap-3 bg-navy px-6 py-4 text-white"><Brand /><span className="rounded-md border border-[#ddb777] px-3 py-2 text-sm font-semibold text-[#f0cb8c]">{b.ref}</span></div><div className="space-y-5 p-5 sm:p-7">{b.legs.map(l => <div className="border-b border-dashed border-slate-300 pb-5" key={l.flight.id}><div className="flex flex-wrap items-center gap-4 font-display text-3xl text-navy"><span>{l.flight.from}</span><Icon name="arrow"/><span>{l.flight.to}</span></div><p className="mt-2 text-sm text-slate-600">{airport(l.flight.from).name} → {airport(l.flight.to).name}</p><p className="mt-2 text-sm font-semibold">{l.flight.id} · {pretty(l.date)} · {l.flight.time} → {arrival(l.flight)} · {b.cabin}</p></div>)}<div className="flex flex-wrap items-center justify-between gap-5"><div>{b.people.map((p, i) => <div className="mb-3" key={i}><p className="font-bold text-navy">{p.first} {p.last}</p><p className="text-sm text-slate-600">{p.nationality} · {p.email} · Seats {b.legs.map(l => l.seats[i]).join(' / ')}</p></div>)}<p className="text-sm font-bold text-navy">Total {money(b.total)}</p></div><div className="text-center"><svg role="img" aria-label="Decorative QR placeholder, not scannable" viewBox="0 0 23 23" className="mx-auto size-20 border border-slate-200 p-1 text-navy" fill="currentColor">{[0, 1, 2].map((v) => <rect key={v} x={v === 1 ? 15 : 1} y={v === 2 ? 15 : 1} width="6" height="6" fill="none" stroke="currentColor" strokeWidth="2"/>)}{Array.from({ length: 22 }, (_, i) => <rect key={i} x={(i * 7) % 12 + 8} y={(i * 13) % 13 + 8 + (i % 3)} width="2" height="2"/>)}</svg><p className="mt-1 text-sm text-slate-600">Demo QR</p></div></div></div></div>;
    }
    return <div className="min-h-screen bg-paper text-navy">
    <header className="relative z-20 border-b border-white/10 bg-[#0a172a] text-white">
      <div className={`${wrap} flex min-h-[78px] items-center justify-between gap-5`}>
        <button type="button" onClick={() => go('home')} aria-label="Skyline Air home" className="min-h-11"><Brand /></button>
        <nav aria-label="Main navigation" className="hidden h-[78px] items-stretch gap-5 xl:gap-8 lg:flex">{nav.map(([id, label]) => <button type="button" key={id} aria-current={id === page ? 'page' : undefined} onClick={() => id === 'results' ? book() : go(id)} className={`relative whitespace-nowrap text-sm font-semibold transition hover:text-[#f0ca89] ${id === page ? 'text-[#f0ca89] after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 after:bg-[#dfb772]' : 'text-[#e9edf4]'}`}>{label}</button>)}</nav>
        <div className="flex items-center gap-3"><Controls /><button onClick={book} className="hidden min-h-11 items-center gap-2 rounded-lg border border-[#8d7049] px-4 text-sm font-semibold text-[#f0ca89] transition hover:bg-white/10 sm:flex">Book now <Icon name="arrow" size={16}/></button><button onClick={() => setMenu(!menu)} aria-label={menu ? 'Close navigation' : 'Open navigation'} aria-expanded={menu} aria-controls="mobile-nav" className="grid size-11 place-items-center rounded-lg border border-white/30 lg:hidden"><Icon name={menu ? 'close' : 'menu'}/></button></div>
      </div>
      {menu && <nav id="mobile-nav" aria-label="Mobile navigation" className={`${wrap} grid border-t border-white/20 pb-4 lg:hidden`}>{nav.map(([id, label]) => <button key={id} className="min-h-11 text-left hover:text-[#f0ca89]" aria-current={id === page ? 'page' : undefined} onClick={() => { setMenu(false); id === 'results' ? book() : go(id); }}>{label}</button>)}</nav>}
    </header>
    <main ref={main} tabIndex={-1} className="min-h-[65vh] outline-none">
      {page === 'home' && <>
        <section className="relative isolate min-h-[480px] overflow-hidden bg-[#0b182b] text-white sm:min-h-[552px]">
          <Photo src="/skyline-hero.webp" alt="Skyline Air jet flying above clouds at sunset" className="absolute inset-0 -z-20 h-full w-full object-cover object-[60%_52%]"/>
          <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#071323]/95 via-[#091729]/50 to-transparent sm:from-[#071323]/90 sm:via-[#091729]/24"/>
          <div className={`${wrap} pt-20 pb-28 sm:pt-[88px]`}>
            <p className="flex items-center gap-3 text-sm font-bold uppercase tracking-[.22em] text-[#f0ca89]"><span className="h-px w-8 bg-[#dfb772]"/> A better way to fly</p>
            <h1 className="mt-5 max-w-[690px] font-display text-[clamp(3.25rem,6.15vw,6.25rem)] leading-[.99] tracking-[-.045em]">The world,<br /><em className="font-normal text-[#f1ca87]">beautifully closer.</em></h1>
            <p className="mt-6 max-w-[415px] text-base leading-7 text-[#eef1f6] sm:text-lg">Thoughtful hospitality and extraordinary journeys, from the moment you take off.</p>
            <button onClick={() => go('destinations')} className="mt-5 inline-flex min-h-11 items-center gap-2 border-b border-[#c59b59] text-sm font-bold text-[#f0ca89] hover:text-white">Explore destinations <Icon name="arrow" size={17}/></button>
          </div>
        </section>
        <div className={`${wrap} relative z-10 -mt-[62px]`}>
          <form ref={bookingForm} onSubmit={searchFlights} className={`${panel} border-0 p-4 shadow-[0_14px_50px_#14223816] sm:px-7 sm:py-5`}>
            <div className="mb-3.5 flex flex-wrap items-center justify-between gap-x-5 gap-y-1">
              <div className="flex items-center gap-2.5"><span className="grid size-9 place-items-center rounded-lg bg-[#f5ebdb] text-[#805920]"><Icon name="plane" size={18}/></span><h2 className="text-lg font-bold">Book a flight</h2></div>
              <fieldset className="flex items-center gap-5"><legend className="sr-only">Trip type</legend>{[[true, 'Round trip'], [false, 'One way']].map(([value, label]) => <label key={String(label)} className="flex min-h-11 cursor-pointer items-center gap-2 text-sm font-semibold"><input className="size-4 accent-[#946326]" type="radio" name="trip" checked={search.round === value} onChange={() => set({ round: Boolean(value) })}/>{label}</label>)}</fieldset>
            </div>
            <div className="grid grid-cols-2 gap-2.5 md:grid-cols-3 xl:grid-cols-[minmax(0,1.14fr)_minmax(0,1.14fr)_minmax(0,1fr)_minmax(0,1fr)_minmax(0,.78fr)_minmax(0,.95fr)_auto]">
              <div className="relative min-w-0">
                <SearchField label="From" icon="plane"><select className="w-full truncate text-sm font-bold" value={search.from} onChange={e => set({ from: e.target.value })}>{air.map(a => <option key={a.code} value={a.code}>{a.city} ({a.code})</option>)}</select></SearchField>
                <button type="button" onClick={() => set({ from: search.to, to: search.from })} title="Swap airports" aria-label="Swap airports" className="absolute -right-6 -top-3 z-10 grid size-11 place-items-center rounded-full text-[#805920]"><span className="grid size-7 place-items-center rounded-full border border-[#e4d5bc] bg-white shadow-sm"><Icon name="swap" size={14}/></span></button>
              </div>
              <SearchField label="To" icon="pin"><select className="w-full truncate text-sm font-bold" value={search.to} onChange={e => set({ to: e.target.value })}>{air.map(a => <option key={a.code} value={a.code}>{a.city} ({a.code})</option>)}</select></SearchField>
              <SearchField label="Departure" icon="calendar"><input className="w-full min-w-0 text-sm font-bold" type="date" required min={day()} value={search.depart} onChange={e => set({ depart: e.target.value, back: e.target.value > search.back ? e.target.value : search.back })}/></SearchField>
              <SearchField label="Return" icon="calendar">{search.round ? <input className="w-full min-w-0 text-sm font-bold" type="date" required min={search.depart || day()} value={search.back} onChange={e => set({ back: e.target.value })}/> : <span className="block text-sm text-slate-600">Not required</span>}</SearchField>
              <SearchField label="Passengers" icon="user"><select value={search.count} onChange={e => set({ count: Number(e.target.value) })} className="w-full text-sm font-bold">{[1, 2, 3, 4, 5, 6].map(n => <option key={n} value={n}>{n} {n === 1 ? 'Adult' : 'Adults'}</option>)}</select></SearchField>
              <SearchField label="Cabin class" icon="seat"><select value={search.cabin} onChange={e => set({ cabin: e.target.value })} className="w-full min-w-0 text-sm font-bold">{classes.map(c => <option key={c}>{c}</option>)}</select></SearchField>
              <button className={`${goldBtn} col-span-2 md:col-span-3 xl:col-span-1 xl:px-4`}><Icon name="plane" size={17}/> Search flights</button>
            </div>
            {error && <p role="alert" className="mt-3 text-sm font-semibold text-red-700">{error}</p>}
          </form>
        </div>
        <section className={`${wrap} pt-15 pb-15`}>
          <div className="mb-7 flex flex-wrap items-end justify-between gap-4"><div><p className={eyebrow}>Discover your next journey</p><h2 className="mt-2 font-display text-4xl tracking-[-.025em] sm:text-5xl">Popular destinations</h2><p className="mt-2 text-base text-slate-600">Some places stay with you long after you return.</p></div><button onClick={() => go('destinations')} className={`${outlineBtn} bg-transparent`}>View all destinations <Icon name="arrow" size={18}/></button></div>
          {destinationCards()}
        </section>
        <section className="border-t border-[#ebe3d8] bg-[#f2ede4] py-12"><div className={`${wrap} grid gap-7 md:grid-cols-3`}>{[['sparkle', 'Thoughtful by nature', 'Considered comfort and warm hospitality, wherever you fly.'], ['globe', 'A world within reach', 'Explore iconic cities and find somewhere new to call your favorite.'], ['bag', 'Travel on your terms', 'Choose the cabin and seat that make the journey yours.']].map(([icon, t, d]) => <div className="flex gap-4" key={t}><span className="grid size-12 shrink-0 place-items-center rounded-full bg-white text-[#805920]"><Icon name={icon}/></span><div><h3 className="font-bold">{t}</h3><p className="mt-1 text-sm leading-6 text-slate-600">{d}</p></div></div>)}</div></section>
      </>}

      {page !== 'home' && <div key={page} className={`${wrap} animate-enter py-9 sm:py-14`}>
        {page === 'destinations' && <><Heading tag="The Skyline network" title="Explore destinations" description="From historic streets to glittering skylines, find your next extraordinary journey."/><div className="mt-8">{destinationCards()}</div><div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">{extraRoutes.map(r => <button key={r.code} onClick={() => useDestination(r.code)} className={`${panel} flex min-h-16 items-center justify-between gap-3 px-4 text-left hover:border-[#a97937]`}><span><strong>{airport(r.code).city}</strong><span className="block text-sm text-slate-600">From {money(r.fare)}</span></span><Icon name="arrow"/></button>)}</div></>}
        {page === 'results' && <>
          <button onClick={returning ? () => { setLegs([]); setFilters({ price: 'Any price', time: 'Any time', airline: 'All airlines' }); } : book} className="mb-4 inline-flex min-h-11 items-center gap-2 text-sm font-bold text-[#805920]"><Icon name="back" size={17}/>{returning ? 'Change outbound flight' : 'Edit search'}</button>
          <Heading tag={returning ? 'Return flight · Step 1 of 3' : 'Flight selection · Step 1 of 3'} title={`${airport(origin).city} to ${airport(dest).city}`} description={`${pretty(travelDate)}  ·  ${search.count} ${search.count === 1 ? 'traveler' : 'travelers'}  ·  ${search.round ? 'Round trip' : 'One way'}`}/>
          {returning && <p className="mt-3 text-sm font-semibold">Outbound selected: {legs[0].flight.id} at {legs[0].flight.time}</p>}
          <div className={`${panel} my-7 grid gap-3 p-4 sm:grid-cols-2 lg:grid-cols-4`}>
            <Field label="Maximum price"><select className={inputClass} value={filters.price} onChange={e => setFilters({ ...filters, price: e.target.value })}>{['Any price', '250', '500', '750', '1500', '3000'].map(v => <option key={v} value={v}>{v === 'Any price' ? v : money(Number(v))}</option>)}</select></Field>
            <Field label="Departure time"><select className={inputClass} value={filters.time} onChange={e => setFilters({ ...filters, time: e.target.value })}>{timeOptions.map(v => <option key={v}>{v}</option>)}</select></Field>
            <Field label="Airline"><select className={inputClass} value={filters.airline} onChange={e => setFilters({ ...filters, airline: e.target.value })}>{['All airlines', ...airlines].map(v => <option key={v}>{v}</option>)}</select></Field>
            <Field label="Cabin class"><select className={inputClass} value={search.cabin} onChange={e => set({ cabin: e.target.value })}>{classes.map(v => <option key={v}>{v}</option>)}</select></Field>
          </div>
          <p className="mb-3 text-sm font-semibold text-slate-600" aria-live="polite">{results.length} {results.length === 1 ? 'flight' : 'flights'} found · Price per traveler</p>
          <div className="grid gap-4">{results.map(f => <article key={f.id} className={`${panel} grid items-center gap-5 p-5 lg:grid-cols-[1fr_2fr_1fr]`}>
            <div className="flex items-center gap-3"><span className="grid size-12 shrink-0 place-items-center rounded-xl bg-navy text-[#e5bc78]"><Wing size={32}/></span><div><h2 className="font-bold">{f.airline}</h2><p className="text-sm text-slate-600">{f.id} · {f.plane}</p></div></div>
            <div className="grid grid-cols-[1fr_auto_1fr] items-start gap-2 sm:gap-5"><div><p className="text-2xl font-bold">{f.time}</p><p className="text-sm font-bold">{f.from}</p><p className="text-sm text-slate-600">{airport(f.from).name}</p></div><div className="pt-1 text-center text-sm text-slate-600">{duration(f.minutes)}<div className="my-1.5 flex items-center justify-center gap-1 text-[#805920]"><span className="h-px w-3 bg-current sm:w-9"/><Icon name="plane" size={16}/><span className="h-px w-3 bg-current sm:w-9"/></div>Nonstop</div><div className="text-right"><p className="text-2xl font-bold">{arrival(f, travelDate)}</p><p className="text-sm font-bold">{f.to}</p><p className="text-sm text-slate-600">{airport(f.to).name}</p></div></div>
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-4 lg:flex-col lg:items-end lg:border-0 lg:pt-0"><div className="lg:text-right"><p className="text-2xl font-bold">{money(fare(f, search.cabin))}</p><p className="text-sm text-slate-600">{available(f, travelDate)} seats available</p></div><button disabled={available(f, travelDate) < search.count} onClick={() => choose(f)} className={goldBtn}>Select flight <Icon name="arrow" size={16}/></button></div>
          </article>)}
          {!results.length && <div className={`${panel} p-7`}><h2 className="text-xl font-bold">{matches.length ? 'No flights match these filters' : 'This route is not in the demo schedule'}</h2><p className="mt-2 text-slate-600">{matches.length ? 'Try widening your price or departure time filters.' : 'Try a flight to or from London Heathrow, our sample hub.'}</p><button className={`${outlineBtn} mt-4`} onClick={matches.length ? () => setFilters({ price: 'Any price', time: 'Any time', airline: 'All airlines' }) : book}>{matches.length ? 'Reset filters' : 'Change route'}</button></div>}</div>
        </>}
        {page === 'seats' && leg && <>
          <button className="mb-4 min-h-11 text-sm font-bold text-[#805920]" onClick={() => { setLegs([]); go('results'); }}>← Change flights</button>
          <Heading tag="Seat selection · Step 2 of 3" title="Make yourself comfortable" description="Choose one seat per traveler on every flight. Seat fees are shown below."/>
          {legs.length > 1 && <div className="mt-5 flex flex-wrap gap-2" aria-label="Flight legs">{legs.map((l, i) => <button key={l.flight.id} onClick={() => setSeatLeg(i)} aria-pressed={seatLeg === i} className={seatLeg === i ? navyBtn : outlineBtn}>{i ? 'Return' : 'Outbound'} · {l.flight.from}–{l.flight.to} ({l.seats.length}/{search.count})</button>)}</div>}
          <div className="mt-6 grid items-start gap-5 lg:grid-cols-[minmax(0,1fr)_350px]"><div className={`${panel} p-3 sm:p-6`}><div className="mb-5 flex flex-wrap justify-between gap-2"><h2 className="font-bold">{leg.flight.plane} · {leg.flight.id}</h2><p className="text-sm text-slate-600">{available(leg.flight, leg.date)} seats available</p></div>
            <div className="mb-5 flex flex-wrap gap-2 text-sm">{[['Available', 'bg-[#d8f2e5] text-[#145239]'], ['Occupied', 'bg-[#fbe0e2] text-[#8d2833]'], ['Selected', 'bg-[#1e54af] text-white'], ['Unavailable', 'bg-[#e5e7eb] text-[#495363]']].map(([label, style]) => <span key={label} className={`rounded px-2.5 py-1 ${style}`}>{label}</span>)}</div>
            <div className="mx-auto w-fit max-w-full rounded-t-[42%_95px] rounded-b-[42%_70px] border-2 border-slate-300 bg-[#f1f4f9] px-2 pt-10 pb-10 sm:px-5"><p className="mb-4 text-center text-sm font-bold tracking-widest text-slate-600">FLIGHT DECK</p><div className="grid grid-cols-[repeat(3,minmax(0,1fr))_auto_repeat(3,minmax(0,1fr))] items-center gap-0.5 sm:gap-1">{['A', 'B', 'C', '', 'D', 'E', 'F'].map((x, i) => <span key={i} className="text-center text-sm font-bold text-slate-600">{x}</span>)}{seatIds.flatMap((row, i) => [...row.slice(0, 3), 'row', ...row.slice(3)].map((s, j) => {
                    if (s === 'row')
                        return <span key={`r${i}`} className="w-4 text-center text-sm font-semibold text-slate-600 sm:w-7">{i + 1}</span>;
                    const status = leg.seats.includes(s) ? 'Selected' : blockedStatus(leg.flight, leg.date, s);
                    const color = { Available: 'bg-[#d8f2e5] text-[#145239] border-[#8ab9a4] hover:bg-[#bce5d1]', Occupied: 'bg-[#fbe0e2] text-[#8d2833] border-[#e8b7bb]', Unavailable: 'bg-[#e5e7eb] text-[#495363] border-[#c4c9cf]', Selected: 'bg-[#1e54af] text-white border-[#163b7d]' }[status];
                    return <button type="button" key={`${s}${j}`} disabled={status === 'Occupied' || status === 'Unavailable' || (status === 'Available' && leg.seats.length >= search.count)} aria-pressed={status === 'Selected'} aria-label={`${s}, ${seatKind(s)}, ${status}, ${money(seatPrice(s))}`} onClick={() => toggleSeat(s)} className={`flex min-h-11 min-w-0 flex-col items-center justify-center rounded-t-lg rounded-b-md border px-0.5 text-xs font-bold sm:min-w-12 sm:text-sm ${color}`}><span>{s}</span>{(status === 'Available' || status === 'Selected') && <span>{money(seatPrice(s))}</span>}</button>;
                }))}</div><p className="mt-4 text-center text-sm font-semibold text-slate-600">A/F window · B/E middle · C/D aisle</p></div>
          </div><aside className={`${panel} p-5`}><h2 className="font-display text-3xl">Your seats</h2><p className="mt-2 text-sm text-slate-600" aria-live="polite">{leg.seats.length} of {search.count} selected on this flight</p>{legs.map(l => <div key={l.flight.id} className="mt-4 border-t border-slate-200 pt-3"><p className="text-sm font-bold">{l.flight.from} → {l.flight.to}</p><p className="mt-1 text-sm text-slate-600">{l.seats.length ? l.seats.map(s => `${s} ${seatKind(s)} (${money(seatPrice(s))})`).join(' · ') : 'No seats selected'}</p></div>)}<div className="mt-5 flex justify-between border-t border-slate-200 pt-4 font-bold"><span>Trip total</span><span>{money(total)}</span></div><button className={`${goldBtn} mt-4 w-full`} disabled={!slots} onClick={() => { setPeople(prev => Array.from({ length: search.count }, (_, i) => prev[i] ?? blankPassenger())); go('passengers'); }}>Passenger details <Icon name="arrow" size={16}/></button></aside></div>
        </>}
        {page === 'passengers' && <><button onClick={() => go('seats')} className="mb-4 min-h-11 text-sm font-bold text-[#805920]">← Back to seats</button><Heading tag="Passenger information · Step 3 of 3" title="Who’s traveling?" description="Enter sample details only. This demo does not issue real tickets or process payments."/>
          <form onSubmit={confirm} className="mt-6 grid gap-5">{people.map((p, i) => <fieldset className={`${panel} grid gap-4 p-5 sm:grid-cols-2 lg:grid-cols-3`} key={i}><legend className="rounded-md bg-navy px-3 py-1.5 text-sm font-bold text-white">Passenger {i + 1}</legend>{[
                        ['first', 'First name', 'text'], ['last', 'Last name', 'text'], ['dob', 'Date of birth', 'date'], ['passport', 'Passport number', 'text'], ['nationality', 'Nationality', 'text'], ['email', 'Email', 'email'], ['phone', 'Phone number', 'tel'],
                    ].map(([key, label, type]) => <Field key={key} label={label}><input required className={inputClass} type={type} value={p[key]} max={type === 'date' ? day() : undefined} pattern={key === 'passport' ? '[A-Za-z0-9]{5,20}' : key === 'phone' ? '[+0-9 ()\\-]{7,24}' : undefined} onChange={e => setPeople(list => list.map((x, j) => j === i ? { ...x, [key]: e.target.value } : x))}/></Field>)}</fieldset>)}<div className="flex flex-wrap items-center justify-between gap-4"><p className="font-bold">Trip total: {money(total)}</p><button className={goldBtn} disabled={confirming} aria-busy={confirming}>{confirming ? 'Creating your ticket…' : 'Confirm demo booking'} <Icon name={confirming ? 'ticket' : 'check'} size={17}/></button></div></form>
        </>}
        {page === 'ticket' && active && <><Heading tag="Booking confirmation" title="You’re ready for takeoff" description="Your demo itinerary is confirmed. Keep the booking reference handy to find it again during this session."/><div className="mt-7 max-w-3xl">{ticketSummary(active)}</div><div className="mt-5 flex flex-wrap gap-3"><button className={navyBtn} onClick={() => go('bookings')}>My bookings <Icon name="arrow" size={17}/></button><button className={outlineBtn} onClick={() => window.print()}>Print demo ticket</button></div></>}
        {page === 'bookings' && <><Heading tag="Manage your trip" title="My bookings" description="Find bookings created in this demo session by reference or passenger surname."/><div className="mt-6 max-w-md"><Field label="Booking reference or surname"><input className={inputClass} type="search" value={lookup} onChange={e => setLookup(e.target.value)} placeholder="e.g. SK123456"/></Field></div><div className="mt-6 grid gap-4">{shownBookings.map(b => <article key={b.ref} className={`${panel} flex flex-wrap items-center justify-between gap-4 p-5`}><div><p className="font-bold">{b.ref} · {b.legs[0].flight.from} → {b.legs[0].flight.to}</p><p className="mt-1 text-sm text-slate-600">{pretty(b.legs[0].date)} · {b.people.length} {b.people.length === 1 ? 'traveler' : 'travelers'}</p></div><button className={outlineBtn} onClick={() => { setActive(b); go('ticket'); }}>View ticket <Icon name="arrow" size={16}/></button></article>)}{!shownBookings.length && <div className={`${panel} p-6`}><p>{bookings.length ? 'No bookings match your search.' : 'No bookings yet. Your demo itinerary will appear here after you book.'}</p><button onClick={book} className={`${goldBtn} mt-4`}>Find flights</button></div>}</div></>}
        {page === 'about' && <><Heading tag="Our story" title="A better way to fly" description="Skyline Air is a concept for a premium international airline, with thoughtful hospitality at the heart of every journey."/><div className={`${panel} mt-7 grid overflow-hidden lg:grid-cols-2`}><Photo src="/skyline-hero.webp" alt="Skyline Air aircraft above the clouds" className="h-full min-h-56 w-full object-cover"/><div className="p-7 sm:p-10"><h2 className="font-display text-4xl">The journey matters</h2><p className="mt-4 leading-7 text-slate-600">From finding the right flight to choosing your favorite window seat, Skyline Air is designed to make every step of the journey feel considered.</p><button className={`${goldBtn} mt-5`} onClick={() => go('destinations')}>Explore the network <Icon name="arrow" size={16}/></button></div></div></>}
        {page === 'contact' && <><Heading tag="Skyline Air support" title="How can we help?" description="Find your booking or explore answers to common questions about this airline demo."/><div className={`${panel} mt-7 max-w-2xl p-5`}><button className={navyBtn} onClick={() => go('bookings')}>Find my booking <Icon name="arrow" size={17}/></button>{[['Can I book a real flight?', 'No. Skyline Air is an airline booking demo. It does not accept payments or issue travel documents.'], ['Where is my itinerary?', 'Open My Bookings to view tickets you created during the current session.'], ['What baggage is included?', 'The demo does not offer a paid baggage allowance or store baggage selections.']].map(([q, a]) => <details key={q} className="mt-3 border-t border-slate-200"><summary className="flex min-h-11 cursor-pointer items-center justify-between gap-3 font-semibold">{q}<Icon name="chevron" size={17}/></summary><p className="pb-3 text-sm leading-6 text-slate-600">{a}</p></details>)}</div></>}
        {page === 'admin' && <>
          <Heading tag="Operations · session-only demo" title="Skyline Admin" description="Manage the sample schedule and this session’s bookings. Changes reset when the page reloads."/>
          <div className="mt-7 grid items-start gap-5 lg:grid-cols-[220px_minmax(0,1fr)]"><aside className="rounded-2xl bg-navy p-3 text-white"><nav aria-label="Admin navigation" className="grid grid-cols-2 gap-1 sm:grid-cols-3 lg:grid-cols-1">{[['Overview', 'chart'], ['Flights', 'plane'], ['Airplanes', 'flight'], ['Seat availability', 'seat'], ['Ticket prices', 'ticket'], ['Customers', 'user'], ['Bookings', 'bag']].map(([tab, icon]) => <button key={tab} onClick={() => { setAdmin(tab); setEditId(''); setNotice(''); }} aria-current={tab === admin ? 'page' : undefined} className={`flex min-h-11 items-center gap-2 rounded-lg px-3 text-left text-sm font-bold ${tab === admin ? 'bg-[#dfb772] text-navy' : 'hover:bg-white/10'}`}><Icon name={icon} size={17}/>{tab}</button>)}</nav></aside>
            <section className={`${panel} min-w-0 p-4 sm:p-6`}><h2 className="font-display text-3xl">{admin}</h2>{notice && <p role="status" className="mt-3 rounded-lg bg-emerald-100 p-3 text-sm font-semibold text-emerald-900">{notice}</p>}
              {admin === 'Overview' && <><div className="mt-5 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">{[['Total flights', flights.length], ['Total bookings', bookings.length], ['Total passengers', bookings.reduce((s, b) => s + b.people.length, 0)], ['Demo revenue', money(bookings.reduce((s, b) => s + b.total, 0))]].map(([label, value]) => <div key={label} className="rounded-xl border border-slate-200 bg-[#f8f8fa] p-4"><p className="text-sm text-slate-600">{label}</p><p className="mt-2 text-2xl font-bold">{value}</p></div>)}</div><div className="mt-6 rounded-xl border border-slate-200 p-4"><h3 className="font-bold">Revenue by cabin</h3>{classes.map(c => { const sum = bookings.filter(b => b.cabin === c).reduce((s, b) => s + b.total, 0), max = bookings.reduce((s, b) => s + b.total, 0); return <div className="mt-4" key={c}><div className="mb-2 flex justify-between gap-3 text-sm"><span>{c}</span><strong>{money(sum)}</strong></div><div className="h-2 rounded-full bg-slate-100"><div style={{ width: `${max ? sum / max * 100 : 0}%` }} className="h-2 rounded-full bg-[#a77132]"/></div></div>; })}</div></>}
              {['Flights', 'Airplanes', 'Seat availability', 'Ticket prices'].includes(admin) && <div className="mt-5">
                <Field label="Choose a flight"><select className={inputClass} value={editId} onChange={e => { setEditId(e.target.value); setNotice(''); }}><option value="">Select from the schedule</option>{flights.map(f => <option key={f.id} value={f.id}>{f.id} · {f.from} → {f.to} · {f.time}</option>)}</select></Field>
                {flights.filter(f => f.id === editId).map(f => <div key={`${admin}${f.id}`} className="mt-4 rounded-xl border border-slate-200 p-4">
                  {admin === 'Seat availability' ? <><p className="text-sm text-slate-600">Select seats to block or reopen them for future bookings on this flight. Existing tickets are unchanged.</p><div className="mt-3 grid grid-cols-4 gap-1 sm:grid-cols-6">{seatIds.flat().map(s => <button key={s} aria-pressed={f.blocked.includes(s)} className={f.blocked.includes(s) ? navyBtn : outlineBtn} onClick={() => { setFlights(list => list.map(x => x.id !== f.id ? x : { ...x, blocked: x.blocked.includes(s) ? x.blocked.filter(v => v !== s) : [...x.blocked, s] })); setNotice(`Seat ${s} ${f.blocked.includes(s) ? 'reopened' : 'blocked'}.`); }}>{s}</button>)}</div></> : <form onSubmit={e => { e.preventDefault(); const data = new FormData(e.currentTarget); setFlights(list => list.map(x => x.id !== f.id ? x : { ...x, time: String(data.get('time') || x.time), minutes: Number(data.get('minutes') || x.minutes), plane: String(data.get('plane') || x.plane), price: Number(data.get('price') || x.price) })); setNotice(`${f.id} updated.`); }} className="grid gap-4">
                    {admin === 'Flights' && <div className="grid gap-4 sm:grid-cols-2"><Field label="Departure time"><input name="time" className={inputClass} type="time" required defaultValue={f.time}/></Field><Field label="Duration in minutes"><input name="minutes" className={inputClass} type="number" min="20" max="1440" required defaultValue={f.minutes}/></Field></div>}
                    {admin === 'Airplanes' && <Field label="Assigned aircraft model"><select name="plane" className={inputClass} defaultValue={f.plane}>{['Boeing 787-9', 'Airbus A350-900', 'Airbus A330-300', 'Boeing 777-300ER'].map(v => <option key={v}>{v}</option>)}</select></Field>}
                    {admin === 'Ticket prices' && <Field label="Economy base fare (USD)"><input name="price" className={inputClass} type="number" min="1" max="50000" required defaultValue={f.price}/></Field>}
                    <button className={`${goldBtn} justify-self-start`}>Save changes</button>
                  </form>}
                </div>)}
              </div>}
              {admin === 'Customers' && <div className="mt-4 grid gap-3">{bookings.flatMap(b => b.people.map((p, i) => <form key={`${b.ref}${i}`} className="rounded-xl border border-slate-200 p-4" onSubmit={e => { e.preventDefault(); const d = new FormData(e.currentTarget); setBookings(list => list.map(x => x.ref !== b.ref ? x : { ...x, people: x.people.map((y, j) => j !== i ? y : { ...y, email: String(d.get('email')), phone: String(d.get('phone')) }) })); setNotice('Customer contact updated.'); }}><p className="font-bold">{p.first} {p.last} · {b.ref}</p><div className="mt-3 grid gap-3 sm:grid-cols-2"><Field label="Email"><input className={inputClass} name="email" type="email" defaultValue={p.email} required/></Field><Field label="Phone"><input className={inputClass} name="phone" type="tel" defaultValue={p.phone} required/></Field></div><button className={`${outlineBtn} mt-3`}>Update contact</button></form>))}{!bookings.length && <p className="text-slate-600">Complete a demo booking to populate customers.</p>}</div>}
              {admin === 'Bookings' && <div className="mt-4 grid gap-3">{bookings.map(b => <article key={b.ref} className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 p-4"><div><p className="font-bold">{b.ref}</p><p className="text-sm text-slate-600">{b.people[0].last} · {money(b.total)}</p></div><div className="flex flex-wrap gap-2"><button className={outlineBtn} onClick={() => { setActive(b); go('ticket'); }}>View ticket</button><button className={`${outlineBtn} text-red-800`} onClick={() => { if (window.confirm(`Cancel booking ${b.ref}? Its seats will be released.`)) {
                setBookings(list => list.filter(x => x.ref !== b.ref));
                setNotice(`Booking ${b.ref} canceled.`);
            } }}>Cancel booking</button></div></article>)}{!bookings.length && <p className="text-slate-600">There are no bookings in this session.</p>}</div>}
            </section></div>
        </>}
      </div>}
    </main>
    <footer className="bg-[#0a172a] text-white print:hidden"><div className={`${wrap} flex flex-wrap items-center justify-between gap-x-7 gap-y-3 py-7`}><button className="min-h-11" onClick={() => go('home')} aria-label="Skyline Air home"><Brand /></button><p className="text-sm text-[#d1dbe9]">© {new Date().getFullYear()} Skyline Air · Session-only booking demo</p><button onClick={() => go('admin')} className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-[#f0ca89]">Admin dashboard <Icon name="arrow" size={16}/></button></div></footer>
  </div>;
}
