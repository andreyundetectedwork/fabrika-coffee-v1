// Structured Menu Data directly embedded for flawless rendering and filtering
const menuData = [
    { name: 'Espresso 9gr', description: 'HOUSE BLEND (100% arabika)', price: '1.40€', category: 'кофе' },
    { name: 'Dupli espresso 18gr', description: 'HOUSE BLEND (100% arabika)', price: '2.50€', category: 'кофе' },
    { name: 'Amerikano 140ml', description: '(dupli espreso)', price: '2.50€', category: 'кофе' },
    { name: 'Machiatto 70ml', description: null, price: '1.60€', category: 'кофе' },
    { name: 'Cortado 100ml', description: null, price: '1.80€', category: 'кофе' },
    { name: 'Cappuccino 140ml', description: null, price: '2.30€', category: 'кофе' },
    { name: 'Latte 220ml', description: null, price: '2.40€', category: 'кофе' },
    { name: 'Flat white 140ml', description: null, price: '3.50€', category: 'кофе' },
    { name: 'Espresso 10gr', description: 'SINGLE ORIGIN (Colombia/Kenya)', price: '2.00€', category: 'кофе' },
    { name: 'Dupli espresso 21gr', description: 'SINGLE ORIGIN (Colombia/Kenya)', price: '3.00€', category: 'кофе' },
    { name: 'Macchiato 80ml', description: 'SINGLE ORIGIN (Colombia/Kenya)', price: '2.20€', category: 'кофе' },
    { name: 'Cortado 100ml', description: 'SINGLE ORIGIN (Colombia/Kenya)', price: '2.40€', category: 'кофе' },
    { name: 'Cappuccino 140ml', description: 'SINGLE ORIGIN (Colombia/Kenya)', price: '2.60€', category: 'кофе' },
    { name: 'Latte 22ml', description: 'SINGLE ORIGIN (Colombia/Kenya)', price: '2.80€', category: 'кофе' },
    { name: 'Flat White 140ml', description: 'SINGLE ORIGIN (Colombia/Kenya)', price: '4.00€', category: 'кофе' },
    { name: 'Latte vanilla 220ml', description: null, price: '3.00€', category: 'кофе со вкусами' },
    { name: 'Salted caramel latte 220ml', description: null, price: '3.00€', category: 'кофе со вкусами' },
    { name: 'Pumpkin spiced latte 220ml', description: null, price: '3.00€', category: 'кофе со вкусами' },
    { name: 'Matcha latte 220ml', description: null, price: '3.60€', category: 'кофе со вкусами' },
    { name: 'Iced latte vanilla 350ml', description: null, price: '3.30€', category: 'кофе со вкусами' },
    { name: 'Iced caramel latte 350ml', description: null, price: '3.30€', category: 'кофе со вкусами' },
    { name: 'Iced matcha latte 350ml', description: null, price: '3.30€', category: 'кофе со вкусами' },
    { name: 'Espresso tonic 350ml', description: '(double espresso)', price: '4.50€', category: 'кофе со вкусами' },
    { name: 'Iced Latte 350ml', description: null, price: '2.80€', category: 'кофе со вкусами' },
    { name: 'Iced americano 300ml', description: null, price: '2.60€', category: 'кофе со вкусами' },
    { name: 'Bumble 350ml', description: 'Cijeđena narandža, espresso, sirup od lavande', price: '4.50€', category: 'кофе со вкусами' },
    { name: 'Cold brew 220ml', description: null, price: '3.80€', category: 'кофе фильтр' },
    { name: 'Hario V60 300ml', description: '(ask for the beans)', price: '5.00€', category: 'кофе фильтр' },
    { name: 'Cold brew + tonic 350ml', description: null, price: '6.00€', category: 'кофе фильтр' },
    { name: 'NITRO COLD BREW 220mlml', description: null, price: '4.50€', category: 'кофе фильтр' },
    { name: 'Zeleni čaj sa jasminom 280ml', description: null, price: '2.80€', category: 'чай' },
    { name: 'Aloe vera 280ml', description: null, price: '2.80€', category: 'чай' },
    { name: 'Brusnica i borovnica 280ml', description: null, price: '2.80€', category: 'чай' },
    { name: 'Mango 280ml', description: null, price: '2.80€', category: 'чай' },
    { name: 'Kamilica 250ml', description: null, price: '2.80€', category: 'чай' },
    { name: 'Limun i đumbir 280ml', description: null, price: '2.80€', category: 'чай' },
    { name: 'Earl Gray Bergamot 280ml', description: null, price: '2.80€', category: 'чай' },
    { name: 'Limunada 350ml', description: 'CIJEĐENI SOKOVI', price: '2.20€', category: 'безалкогольные напитки' },
    { name: 'Cijeđena narandža 200ml', description: 'CIJEĐENI SOKOVI', price: '2.80€', category: 'безалкогольные напитки' },
    { name: 'Narandza/Limun/Djumbir 200ml', description: 'CIJEĐENI SOKOVI', price: '3.40€', category: 'безалкогольные напитки' },
    { name: 'Grejpfrut/Narandza 200ml', description: 'CIJEĐENI SOKOVI', price: '3.40€', category: 'безалкогольные напитки' },
    { name: 'Cvekla/Sargarepa/Jabuka', description: 'CIJEĐENI SOKOVI', price: '3.40€', category: 'безалкогольные напитки' },
    { name: 'Celer, limeta, jabuka 200ml', description: 'CIJEĐENI SOKOVI', price: '3.40€', category: 'безалкогольные напитки' },
    { name: 'Ledeni čaj malina 350ml', description: 'LEDENI ČAJ', price: '2.80€', category: 'безалкогольные напитки' },
    { name: 'Ledeni čaj lavanda & soda 350ml', description: 'LEDENI ČAJ', price: '3.20€', category: 'безалкогольные напитки' },
    { name: 'Ledeni čaj Jagoda & Soda 350ml', description: 'jagoda puree, soda voda, supasawa', price: '3.20€', category: 'безалкогольные напитки' },
    { name: 'Ledeni čaj Mango & Soya 350ml', description: 'mango puree, sojino mlijeko, supasawa', price: '3.20€', category: 'безалкогольные напитки' },
    { name: 'Kisela voda 0.25l', description: 'VODE', price: '1.60€', category: 'безалкогольные напитки' },
    { name: 'Suza 0.25l', description: 'VODE', price: '1.60€', category: 'безалкогольные напитки' },
    { name: 'Crna čokolada 250ml', description: 'TOPLA ČOKOLADA', price: '2.80€', category: 'безалкогольные напитки' },
    { name: 'Mamut Pilsner pivo 330ml', description: 'ALKOHOLNI NAPICI', price: '3.60€', category: 'алкоголь' },
    { name: 'Jelički Dukat Šljiva 40ml', description: 'ALKOHOLNI NAPICI', price: '4.50€', category: 'алкоголь' },
    { name: 'Prosseco 200ml', description: 'ALKOHOLNI NAPICI', price: '4.50€', category: 'алкоголь' },
    { name: 'Gin & Tonic 350ml', description: 'ALKOHOLNI NAPICI', price: '5.50€', category: 'алкоголь' },
    { name: 'Espresso Martini 200ml', description: 'rum, salted caramel syrup, espresso, kahlua', price: '7.50€', category: 'алкоголь' },
    { name: 'Mionetto Prosecco DOC Treviso Brut 0.15l', description: null, price: '3.80€', category: 'вино' },
    { name: 'Sojino mlijeko', description: null, price: '0.60€', category: 'добавки' },
    { name: 'Ovseno mlijeko', description: null, price: '0.60€', category: 'добавки' },
    { name: 'Bademovo mlijeko', description: null, price: '0.80€', category: 'добавки' },
    { name: 'Ekstra shot espresso 250gr', description: null, price: '1.00€', category: 'добавки' },
    { name: 'Sendvič pršuta 300gr', description: 'pršuta Marco Polo, dimljena mocarela, pesto sos, rukola, sirni namaz', price: '4.30€', category: 'еда' },
    { name: 'Sendvič mortadela 300gr', description: 'Mortadella Bologna sa pistaćima, krem sir, mocarela, pesto sos, svježi bosiljak, aceto balsamico', price: '4.30€', category: 'еда' },
    { name: 'Tiramisu 200gr', description: 'Kolači', price: '3.20€', category: 'еда' },
    { name: 'Toffee Caramel Cheesecake 150gr', description: 'Kolači', price: '3.20€', category: 'еда' },
    { name: 'Pistachio cheesecake 150gr', description: 'Kolači', price: '3.20€', category: 'еда' },
    { name: 'Strawberry cheesecake 150gr', description: 'Kolači', price: '3.20€', category: 'еда' },
    { name: 'Kroasan 65gr', description: 'Peciva', price: '1.50€', category: 'еда' },
    { name: 'Čokoladni kroasan 80gr', description: 'Peciva', price: '2.00€', category: 'еда' },
    { name: 'Vanila kroasan 80gr', description: 'Peciva', price: '2.60€', category: 'еда' },
    { name: 'Pistaći kroasan 120gr', description: 'Peciva', price: '3.30€', category: 'еда' },
    { name: 'Caprese kroasan 🥦 120gr', description: 'mocarela, pesto, cherry paradajz, svježi bosiljak', price: '3.40€', category: 'еда' },
    { name: 'Avokado-losos kroasan 🥦 120gr', description: 'avokado, dimljeni file lososa, krem sir, cherry paradajz, domaći sos, biber', price: '4.20€', category: 'еда' },
    { name: 'Chorizo kroasan 250gr', description: 'chorizo salama, svježa mocarela, zelena salata, sušeni paradajz, domaći namaz', price: '3.90€', category: 'еда' },
    { name: 'Ćuretina kroasan 250gr', description: 'dimljena ćuretina, svježa mocarela, jaje, domaći namaz', price: '3.80€', category: 'еда' },
    { name: 'Krofna 70gr', description: 'slana karamela / jagoda', price: '2.00€', category: 'еда' },
    { name: 'Domaća krofna PISTAĆI 200gr', description: null, price: '2.60€', category: 'еда' },
    { name: 'Domaća krofna ČOKOLADA 200gr', description: 'Crna čokolada', price: '2.60€', category: 'еда' },
    { name: 'Domaća krofna JAGODA 120g', description: null, price: '2.60€', category: 'еда' },
    { name: 'Cookie 80gr', description: 'Čokoladni', price: '1.80€', category: 'еда' },
    { name: 'Lemon bread 50gr', description: null, price: '1.40€', category: 'еда' },
    { name: 'Blend IV 100gr', description: '(100% arabika - Guatemala, El Salvador, Brazil, India)', price: '6.80€', category: 'kafe i opreme' },
    { name: 'Kenya Muthigi - Ini Microlot 100gr', description: 'Regija: Kirinyaga; Sorte: SL-28, Ruiru 11; Note: citrus, zelena jabuka, karamela, bijela čokolada; Tijelo: srednje; Kisjelost: visoka; Proces: prani; Nadmorska visina: 1600m; Prženje: srednje', price: '10.00€', category: 'kafe i opreme' },
    { name: 'Columbia Narino 100gr', description: 'Regija: Narino; Sorte: Caturra i Catuai; Note: Cimet, kardamom, suvo voće, brusnica; Tijelo: srednje; Kisjelost: srednja; Proces: prani; Nadmorska visina: 1600-1800m; Prženje: srednje', price: '12.80€', category: 'kafe i opreme' },
    { name: 'Premium Domaća mljevena kafa 200gr', description: 'MLJEVENA KAFA', price: '3.20€', category: 'kafe i opreme' },
    { name: 'Paper Filters 100kom', description: 'HARIO PROIZVODI', price: '9.50€', category: 'kafe i opreme' },
    { name: 'Range Server 360ml', description: 'HARIO PROIZVODI', price: '14.50€', category: 'kafe i opreme' },
    { name: 'Range Server 600ml', description: 'HARIO PROIZVODI', price: '28.00€', category: 'kafe i opreme' },
    { name: 'V60 Ceramic Dripper', description: 'HARIO PROIZVODI', price: '27.50€', category: 'kafe i opreme' },
    { name: 'MUGEN Ceramic Dripper', description: 'HARIO PROIZVODI', price: '31.00€', category: 'kafe i opreme' },
    { name: 'HARIO Drip Scale', description: 'HARIO PROIZVODI', price: '68.00€', category: 'kafe i opreme' },
    { name: 'SHIZUKU Slow Dripper', description: 'HARIO PROIZVODI', price: '75.00€', category: 'kafe i opreme' }
];

