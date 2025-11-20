/* =================== ELEMENTS =================== */
const runBtn = document.getElementById("run-btn");
const envelope = document.getElementById("envelope");
const flap = document.getElementById("envelope-flap");
const paper = document.getElementById("paper");

const bgMusic = document.getElementById("bgMusic");
const openSound = document.getElementById("openSound");
const paperSound = document.getElementById("paperSound");

let hoverCount = 0;
let canClick = false;

/* 🎵 เล่นเพลงพื้นหลังทันทีที่คลิกใดๆ บนหน้า */
document.addEventListener("click", () => {
    if (bgMusic.paused) bgMusic.play().catch(()=>{});
}, { once: true });

/* 🏃 ปุ่มหนีเมาส์ */
runBtn.addEventListener("mouseenter", () => {
    if (!canClick) {
        hoverCount++;

        if (hoverCount <= 4) {
            const messages = [
                "อุ๊ยย จับไม่ได้หรอก 😝",
                "แหน่ะๆ อีกนิดเดียว 🤭",
                "ไวไปป่ะ~ 🤣",
                "จะกดให้ได้เลยใช่มั้ย 😜"
            ];
            runBtn.textContent = messages[hoverCount - 1];
        }

        if (hoverCount === 5) {
            runBtn.textContent = "โอเคๆ คลิกได้แล้วนะ ❤️";
            canClick = true;
        }

        if (!canClick) {
            const maxX = window.innerWidth - runBtn.offsetWidth - 20;
            const maxY = window.innerHeight - runBtn.offsetHeight - 20;

            runBtn.style.left = Math.random() * maxX + "px";
            runBtn.style.top = Math.random() * maxY + "px";
        }
    }
});

/* ❤️ หลังจากผ่านด่าน 5 ครั้ง → กดปุ่มได้ */
runBtn.addEventListener("click", () => {
    if (canClick) {
        runBtn.style.display = "none";
        envelope.style.display = "block";

        // ซองสั่นก่อนเปิด
        envelope.classList.add("envelope-shake");
        setTimeout(() => envelope.classList.remove("envelope-shake"), 600);
    }
});

/* ✉️ คลิกซองจดหมาย → เปิดซอง + กระดาษเด้ง */
let opened = false;

envelope.addEventListener("click", () => {
    if (opened) return;
    opened = true;

    openSound.play();

    // เปิดฝาซอง
    flap.style.transform = "rotateX(-180deg)";

    // ดีเลย์เล็กน้อยก่อนกระดาษเด้งออก
    setTimeout(() => {
        paperSound.play();

        // กระดาษเด้งออกจากซองอย่างสมจริง
        paper.style.transition = "transform 1.2s cubic-bezier(0.23, 1, 0.32, 1), opacity 1s ease-in-out";
        paper.style.opacity = "1";
        paper.style.transform = "translateX(-50%) translateY(-50px) scale(1)";

        // สร้างหัวใจลอยขึ้นเล็กน้อย
        for (let i = 0; i < 20; i++) {
            spawnHeart();
        }

    }, 600);
});

/* ====== หัวใจลอยขึ้น ====== */
function spawnHeart() {
    const heart = document.createElement("div");
    heart.className = "floating-heart";
    heart.style.left = Math.random() * window.innerWidth + "px";
    heart.style.top = (window.innerHeight - 20) + "px";
    heart.textContent = "❤️";
    document.body.appendChild(heart);
    setTimeout(() => heart.remove(), 2000);
}
