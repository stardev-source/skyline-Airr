// inglizcha | o'zbekcha | ruscha
const rows = `
Home|Bosh sahifa|Главная
Book Flight|Chipta olish|Купить билет
My Bookings|Bronlarim|Мои брони
My bookings|Bronlarim|Мои брони
Destinations|Yo‘nalishlar|Направления
About Us|Biz haqimizda|О нас
Contact|Aloqa|Контакты
Book now|Bron qilish|Забронировать
A better way to fly|Parvozning yaxshiroq yo‘li|Летать можно лучше
The world,|Dunyo endi|Мир стал
beautifully closer.|yanada yaqin.|прекрасно ближе.
Thoughtful hospitality and extraordinary journeys, from the moment you take off.|Samimiy mehmondo‘stlik va unutilmas sayohatlar — parvoz boshlanishidanoq.|Заботливый сервис и необыкновенные путешествия с момента взлёта.
Explore destinations|Yo‘nalishlarni ko‘rish|Смотреть направления
Book a flight|Reys bron qilish|Забронировать рейс
Round trip|Borib-qaytish|Туда и обратно
One way|Bir tomonga|В одну сторону
From|Qayerdan|Откуда
To|Qayerga|Куда
Departure|Uchish sanasi|Вылет
Return|Qaytish|Обратно
Not required|Kerak emas|Не нужно
Passengers|Yo‘lovchilar|Пассажиры
Cabin class|Klass|Класс
Economy|Ekonom|Эконом
Business|Biznes|Бизнес
First Class|Birinchi klass|Первый класс
Adult|kishi|чел.
Adults|kishi|чел.
Search flights|Reys qidirish|Найти рейсы
Discover your next journey|Keyingi sayohatingizni toping|Откройте новое путешествие
Popular destinations|Mashhur yo‘nalishlar|Популярные направления
Some places stay with you long after you return.|Ba’zi joylar qaytganingizdan keyin ham esda qoladi.|Некоторые места помнятся ещё долго.
View all destinations|Barcha yo‘nalishlar|Все направления
Thoughtful by nature|G‘amxo‘rlik bilan|С заботой о вас
Considered comfort and warm hospitality, wherever you fly.|Qayerga uchsangiz ham qulaylik va iliq xizmat.|Комфорт и радушие на любом рейсе.
A world within reach|Dunyo qo‘l uzatsa yetadi|Мир в шаговой доступности
Explore iconic cities and find somewhere new to call your favorite.|Mashhur shaharlarni kashf eting va yangi sevimli joy toping.|Откройте знаменитые города и найдите любимое место.
Travel on your terms|O‘zingizga qulay sayohat|Путешествуйте по-своему
Choose the cabin and seat that make the journey yours.|O‘zingizga mos klass va o‘rindiqni tanlang.|Выберите класс и место по душе.
London|London|Лондон
Dubai|Dubay|Дубай
Paris|Parij|Париж
Istanbul|Istanbul|Стамбул
New York|Nyu-York|Нью-Йорк
Doha|Doha|Доха
Singapore|Singapur|Сингапур
Tokyo|Tokio|Токио
UNITED ARAB EMIRATES|BIRLASHGAN ARAB AMIRLIKLARI|ОАЭ
FRANCE|FRANSIYA|ФРАНЦИЯ
TÜRKİYE|TURKIYA|ТУРЦИЯ
Edit search|Qidiruvni o‘zgartirish|Изменить поиск
Maximum price|Eng yuqori narx|Максимальная цена
Any price|Istalgan narx|Любая цена
Departure time|Uchish vaqti|Время вылета
Any time|Istalgan vaqt|Любое время
Morning|Ertalab|Утро
Afternoon|Kunduzi|День
Evening|Kechqurun|Вечер
Airline|Aviakompaniya|Авиакомпания
All airlines|Barcha aviakompaniyalar|Все авиакомпании
Nonstop|To‘g‘ridan-to‘g‘ri|Прямой
seats available|ta bo‘sh o‘rin|свободных мест
Select flight|Reysni tanlash|Выбрать рейс
Reset filters|Filtrlarni tozalash|Сбросить фильтры
Make yourself comfortable|Qulay joylashing|Устраивайтесь поудобнее
Choose one seat per traveler on every flight. Seat fees are shown below.|Har bir reysda har yo‘lovchiga bitta o‘rin tanlang. Narxlar pastda.|Выберите по месту каждому пассажиру. Цены ниже.
Your seats|Sizning o‘rinlaringiz|Ваши места
No seats selected|O‘rin tanlanmagan|Места не выбраны
Available|Bo‘sh|Свободно
Occupied|Band|Занято
Selected|Tanlangan|Выбрано
Outbound|Borish|Туда
Trip total|Jami summa|Итого
Trip total:|Jami:|Итого:
Passenger details|Yo‘lovchi ma’lumotlari|Данные пассажиров
Who’s traveling?|Kim uchadi?|Кто летит?
Enter sample details only. This demo does not issue real tickets or process payments.|Faqat namunaviy ma’lumot kiriting. Demo haqiqiy chipta bermaydi va to‘lov olmaydi.|Вводите только тестовые данные. Демо не выдаёт билеты и не принимает оплату.
Passenger|Yo‘lovchi|Пассажир
First name|Ism|Имя
Last name|Familiya|Фамилия
Date of birth|Tug‘ilgan sana|Дата рождения
Passport number|Pasport raqami|Номер паспорта
Nationality|Fuqaroligi|Гражданство
Email|Email|Эл. почта
Phone number|Telefon raqami|Телефон
Confirm demo booking|Demo bronni tasdiqlash|Подтвердить демо-бронь
Creating your ticket…|Chipta yaratilmoqda…|Создаём билет…
Booking confirmation|Bron tasdig‘i|Подтверждение брони
You’re ready for takeoff|Parvozga tayyorsiz|Вы готовы к взлёту
Print demo ticket|Chiptani chop etish|Распечатать билет
Manage your trip|Sayohatni boshqarish|Управление поездкой
Booking reference or surname|Bron raqami yoki familiya|Номер брони или фамилия
View ticket|Chiptani ko‘rish|Посмотреть билет
Cancel booking|Bronni bekor qilish|Отменить бронь
No bookings yet. Your demo itinerary will appear here after you book.|Hozircha bron yo‘q. Bron qilganingizdan keyin shu yerda chiqadi.|Броней пока нет. Они появятся здесь после оформления.
Find flights|Reys topish|Найти рейсы
Our story|Bizning tarix|Наша история
The journey matters|Yo‘lning o‘zi muhim|Важен сам путь
Explore the network|Yo‘nalishlar tarmog‘i|Маршрутная сеть
How can we help?|Qanday yordam beramiz?|Чем помочь?
Find my booking|Bronimni topish|Найти бронь
Can I book a real flight?|Haqiqiy reys bron qilsa bo‘ladimi?|Можно купить настоящий билет?
Where is my itinerary?|Marshrutim qayerda?|Где мой маршрут?
What baggage is included?|Qanday yuk kiritilgan?|Какой багаж включён?
`.trim().split('\n').map(r => r.split('|'))
const dict = new Map(rows.map(([en, uz, ru]) => [en, { uz, ru }]))
const seen = new WeakMap()

function apply(store, key, value, lang, write) {
  const all = seen.get(store) || {}
  const prev = all[key]
  const original = prev && prev.shown === value ? prev.original : value
  const clean = original.replace(/\s+/g, ' ').trim()
  const shown = dict.get(clean)?.[lang] ? original.match(/^\s*/)[0] + dict.get(clean)[lang] + original.match(/\s*$/)[0] : original
  all[key] = { original, shown }
  seen.set(store, all)
  if (shown !== value) write(shown)
}

export function translate(lang) {
  const run = () => {
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT)
    let node
    while ((node = walker.nextNode())) {
      if (node.parentElement.closest('[data-no-translate],script,style')) continue
      const n = node
      apply(n, 'text', n.nodeValue, lang, v => { n.nodeValue = v })
    }
    document.querySelectorAll('[placeholder]').forEach(el => apply(el, 'ph', el.getAttribute('placeholder'), lang, v => el.setAttribute('placeholder', v)))
    document.documentElement.lang = lang
  }
  const observer = new MutationObserver(run)
  run()
  observer.observe(document.body, { subtree: true, childList: true, characterData: true })
  return () => observer.disconnect()
}
