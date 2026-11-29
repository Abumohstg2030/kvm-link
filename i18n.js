/* ============================================================
   KVM Link site — translations + language switching.
   Markup hooks:
     data-i18n="key"              -> textContent
     data-i18n-html="key"         -> innerHTML (only for strings we wrote, with <code class="chip">)
     data-i18n-placeholder="key"  -> placeholder
     data-i18n-aria="key"         -> aria-label
   Language is saved in localStorage ("kvm_lang").
   ============================================================ */
(function () {
  var D = {
    en: {
      "meta.home": "KVM Link: use your laptop's mouse and keyboard on your Android phone",
      "meta.download": "Download and guide - KVM Link",
      "meta.feedback": "Feedback and ticket tracking - KVM Link",

      "a11y.skip": "Skip to content",
      "a11y.nav": "Main navigation",
      "a11y.lang": "Language",
      "nav.home": "Home",
      "nav.download": "Download & Guide",
      "nav.feedback": "Feedback & Tracking",
      "footer.rights": "© 2026 Deku (ديكو). All rights reserved. Intellectual property belongs to Deku.",
      "toast.copied": "Copied",
      "toast.copyFail": "Couldn't copy. Select it and copy by hand.",

      /* ---------- Home: hero ---------- */
      "hero.title": "Use your laptop's mouse and keyboard on your phone",
      "hero.sub": "Push your cursor off the edge of your Windows screen and it lands on your Android phone. Type, click and share the clipboard over USB or Wi-Fi. The core is written in Rust, so it barely touches your RAM or CPU.",
      "hero.cta.download": "Download KVM Link",
      "hero.cta.feedback": "Send feedback",
      "hero.demo.caption": "The cursor leaves the laptop through the right edge and continues on the phone.",
      "hero.demo.label": "Animation: a cursor moving from a laptop screen to a phone",

      /* ---------- Home: showcase ---------- */
      "show.title": "Try the app before you install it",
      "show.sub": "This is a working mockup of the Windows app. Pick an edge, switch between USB and Wi-Fi, and start a session.",
      "app.title": "KVM Link",
      "app.conn": "Connection",
      "app.usb": "USB",
      "app.wifi": "Wi-Fi",
      "app.edge": "Screen edge",
      "app.edge.left": "Left",
      "app.edge.right": "Right",
      "app.edge.top": "Top",
      "app.edge.bottom": "Bottom",
      "app.pair.title": "Wi-Fi Pair",
      "app.pair.addr": "Pairing IP:Port",
      "app.pair.code": "6-digit code",
      "app.pair.btn": "Pair",
      "app.pair.done": "Paired with the phone",
      "app.phone.addr": "Phone IP:Port",
      "app.connect": "Connect",
      "app.start": "Start KVM",
      "app.stop": "Stop KVM",
      "app.status.stopped": "Stopped",
      "app.status.usb": "Phone detected over USB",
      "app.status.wifi": "Connected over Wi-Fi",
      "app.status.noaddr": "Enter the phone's IP:Port and click Connect first",
      "app.status.running.left": "Running. Move the cursor past the left edge.",
      "app.status.running.right": "Running. Move the cursor past the right edge.",
      "app.status.running.top": "Running. Move the cursor past the top edge.",
      "app.status.running.bottom": "Running. Move the cursor past the bottom edge.",
      "app.language": "App language",

      "feat.title": "What it does",
      "feat.ram.t": "Light on your laptop",
      "feat.ram.d": "Rust and Tauri keep KVM Link at around 15-30 MB of RAM and almost no CPU while it sits idle.",
      "feat.edge.t": "Screen-edge handoff",
      "feat.edge.d": "Choose Left, Right, Top or Bottom. Push the cursor past that edge and it keeps going on the phone.",
      "feat.uhid.t": "Real mouse and keyboard on Android",
      "feat.uhid.d": "Input is injected through native Android UHID, so the phone treats it like a physical mouse and keyboard.",
      "feat.clip.t": "Clipboard sync",
      "feat.clip.d": "Copy on one device and paste on the other. It works with <code class=\"chip\">Ctrl+C</code> and <code class=\"chip\">Win+V</code>.",
      "feat.exit.t": "Instant way back",
      "feat.exit.d": "Press <code class=\"chip\">Left Alt + Esc</code> and control returns to Windows right away.",

      /* ---------- Download ---------- */
      "dl.title": "Download KVM Link",
      "dl.sub": "You need both pieces: the installer for your Windows laptop and the companion app for your phone.",
      "dl.win.title": "Windows installer",
      "dl.win.desc": "Installs KVM Link together with the bridge tools it needs to talk to Android. You don't need Java on Windows.",
      "dl.win.btn": "Download setup.exe",
      "dl.win.badge": "Rust + Tauri",
      "dl.and.title": "Android companion",
      "dl.and.desc": "KVM Launcher runs on the phone you want to control. Your browser may ask you to allow installs from this source.",
      "dl.and.btn": "Download app.apk",
      "dl.and.badge": "Android 11+",
      "dl.notset": "This download link isn't set up yet. Try again later.",
      "dl.starting": "Starting your download...",
      "owner.title": "Owner setup: add your download links",
      "owner.note": "Visitors can see this box. Delete the whole <details> block from download.html once your links work.",
      "owner.s1": "On GitHub, open the repository you use for releases and click <strong>Releases</strong>, then <strong>Draft a new release</strong>.",
      "owner.s2": "Create a tag such as <code class=\"chip\">v1.0.0</code> and drag <code class=\"chip\">setup.exe</code> and <code class=\"chip\">app.apk</code> into the attachments area.",
      "owner.s3": "Click <strong>Publish release</strong>. Right-click each file under Assets and copy the link address.",
      "owner.s4": "Paste the two links into <code class=\"chip\">config.js</code> under <code class=\"chip\">downloads.windows</code> and <code class=\"chip\">downloads.android</code>, update <code class=\"chip\">version</code>, then commit.",

      "guide.title": "How to set it up",
      "guide.install.title": "Install on Windows",
      "guide.install.p1": "Run <code class=\"chip\">setup.exe</code>. The installer puts KVM Link on your PC along with the bridge tools it uses to talk to your phone, so there's no Java runtime to install on Windows.",
      "guide.install.p2": "The core is built with Rust and Tauri. That's why KVM Link stays around <strong>15-30 MB of RAM</strong>, uses almost no CPU when idle, and passes input at the OS level without a delay you'd notice.",
      "tab.usb": "USB cable",
      "tab.wifi": "Wi-Fi",
      "tab.label": "Connection method",

      "usb.s1.t": "Turn on USB debugging on the phone",
      "usb.s1.d": "Open <code class=\"chip\">Settings &gt; About phone</code> and tap <code class=\"chip\">Build number</code> 7 times. Then go to <code class=\"chip\">Settings &gt; System &gt; Developer options</code> and switch on <code class=\"chip\">USB debugging</code>.",
      "usb.s2.t": "Install the Android app and plug in",
      "usb.s2.d": "Install <code class=\"chip\">app.apk</code> (KVM Launcher), then connect the phone with a USB cable. When the RSA fingerprint dialog shows up, tick <em>Always allow from this computer</em> and tap <code class=\"chip\">Allow</code>.",
      "usb.s3.t": "Start KVM on Windows",
      "usb.s3.d": "Open <strong>KVM Link</strong>, pick the screen edge you want to cross (Left, Right, Top or Bottom) and click <strong>Start KVM</strong>. Move the cursor past that edge to control the phone.",
      "usb.s3.d2": "Share the clipboard with <code class=\"chip\">Ctrl+C</code> and <code class=\"chip\">Win+V</code>. Press <code class=\"chip\">Left Alt + Esc</code> whenever you want to jump back to Windows.",

      "wifi.intro": "Your laptop and your phone must be on the <strong>same Wi-Fi network</strong>.",
      "wifi.a.title": "Method A: Wireless debugging",
      "wifi.a.badge": "Recommended, Android 11+",
      "wifi.a.s1.t": "Open Wireless debugging",
      "wifi.a.s1.d": "Go to <code class=\"chip\">Settings &gt; Developer options &gt; Wireless debugging</code>. Turn it on, then tap its title to open the screen.",
      "wifi.a.s2.t": "Pair once",
      "wifi.a.s2.d": "Tap <code class=\"chip\">Pair device with pairing code</code>. The phone shows a temporary <code class=\"chip\">IP:Port</code> (for example <code class=\"chip\">192.168.1.20:37123</code>) and a 6-digit pairing code. Type both into the <strong>Wi-Fi Pair</strong> box in KVM Link and click <strong>Pair</strong>. You only do this the first time.",
      "wifi.a.s3.t": "Connect and start",
      "wifi.a.s3.d": "Back on the Wireless debugging screen, read the main <code class=\"chip\">IP address &amp; Port</code> (for example <code class=\"chip\">192.168.1.20:41235</code>). Enter it in KVM Link, click <strong>Connect</strong>, then press <strong>Start KVM</strong>.",
      "wifi.b.title": "Method B: Direct IP",
      "wifi.b.badge": "When ADB TCP/IP 5555 is active",
      "wifi.b.s1.t": "Copy the phone's IP address",
      "wifi.b.s1.d": "Open <code class=\"chip\">Settings &gt; Wi-Fi</code>, tap the network you're connected to and copy the <code class=\"chip\">IP address</code> (for example <code class=\"chip\">192.168.1.20</code>).",
      "wifi.b.s2.t": "Connect and start",
      "wifi.b.s2.d": "Paste only the IP into KVM Link. It adds <code class=\"chip\">:5555</code> for you. Click <strong>Connect</strong>, then <strong>Start KVM</strong>.",

      /* ---------- Feedback ---------- */
      "fb.title": "Suggestions and complaints",
      "fb.sub": "Tell me what's missing or what broke. Complaints get a ticket number you can use below to check progress.",
      "fb.type": "What are you sending?",
      "fb.type.suggestion": "Suggestion",
      "fb.type.complaint": "Complaint",
      "fb.name": "Name",
      "fb.discord": "Discord username",
      "fb.discord.ph": "@username",
      "fb.email": "Contact email",
      "fb.email.ph": "you@example.com",
      "fb.optional": "optional",
      "fb.platform": "Affected app",
      "fb.platform.windows": "Windows app",
      "fb.platform.android": "Android app",
      "fb.issue": "What kind of problem is it?",
      "fb.issue.usb": "USB connection / device not detected",
      "fb.issue.wifi": "Wi-Fi pairing failed, or IP and port error",
      "fb.issue.mouse": "Mouse cursor lag or screen-edge switching",
      "fb.issue.keyboard": "Keyboard layout or shortcut issue",
      "fb.issue.clipboard": "Clipboard sync not working",
      "fb.issue.launcher": "Android launcher permissions / accessibility",
      "fb.issue.other": "Other",
      "fb.msg.suggestion": "Your suggestion",
      "fb.msg.complaint": "Describe the problem",
      "fb.msg.suggestion.ph": "What would make KVM Link better for you?",
      "fb.msg.complaint.ph": "What happened, what you expected, and which connection you were using (USB or Wi-Fi).",
      "fb.contact.hint": "Leave an email or Discord username if you want a reply.",
      "fb.send.suggestion": "Send suggestion",
      "fb.send.complaint": "Send complaint",
      "fb.sending": "Sending...",
      "fb.err.required": "Please fill in this field.",
      "fb.err.email": "That email doesn't look right.",
      "fb.err.short": "Please write a little more (at least 5 characters).",
      "fb.err.send": "It didn't send. Check your connection and try again.",
      "fb.err.config": "The site isn't connected to its database yet.",
      "fb.ok.suggestion.t": "Suggestion received",
      "fb.ok.suggestion.d": "Thanks. I read every one of these.",
      "fb.ok.complaint.t": "Complaint received",
      "fb.ok.complaint.d": "Save this ticket number. You'll need it to check the status of your complaint.",
      "fb.ok.again": "Send another",
      "fb.copy": "Copy ticket ID",

      "tr.title": "Track a complaint",
      "tr.sub": "Enter the ticket ID you received when you sent your complaint.",
      "tr.label": "Ticket ID",
      "tr.ph": "D-1001",
      "tr.btn": "Track complaint",
      "tr.loading": "Looking it up...",
      "tr.err.empty": "Enter a ticket ID like D-1001.",
      "tr.err.format": "Ticket IDs look like D-1001.",
      "tr.err.notfound": "No complaint found with that ticket ID. Check it and try again.",
      "tr.err.fail": "Couldn't reach the server. Try again in a moment.",
      "tr.status": "Status",
      "tr.reply": "Reply",
      "tr.platform": "App",
      "tr.issue": "Problem type",
      "tr.date": "Sent on",
      "tr.note": "Note from Deku",
      "st.pending": "Pending",
      "st.viewed": "Viewed",
      "st.resolved": "Resolved",
      "rc.none": "Awaiting reply",
      "rc.email": "Replied by email",
      "rc.discord": "Replied on Discord",
      "rc.both": "Replied by email and Discord",
    },

    ar: {
      "meta.home": "KVM Link: استخدم ماوس وكيبورد اللابتوب على هاتف الأندرويد",
      "meta.download": "التحميل والدليل - KVM Link",
      "meta.feedback": "الاقتراحات والشكاوى وتتبع التذاكر - KVM Link",

      "a11y.skip": "تخطَّ إلى المحتوى",
      "a11y.nav": "القائمة الرئيسية",
      "a11y.lang": "اللغة",
      "nav.home": "الرئيسية",
      "nav.download": "التحميل والدليل",
      "nav.feedback": "الاقتراحات والشكاوى",
      "footer.rights": "© 2026 ديكو (Deku). جميع الحقوق محفوظة والملكية الفكرية تابعة لـ ديكو.",
      "toast.copied": "تم النسخ",
      "toast.copyFail": "ماقدرناش ننسخ. حدّد النص وانسخه بإيدك.",

      "hero.title": "استخدم ماوس وكيبورد اللابتوب على هاتفك",
      "hero.sub": "حرّك المؤشر خارج حافة شاشة الويندوز وهيدخل مباشرة على هاتف الأندرويد. اكتب، اضغط، وانقل الحافظة بين الجهازين عبر USB أو Wi-Fi. النواة مكتوبة بلغة Rust، فاستهلاكها للرام والمعالج شبه معدوم.",
      "hero.cta.download": "حمّل KVM Link",
      "hero.cta.feedback": "ابعت رأيك",
      "hero.demo.caption": "المؤشر يخرج من اللابتوب عبر الحافة اليمنى ويكمل على الهاتف.",
      "hero.demo.label": "رسم متحرك: مؤشر ماوس ينتقل من شاشة لابتوب إلى هاتف",

      "show.title": "جرّب البرنامج قبل ما تنزّله",
      "show.sub": "ده نموذج شغّال لبرنامج الويندوز. اختار حافة، بدّل بين USB وWi-Fi، وابدأ الجلسة.",
      "app.title": "KVM Link",
      "app.conn": "الاتصال",
      "app.usb": "USB",
      "app.wifi": "Wi-Fi",
      "app.edge": "حافة الانتقال",
      "app.edge.left": "يسار",
      "app.edge.right": "يمين",
      "app.edge.top": "أعلى",
      "app.edge.bottom": "أسفل",
      "app.pair.title": "ربط Wi-Fi",
      "app.pair.addr": "IP:Port الخاص بالربط",
      "app.pair.code": "كود من 6 أرقام",
      "app.pair.btn": "اربط",
      "app.pair.done": "تم الربط مع الهاتف",
      "app.phone.addr": "IP:Port الخاص بالهاتف",
      "app.connect": "اتصل",
      "app.start": "ابدأ KVM",
      "app.stop": "أوقف KVM",
      "app.status.stopped": "متوقف",
      "app.status.usb": "تم التعرف على الهاتف عبر USB",
      "app.status.wifi": "متصل عبر Wi-Fi",
      "app.status.noaddr": "اكتب IP:Port الخاص بالهاتف واضغط اتصل أولًا",
      "app.status.running.left": "شغّال. حرّك المؤشر خارج الحافة اليسرى.",
      "app.status.running.right": "شغّال. حرّك المؤشر خارج الحافة اليمنى.",
      "app.status.running.top": "شغّال. حرّك المؤشر خارج الحافة العلوية.",
      "app.status.running.bottom": "شغّال. حرّك المؤشر خارج الحافة السفلية.",
      "app.language": "لغة البرنامج",

      "feat.title": "إيه اللي بيعمله",
      "feat.ram.t": "خفيف على اللابتوب",
      "feat.ram.d": "Rust وTauri بيخلّوا KVM Link ياخد حوالي 15-30 ميجابايت رام، وتقريبًا مفيش استهلاك للمعالج وهو واقف.",
      "feat.edge.t": "الانتقال من حافة الشاشة",
      "feat.edge.d": "اختار يسار أو يمين أو أعلى أو أسفل. عدّي بالمؤشر الحافة دي وهيكمل على الهاتف.",
      "feat.uhid.t": "ماوس وكيبورد حقيقيين على الأندرويد",
      "feat.uhid.d": "الإدخال بيوصل عن طريق UHID الأصلي في أندرويد، فالهاتف بيتعامل معاه كأنه ماوس وكيبورد فعليين.",
      "feat.clip.t": "مزامنة الحافظة",
      "feat.clip.d": "انسخ من جهاز والصق في التاني. بيشتغل مع <code class=\"chip\">Ctrl+C</code> و<code class=\"chip\">Win+V</code>.",
      "feat.exit.t": "رجوع فوري",
      "feat.exit.d": "اضغط <code class=\"chip\">Left Alt + Esc</code> والتحكم يرجع لويندوز في نفس اللحظة.",

      "dl.title": "حمّل KVM Link",
      "dl.sub": "محتاج الاتنين: ملف التثبيت للابتوب الويندوز، والتطبيق المرافق للهاتف.",
      "dl.win.title": "مثبّت الويندوز",
      "dl.win.desc": "بيثبّت KVM Link مع أدوات الربط اللي محتاجها للتواصل مع أندرويد. مش محتاج تنزّل Java على ويندوز.",
      "dl.win.btn": "حمّل setup.exe",
      "dl.win.badge": "Rust + Tauri",
      "dl.and.title": "تطبيق الأندرويد",
      "dl.and.desc": "KVM Launcher بيشتغل على الهاتف اللي عايز تتحكم فيه. ممكن المتصفح يطلب منك تسمح بالتثبيت من المصدر ده.",
      "dl.and.btn": "حمّل app.apk",
      "dl.and.badge": "أندرويد 11+",
      "dl.notset": "رابط التحميل ده لسه متظبطش. جرّب بعد شوية.",
      "dl.starting": "جاري بدء التحميل...",
      "owner.title": "إعداد المالك: ضيف روابط التحميل",
      "owner.note": "الزوار بيشوفوا الصندوق ده. امسح بلوك <details> كله من download.html بعد ما الروابط تشتغل.",
      "owner.s1": "على GitHub افتح الريبو اللي بتنشر فيه الإصدارات واضغط <strong>Releases</strong> ثم <strong>Draft a new release</strong>.",
      "owner.s2": "اعمل Tag زي <code class=\"chip\">v1.0.0</code> واسحب <code class=\"chip\">setup.exe</code> و<code class=\"chip\">app.apk</code> لمنطقة المرفقات.",
      "owner.s3": "اضغط <strong>Publish release</strong>. بعدها كليك يمين على كل ملف تحت Assets وانسخ عنوان الرابط.",
      "owner.s4": "الصق الرابطين في <code class=\"chip\">config.js</code> تحت <code class=\"chip\">downloads.windows</code> و<code class=\"chip\">downloads.android</code>، حدّث <code class=\"chip\">version</code>، وبعدين اعمل commit.",

      "guide.title": "إزاي تشغّله",
      "guide.install.title": "التثبيت على ويندوز",
      "guide.install.p1": "شغّل <code class=\"chip\">setup.exe</code>. المثبّت بينزّل KVM Link على جهازك ومعاه أدوات الربط اللي بيستخدمها للتواصل مع هاتفك، فمش محتاج تثبّت Java على ويندوز.",
      "guide.install.p2": "النواة مبنية بـ Rust وTauri. عشان كده KVM Link بيفضل حوالي <strong>15-30 ميجابايت رام</strong>، وتقريبًا مبيستهلكش معالج وهو واقف، وبينقل الإدخال على مستوى النظام من غير تأخير تحس بيه.",
      "tab.usb": "كابل USB",
      "tab.wifi": "Wi-Fi",
      "tab.label": "طريقة الاتصال",

      "usb.s1.t": "فعّل USB debugging على الهاتف",
      "usb.s1.d": "افتح <code class=\"chip\">Settings &gt; About phone</code> واضغط على <code class=\"chip\">Build number</code> سبع مرات. بعدها روح على <code class=\"chip\">Settings &gt; System &gt; Developer options</code> وشغّل <code class=\"chip\">USB debugging</code>.",
      "usb.s2.t": "ثبّت تطبيق الأندرويد ووصّل الكابل",
      "usb.s2.d": "ثبّت <code class=\"chip\">app.apk</code> (KVM Launcher) وبعدين وصّل الهاتف بكابل USB. لما تظهر رسالة بصمة RSA، علّم على <em>Always allow from this computer</em> واضغط <code class=\"chip\">Allow</code>.",
      "usb.s3.t": "ابدأ KVM على ويندوز",
      "usb.s3.d": "افتح <strong>KVM Link</strong>، اختار حافة الشاشة اللي هتعدّي منها (يسار أو يمين أو أعلى أو أسفل) واضغط <strong>ابدأ KVM</strong>. حرّك المؤشر خارج الحافة دي علشان تتحكم في الهاتف.",
      "usb.s3.d2": "زامن الحافظة بـ <code class=\"chip\">Ctrl+C</code> و<code class=\"chip\">Win+V</code>. واضغط <code class=\"chip\">Left Alt + Esc</code> في أي وقت علشان ترجع لويندوز.",

      "wifi.intro": "لازم اللابتوب والهاتف يكونوا على <strong>نفس شبكة الواي فاي</strong>.",
      "wifi.a.title": "الطريقة أ: Wireless debugging",
      "wifi.a.badge": "الأفضل، أندرويد 11+",
      "wifi.a.s1.t": "افتح Wireless debugging",
      "wifi.a.s1.d": "روح على <code class=\"chip\">Settings &gt; Developer options &gt; Wireless debugging</code>. شغّله، وبعدين اضغط على عنوانه علشان تفتح الشاشة.",
      "wifi.a.s2.t": "اعمل الربط مرة واحدة",
      "wifi.a.s2.d": "اضغط <code class=\"chip\">Pair device with pairing code</code>. الهاتف هيعرض <code class=\"chip\">IP:Port</code> مؤقت (مثلًا <code class=\"chip\">192.168.1.20:37123</code>) وكود ربط من 6 أرقام. اكتب الاتنين في خانة <strong>ربط Wi-Fi</strong> جوه KVM Link واضغط <strong>اربط</strong>. ده بيتعمل أول مرة بس.",
      "wifi.a.s3.t": "اتصل وابدأ",
      "wifi.a.s3.d": "ارجع لشاشة Wireless debugging واقرا الـ <code class=\"chip\">IP address &amp; Port</code> الرئيسي (مثلًا <code class=\"chip\">192.168.1.20:41235</code>). اكتبه في KVM Link، اضغط <strong>اتصل</strong>، وبعدين <strong>ابدأ KVM</strong>.",
      "wifi.b.title": "الطريقة ب: IP مباشر",
      "wifi.b.badge": "لما ADB TCP/IP على 5555 يكون شغّال",
      "wifi.b.s1.t": "انسخ عنوان IP الخاص بالهاتف",
      "wifi.b.s1.d": "افتح <code class=\"chip\">Settings &gt; Wi-Fi</code>، اضغط على الشبكة المتصل بيها وانسخ الـ <code class=\"chip\">IP address</code> (مثلًا <code class=\"chip\">192.168.1.20</code>).",
      "wifi.b.s2.t": "اتصل وابدأ",
      "wifi.b.s2.d": "الصق الـ IP بس في KVM Link. هو بيضيف <code class=\"chip\">:5555</code> لوحده. اضغط <strong>اتصل</strong> وبعدين <strong>ابدأ KVM</strong>.",

      "fb.title": "الاقتراحات والشكاوى",
      "fb.sub": "قولي إيه الناقص أو إيه اللي باظ. الشكاوى بياخدوا رقم تذكرة تقدر تتابع بيه حالتها من تحت.",
      "fb.type": "إنت بتبعت إيه؟",
      "fb.type.suggestion": "اقتراح",
      "fb.type.complaint": "شكوى",
      "fb.name": "الاسم",
      "fb.discord": "اسم مستخدم ديسكورد",
      "fb.discord.ph": "@username",
      "fb.email": "الإيميل للتواصل",
      "fb.email.ph": "you@example.com",
      "fb.optional": "اختياري",
      "fb.platform": "التطبيق المتأثر",
      "fb.platform.windows": "برنامج الويندوز",
      "fb.platform.android": "تطبيق الأندرويد",
      "fb.issue": "نوع المشكلة",
      "fb.issue.usb": "مشكلة الاتصال السلكي USB / عدم التعرف على الهاتف",
      "fb.issue.wifi": "فشل الربط اللاسلكي Wi-Fi أو مشكلة في IP والمنفذ",
      "fb.issue.mouse": "تأخر حركة الماوس أو مشكلة الانتقال من حافة الشاشة",
      "fb.issue.keyboard": "مشكلة في تخطيط الكيبورد أو الاختصارات",
      "fb.issue.clipboard": "مشكلة في مزامنة الحافظة بين الجهازين",
      "fb.issue.launcher": "مشكلة في أذونات لانشر الأندرويد أو تسهيل الاستخدام",
      "fb.issue.other": "أخرى",
      "fb.msg.suggestion": "اقتراحك",
      "fb.msg.complaint": "اشرح المشكلة",
      "fb.msg.suggestion.ph": "إيه اللي يخلّي KVM Link أحسن بالنسبة لك؟",
      "fb.msg.complaint.ph": "إيه اللي حصل، وكنت متوقع إيه، وكنت شغّال بأي اتصال (USB ولا Wi-Fi).",
      "fb.contact.hint": "سيب إيميل أو يوزر ديسكورد لو عايز حد يرد عليك.",
      "fb.send.suggestion": "ابعت الاقتراح",
      "fb.send.complaint": "ابعت الشكوى",
      "fb.sending": "جاري الإرسال...",
      "fb.err.required": "املا الخانة دي من فضلك.",
      "fb.err.email": "الإيميل ده شكله مش مظبوط.",
      "fb.err.short": "اكتب شوية كمان (5 حروف على الأقل).",
      "fb.err.send": "ماتبعتش. اتأكد من النت وجرّب تاني.",
      "fb.err.config": "الموقع لسه مش متوصّل بقاعدة البيانات.",
      "fb.ok.suggestion.t": "وصلني اقتراحك",
      "fb.ok.suggestion.d": "شكرًا. باقرا كل اقتراح بيوصلني.",
      "fb.ok.complaint.t": "وصلتني شكواك",
      "fb.ok.complaint.d": "احتفظ برقم التذكرة ده. هتحتاجه علشان تتابع حالة شكواك.",
      "fb.ok.again": "ابعت واحدة تانية",
      "fb.copy": "انسخ رقم التذكرة",

      "tr.title": "تتبّع شكوى",
      "tr.sub": "اكتب رقم التذكرة اللي وصلك لما بعت الشكوى.",
      "tr.label": "رقم التذكرة",
      "tr.ph": "D-1001",
      "tr.btn": "تتبع الشكوى",
      "tr.loading": "جاري البحث...",
      "tr.err.empty": "اكتب رقم تذكرة زي D-1001.",
      "tr.err.format": "رقم التذكرة شكله D-1001.",
      "tr.err.notfound": "مفيش شكوى بالرقم ده. راجع الرقم وجرّب تاني.",
      "tr.err.fail": "ماقدرناش نوصل للسيرفر. جرّب تاني بعد لحظة.",
      "tr.status": "الحالة",
      "tr.reply": "الرد",
      "tr.platform": "التطبيق",
      "tr.issue": "نوع المشكلة",
      "tr.date": "تاريخ الإرسال",
      "tr.note": "ملاحظة من ديكو",
      "st.pending": "معلقة",
      "st.viewed": "تمت مشاهدتها",
      "st.resolved": "تم حلها",
      "rc.none": "في انتظار الرد",
      "rc.email": "تم الرد عبر الإيميل",
      "rc.discord": "تم الرد عبر الديسكورد",
      "rc.both": "تم الرد عبر الإيميل والديسكورد",
    },
  };

  var KEY = "kvm_lang";
  var listeners = [];
  var current = "en";

  function stored() {
    try { var v = localStorage.getItem(KEY); return v === "ar" || v === "en" ? v : null; } catch (e) { return null; }
  }

  function t(key) {
    return (D[current] && D[current][key]) || D.en[key] || key;
  }

  function apply(root) {
    root = root || document;
    root.querySelectorAll("[data-i18n]").forEach(function (el) { el.textContent = t(el.getAttribute("data-i18n")); });
    root.querySelectorAll("[data-i18n-html]").forEach(function (el) { el.innerHTML = t(el.getAttribute("data-i18n-html")); });
    root.querySelectorAll("[data-i18n-placeholder]").forEach(function (el) { el.setAttribute("placeholder", t(el.getAttribute("data-i18n-placeholder"))); });
    root.querySelectorAll("[data-i18n-aria]").forEach(function (el) { el.setAttribute("aria-label", t(el.getAttribute("data-i18n-aria"))); });
    var metaKey = document.body && document.body.getAttribute("data-meta");
    if (metaKey) document.title = t(metaKey);
  }

  function setLang(lang, silent) {
    if (lang !== "ar" && lang !== "en") lang = "en";
    current = lang;
    var html = document.documentElement;
    html.setAttribute("lang", lang);
    html.setAttribute("dir", lang === "ar" ? "rtl" : "ltr");
    try { localStorage.setItem(KEY, lang); } catch (e) { /* private mode */ }
    document.querySelectorAll("[data-lang-btn]").forEach(function (b) {
      b.setAttribute("aria-pressed", b.getAttribute("data-lang-btn") === lang ? "true" : "false");
    });
    apply();
    if (!silent) listeners.forEach(function (fn) { fn(lang); });
  }

  function init() {
    // Default: saved choice, else the browser language (Arabic browsers get Arabic).
    var start = stored() || ((navigator.language || "").toLowerCase().indexOf("ar") === 0 ? "ar" : "en");
    setLang(start, true);
    document.addEventListener("click", function (e) {
      var b = e.target.closest("[data-lang-btn]");
      if (b) setLang(b.getAttribute("data-lang-btn"));
    });
  }

  window.I18N = {
    t: t,
    apply: apply,
    setLang: setLang,
    init: init,
    lang: function () { return current; },
    onChange: function (fn) { listeners.push(fn); },
  };
})();
