// ================================
// Coffee Basic
// Filter Script
// ================================

const filterButtons = document.querySelectorAll(".filter");
const cards = document.querySelectorAll(".card");

filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        // إزالة التفعيل من جميع الأزرار
        filterButtons.forEach(btn => btn.classList.remove("active"));

        // تفعيل الزر الحالي
        button.classList.add("active");

        const filter = button.getAttribute("data-filter");

        cards.forEach(card => {

            // إخفاء جميع البطاقات أولاً
            card.style.opacity = "0";
            card.style.transform = "scale(.9)";
            card.style.pointerEvents = "none";

            setTimeout(() => {

                if (filter === "all") {

                    card.style.display = "block";

                } else if (card.classList.contains(filter)) {

                    card.style.display = "block";

                } else {

                    card.style.display = "none";

                }

                // إعادة الحركة للبطاقات الظاهرة
                if (card.style.display === "block") {

                    setTimeout(() => {

                        card.style.opacity = "1";
                        card.style.transform = "scale(1)";
                        card.style.pointerEvents = "auto";

                    }, 80);

                }

            }, 200);

        });

    });

});

// ================================
// Smooth Scroll To Top
// ================================

const whatsappBtn = document.querySelector(".whatsapp");

whatsappBtn.addEventListener("click", function (e) {

    // إذا وضعت رابط واتساب لاحقًا احذف السطرين التاليين
    e.preventDefault();

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});

// ================================
// Fade Hero
// ================================

window.addEventListener("scroll", () => {

    const hero = document.querySelector(".hero");

    let value = window.scrollY;

    hero.style.opacity = 1 - value / 500;

});

// ================================
// Card Hover Animation
// ================================

cards.forEach(card => {

    card.addEventListener("mouseenter", () => {

        card.style.transition = ".3s";

        card.style.transform = "translateY(-10px)";

    });

    card.addEventListener("mouseleave", () => {

        card.style.transform = "translateY(0px)";

    });

});

// ================================
// Console Message
// ================================

console.log(`
☕ Coffee Basic
تم تشغيل الموقع بنجاح.
`);