// Translations dictionary for UI elements
const translations = {
    sr: {
        nav_menu: "Meni",
        nav_locations: "Lokacije",
        nav_delivery: "Dostava",
        order_glovo: "Naruči Glovo",
        hero_tag: "INDUSTRIAL COFFEE LAB // MONTENEGRO",
        hero_desc: "Specijalitet kafa, monolitni ukusi i beskompromisan cyberpunk vajb u Podgorici i Herceg Novom.",
        explore_menu: "Pregledaj meni",
        menu_title: "KATALOG / MENI",
        loc_title: "LOKACIJE / MREŽA",
        loc_subtitle: "Pronađite našu industrijsku stanicu kafe na 5 lokacija",
        del_tag: "ONLINE NARUČIVANJE",
        del_title: "DOSTAVA PREKO GLOVO PLATFORME",
        del_desc: "Naručite omiljenu specijalitet kafu, kroasane i zrna direktno na vašu adresu.",
        footer_rights: "Sva prava zadržana. Više lokacija u Crnoj Gori.",
        footer_multiloc: "nekoliko точек",
        all_categories: "Sve"
    }
};

// Custom Cyberpunk Cursor
const cursorDot = document.getElementById('cursorDot');
const cursorRing = document.getElementById('cursorRing');

if (cursorDot && cursorRing) {
    window.addEventListener('mousemove', (e) => {
        cursorDot.style.left = `${e.clientX}px`;
        cursorDot.style.top = `${e.clientY}px`;
        
        cursorRing.style.left = `${e.clientX}px`;
        cursorRing.style.top = `${e.clientY}px`;
    });

    document.querySelectorAll('a, button').forEach(el => {
        el.addEventListener('mouseenter', () => {
            cursorRing.style.width = '60px';
            cursorRing.style.height = '60px';
            cursorRing.style.borderColor = 'var(--pink)';
        });
        el.addEventListener('mouseleave', () => {
            cursorRing.style.width = '36px';
            cursorRing.style.height = '36px';
            cursorRing.style.borderColor = 'rgba(204, 255, 0, 0.4)';
        });
    });
}

