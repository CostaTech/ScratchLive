/**
 * ScratchLive: traduzioni dei testi del collab (pulsante "Collabora" e indicatore della stanza).
 *
 * Vengono unite ai messaggi di scratch-l10n in reducers/locales.js, così seguono la lingua scelta
 * dal menu del mondo come il resto dell'editor. Le lingue senza traduzione usano l'inglese.
 *
 * Ogni riga segue l'ordine di KEYS. Per correggere o aggiungere una lingua basta modificare la sua
 * riga (il codice è quello di scratch-l10n, es. 'pt-br', 'zh-cn').
 */

export const KEYS = [
    'collaborate', // pulsante nella barra menu
    'collaborateTooltip', // suggerimento del pulsante
    'online', // "{count} online" accanto al pallino verde
    'copyLink', // pulsante
    'copied', // conferma dopo la copia
    'connecting',
    'reconnecting',
    'error',
    'roomTooltip', // suggerimento sull'indicatore: {room} = codice stanza, {count} = persone
    'copyPrompt' // finestra di riserva se il browser non permette di copiare
];

export const ID_PREFIX = 'scratchLive.collab.';

/* eslint-disable max-len */
const TRANSLATIONS = {
    'en': ['Collaborate', 'Create a room and edit this project together with others', '{count} online', 'Copy link', 'Copied!', 'Connecting…', 'Reconnecting…', 'Error', 'Room {room} · people online: {count}', 'Copy this link and send it to the others:'],
    'it': ['Collabora', 'Crea una stanza e modifica questo progetto insieme ad altri', '{count} online', 'Copia link', 'Copiato!', 'Connessione…', 'Riconnessione…', 'Errore', 'Stanza {room} · persone online: {count}', 'Copia questo link e mandalo agli altri:'],
    'es': ['Colaborar', 'Crea una sala y edita este proyecto junto con otras personas', '{count} en línea', 'Copiar enlace', '¡Copiado!', 'Conectando…', 'Reconectando…', 'Error', 'Sala {room} · personas en línea: {count}', 'Copia este enlace y envíalo a los demás:'],
    'es-419': ['Colaborar', 'Crea una sala y edita este proyecto junto con otras personas', '{count} en línea', 'Copiar enlace', '¡Copiado!', 'Conectando…', 'Reconectando…', 'Error', 'Sala {room} · personas en línea: {count}', 'Copia este enlace y envíalo a los demás:'],
    'pt': ['Colaborar', 'Cria uma sala e edita este projeto com outras pessoas', '{count} online', 'Copiar ligação', 'Copiado!', 'A ligar…', 'A religar…', 'Erro', 'Sala {room} · pessoas online: {count}', 'Copia esta ligação e envia-a aos outros:'],
    'pt-br': ['Colaborar', 'Crie uma sala e edite este projeto junto com outras pessoas', '{count} online', 'Copiar link', 'Copiado!', 'Conectando…', 'Reconectando…', 'Erro', 'Sala {room} · pessoas online: {count}', 'Copie este link e envie para os outros:'],
    'fr': ['Collaborer', 'Crée un salon et modifie ce projet avec d’autres personnes', '{count} en ligne', 'Copier le lien', 'Copié !', 'Connexion…', 'Reconnexion…', 'Erreur', 'Salon {room} · personnes en ligne : {count}', 'Copie ce lien et envoie-le aux autres :'],
    'de': ['Zusammenarbeiten', 'Erstelle einen Raum und bearbeite dieses Projekt gemeinsam mit anderen', '{count} online', 'Link kopieren', 'Kopiert!', 'Verbinde…', 'Verbinde erneut…', 'Fehler', 'Raum {room} · Personen online: {count}', 'Kopiere diesen Link und schicke ihn den anderen:'],
    'nl': ['Samenwerken', 'Maak een ruimte en bewerk dit project samen met anderen', '{count} online', 'Link kopiëren', 'Gekopieerd!', 'Verbinden…', 'Opnieuw verbinden…', 'Fout', 'Ruimte {room} · mensen online: {count}', 'Kopieer deze link en stuur hem naar de anderen:'],
    'ca': ['Col·labora', 'Crea una sala i edita aquest projecte amb altres persones', '{count} en línia', 'Copia l’enllaç', 'Copiat!', 'Connectant…', 'Reconnectant…', 'Error', 'Sala {room} · persones en línia: {count}', 'Copia aquest enllaç i envia’l als altres:'],
    'gl': ['Colaborar', 'Crea unha sala e edita este proxecto con outras persoas', '{count} en liña', 'Copiar ligazón', 'Copiado!', 'Conectando…', 'Reconectando…', 'Erro', 'Sala {room} · persoas en liña: {count}', 'Copia esta ligazón e envíalla aos demais:'],
    'eu': ['Elkarlanean aritu', 'Sortu gela bat eta editatu proiektu hau beste batzuekin', '{count} konektatuta', 'Kopiatu esteka', 'Kopiatuta!', 'Konektatzen…', 'Berriro konektatzen…', 'Errorea', '{room} gela · konektatutako pertsonak: {count}', 'Kopiatu esteka hau eta bidali besteei:'],
    'ast': ['Collaborar', 'Crea una sala y edita esti proyeutu con otres persones', '{count} en llinia', 'Copiar enllaz', '¡Copióse!', 'Coneutando…', 'Reconeutando…', 'Fallu', 'Sala {room} · persones en llinia: {count}', 'Copia esti enllaz y unvíalu a los demás:'],
    'oc': ['Collaborar', 'Crea una sala e modifica aqueste projècte amb d’autras personas', '{count} en linha', 'Copiar lo ligam', 'Copiat !', 'Connexion…', 'Reconnexion…', 'Error', 'Sala {room} · personas en linha : {count}', 'Copia aqueste ligam e manda-lo als autres :'],
    'ro': ['Colaborează', 'Creează o cameră și editează acest proiect împreună cu alții', '{count} online', 'Copiază linkul', 'Copiat!', 'Se conectează…', 'Se reconectează…', 'Eroare', 'Camera {room} · persoane online: {count}', 'Copiază acest link și trimite-l celorlalți:'],
    'pl': ['Współpracuj', 'Utwórz pokój i edytuj ten projekt razem z innymi', '{count} online', 'Kopiuj link', 'Skopiowano!', 'Łączenie…', 'Ponowne łączenie…', 'Błąd', 'Pokój {room} · osoby online: {count}', 'Skopiuj ten link i wyślij go innym:'],
    'cs': ['Spolupracovat', 'Vytvoř místnost a upravuj tento projekt společně s ostatními', '{count} online', 'Kopírovat odkaz', 'Zkopírováno!', 'Připojování…', 'Opětovné připojování…', 'Chyba', 'Místnost {room} · lidé online: {count}', 'Zkopíruj tento odkaz a pošli ho ostatním:'],
    'sk': ['Spolupracovať', 'Vytvor miestnosť a upravuj tento projekt spolu s ostatnými', '{count} online', 'Kopírovať odkaz', 'Skopírované!', 'Pripája sa…', 'Znova sa pripája…', 'Chyba', 'Miestnosť {room} · ľudia online: {count}', 'Skopíruj tento odkaz a pošli ho ostatným:'],
    'sl': ['Sodeluj', 'Ustvari sobo in urejaj ta projekt skupaj z drugimi', '{count} na spletu', 'Kopiraj povezavo', 'Kopirano!', 'Povezovanje…', 'Ponovno povezovanje…', 'Napaka', 'Soba {room} · ljudje na spletu: {count}', 'Kopiraj to povezavo in jo pošlji drugim:'],
    'hr': ['Surađuj', 'Stvori sobu i uređuj ovaj projekt zajedno s drugima', '{count} na mreži', 'Kopiraj poveznicu', 'Kopirano!', 'Povezivanje…', 'Ponovno povezivanje…', 'Pogreška', 'Soba {room} · osobe na mreži: {count}', 'Kopiraj ovu poveznicu i pošalji je drugima:'],
    'sr': ['Сарађуј', 'Направи собу и уређуј овај пројекат заједно са другима', '{count} на мрежи', 'Копирај везу', 'Копирано!', 'Повезивање…', 'Поновно повезивање…', 'Грешка', 'Соба {room} · особе на мрежи: {count}', 'Копирај ову везу и пошаљи је другима:'],
    'bg': ['Сътрудничи', 'Създай стая и редактирай този проект заедно с други', '{count} на линия', 'Копирай връзката', 'Копирано!', 'Свързване…', 'Повторно свързване…', 'Грешка', 'Стая {room} · хора на линия: {count}', 'Копирай тази връзка и я изпрати на другите:'],
    'ru': ['Работать вместе', 'Создай комнату и редактируй этот проект вместе с другими', '{count} в сети', 'Копировать ссылку', 'Скопировано!', 'Подключение…', 'Переподключение…', 'Ошибка', 'Комната {room} · в сети: {count}', 'Скопируй эту ссылку и отправь её остальным:'],
    'uk': ['Працювати разом', 'Створи кімнату й редагуй цей проєкт разом з іншими', '{count} у мережі', 'Копіювати посилання', 'Скопійовано!', 'Підключення…', 'Повторне підключення…', 'Помилка', 'Кімната {room} · у мережі: {count}', 'Скопіюй це посилання й надішли його іншим:'],
    'be': ['Працаваць разам', 'Стварыце пакой і рэдагуйце гэты праект разам з іншымі', '{count} у сетцы', 'Капіяваць спасылку', 'Скапіявана!', 'Падключэнне…', 'Паўторнае падключэнне…', 'Памылка', 'Пакой {room} · у сетцы: {count}', 'Скапіюйце гэту спасылку і адпраўце яе іншым:'],
    'lv': ['Sadarboties', 'Izveido istabu un rediģē šo projektu kopā ar citiem', '{count} tiešsaistē', 'Kopēt saiti', 'Nokopēts!', 'Savienojas…', 'Atkārtoti savienojas…', 'Kļūda', 'Istaba {room} · tiešsaistē: {count}', 'Nokopē šo saiti un nosūti to citiem:'],
    'lt': ['Bendradarbiauti', 'Sukurk kambarį ir redaguok šį projektą kartu su kitais', '{count} prisijungę', 'Kopijuoti nuorodą', 'Nukopijuota!', 'Jungiamasi…', 'Jungiamasi iš naujo…', 'Klaida', 'Kambarys {room} · prisijungę: {count}', 'Nukopijuok šią nuorodą ir nusiųsk ją kitiems:'],
    'et': ['Tee koostööd', 'Loo ruum ja muuda seda projekti koos teistega', '{count} võrgus', 'Kopeeri link', 'Kopeeritud!', 'Ühendamine…', 'Uuesti ühendamine…', 'Viga', 'Ruum {room} · võrgus: {count}', 'Kopeeri see link ja saada see teistele:'],
    'fi': ['Tee yhteistyötä', 'Luo huone ja muokkaa tätä projektia yhdessä muiden kanssa', '{count} paikalla', 'Kopioi linkki', 'Kopioitu!', 'Yhdistetään…', 'Yhdistetään uudelleen…', 'Virhe', 'Huone {room} · paikalla: {count}', 'Kopioi tämä linkki ja lähetä se muille:'],
    'sv': ['Samarbeta', 'Skapa ett rum och redigera projektet tillsammans med andra', '{count} online', 'Kopiera länk', 'Kopierad!', 'Ansluter…', 'Ansluter igen…', 'Fel', 'Rum {room} · personer online: {count}', 'Kopiera den här länken och skicka den till de andra:'],
    'da': ['Samarbejd', 'Opret et rum og rediger projektet sammen med andre', '{count} online', 'Kopiér link', 'Kopieret!', 'Forbinder…', 'Forbinder igen…', 'Fejl', 'Rum {room} · personer online: {count}', 'Kopiér dette link og send det til de andre:'],
    'nb': ['Samarbeid', 'Opprett et rom og rediger prosjektet sammen med andre', '{count} pålogget', 'Kopier lenke', 'Kopiert!', 'Kobler til…', 'Kobler til på nytt…', 'Feil', 'Rom {room} · pålogget: {count}', 'Kopier denne lenken og send den til de andre:'],
    'nn': ['Samarbeid', 'Opprett eit rom og rediger prosjektet saman med andre', '{count} pålogga', 'Kopier lenkje', 'Kopiert!', 'Koplar til…', 'Koplar til på nytt…', 'Feil', 'Rom {room} · pålogga: {count}', 'Kopier denne lenkja og send ho til dei andre:'],
    'is': ['Vinna saman', 'Búðu til herbergi og breyttu þessu verkefni með öðrum', '{count} tengd', 'Afrita tengil', 'Afritað!', 'Tengist…', 'Tengist aftur…', 'Villa', 'Herbergi {room} · tengd: {count}', 'Afritaðu þennan tengil og sendu hann til hinna:'],
    'hu': ['Együttműködés', 'Hozz létre egy szobát, és szerkeszd ezt a projektet másokkal együtt', '{count} online', 'Link másolása', 'Másolva!', 'Csatlakozás…', 'Újracsatlakozás…', 'Hiba', '{room} szoba · online: {count}', 'Másold ki ezt a linket, és küldd el a többieknek:'],
    'el': ['Συνεργασία', 'Δημιούργησε ένα δωμάτιο και επεξεργάσου αυτό το έργο μαζί με άλλους', '{count} σε σύνδεση', 'Αντιγραφή συνδέσμου', 'Αντιγράφηκε!', 'Σύνδεση…', 'Επανασύνδεση…', 'Σφάλμα', 'Δωμάτιο {room} · σε σύνδεση: {count}', 'Αντίγραψε αυτόν τον σύνδεσμο και στείλ’ τον στους άλλους:'],
    'tr': ['Birlikte çalış', 'Bir oda oluştur ve bu projeyi başkalarıyla birlikte düzenle', '{count} çevrimiçi', 'Bağlantıyı kopyala', 'Kopyalandı!', 'Bağlanıyor…', 'Yeniden bağlanıyor…', 'Hata', 'Oda {room} · çevrimiçi: {count}', 'Bu bağlantıyı kopyala ve diğerlerine gönder:'],
    'az': ['Birgə işlə', 'Otaq yarat və bu layihəni başqaları ilə birlikdə redaktə et', '{count} onlayn', 'Linki kopyala', 'Kopyalandı!', 'Qoşulur…', 'Yenidən qoşulur…', 'Xəta', 'Otaq {room} · onlayn: {count}', 'Bu linki kopyala və başqalarına göndər:'],
    'kk': ['Бірге жұмыс істеу', 'Бөлме жасап, осы жобаны басқалармен бірге өңде', '{count} желіде', 'Сілтемені көшіру', 'Көшірілді!', 'Қосылуда…', 'Қайта қосылуда…', 'Қате', 'Бөлме {room} · желіде: {count}', 'Осы сілтемені көшіріп, басқаларға жібер:'],
    'uz': ['Birga ishlash', 'Xona yarating va bu loyihani boshqalar bilan birga tahrirlang', '{count} onlayn', 'Havolani nusxalash', 'Nusxalandi!', 'Ulanmoqda…', 'Qayta ulanmoqda…', 'Xato', 'Xona {room} · onlayn: {count}', 'Bu havolani nusxalab, boshqalarga yuboring:'],
    'ka': ['თანამშრომლობა', 'შექმენი ოთახი და დაარედაქტირე ეს პროექტი სხვებთან ერთად', '{count} ონლაინ', 'ბმულის კოპირება', 'დაკოპირდა!', 'დაკავშირება…', 'ხელახლა დაკავშირება…', 'შეცდომა', 'ოთახი {room} · ონლაინ: {count}', 'დააკოპირე ეს ბმული და გაუგზავნე სხვებს:'],
    'hy': ['Համագործակցել', 'Ստեղծիր սենյակ և խմբագրիր այս նախագիծը ուրիշների հետ միասին', '{count} առցանց', 'Պատճենել հղումը', 'Պատճենված է', 'Միացում…', 'Վերամիացում…', 'Սխալ', 'Սենյակ {room} · առցանց՝ {count}', 'Պատճենիր այս հղումը և ուղարկիր մյուսներին.'],
    'he': ['שיתוף פעולה', 'צרו חדר וערכו את הפרויקט הזה יחד עם אחרים', '{count} מחוברים', 'העתקת קישור', 'הועתק!', 'מתחבר…', 'מתחבר מחדש…', 'שגיאה', 'חדר {room} · מחוברים: {count}', 'העתיקו את הקישור הזה ושלחו אותו לאחרים:'],
    'ar': ['تعاون', 'أنشئ غرفة وعدّل هذا المشروع مع الآخرين', '{count} متصل', 'نسخ الرابط', 'تم النسخ!', 'جارٍ الاتصال…', 'جارٍ إعادة الاتصال…', 'خطأ', 'الغرفة {room} · المتصلون: {count}', 'انسخ هذا الرابط وأرسله إلى الآخرين:'],
    'fa': ['همکاری', 'یک اتاق بساز و این پروژه را همراه دیگران ویرایش کن', '{count} آنلاین', 'کپی پیوند', 'کپی شد!', 'در حال اتصال…', 'اتصال دوباره…', 'خطا', 'اتاق {room} · آنلاین: {count}', 'این پیوند را کپی کن و برای دیگران بفرست:'],
    'ku': ['Hevkarî bike', 'Odeyekê çêke û vê projeyê bi yên din re biguherîne', '{count} serhêl', 'Girêdanê kopî bike', 'Hat kopîkirin!', 'Tê girêdan…', 'Dîsa tê girêdan…', 'Çewtî', 'Ode {room} · serhêl: {count}', 'Vê girêdanê kopî bike û ji yên din re bişîne:'],
    'hi': ['सहयोग करें', 'एक कमरा बनाएँ और इस प्रोजेक्ट को दूसरों के साथ मिलकर संपादित करें', '{count} ऑनलाइन', 'लिंक कॉपी करें', 'कॉपी हो गया!', 'कनेक्ट हो रहा है…', 'फिर से कनेक्ट हो रहा है…', 'त्रुटि', 'कमरा {room} · ऑनलाइन: {count}', 'यह लिंक कॉपी करें और दूसरों को भेजें:'],
    'bn': ['সহযোগিতা করুন', 'একটি রুম তৈরি করুন এবং অন্যদের সাথে মিলে এই প্রজেক্ট সম্পাদনা করুন', '{count} অনলাইন', 'লিংক কপি করুন', 'কপি হয়েছে!', 'সংযোগ হচ্ছে…', 'পুনরায় সংযোগ হচ্ছে…', 'ত্রুটি', 'রুম {room} · অনলাইন: {count}', 'এই লিংকটি কপি করে অন্যদের পাঠান:'],
    'th': ['ทำงานร่วมกัน', 'สร้างห้องและแก้ไขโปรเจกต์นี้ร่วมกับผู้อื่น', 'ออนไลน์ {count} คน', 'คัดลอกลิงก์', 'คัดลอกแล้ว!', 'กำลังเชื่อมต่อ…', 'กำลังเชื่อมต่อใหม่…', 'ข้อผิดพลาด', 'ห้อง {room} · ออนไลน์: {count}', 'คัดลอกลิงก์นี้แล้วส่งให้คนอื่น:'],
    'km': ['សហការ', 'បង្កើតបន្ទប់ ហើយកែសម្រួលគម្រោងនេះជាមួយអ្នកដទៃ', '{count} អនឡាញ', 'ចម្លងតំណ', 'បានចម្លង!', 'កំពុងភ្ជាប់…', 'កំពុងភ្ជាប់ឡើងវិញ…', 'កំហុស', 'បន្ទប់ {room} · អនឡាញ: {count}', 'ចម្លងតំណនេះ ហើយផ្ញើទៅអ្នកដទៃ:'],
    'vi': ['Cộng tác', 'Tạo một phòng và cùng người khác chỉnh sửa dự án này', '{count} trực tuyến', 'Sao chép liên kết', 'Đã sao chép!', 'Đang kết nối…', 'Đang kết nối lại…', 'Lỗi', 'Phòng {room} · trực tuyến: {count}', 'Sao chép liên kết này và gửi cho mọi người:'],
    'id': ['Berkolaborasi', 'Buat ruang dan sunting proyek ini bersama orang lain', '{count} daring', 'Salin tautan', 'Tersalin!', 'Menghubungkan…', 'Menghubungkan ulang…', 'Galat', 'Ruang {room} · daring: {count}', 'Salin tautan ini dan kirim ke yang lain:'],
    'fil': ['Makipagtulungan', 'Gumawa ng kuwarto at i-edit ang proyektong ito kasama ang iba', '{count} online', 'Kopyahin ang link', 'Nakopya na!', 'Kumokonekta…', 'Muling kumokonekta…', 'Error', 'Kuwarto {room} · online: {count}', 'Kopyahin ang link na ito at ipadala sa iba:'],
    'ja': ['共同作業', 'ルームを作って、このプロジェクトをほかの人といっしょに編集します', '{count}人がオンライン', 'リンクをコピー', 'コピーしました！', '接続中…', '再接続中…', 'エラー', 'ルーム {room} · オンライン: {count}人', 'このリンクをコピーして、ほかの人に送ってください：'],
    'ja-Hira': ['きょうどうさぎょう', 'ルームをつくって、このプロジェクトをほかのひとといっしょにへんしゅうします', '{count}にんがオンライン', 'リンクをコピー', 'コピーしました！', 'せつぞくちゅう…', 'さいせつぞくちゅう…', 'エラー', 'ルーム {room} · オンライン: {count}にん', 'このリンクをコピーして、ほかのひとにおくってください：'],
    'ko': ['함께 만들기', '방을 만들고 다른 사람들과 함께 이 프로젝트를 편집하세요', '{count}명 온라인', '링크 복사', '복사됨!', '연결 중…', '다시 연결 중…', '오류', '방 {room} · 온라인: {count}명', '이 링크를 복사해서 다른 사람들에게 보내세요:'],
    'zh-cn': ['协作', '创建一个房间，和其他人一起编辑这个项目', '{count} 人在线', '复制链接', '已复制！', '正在连接…', '正在重新连接…', '错误', '房间 {room} · 在线：{count} 人', '复制这个链接并发送给其他人：'],
    'zh-tw': ['協作', '建立一個房間，和其他人一起編輯這個專案', '{count} 人在線上', '複製連結', '已複製！', '正在連線…', '正在重新連線…', '錯誤', '房間 {room} · 在線上：{count} 人', '複製這個連結並傳送給其他人：'],
    'sw': ['Shirikiana', 'Unda chumba na uhariri mradi huu pamoja na wengine', '{count} mtandaoni', 'Nakili kiungo', 'Imenakiliwa!', 'Inaunganisha…', 'Inaunganisha tena…', 'Hitilafu', 'Chumba {room} · mtandaoni: {count}', 'Nakili kiungo hiki na uwatumie wengine:'],
    'af': ['Werk saam', 'Skep ’n kamer en wysig hierdie projek saam met ander', '{count} aanlyn', 'Kopieer skakel', 'Gekopieer!', 'Koppel tans…', 'Herkoppel tans…', 'Fout', 'Kamer {room} · aanlyn: {count}', 'Kopieer hierdie skakel en stuur dit vir die ander:'],
    'cy': ['Cydweithio', 'Creu ystafell a golygu’r prosiect hwn gydag eraill', '{count} ar-lein', 'Copïo dolen', 'Wedi copïo!', 'Yn cysylltu…', 'Yn ailgysylltu…', 'Gwall', 'Ystafell {room} · ar-lein: {count}', 'Copïwch y ddolen hon a’i hanfon at y lleill:'],
    'ga': ['Comhoibrigh', 'Cruthaigh seomra agus cuir an tionscadal seo in eagar le daoine eile', '{count} ar líne', 'Cóipeáil nasc', 'Cóipeáilte!', 'Ag ceangal…', 'Ag athcheangal…', 'Earráid', 'Seomra {room} · ar líne: {count}', 'Cóipeáil an nasc seo agus seol chuig na daoine eile é:'],
    'gd': ['Co-obraich', 'Cruthaich seòmar is deasaich am pròiseact seo còmhla ri càch', '{count} air loidhne', 'Dèan lethbhreac dhen cheangal', 'Chaidh lethbhreac a dhèanamh!', 'A’ ceangal…', 'Ag ath-cheangal…', 'Mearachd', 'Seòmar {room} · air loidhne: {count}', 'Dèan lethbhreac dhen cheangal seo is cuir gu càch e:'],
    'eo': ['Kunlabori', 'Kreu ĉambron kaj redaktu ĉi tiun projekton kun aliaj', '{count} enretaj', 'Kopii ligilon', 'Kopiita!', 'Konektante…', 'Rekonektante…', 'Eraro', 'Ĉambro {room} · enretaj: {count}', 'Kopiu ĉi tiun ligilon kaj sendu ĝin al la aliaj:'],
    'fy': ['Gearwurkje', 'Meitsje in keamer en bewurkje dit projekt tegearre mei oaren', '{count} online', 'Keppeling kopiearje', 'Kopiearre!', 'Ferbine…', 'Opnij ferbine…', 'Flater', 'Keamer {room} · online: {count}', 'Kopiearje dizze keppeling en stjoer him nei de oaren:'],
    'mi': ['Mahi tahi', 'Waihangatia he rūma ka whakatika tahi i tēnei kaupapa me ētahi atu', '{count} tuihono', 'Tāruatia te hono', 'Kua tāruatia!', 'E tūhono ana…', 'E tūhono anō ana…', 'Hapa', 'Rūma {room} · tuihono: {count}', 'Tāruatia tēnei hono ka tukuna atu ki ētahi atu:'],
    'mn': ['Хамтран ажиллах', 'Өрөө үүсгэж, энэ төслийг бусадтай хамт засварлаарай', '{count} онлайн', 'Холбоос хуулах', 'Хуулагдлаа!', 'Холбогдож байна…', 'Дахин холбогдож байна…', 'Алдаа', 'Өрөө {room} · онлайн: {count}', 'Энэ холбоосыг хуулж, бусдад илгээгээрэй:'],
    'ha': ['Haɗa kai', 'Ƙirƙiri ɗaki kuma gyara wannan aikin tare da wasu', '{count} akan layi', 'Kwafi mahaɗi', 'An kwafa!', 'Ana haɗawa…', 'Ana sake haɗawa…', 'Kuskure', 'Ɗaki {room} · akan layi: {count}', 'Kwafi wannan mahaɗin ka aika wa sauran:'],
    'xh': ['Sebenzisanani', 'Yenza igumbi uhlele le projekthi kunye nabanye', '{count} kwi-intanethi', 'Kopa ikhonkco', 'Ikopiwe!', 'Iyaqhagamshela…', 'Iyaphinda iqhagamshele…', 'Impazamo', 'Igumbi {room} · kwi-intanethi: {count}', 'Kopa eli khonkco ulithumele kwabanye:'],
    'zu': ['Sebenzisanani', 'Dala igumbi bese uhlela le phrojekthi kanye nabanye', '{count} ku-inthanethi', 'Kopisha isixhumanisi', 'Kukopishiwe!', 'Iyaxhuma…', 'Iyaphinda ixhume…', 'Iphutha', 'Igumbi {room} · ku-inthanethi: {count}', 'Kopisha lesi sixhumanisi bese usithumela kwabanye:'],
    'ht': ['Kolabore', 'Kreye yon chanm epi modifye pwojè sa a ansanm ak lòt moun', '{count} anliy', 'Kopye lyen', 'Kopye!', 'Ap konekte…', 'Ap rekonekte…', 'Erè', 'Chanm {room} · anliy: {count}', 'Kopye lyen sa a epi voye l bay lòt yo:']
    // Senza traduzione (usano l'inglese): ab, am, an, ckb, nso, or, qu, rap, tn.
    // Chi parla queste lingue può aggiungere qui la sua riga.
};
/* eslint-enable max-len */

const toMessages = row => {
    const out = {};
    KEYS.forEach((key, i) => {
        out[ID_PREFIX + key] = row[i];
    });
    return out;
};

/**
 * Messaggi react-intl in inglese, usati come defaultMessage nei componenti.
 * @type {object<string, {id: string, defaultMessage: string}>}
 */
export const collabMessages = {};
KEYS.forEach((key, i) => {
    collabMessages[key] = {id: ID_PREFIX + key, defaultMessage: TRANSLATIONS.en[i]};
});

/**
 * Aggiunge i testi del collab ai messaggi di ogni lingua dell'editor.
 * @param {object} messagesByLocale - {codiceLingua: {idMessaggio: testo}} di scratch-l10n
 * @returns {object} gli stessi messaggi con in più quelli del collab
 */
export const withCollabMessages = messagesByLocale => {
    const english = toMessages(TRANSLATIONS.en);
    const result = {};
    Object.keys(messagesByLocale).forEach(locale => {
        const own = TRANSLATIONS[locale] ? toMessages(TRANSLATIONS[locale]) : {};
        result[locale] = Object.assign({}, english, own, messagesByLocale[locale]);
    });
    return result;
};

export const translatedLocales = Object.keys(TRANSLATIONS);
