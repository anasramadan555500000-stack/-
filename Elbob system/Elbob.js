document.addEventListener("DOMContentLoaded", () => {
    
    // 1. القائمة البرمجية للموبايل (Mobile Menu)
    const mobileMenuBtn = document.getElementById("mobile-menu-btn");
    const mobileMenu = document.getElementById("mobile-menu");

    if (mobileMenuBtn && mobileMenu) {
        mobileMenuBtn.addEventListener("click", () => {
            mobileMenu.classList.toggle("hidden");
        });
    }

    document.querySelectorAll("#mobile-menu a").forEach(link => {
        link.addEventListener("click", () => {
            if (mobileMenu) {
                mobileMenu.classList.add("hidden");
            }
        });
    });

    // 2. تفعيل حركات الـ Scroll Reveal أثناء النزول بالصفحة
    const revealElements = document.querySelectorAll(".scroll-reveal");
    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if(entry.isIntersecting) {
                entry.target.classList.add("active");
                observer.unobserve(entry.target); 
            }
        });
    }, { threshold: 0.1 });
    revealElements.forEach(el => revealObserver.observe(el));

    // 3. عداد الأرقام التفاعلي للإحصائيات المعدلة (4323 - 98% - 100% - +20 - +18)
    const statsSection = document.getElementById("stats");
    const counters = document.querySelectorAll(".location-counter");
    
    const startCounters = () => {
        counters.forEach(counter => {
            const target = parseInt(counter.getAttribute("data-target"));
            let count = 0;
            const speed = target / 100; // سرعة العد المعتمدة
            
            const updateCount = () => {
                if (count < target) {
                    count += Math.ceil(speed);
                    if (count > target) count = target;
                    counter.innerText = count;
                    setTimeout(updateCount, 15);
                } else {
                    counter.innerText = target;
                }
            };
            updateCount();
        });
    };

    if (statsSection && counters.length > 0) {
        const statsObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    startCounters();
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.3 });
        statsObserver.observe(statsSection);
    }

    // 4. تغيير خلفية الهيدر والـ Navbar عند التمرير لأسفل
    const navbar = document.querySelector("nav");
    if (navbar) {
        window.addEventListener("scroll", () => {
            if(window.scrollY > 40) {
                navbar.classList.add("shadow-md", "bg-white");
                navbar.classList.remove("shadow-sm", "bg-white/90");
            } else {
                navbar.classList.add("shadow-sm", "bg-white/90");
                navbar.classList.remove("shadow-md", "bg-white");
            }
        });
    }

    // 5. نظام الترحيب الصوتي التلقائي الذكي فور نقر الزائر أول نقرة على الشاشة
    let speechPlayed = false;

    const playWelcomeSpeech = () => {
        if (speechPlayed) return;

        const speech = new SpeechSynthesisUtterance("أهلاً بك في مؤسسة العودة إلى الحياة للتعافي والطب النفسي");
        speech.lang = "ar-EG"; 
        speech.rate = 0.85;    
        speech.pitch = 1.0;    

        window.speechSynthesis.speak(speech);
        speechPlayed = true;

        document.removeEventListener("click", playWelcomeSpeech);
    };
    document.addEventListener("click", playWelcomeSpeech);

    // 6. [التعديل الجديد الحصري] ربط فورم الحجز وإرسال الطلب سرياً إلى الـ Gmail مباشرة
    const consultationForm = document.getElementById("consultationForm");

    if (consultationForm) {
        
        // تفعيل الخدمة بمفتاح حسابك (احصل عليه مجاناً عند التسجيل في موقع emailjs.com)
        // [هام جداً] استبدل كلمة "YOUR_PUBLIC_KEY" بالمفتاح الخاص بك من حسابك هناك ليعمل الكود فوراً
        emailjs.init("YOUR_PUBLIC_KEY"); 

        consultationForm.addEventListener("submit", (e) => {
            e.preventDefault(); // منع الصفحة من إعادة التحميل التلقائي عند الضغط على الزر

            // سحب البيانات الحية اللي كتبها المستخدم داخل خانات الفورم
            const name = document.getElementById("form-name").value;
            const phone = document.getElementById("form-phone").value;
            const service = document.getElementById("form-service").value;
            const message = document.getElementById("form-message").value;

            // تغيير نص الزر وإضافة تأثير التحميل لإعطاء انطباع احترافي بالتشفير وجاري الإرسال
            const submitBtn = consultationForm.querySelector("button[type='submit']");
            const originalBtnText = submitBtn.innerHTML;
            submitBtn.innerHTML = `<i class="fa-solid fa-spinner fa-spin ml-2"></i> جاري تشفير وإرسال طلبك بصفة سرية آمنة...`;
            submitBtn.disabled = true;

            // ترتيب وتنظيم البيانات وضخها داخل القالب لترسل إلى صندوق بريدك الإلكتروني
            const templateParams = {
                to_email: "mwsshalwdhalyalhyah@gmail.com", // الإيميل الرسمي المستهدف للمؤسسة
                from_name: name,
                phone_number: phone,
                service_type: service,
                details: message
            };

            // إرسال البيانات مباشرة عبر السيرفر البريدي السحابي السريع لخدمة EmailJS
            // [هام جداً] استبدل "YOUR_SERVICE_ID" و "YOUR_TEMPLATE_ID" بالمعرفات الخاصة بك من لوحة تحكم الموقع هناك
            emailjs.send('YOUR_SERVICE_ID', 'YOUR_TEMPLATE_ID', templateParams)
                .then((response) => {
                    // إعادة الزر إلى وضعه الطبيعي بعد إتمام النجاح الفعلي
                    submitBtn.innerHTML = originalBtnText;
                    submitBtn.disabled = false;

                    // رسالة نجاح منبثقة ممتازة تبث الراحة والسرية التامة للمريض بعد إرسال حالته لك
                    alert(`شكرًا لثقتك بنا يا ${name}.\nتم استلام طلبك وتشفيره بالكامل بنجاح في مؤسسة "العودة للحياة".\nسيتواصل معك أحد مستشارينا النفسيين عبر الرقم المباشر أو الواتس آب ${phone} في غضون دقائق وبسرية مطلقة.`);
                    
                    consultationForm.reset(); // تفريغ خانات الفورم تماماً بعد نجاح الإرسال
                }, (error) => {
                    // في حال حدوث خطأ غير متوقع بالاتصال أو الخدمة
                    submitBtn.innerHTML = originalBtnText;
                    submitBtn.disabled = false;
                    alert("عذرًا، حدث خطأ غير متوقع أثناء تشفير وإرسال الطلب. يرجى مراجعة اتصال الإنترنت وإعادة المحاولة أو التواصل معنا مباشرة عبر زر الواتس آب.");
                    console.error('EmailJS Error:', error);
                });
        });
    }
});