// Mobile Drawer Toggle
const burgerBtn = document.getElementById('burgerBtn');
const mobileDrawer = document.getElementById('mobileDrawer');

if (burgerBtn && mobileDrawer) {
    burgerBtn.addEventListener('click', () => {
        mobileDrawer.classList.toggle('active');
        burgerBtn.classList.toggle('active');
    });

    document.querySelectorAll('.mobile-link').forEach(link => {
        link.addEventListener('click', () => {
            mobileDrawer.classList.remove('active');
        });
    });
}

// Render Menu & Categories
const menuContainer = document.getElementById('menuContainer');
const categoryFilters = document.getElementById('categoryFilters');

function renderMenu(category = 'all') {
    if (!menuContainer) return;
    menuContainer.innerHTML = '';

    const filtered = category === 'all' 
        ? menuData 
        : menuData.filter(item => item.category === category);

    filtered.forEach(item => {
        const card = document.createElement('div');
        card.className = 'menu-card';
        card.innerHTML = `
            <div>
                <div class="menu-card-top">
                    <span class="menu-item-name">${item.name}</span>
                    <span class="menu-item-price">${item.price}</span>
                </div>
                ${item.description ? `<p class="menu-item-desc">${item.description}</p>` : ''}
            </div>
            <span class="menu-item-category">${item.category}</span>
        `;
        menuContainer.appendChild(card);
    });
}

function initFilters() {
    if (!categoryFilters) return;
    const categories = ['all', ...new Set(menuData.map(item => item.category))];

    categoryFilters.innerHTML = '';
    categories.forEach(cat => {
        const btn = document.createElement('button');
        btn.className = `filter-btn ${cat === 'all' ? 'active' : ''}`;
        btn.textContent = cat === 'all' ? (translations.sr.all_categories || 'Sve') : cat;
        btn.addEventListener('click', () => {
            document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            renderMenu(cat);
        });
        categoryFilters.appendChild(btn);
    });
}

// Initialization
document.addEventListener('DOMContentLoaded', () => {
    initFilters();
    renderMenu('all');
});
