// ===== Στοιχεία της σελίδας =====
const canvas = document.getElementById('canvas');
const ctx = canvas.getContext('2d');
const erwthsh = document.getElementById('erwthsh');

// ===== Τα κομματάκια της καρδιάς =====
const kommatia = [];
const xromata = ['#ffffff', '#ffe4ec', '#ffc2d4', '#ff9ebb'];

for (let i = 0; i < 1500; i++) {
    const t = Math.random() * Math.PI * 2;
    const r = Math.pow(Math.random(), 0.3);

    const x = 16 * Math.pow(Math.sin(t), 3);
    const y = -(13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t));

    kommatia.push({
        dx: x * 9 * r,
        dy: y * 9 * r,
        megethos: 0.8 + Math.random() * 2.2,
        xroma: xromata[Math.floor(Math.random() * xromata.length)],
        diafania: 1,
        x: Math.random() * 400,
        y: Math.random() * 400,
        vx: 0,
        vy: 0
    });
}

// ===== Σε ποια φάση είμαστε =====
let xronos = 0;
let mazeftike = false;
let eskase = false;
let anthisi = 0;

// ===== Ένα spider lily =====
function spiderLily(x, ypsos, p) {
    p = Math.max(0, Math.min(p, 1));
    if (p === 0) return;

    const vasi = 400;
    const stelexos = Math.min(p / 0.5, 1);
    const anoigma = Math.max((p - 0.5) / 0.5, 0);
    const korifi = vasi - ypsos * stelexos;

    // κοτσάνι
    ctx.strokeStyle = '#5c8a4a';
    ctx.lineWidth = 2;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(x, vasi);
    ctx.lineTo(x, korifi);
    ctx.stroke();

    if (anoigma === 0) return;

    const L = 28 * anoigma;

    for (let i = 0; i < 12; i++) {
        const a = (i / 12) * Math.PI * 2;
        const cos = Math.cos(a);
        const sin = Math.sin(a);

        // πέταλο
        ctx.strokeStyle = '#ff3355';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(x, korifi);
        ctx.quadraticCurveTo(x + cos * L, korifi + sin * L - 8,
            x + cos * L * 0.9, korifi + sin * L * 0.9 + 6);
        ctx.stroke();

        // στήμονας
        const akriX = x + cos * L * 1.9;
        const akriY = korifi + sin * L * 1.9 - L * 0.8;
        ctx.strokeStyle = '#ffc2d4';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(x, korifi);
        ctx.quadraticCurveTo(x + cos * L * 1.4, korifi + sin * L * 1.4, akriX, akriY);
        ctx.stroke();

        // κουκκίδα στην άκρη του στήμονα
        ctx.fillStyle = '#ffc2d4';
        ctx.beginPath();
        ctx.arc(akriX, akriY, 1.5, 0, Math.PI * 2);
        ctx.fill();
    }
}

// ===== Η ζωγραφική (τρέχει 60 φορές το δευτερόλεπτο) =====
function zografise() {
    ctx.clearRect(0, 0, 400, 400);

    xronos += 0.05;
    const palmos = 1 + 0.07 * Math.sin(xronos * 3);

    // τα λουλούδια (πρώτα, για να είναι πίσω από τα κομμάτια)
    if (eskase) {
        anthisi = Math.min(anthisi + 0.004, 1.3);
        spiderLily(200, 220, anthisi);
        spiderLily(130, 170, anthisi - 0.15);
        spiderLily(270, 150, anthisi - 0.3);
    }

    // τα κομμάτια της καρδιάς
    for (const k of kommatia) {
        let x, y;

        if (!mazeftike) {
            // φάση 1: μαζεύονται
            k.x += (200 + k.dx - k.x) * 0.03;
            k.y += (200 + k.dy - k.y) * 0.03;
            x = k.x;
            y = k.y;
        } else if (!eskase) {
            // φάση 2: χτυπάει
            x = 200 + k.dx * palmos;
            y = 200 + k.dy * palmos;
        } else {
            // φάση 3: έσκασε
            k.x += k.vx;
            k.y += k.vy;
            k.vy += 0.15;
            k.diafania -= 0.008;
            x = k.x;
            y = k.y;
        }

        if (k.diafania <= 0) continue;

        ctx.globalAlpha = k.diafania;
        ctx.fillStyle = k.xroma;
        ctx.beginPath();
        ctx.arc(x, y, k.megethos, 0, Math.PI * 2);
        ctx.fill();
    }
    ctx.globalAlpha = 1;

    requestAnimationFrame(zografise);
}

zografise();

// ===== Μετά από 3 δευτερόλεπτα: μαζεύτηκαν, εμφανίζεται η ερώτηση =====
setTimeout(() => {
    mazeftike = true;
    xronos = 0;
    erwthsh.style.opacity = 1;
}, 3000);

// ===== Κλικ: η καρδιά σκάει =====
canvas.addEventListener('click', () => {
    if (!mazeftike || eskase) return;
    eskase = true;

    for (const k of kommatia) {
        k.x = 200 + k.dx;
        k.y = 200 + k.dy;
        k.vx = k.dx * 0.05 + (Math.random() - 0.5) * 4;
        k.vy = k.dy * 0.05 + (Math.random() - 0.5) * 4 - 3;
    }

    erwthsh.style.opacity = 0;
    setTimeout(() => {
        erwthsh.textContent = 'I love you!';
        erwthsh.style.opacity = 1;
    }, 1000);
});