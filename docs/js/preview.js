// Static Frontend Preview helper + Instant EN/AR (RTL) Language Toggle.
(function () {
    var BOOTSTRAP_LTR = "https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css";
    var BOOTSTRAP_RTL = "https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.rtl.min.css";
    var CAIRO_FONT = "https://fonts.googleapis.com/css2?family=Cairo:wght@400;600;700&display=swap";
    var STORAGE_KEY = "salla7ha_preview_lang";

    var AR = {
        // Brand & Preview Bar
        "Salla7ha": "صلّحها",
        "UI Preview": "معاينة الواجهة",
        "Home": "الرئيسية",
        "Sign In": "تسجيل الدخول",
        "Register": "حساب جديد",
        "Create Account": "إنشاء حساب",
        "Sign Out": "تسجيل الخروج",
        "Customer Portal": "بوابة العميل",
        "Staff Dashboard": "لوحة الموظفين",
        "Customer: My Requests": "العميل: طلباتي",
        "Customer: New Request": "العميل: طلب جديد",
        "Customer: Order Detail": "العميل: تفاصيل الطلب",
        "Staff: Dashboard": "الموظف: لوحة التحكم",
        "Staff: Manage Order": "الموظف: إدارة الطلب",
        "Staff: Issue Quote": "الموظف: إرسال عرض سعر",
        "My Requests": "طلباتي",
        "New Request": "طلب جديد",
        "Customer": "عميل",
        "Staff": "موظف",

        // Footer
        "— Phone Repair Pickup & Tracking System": "— نظام استلام وتتبع صيانة الهواتف",
        "All times shown in Egypt Local Time (Cairo)": "جميع الأوقات بتوقيت مصر المحلي (القاهرة)",

        // Home Page
        "Door-to-Door Phone Repair Tracking": "صيانة موبايلك من الباب للباب",
        "Broken phone? Salla7ha picks it up, diagnoses it, and brings it back.": "موبايلك مكسور؟ صلّحها بتستلمه من البيت، تفحصه، وترجّعهولك.",
        "Request home pickup in minutes, receive a transparent diagnosis and EGP quote before any repair starts, and follow every step of your repair from pickup to safe return.": "اطلب استلام جهازك من البيت في دقائق، استلم تقرير فحص وعرض سعر واضح بالجنيه المصري قبل بدء أي صيانة، وتابع كل خطوة لحد ما يرجعلك بأمان.",
        "Get Started": "ابدأ الآن",
        "No surprise costs. Full status history.": "بدون تكاليف مفاجئة. متابعة كاملة لكل خطوة.",
        "How Salla7ha Works": "إزاي صلّحها بتشتغل؟",
        "1. Home Pickup": "1. استلام من المنزل",
        "Submit your phone model, issue description, pickup address, and preferred time window. Our shop confirms your pickup slot and logs your device upon arrival.": "ابعت موديل موبايلك ووصف العطل وعنوانك والوقت المناسب للاستلام. المحل بيأكد الميعاد ويسجل استلام الجهاز فور وصوله.",
        "2. Diagnosis & Approval": "2. الفحص والموافقة على السعر",
        "Our technicians inspect your device and send a clear diagnosis, cost in EGP, and estimated completion date. We never start repairing until you approve the quote.": "الفنيين بيفحصوا الجهاز ويبعتولك تشخيص واضح والتكلفة بالجنيه وتاريخ التسليم المتوقع. مش بنبدأ صيانة غير بعد موافقتك.",
        "3. Safe Return": "3. تسليم آمن لحد البيت",
        "Once repaired—or if you decline the quote or the device is unrepairable—we schedule a return delivery and track every update in your order timeline.": "بعد الصيانة — أو لو رفضت العرض أو الجهاز غير قابل للإصلاح — بنحدد ميعاد إرجاع الجهاز وتقدر تتابع كل تحديث في سجل الطلب.",

        // Auth Pages
        "Access your Salla7ha customer portal or staff dashboard.": "سجّل الدخول لبوابة العملاء أو لوحة تحكم الموظفين.",
        "Email Address": "البريد الإلكتروني",
        "Password": "كلمة المرور",
        "Confirm Password": "تأكيد كلمة المرور",
        "Remember me": "تذكرني",
        "New customer?": "عميل جديد؟",
        "Create an account": "أنشئ حساباً الآن",
        "Create Customer Account": "إنشاء حساب عميل",
        "Sign up to request home pickup and track your phone repairs.": "سجّل حسابك لطلب استلام جهازك ومتابعة حالة الصيانة.",
        "Full Name": "الاسم الكامل",
        "Phone Number": "رقم الهاتف",
        "At least 8 characters, including uppercase, lowercase, and a number.": "8 أحرف على الأقل، تشمل حرفاً كبيراً وحرفاً صغيراً ورقماً.",
        "Already have an account?": "لديك حساب بالفعل؟",
        "Sign in": "تسجيل الدخول",

        // Customer Requests & Create
        "My Repair Requests": "طلبات الصيانة الخاصة بي",
        "Track your pickup schedules, quotes, and return deliveries.": "تابع مواعيد الاستلام وعروض الأسعار والتسليم.",
        "New Repair Request": "طلب صيانة جديد",
        "Action Needed": "مطلوب قرارك",
        "Review Quote": "مراجعة العرض",
        "View Details": "عرض التفاصيل",
        "Back to My Requests": "العودة إلى طلباتي",
        "Request Home Pickup": "طلب استلام من المنزل",
        "Tell us about your device and where to pick it up. Our staff will confirm the exact pickup time.": "اكتب تفاصيل جهازك وعنوان الاستلام، وسيقوم فريقنا بتأكيد الميعاد الدقيق.",
        "Phone Brand & Model": "ماركة وموديل الهاتف",
        "Problem Description": "وصف المشكلة",
        "Contact Phone Number": "رقم الهاتف للتواصل",
        "Preferred Pickup Date / Time Window": "الوقت المفضل للاستلام",
        "Pickup Address": "عنوان الاستلام",
        "Submit Repair Request": "إرسال طلب الصيانة",
        "Cancel": "إلغاء",

        // Statuses
        "Submitted": "تم الإرسال",
        "Pickup Scheduled": "تم تحديد موعد الاستلام",
        "Device Received": "تم استلام الجهاز",
        "Awaiting Customer Decision": "في انتظار قرار العميل",
        "Awaiting Decision": "في انتظار القرار",
        "Quote Approved": "تمت الموافقة على العرض",
        "Quote Declined": "تم رفض العرض",
        "In Repair": "قيد الصيانة",
        "Repair Completed": "اكتملت الصيانة",
        "Unrepairable": "غير قابل للإصلاح",
        "Return Scheduled": "تم تحديد موعد الإرجاع",
        "Returned": "تم التسليم للعميل",

        // Order Detail & Quote
        "Order": "الطلب",
        "Manage Order": "إدارة الطلب",
        "Repair Progress": "مراحل الصيانة",
        "Diagnosis & Repair Quote": "التشخيص وعرض السعر",
        "Awaiting Your Decision": "في انتظار قرارك",
        "Estimated Cost": "التكلفة التقديرية",
        "Estimated Completion Date": "تاريخ الانتهاء المتوقع",
        "Technical Diagnosis": "التشخيص الفني",
        "OLED display digitizer is fractured; frame and motherboard passed diagnostic check.": "شاشة الـ OLED واللمس مكسورة؛ الإطار واللوحة الأم سليمين بعد الفحص.",
        "Please review the diagnosis and estimated cost. Once you approve or decline, your decision is final for this order.": "يرجى مراجعة التشخيص والتكلفة التقديرية. بمجرد الموافقة أو الرفض يصبح قرارك نهائياً لهذا الطلب.",
        "Approve Quote": "الموافقة على العرض",
        "Decline Quote": "رفض العرض",
        "Device & Issue Details": "تفاصيل الجهاز والعطل",
        "Phone Model": "موديل الهاتف",
        "Problem": "المشكلة",
        "Issue": "المشكلة",
        "Cracked front glass and intermittent touch response near the top edge.": "كسر في الزجاج الأمامي وتقطع في استجابة اللمس عند الحافة العلوية.",
        "Battery drains from 80% to 10% within two hours and heats up while charging.": "البطارية تنخفض من 80% إلى 10% خلال ساعتين مع سخونة أثناء الشحن.",
        "Pickup & Return Schedule": "مواعيد الاستلام والإرجاع",
        "Contact Phone": "رقم التواصل",
        "Preferred Window": "الموعد المفضل",
        "Requested Window": "الموعد المطلوب",
        "Confirmed Pickup": "موعد الاستلام المؤكد",
        "Scheduled Return": "موعد الإرجاع المحدد",
        "Status Timeline": "السجل الزمني للطلب",
        "Repair pickup request submitted by customer.": "تم إرسال طلب استلام الصيانة بواسطة العميل.",
        "Pickup confirmed with customer via phone.": "تم تأكيد موعد الاستلام مع العميل هاتفياً.",
        "Device logged at bench #2.": "تم تسجيل استلام الجهاز في الورشة (بنش #2).",
        "Quote issued: 3,850.00 EGP for original OLED screen assembly.": "تم إصدار عرض سعر: 3,850.00 ج.م لتغيير شاشة OLED أصلية.",

        // Staff Dashboard & Actions
        "Manage pickups, diagnostics, repair quotes, and return deliveries across all orders.": "إدارة الاستلام والفحص وعروض الأسعار ومواعيد إرجاع الأجهزة لجميع الطلبات.",
        "Total Orders: 3": "إجمالي الطلبات: 3",
        "Search by Order Reference": "البحث برقم الطلب",
        "Filter by Status": "تصفية حسب الحالة",
        "All Statuses (3)": "جميع الحالات (3)",
        "Submitted (1)": "تم الإرسال (1)",
        "Awaiting Customer Decision (1)": "في انتظار قرار العميل (1)",
        "In Repair (1)": "قيد الصيانة (1)",
        "Apply": "تطبيق",
        "Reference": "رقم الطلب",
        "Device": "الجهاز",
        "Status": "الحالة",
        "Quote": "عرض السعر",
        "Updated (Egypt)": "آخر تحديث (مصر)",
        "Action": "إجراء",
        "Manage": "إدارة",
        "Back to Staff Dashboard": "العودة إلى لوحة الموظفين",
        "Next Staff Action": "الإجراء التالي للموظف",
        "Option 1: Issue Diagnosis & Quote": "الخيار 1: إرسال التشخيص وعرض السعر",
        "Record technical diagnosis, cost in EGP, and estimated completion date. Once issued, the quote is locked for customer approval.": "سجّل التشخيص الفني والتكلفة بالجنيه وتاريخ الانتهاء المتوقع. بمجرد الإرسال يُقفل العرض لقرار العميل.",
        "Open Diagnosis & Quote Form": "فتح نموذج التشخيص وعرض السعر",
        "Option 2: Mark Device Unrepairable": "الخيار 2: تحديد الجهاز غير قابل للإصلاح",
        "Customer-Visible Reason": "السبب (يظهر للعميل)",
        "Mark Unrepairable": "تحديد كغير قابل للإصلاح",
        "Customer & Device": "العميل والجهاز",
        "Logistics & Quote": "الاستلام وعرض السعر",
        "Back to Order SLH-DEMO-1002": "العودة إلى الطلب SLH-DEMO-1002",
        "Customer Reported Issue:": "المشكلة المبلّغ عنها:",
        "Estimated Cost (EGP)": "التكلفة التقديرية (ج.م)",
        "Optional Customer-Visible Note": "ملاحظة اختيارية للعميل",
        "Only one quote is allowed per order. Once submitted, the diagnosis, cost, and estimated completion date cannot be edited.": "يُسمح بعرض سعر واحد فقط لكل طلب. بعد الإرسال لا يمكن تعديل التشخيص أو السعر أو تاريخ الانتهاء.",
        "Send Quote to Customer": "إرسال العرض للعميل",
        "EGP": "ج.م",

        // Handover Inspection Photos
        "Device Condition at Pickup": "حالة الجهاز عند الاستلام",
        "Verified & Locked at Handover": "موثّق ومغلق وقت الاستلام",
        "Screen: Cracked glass": "الشاشة: كسر في الزجاج",
        "Back & Frame: Minor corner scratch": "الضهر والإطار: خدش بسيط في الزاوية",
        "Power: Turns on": "التشغيل: الجهاز يعمل",
        "SIM Tray: Present": "درج الشريحة: موجود",
        "Front Screen (Pickup)": "الشاشة الأمامية (وقت الاستلام)",
        "Back Cover (Pickup)": "الضهر الخلفي (وقت الاستلام)",
        "Side Frame & Ports (Pickup)": "الجوانب والمنافذ (وقت الاستلام)",
        "Captured in front of the customer by Karim Mansour and locked to protect both customer and shop from handover disputes.": "تم التصوير أمام العميل بواسطة كريم منصور وقُفلت الصور لحماية العميل والمحل من أي خلاف.",
        "Handover Inspection Photos": "صور فحص الاستلام والتسليم",
        "Dispute Protection": "حماية من الخلافات",
        "Capture photos of the device in front of the customer at pickup and before return delivery. Uploaded photos are timestamped and locked.": "صوّر الجهاز أمام العميل وقت الاستلام وقبل التسليم النهائي. الصور المرفوعة بتتسجل بالوقت والتاريخ ولا يمكن تعديلها.",
        "Inspection Stage": "مرحلة الفحص",
        "Pickup Handover": "استلام من العميل",
        "Before Return Delivery": "قبل الإرجاع للعميل",
        "Device Photos (Front / Back / Sides)": "صور الجهاز (أمامي / خلفي / جوانب)",
        "Condition Note": "ملاحظة الحالة",
        "Save Photos": "حفظ الصور",

        // Notifications & Reviews
        "Notifications": "الإشعارات",
        "Mark all read": "تحديد الكل كمقروء",
        "Quote issued for SLH-DEMO-1001": "تم إصدار عرض سعر للطلب SLH-DEMO-1001",
        "Device received at repair shop": "تم استلام الجهاز في مركز الصيانة",
        "Pickup confirmed for 04 Dec, 8:00 PM": "تم تأكيد موعد الاستلام (4 ديسمبر، 8:00 مساءً)",
        "Customer Reviews": "تقييمات العملاء",
        "Verified feedback from customers after receiving their repaired devices.": "آراء موثّقة من العملاء بعد استلام أجهزتهم بعد الصيانة.",
        "4.9 / 5.0 Average Rating": "متوسط التقييم 4.9 / 5.0",
        "Rate Your Repair Experience": "قيّم تجربة الصيانة",
        "1 Review per Order": "تقييم واحد لكل طلب",
        "Once your device is returned, share a rating (1 to 5 stars) and an optional comment to help us improve.": "بعد استلام جهازك، شاركنا تقييمك (من 1 إلى 5 نجوم) وتعليق اختياري لمساعدتنا على التحسين.",
        "Rating": "التقييم",
        "Comment (Optional)": "التعليق (اختياري)",
        "Submit Review": "إرسال التقييم"
    };

    var PLACEHOLDERS_AR = {
        "Share your feedback about pickup speed, repair quality, and communication...": "شاركنا رأيك في سرعة الاستلام وجودة الصيانة والتواصل...",
        "e.g., Minor scratch on back cover": "مثال: خدش بسيط في الضهر الخلفي",
        "e.g., Amina Hassan": "مثال: أمينة حسن",
        "you@example.com": "example@email.com",
        "e.g., +20 100 555 0123": "مثال: 01005550123",
        "e.g., Samsung Galaxy S23, iPhone 14 Pro, Xiaomi Redmi Note 12": "مثال: سامسونج S23، آيفون 14 برو، شاومي ريدمي نوت 12",
        "Describe the issue clearly (cracked screen, battery drain, charging port not working, etc.)": "اشرح المشكلة بوضوح (كسر شاشة، ضعف بطارية، مشكلة سوكيت شحن...)",
        "e.g., Tomorrow, 2:00 PM - 5:00 PM": "مثال: غداً من 2 عصراً إلى 5 مساءً",
        "Building, street, floor/apartment, district, city": "رقم العمارة، الشارع، الدور/الشقة، الحي، المدينة",
        "e.g., SLH-DEMO-1001": "مثال: SLH-DEMO-1001",
        "Explain clearly why the device cannot be repaired...": "وضح للعميل سبب عدم قابلية الجهاز للإصلاح...",
        "Enter technician findings and required replacement parts...": "أدخل نتائج الفحص الفني وقطع الغيار المطلوبة...",
        "Optional note visible to the customer in the timeline": "ملاحظة اختيارية تظهر للعميل في السجل الزمني"
    };

    var originalTextMap = new WeakMap();
    var originalPlaceholderMap = new WeakMap();

    function normalize(str) {
        return str.replace(/\s+/g, " ").trim();
    }

    function translatePartial(norm) {
        if (AR[norm]) return AR[norm];
        if (norm.indexOf("Submitted: ") === 0) return norm.replace("Submitted: ", "تاريخ الإرسال: ").replace("(EET)", "(توقيت مصر)");
        if (norm.indexOf("Quote: ") === 0) return norm.replace("Quote: ", "العرض: ").replace(" EGP", " ج.م");
        if (norm.indexOf("Last updated: ") === 0) return norm.replace("Last updated: ", "آخر تحديث: ").replace("(EET)", "(توقيت مصر)");
        if (norm.indexOf("Quote issued: ") === 0) return norm.replace("Quote issued: ", "صدر العرض في: ").replace("(EET)", "(توقيت مصر)");
        if (norm.indexOf(" EGP") !== -1) return norm.replace(" EGP", " ج.م");
        if (norm.indexOf("(EET)") !== -1) return norm.replace("(EET)", "(توقيت مصر)");
        return null;
    }

    function ensureCairoFont() {
        if (!document.getElementById("salla7ha-cairo-font")) {
            var link = document.createElement("link");
            link.id = "salla7ha-cairo-font";
            link.rel = "stylesheet";
            link.href = CAIRO_FONT;
            document.head.appendChild(link);
        }
    }

    function applyLanguage(lang) {
        var isAr = lang === "ar";
        document.documentElement.lang = isAr ? "ar" : "en";
        document.documentElement.dir = isAr ? "rtl" : "ltr";

        // Swap Bootstrap LTR/RTL CSS
        var bsLink = document.querySelector('link[href*="bootstrap"][href*=".min.css"]');
        if (bsLink) {
            bsLink.href = isAr ? BOOTSTRAP_RTL : BOOTSTRAP_LTR;
        }
        if (isAr) ensureCairoFont();

        // Walk text nodes
        var walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null);
        var node;
        while ((node = walker.nextNode())) {
            var parent = node.parentElement;
            if (!parent || parent.tagName === "SCRIPT" || parent.tagName === "STYLE" || parent.id === "langToggleBtn") continue;

            if (!originalTextMap.has(node)) {
                originalTextMap.set(node, node.nodeValue);
            }
            var orig = originalTextMap.get(node);
            if (!isAr) {
                node.nodeValue = orig;
            } else {
                var norm = normalize(orig);
                if (!norm) continue;
                var translated = translatePartial(norm);
                if (translated) {
                    var lead = orig.match(/^\s*/)[0];
                    var trail = orig.match(/\s*$/)[0];
                    node.nodeValue = lead + translated + trail;
                }
            }
        }

        // Translate placeholders
        document.querySelectorAll("input[placeholder], textarea[placeholder]").forEach(function (el) {
            if (!originalPlaceholderMap.has(el)) {
                originalPlaceholderMap.set(el, el.getAttribute("placeholder") || "");
            }
            var origPh = originalPlaceholderMap.get(el);
            el.setAttribute("placeholder", isAr ? (PLACEHOLDERS_AR[origPh] || origPh) : origPh);
        });

        // Update toggle button label
        var btn = document.getElementById("langToggleBtn");
        if (btn) {
            btn.textContent = isAr ? "EN" : "عربي";
        }

        try { localStorage.setItem(STORAGE_KEY, lang); } catch (e) {}
    }

    document.addEventListener("DOMContentLoaded", function () {
        // Inject language toggle button into the preview bar
        var previewContainer = document.querySelector(".preview-bar .container");
        if (previewContainer) {
            var btn = document.createElement("button");
            btn.id = "langToggleBtn";
            btn.type = "button";
            btn.className = "btn btn-sm btn-warning fw-bold ms-auto py-0 px-2";
            btn.textContent = "عربي";
            btn.addEventListener("click", function () {
                var current = document.documentElement.lang === "ar" ? "ar" : "en";
                applyLanguage(current === "ar" ? "en" : "ar");
            });
            previewContainer.appendChild(btn);
        }

        // Restore saved language
        var saved = "en";
        try { saved = localStorage.getItem(STORAGE_KEY) || "en"; } catch (e) {}
        if (saved === "ar") {
            applyLanguage("ar");
        }

        // Keep active step centered on mobile
        var activeStep = document.querySelector(".order-stepper .stepper-item.active");
        if (activeStep && typeof activeStep.scrollIntoView === "function") {
            activeStep.scrollIntoView({ inline: "center", block: "nearest" });
        }

        // Interactive 1-5 Star Rating selector
        document.querySelectorAll("[data-star-rating]").forEach(function (group) {
            var stars = group.querySelectorAll("i[data-value]");
            var input = group.querySelector("input[type='hidden']");
            stars.forEach(function (star) {
                star.addEventListener("click", function () {
                    var val = parseInt(star.getAttribute("data-value"), 10);
                    if (input) input.value = val;
                    stars.forEach(function (s) {
                        var sv = parseInt(s.getAttribute("data-value"), 10);
                        s.className = sv <= val ? "bi bi-star-fill" : "bi bi-star";
                    });
                });
            });
        });

        // Interactive Notifications "Mark all read"
        document.querySelectorAll("[data-mark-all-read='true']").forEach(function (btn) {
            btn.addEventListener("click", function () {
                document.querySelectorAll(".notif-unread").forEach(function (item) {
                    item.classList.remove("bg-primary-subtle", "notif-unread");
                });
                var badge = document.getElementById("notifBadge");
                if (badge) badge.classList.add("d-none");
            });
        });

        // Demo form redirect
        document.querySelectorAll("form[data-preview-redirect]").forEach(function (form) {
            form.addEventListener("submit", function (e) {
                e.preventDefault();
                var msg = form.getAttribute("data-preview-message");
                var dest = form.getAttribute("data-preview-redirect");
                if (msg) {
                    alert(document.documentElement.lang === "ar"
                        ? "معاينة الواجهة: تم تنفيذ الإجراء بنجاح!"
                        : msg);
                }
                if (dest) {
                    window.location.href = dest;
                }
            });
        });
    });
})();
