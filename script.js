document.addEventListener('DOMContentLoaded', () => {
    // ===========================================
    // 1. وظيفة التنقل بين الأقسام (Section Navigation)
    // ===========================================

    const navLinks = document.querySelectorAll('.nav-links li');
    const sections = document.querySelectorAll('.section');
    const contentArea = document.getElementById('content-area'); // لم يتم استخدامها بشكل مباشر للتنقل، لكن يُفضل تعريفها
    const sidebar = document.getElementById('sidebar');

    // تعيين القسم الأولي النشط عند تحميل الصفحة لأول مرة
    // يتم إظهار قسم 'hero' افتراضياً
    showSection('hero');


    function showSection(targetId) {
        // إزالة الفئة النشطة من كل الأقسام
        sections.forEach(section => {
            section.classList.remove('active-section');
            section.style.display = 'none';
        });

        // إضافة الفئة النشطة للقسم الهدف
        const targetSection = document.getElementById(targetId);
        if (targetSection) {
            targetSection.style.display = 'block';
            // استخدام setTimeout لضمان تطبيق العرض ثم الحركة (للتأثير البصري)
            setTimeout(() => {
                targetSection.classList.add('active-section');
            }, 50);
        }

        // تحديث حالة الرابط النشط في القائمة
        navLinks.forEach(link => link.classList.remove('active'));
        const activeLink = document.querySelector(`.nav-links li[data-target="${targetId}"]`);
        if (activeLink) {
            activeLink.classList.add('active');
        }
        
        // إخفاء الشريط الجانبي على الأجهزة الصغيرة بعد التنقل
        if (window.innerWidth <= 992 && sidebar) {
            sidebar.classList.remove('active');
        }
    }

    // تعيين مُستمع حدث النقر على جميع روابط التنقل
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            const targetId = e.currentTarget.getAttribute('data-target');
            showSection(targetId);
        });
    });

    // ===========================================
    // 2. وظيفة الشريط الجانبي (Sidebar Toggle)
    // ===========================================

    const sidebarToggle = document.getElementById('sidebar-toggle');
    
    if (sidebarToggle && sidebar) {
        sidebarToggle.addEventListener('click', () => {
            sidebar.classList.toggle('active');
            // ملاحظة: لإغلاق الشريط الجانبي بالنقر خارجياً، ستحتاج لإضافة طبقة تراكب (Overlay)
        });
    }

    // ===========================================
    // 3. وظيفة مؤشرات التقدم (Skills Progress Bars)
    // ===========================================

    function activateProgressBars() {
        const progressBars = document.querySelectorAll('.progress');
        
        // استخدام Intersection Observer لتفعيل الشريط فقط عند ظهوره في مجال الرؤية
        const observerOptions = {
            root: null,
            rootMargin: '0px',
            threshold: 0.1 // تفعيل عندما يظهر 10% من العنصر
        };

        const observer = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const bar = entry.target;
                    const progressValue = bar.getAttribute('data-progress');
                    bar.style.width = progressValue + '%';
                    // إيقاف المراقبة بعد التفعيل لمرة واحدة
                    observer.unobserve(bar); 
                }
            });
        }, observerOptions);

        progressBars.forEach(bar => {
            // للتأكد من أن شريط التقدم يبدأ من الصفر قبل المراقبة
            bar.style.width = '0%'; 
            observer.observe(bar);
        });
    }

    // تفعيل مؤشرات التقدم
    activateProgressBars();

    // ===========================================
    // 4. وظيفة بوت الدردشة البسيط (Chatbot Demo)
    // ===========================================

    const chatWindow = document.getElementById('chat-window');
    const userInput = document.getElementById('user-input');
    const sendBtn = document.getElementById('send-btn');

    // رسالة الترحيب الافتتاحية من البوت
    if (chatWindow) {
        displayMessage('مرحباً! أنا مساعد معرض أعمال أحمد. كيف يمكنني أن أقدم لك ملخصاً عن مهاراته أو خبراته؟', 'bot');
    }

    // قاعدة بيانات الردود البسيطة
    const responses = {
        'الخبرات': 'أنا متخصص في إدارة قواعد البيانات (Oracle/SQL Server) وتطوير تطبيقات Flutter. اطلع على قسم الخبرات لمزيد من التفاصيل.',
        'المهارات': 'مهاراتي تشمل Python, Java, C#, PHP, JavaScript, بالإضافة إلى Dart/Flutter. يمكنني التعامل مع تحديات برمجية متنوعة.',
        'التعليم': 'أنا طالب سنة ثالثة في بكالوريوس تقنية المعلومات بجامعة الرازي. تجد تفاصيل التعليم في القسم المخصص.',
        'المشاريع': 'لدي مشاريع في تطوير الويب (PHP/MySQL)، تطبيقات الموبايل (Flutter)، وأنظمة إدارة المعلومات (Oracle APEX). تفضل بزيارة قسم المشاريع.',
        'افتراضية': 'عفواً، أنا بوت بسيط. يمكنك طرح أسئلة حول "الخبرات"، "المهارات"، "التعليم"، أو "المشاريع".',
        'مرحبا': 'أهلاً بك! كيف يمكنني مساعدتك اليوم؟',
        'مرحبا بك': 'شكراً لك! أنا هنا لأقدم لك ملخصاً عن معرض أعمال أحمد.'
    };

    function displayMessage(text, sender) {
        if (!chatWindow) return; // تحقق من وجود نافذة الدردشة

        const messageDiv = document.createElement('div');
        messageDiv.classList.add('message', `${sender}-message`);

        const avatarDiv = document.createElement('div');
        avatarDiv.classList.add('avatar');
        // استخدام Font Awesome icons
        avatarDiv.innerHTML = sender === 'bot' ? '<i class="fas fa-robot"></i>' : '<i class="fas fa-user"></i>';

        const textDiv = document.createElement('div');
        textDiv.classList.add('text');
        textDiv.textContent = text;

        if (sender === 'bot') {
            messageDiv.appendChild(avatarDiv);
            messageDiv.appendChild(textDiv);
        } else {
            messageDiv.appendChild(textDiv);
            messageDiv.appendChild(avatarDiv);
        }

        chatWindow.appendChild(messageDiv);
        // التمرير لأسفل تلقائياً
        chatWindow.scrollTop = chatWindow.scrollHeight;
    }

    function getBotResponse(userMessage) {
        const lowerCaseMsg = userMessage.toLowerCase().trim();

        // فحص الكلمات الرئيسية للردود المعرفة (يمكن تحسين هذه الآلية باستخدام التعبيرات المنتظمة)
        for (const key in responses) {
            if (lowerCaseMsg.includes(key.toLowerCase())) {
                return responses[key];
            }
        }
        return responses['افتراضية'];
    }

    function handleChat() {
        if (!userInput || !chatWindow) return;

        const message = userInput.value.trim();
        if (message === '') return;

        displayMessage(message, 'user');
        userInput.value = '';

        // تأخير بسيط لإعطاء إحساس بالمعالجة
        setTimeout(() => {
            const botResponse = getBotResponse(message);
            displayMessage(botResponse, 'bot');
        }, 800);
    }

    if (sendBtn) {
        sendBtn.addEventListener('click', handleChat);
    }

    // معالجة زر الإدخال (Enter)
    if (userInput) {
        userInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                e.preventDefault(); // منع السطر الجديد
                handleChat();
            }
        });
    }
    
    // ===========================================
    // 5. تهيئة المظهر (القسم الافتراضي النشط)
    // ===========================================
    // يتم استدعاء showSection('hero') في بداية الملف لتعيين القسم الأولي النشط وضمان عمل التنسيقات.

});