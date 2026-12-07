function mountArchive(root) {
  const get = selector => root.querySelector(selector);
  const doc = get('#dossier'), heading = get('#docTitle'), body = get('#docBody');
  const camera = get('#camera'), effects = get('.fx');
  const art = name => 'assets/' + name + '.avif';
  const field = (title, text) => '<details><summary>' + title + '</summary><p>' + text + '</p></details>';
  const link = (key, title) => '<button data-open="' + key + '">' + title + ' →</button>';
  const next = (...buttons) => '<div class="docNav">' + buttons.join('') + '</div>';
  const photo = (name, alt, cls) => '<img class="' + cls + '" src="' + art(name) + '" alt="' + alt + '">';
  const records = [
    ['Арно Девос','Начальник ОПАП','Наука / ярусы −3 и −5','Руководит Отделом пространственных аномалий и Порогов. Его людей называют Привратниками. На выезде они изымают дверь вместе с частью родной стены, а в Галерее выясняют, куда она ведёт.','Только Девос может дать разрешение переступить жёлтую линию.','devos'],
    ['Этьен Вермер','Заместитель директора','Внутренняя безопасность / ярус −1','Курирует внутреннюю безопасность и представляет Комитет по этике. Если в отчёте после смены разошлись показания, объяснение придётся давать в его крыле.','В обращении к нему должность имеет значение.','id-1'],
    ["Кассиан Делькур", "Главный смотритель спецфонда", "Спецхранилище «Коллекция» / ярус −3", "Принимает, идентифицирует, каталогизирует, консервирует и изолирует физические аномальные объекты. Контролирует контейнеры, условия хранения и передачу находок лабораториям; вправе приостановить выдачу при нарушении протокола.", "Не вскрывайте опечатанный контейнер без разрешения смотрителя.", "id-11"],
    ['Брам Деккер','Капитан МОГ','«Гончие Порога» / ярус −2','Командует мобильной оперативной группой, прикомандированной к Привратникам. Пока исследователи работают с дверью, Деккер отвечает за прикрытие группы и доставку Якорей.','Три параллельных шрама пересекают левую бровь и скулу.','id-2'],
    ['Анри Бодуэн','Директор комплекса','Администрация / ярус −1','Возглавляет Зону-BE-19. Бюджеты, назначения и решения, затрагивающие весь комплекс, проходят через кабинет Бодуэна.','На манжетах его поношенного костюма — золотые запонки.','id-3'],
    ['Клер Ванденберг','Главный врач','Медицинское крыло / ярус −3','Ведёт медицинское крыло, от приёмной до морга. Сюда доставляют сотрудников после контакта с аномалией, даже если на теле нет видимых следов.','Волосы собраны хирургической шпилькой.','id-4'],
    ['Люк Мертенс','Старший инженер-техник','ОПАП / ярус −5','Следит за системами Галереи. Показания датчиков, состояние замков и сбои оборудования во время смены сходятся на его защищённом планшете.','Ключи слышно раньше, чем его шаги.','id-5'],
    ['Марта Де Смет','Старший архивариус','Закрытый архив / ярус −1','Хранит материалы Зоны и работает с антимеметическими угрозами. За старым протоколом или сверкой архивной записи обращаются к ней.','Тонкая металлическая оправа, строгое каре с проседью.','id-6'],
    ['Софи Дюваль','Штатный психолог','Психологическая служба / ярус −2','Проводит аттестацию сотрудников на психическую устойчивость. Кабинет находится в жилом блоке, в нескольких дверях от повседневной жизни смены.','В коридоре остаётся запах ванили и табака.','id-7'],
    ['Виктор Петерс','Начальник конвоя','Блок D / ярус −4','Отвечает за содержание и сопровождение персонала класса D. Пропуск через шлюз этого блока проходит через его смену.','Чёрная форма охраны, короткая стрижка, сломанный нос.','id-8'],
    ['Нико · D-4091','Персонал класса D','Блок D / ярус −4','В документах его имя заменяет номер D-4091. Сотрудники класса D выходят на испытания под конвоем и живут отдельно от остальных.','Узнать его можно по татуировкам над воротом оранжевой робы.','id-9'],
    ['Астрид Кляйн','Старший исследователь','Прикладные аномалии / ярус −3','Работает в соседнем с ОПАП научном секторе. Её отдел изучает практическое применение аномалий. В лабораториях у двух отделов разные руководители.','Идеально выглаженный халат и папка документов под рукой.','id-10']
  ];
  const publicDetails = [
  [
    "Arnaud Devos",
    "Длинные тёмные волнистые волосы, тонкие усы и аккуратная бородка; косой шрам на левой брови. Узкие красные скрининговые очки, чёрная водолазка, серебряная цепочка.",
    "Старший исследователь, руководитель Отдела пространственных аномалий и Порогов (ОПАП)."
  ],
  [
    "Étienne Vermeer",
    "Пепельно-белые волосы, узкие красные скрининговые очки, серебряный гвоздик в ухе. На шее — чёрная татуировка с ботаническим узором.",
    "Заместитель директора Зоны-BE-19, куратор Службы внутренней безопасности и Комитета по этике."
  ],
  ["Cassian Delcourt · «Коллекционер»", "35 лет, 189 см. Пепельно-светлые растрёпанные волосы, правый глаз серо-голубой, левый тёмно-карий. Янтарные очки, серьги, татуировка на шее, бордовая рубашка, чёрный жилет и кожаная портупея.", "Главный смотритель хранилища аномальных объектов. Допуск 3, персональная санкция на спецфонд."],
  [
    "Bram Dekker",
    "Растрёпанные чёрные волосы, светло-серые глаза, три параллельных шрама через левую бровь, веко и скулу. Белая рубашка, ослабленный чёрный галстук, тёмное пальто.",
    "Капитан прикомандированной МОГ «Гончие Порога»."
  ],
  [
    "Henri Baudouin",
    "Седые волосы, зачёсанные назад, серые глаза. Тёмный костюм-тройка, золотые запонки с гравировкой.",
    "Директор Зоны-BE-19."
  ],
  [
    "Claire Vandenberg",
    "Тёмно-русые волосы, собранные хирургической шпилькой; белый халат поверх чёрной одежды.",
    "Главный врач и начальник медицинского крыла."
  ],
  [
    "Luc Mertens",
    "Растрёпанные светло-каштановые волосы, тёмный свитер, бейдж. Обычно при нём планшет и связка ключей.",
    "Старший инженер-техник ОПАП."
  ],
  [
    "Marthe De Smet",
    "Строгое каре с проседью, тонкая металлическая оправа очков, закрытая серая одежда.",
    "Старший архивариус Зоны-BE-19, специалист по антимеметическим угрозам."
  ],
  [
    "Sophie Duval",
    "Тёмно-рыжие волосы, зелёные глаза; белый халат, туфли на невысоком каблуке.",
    "Штатный психолог и профайлер."
  ],
  [
    "Viktor Peeters",
    "Крепкое телосложение, короткая стрижка, сломанный нос. Чёрная тактическая форма охраны.",
    "Старший надзиратель и начальник конвоя сектора класса D."
  ],
  [
    "Nico / D-4091",
    "Выбритые виски, тёмные глаза, татуировки над воротом оранжевой робы; шрам на правой щеке и шее.",
    "Персонал класса D."
  ],
  [
    "Astrid Klein",
    "Светлые волосы, собранные в пучок, матовая помада. Выглаженный белый халат, папка документов.",
    "Старший исследователь Отдела прикладных аномалий."
  ]
];
  const floors = [
    ['−1 · Администрация и безопасность','Кабинеты Бодуэна и Вермера, серверная и закрытый архив Марты Де Смет. Здесь хранят записи о людях и принимают решения об их допусках.'],
    ['−2 · Жилой блок','Каюты сотрудников, столовая, кабинет психолога. За отдельной решёткой — оружейная и спортзал «Гончих Порога». Вахта под землёй длится от трёх до шести месяцев.'],
    ['−3 · Наука и медицина','Лаборатории Астрид Кляйн, кабинет Девоса и медицинское крыло Клер Ванденберг. В изолированном крыле — спецхранилище «Коллекция», которым заведует Кассиан Делькур.'],
    ['−4 · Блок D и техзона','Камеры персонала класса D соседствуют со шлюзами дезинфекции и генераторной Якорей реальности. Гул оборудования слышен через бетон.'],
    ['−5 · Галерея','Сто метров армированного бетона. В нишах — двери из разных концов Европы, каждая со своим куском стены, электромагнитным засовом и датчиками. Вдоль ниш по полу идёт жёлтая линия.']
  ];
  const frames = [
    ['gallery','Галерея, ярус −5','05','Тёмная Галерея с одинокой фигурой у красного Порога'],
    ['mine','Шахта, внешний периметр','01','Надшахтная башня под дождём в Валлонии'],
    ['pool','Порог-04, полевой кадр','04','Пустые кафельные залы бассейна']
  ];
  frames.push(['shaft','Подъёмная клеть, шахтный ствол','02','Стальная клеть над шахтным стволом'],['stacks','Закрытый архив, ярус −1','07','Проход между рядами архивных шкафов'],['generator','Генераторная, ярус −4','08','Обмотки генератора и сигнальные лампы']);
  frames.push(['collection-hall','Коллекция · основной зал, −3','09','Ряды изолированных ячеек спецхранилища'],['collection-quarantine','Коллекция · карантинный шлюз, −3','10','Приёмный шлюз с защищённым рабочим столом']);
  const clips = ["assets/gallery.mp4", "assets/mine.mp4", "assets/pool.mp4", "assets/shaft.mp4", "assets/stacks.mp4", "assets/generator.mp4", "assets/collection-hall.mp4", "assets/collection-quarantine.mp4"];
  const extraStills = {"shaft": "assets/shaft.webp", "stacks": "assets/stacks.webp", "generator": "assets/generator.webp", "collection-hall": "assets/collection-hall.webp", "collection-quarantine": "assets/collection-quarantine.webp"};
  const pages = {brief:['Вводный инструктаж','ПАМЯТКА СМЕНЫ'],people:['Персонал Зоны','ЛИЧНЫЕ ДЕЛА'],levels:['Пять ярусов','ПЛАН ОБЪЕКТА'],objects:['Каталог Порогов','ПОЛЕВЫЕ МАТЕРИАЛЫ'],credits:['Об архиве','ВЫХОДНЫЕ ДАННЫЕ']};
  let index = 0, person = 0, timer, moving = false, opener;
  const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
  let preferred = true;
  try { preferred = localStorage.getItem('be19.fx') !== 'off'; } catch {}
  function setEffects() {
    moving = preferred && !preference.matches;
    root.dataset.fx = moving ? 'on' : 'off';
    effects.setAttribute('aria-pressed', String(moving));
    effects.disabled = preference.matches;
    effects.title = preference.matches ? 'Включено системное уменьшение движения' : 'Включить или выключить помехи';
    get('#fxState').textContent = moving ? 'вкл' : 'выкл';
    if (!moving) camera.classList.remove('fault');
  }
  function glitch() {
    if (!moving || document.hidden || doc.open) return;
    const rect = camera.getBoundingClientRect();
    if (rect.bottom < 0 || rect.top > window.innerHeight) return;
    camera.classList.remove('fault');
    void camera.offsetWidth;
    camera.classList.add('fault');
  }
  function schedule() {
    timer = setTimeout(() => { glitch(); schedule(); }, 17500 + Math.random() * 21000);
  }
  const video = get('#cameraVideo'), pause = get('#pauseFeed');
  let paused = preference.matches;
  function playFeed() {
    pause.setAttribute('aria-label',paused?'Воспроизвести запись':'Приостановить запись');
    pause.innerHTML=paused?'<svg viewBox="0 0 16 16" aria-hidden="true"><path d="m5 3 8 5-8 5z"/></svg>':'<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M5 3v10M11 3v10"/></svg>';
    if(paused) video.pause(); else video.play().catch(()=>{});
  }
  function loadFeed() {
    video.poster = extraStills[frames[index][0]] || art(frames[index][0]);
    video.src = clips[index];
    playFeed();
  }
  function motionChange() { paused=preference.matches;playFeed(); }
  preference.addEventListener('change',motionChange);
  get('#frameTotal').textContent=String(frames.length).padStart(2,'0');
  loadFeed();
  function changeFrame(step) {
    index = (index + step + frames.length) % frames.length;
    const [name, caption, id, alt] = frames[index];
    loadFeed();
    camera.setAttribute('aria-label',alt);
    get('#caption').textContent = caption; get('#camId').textContent = 'CAM / ' + id;
    get('#frameNo').textContent = String(index + 1).padStart(2,'0');
    glitch();
  }
  const fileNo = i => String(i + 1).padStart(2,'0');
  function dossierMarkup(i) {
    const [name, job, unit, bio, note, image] = records[i];
    const [latin, appearance, fullJob] = publicDetails[i];
    const n = fileNo(i);
    return `<article class="dossierSheet" data-sheet="${i}" aria-labelledby="recordName-${i}" aria-hidden="true" inert>
      <div class="sheetMast"><span>ФОНД SCP / ЗОНА-BE-19<br><small>ВНУТРЕННИЙ АРХИВ · ОЗНАКОМИТЕЛЬНАЯ КОПИЯ</small></span><span class="sheetNumber">ЛИСТ ${n} / ${records.length}</span></div>
      <div class="sheetHeading"><span>ЛИЧНОЕ ДЕЛО</span><small>№ BE-19 / ${n}</small></div>
      <div class="recordTop"><figure class="servicePhoto"><span class="paperclip" aria-hidden="true"></span>${photo(image,'Служебный портрет — '+name,'face')}<figcaption>ФОТО / ${n} <span>BE-19</span></figcaption></figure>
      <div class="recordFields"><div class="fieldLabel">Фамилия и имя</div><h3 id="recordName-${i}">${name}</h3><span class="latinName">${latin}</span><dl><div><dt>Должность</dt><dd>${fullJob}</dd></div><div><dt>Подразделение / место службы</dt><dd>${unit}</dd></div></dl></div></div>
      <div class="paperSection"><h4>Зона ответственности</h4><p>${bio}</p></div>
      <div class="paperSection"><h4>Внешние приметы</h4><p>${appearance}</p></div>
      <div class="fileRemark"><b>ДЛЯ ПЕРВОЙ СМЕНЫ</b><p>${note}</p></div>
      <div class="sheetEnd"><span>Открытая часть личного дела<br>Сведения вне выписки не предоставляются.</span><span class="archiveStamp">ВНУТРЕННЕЕ<br>ПОЛЬЗОВАНИЕ</span></div></article>`;
  }
  function paintRecord() {
    const name=records[person][0], n=fileNo(person), record=get('#record');
    if (!record.firstElementChild) record.innerHTML=records.map((_,i)=>dossierMarkup(i)).join('');
    record.querySelectorAll('[data-sheet]').forEach(sheet=>{
      const active=Number(sheet.dataset.sheet)===person;
      sheet.setAttribute('aria-hidden',String(!active)); sheet.inert=!active;
    });
    root.querySelectorAll('[data-person]').forEach(b=>b.setAttribute('aria-current',String(Number(b.dataset.person)===person)));
    get('#indexTitle').textContent = 'Внутренняя опись';
    get('#fileIndex').style.setProperty('--file-count', '"'+records.length+' л."');
  }
  function selectRecord(i) {
    if (!Number.isInteger(i) || i < 0 || i >= records.length) return;
    const scroll = get('.docScroll'), position = scroll.scrollTop;
    const index = get('#fileIndex'), changed = person !== i;
    person = i;
    paintRecord();
    if (window.matchMedia('(max-width: 700px)').matches && index.open) {
      let settled = false;
      const finish = () => {
        if (settled) return;
        settled = true;
        if (!index.isConnected || !index.open || person !== i || !doc.open) return;
        index.open = false;
        get('#indexTitle').focus({preventScroll:true});
        scroll.scrollTop = 0;
      };
      const stroke = index.querySelector('[aria-current=true] path');
      const motion = changed && stroke?.getAnimations().find(a => a.animationName === 'markFile');
      if (motion) {
        const fallback = setTimeout(finish, 600);
        motion.finished.then(() => { clearTimeout(fallback); finish(); }, () => clearTimeout(fallback));
      } else finish();
    } else scroll.scrollTop = position;
  }
  const sectorPhotos = ["assets/stacks.webp", "assets/barracks.webp", "assets/medical.webp", "assets/generator.webp", "assets/gallery.avif"];
  const sectorNames = ['Закрытый архив','Жилые каюты','Медицинское крыло','Генераторная','Галерея'];
  const collectionShots = [
    ['assets/collection-entry.webp','Вход · контролируемый доступ'],
    ['assets/collection-hall.webp','Основной зал · индивидуальные ячейки'],
    ['assets/collection-quarantine.webp','Приёмный карантинный шлюз'],
    ['assets/collection-office.webp','Кабинет смотрителя']
  ];
  const collectionDescription = 'Изолированное крыло научного сектора. Смотритель Кассиан Делькур принимает, идентифицирует, каталогизирует, консервирует, изолирует и выдаёт физические аномальные объекты. Контролирует пломбы, условия хранения и перемещения; может приостановить выдачу при нарушении протокола. Доступ — по специальному разрешению.';
  let floor = 0, room = 0, shot = 0;
  function paintFloor() {
    const [label, description] = floors[floor];
    const [number, title] = label.split(' · ');
    const collection = floor === 2 && room === 1;
    body.querySelectorAll('.liftKey').forEach((key,n)=>key.setAttribute('aria-pressed',String(n===floor)));
    const [src,caption] = collection ? collectionShots[shot] : [sectorPhotos[floor],sectorNames[floor]];
    const img=get('.liftShot img'); img.src=src; img.alt=caption;
    get('.liftShot figcaption').textContent=caption;
    get('.liftInfo .liftCopy h3').textContent=number+' / '+(collection?'Коллекция':title);
    get('.liftInfo .liftCopy p').textContent=collection?collectionDescription:description;
    get('.roomSelect').style.visibility=floor===2?'visible':'hidden'; get('.roomSelect').inert=floor!==2;
    get('.shotSelect').style.visibility=collection?'visible':'hidden'; get('.shotSelect').inert=!collection;
    body.querySelectorAll('[data-room]').forEach((b,n)=>b.setAttribute('aria-pressed',String(n===room)));
    body.querySelectorAll('[data-shot]').forEach((b,n)=>b.setAttribute('aria-pressed',String(n===shot)));
  }
  function chooseFloor(i) { if(!floors[i])return; floor=i; room=0; shot=0; paintFloor(); }
  function render(key) {
    if (!pages[key]) return;
    if (!doc.open) opener = document.activeElement;
    doc.classList.toggle('liftMode',key==='levels');
    doc.classList.toggle('personnelMode',key==='people');
    heading.textContent = pages[key][0]; get('#docMark').textContent = 'BE-19 / ' + pages[key][1];
    if (key === 'people') {
      body.innerHTML = `<div class="personnelFolder"><aside class="folderIndex"><div class="folderLabel"><small>ЗОНА BE-19 / ОПАП</small><strong>ДЕЛО <em>№ 19</em></strong><span>Личные дела персонала</span><i>Кадровый архив · том I</i></div><details id="fileIndex" data-count="${records.length}" open><summary id="indexTitle">Опись личных дел</summary><nav aria-label="Опись личных дел">${records.map((r,i)=>`<button type="button" data-person="${i}" aria-current="false"><span>${fileNo(i)}<svg class="caseCircle" aria-hidden="true" viewBox="0 0 32 26"><path pathLength="1" d="M23 4 C17 1 7 3 3.6 9.3 C.8 15 4.5 21 12 22.7 C19.5 25 28.2 20.2 29 13.6 C30.4 7.6 24.5 2.8 17.6 3.1 C14.7 3 12.2 3.7 10.7 4.4"/></svg></span><span><b>${r[0]}</b><small>${r[1]}</small></span></button>`).join('')}</nav></details></aside><div class="folderContents"><div class="paperStack"><div id="record" class="recordPaper"></div></div></div></div>`;
      if(window.matchMedia('(max-width: 700px)').matches) get('#fileIndex').open=false;
      paintRecord();
    } else if (key === 'brief') {
      body.innerHTML = '<p class="lead">Вход в Зону — через два бронированных лифта под угольной шахтой близ Шарлеруа. На последней остановке в кабину иногда тянет хлоркой. Здесь давно нет работающего бассейна.</p><h3>Что здесь делает Фонд</h3><p>Фонд SCP находит и изолирует аномалии. Местный отдел Девоса работает с Порогами — дверями, за которыми пространство перестаёт подчиняться привычным правилам. Дверь извлекают из здания целиком и перевозят в Галерею на ярусе −5.</p><h3>У кого последнее слово</h3><p>Комплексом руководит директор Бодуэн. Допуски проверяет внутренняя безопасность Вермера. За научную группу отвечает доктор Девос, за полевое прикрытие — капитан Деккер. За приём, первичную идентификацию, каталогизацию, консервацию, изоляцию и выдачу физических аномальных объектов отвечает главный смотритель Кассиан Делькур (−3). Он контролирует пломбы, контейнеры и перемещения между секторами и вправе остановить выдачу при нарушении протокола. Закрытые документы остаются в архиве Марты Де Смет (−1), Пороги — под контролем Девоса (−5).</p><p class="rule">За жёлтую линию — только по приказу Девоса. Даже если с другой стороны зовут по имени.</p>'+next(link('people','Узнать сотрудников'),link('levels','Открыть план'));
    } else if (key === 'levels') {
      body.innerHTML = `<div class="liftConsole"><div class="liftRail">ПУЛЬТ ШАХТНОГО ЛИФТА</div><div class="liftGrid"><nav class="liftKeys" aria-label="Выбор яруса">${floors.map(([label],i)=>{const [number,title]=label.split(' · ');return '<button class="liftKey" data-floor="'+i+'" aria-label="Ярус '+number+'. '+title+'" aria-controls="lift-sector"><b>'+number+'</b><span>'+title+'</span></button>'}).join('')}</nav><section id="lift-sector" class="liftView"><figure class="liftShot"><img alt=""><figcaption></figcaption></figure><div class="roomSelect" role="group" aria-label="Помещения яруса −3"><button data-room="0">Медицинское крыло</button><button data-room="1">Коллекция</button></div><div class="shotSelect" role="group" aria-label="Кадры Коллекции"><button data-shot="0">01 Вход</button><button data-shot="1">02 Зал</button><button data-shot="2">03 Шлюз</button><button data-shot="3">04 Кабинет</button></div><div class="liftInfo"><div class="liftCopy" aria-live="polite"><h3></h3><p></p></div>${[...floors.map(([l,d])=>[l.replace(' · ',' / '),d]),['−3 / Коллекция',collectionDescription]].map(([l,d])=>`<div class="liftCopy liftMeasure" aria-hidden="true" inert><h3>${l}</h3><p>${d}</p></div>`).join('')}</div></section></div></div><p class="liftAccess">Два бронированных лифта соединяют поверхность с комплексом. Доступ к каждому сектору проверяют по бейджу и биометрии.</p>`;
      chooseFloor(0);
    } else if (key === 'objects') {
      body.innerHTML = photo('pool','Кафельный зал за голубой дверью из Остенде','locationPlate')+'<p class="lead">Порог сохраняет вид двери из здания, где его нашли. Поэтому в одной бетонной стене могут соседствовать больничная створка, судовой люк и латунные двери лифта.</p><h3>Опись дверей</h3>'+field('Порог-04 · Бассейн без неба','Облупленная голубая дверь из заброшенного санатория в Остенде. За ней видны кафель и стоячая вода. В материалах описи указан класс Евклид.')+field('Порог-09 · Лифт в 1974-й','Латунные створки лифта из брюссельского отеля. На первом полевом кадре — бордовый ковёр гостиничного коридора. Класс Евклид.')+field('Порог-14 · Лишний угол','Стальная дверь из подвала клиники в Генте. На карточке отмечена визуальная когнитивная угроза. Класс Кетер.')+field('Порог-17 · Скотобойня под пеплом','Ржавая дверь холодильной камеры. В описи упомянут индустриальный пейзаж за порогом. Класс Кетер.')+'<h3>Оборудование смены</h3>'+photo('anchor','Полевая зарисовка Якоря реальности','objectPlate')+'<h4>Якорь реальности Скрэнтона</h4><p>ЯРС стабилизирует пространство рядом с аномалией. Полевые группы перевозят прибор отдельно от двери. Уровень Юма на датчиках показывает, насколько местная реальность отклоняется от обычной.</p><h4>Скрининговые линзы</h4><p>Защитные линзы используют при работе с визуальными когнитивными угрозами. У Девоса их легко узнать по узким красным стёклам.</p>';
    } else {
      body.innerHTML = '<p>Зона-BE-19 — авторский ролевой сеттинг Nice Vinyl во вселенной SCP. Этот архив доступен игроку до начала истории. Портреты, полевая графика и кадры камер — иллюстрации к сеттингу.</p><h3>Источники</h3><p>Мир Фонда создан коллективом <a href="https://scp-wiki.wikidot.com/" target="_blank" rel="noopener noreferrer">SCP Wiki</a>. Материалы этого производного архива распространяются по лицензии <a href="https://creativecommons.org/licenses/by-sa/3.0/" target="_blank" rel="noopener noreferrer">CC BY-SA 3.0</a>. Шрифт Open Sans Condensed — Steve Matteson, Apache License 2.0.</p>';
    }
    if (!doc.open) doc.showModal();
    get('.docScroll').scrollTop = 0;
    get('.close').focus({preventScroll:true});
  }
  function click(e) {
    const b = e.target.closest('button');
    if (b && b.dataset.floor !== undefined) {chooseFloor(Number(b.dataset.floor));return;}
    if (b && b.dataset.room !== undefined && floor===2) {room=Number(b.dataset.room);shot=0;paintFloor();return;}
    if (b && b.dataset.shot !== undefined && floor===2 && room===1) {shot=Number(b.dataset.shot);paintFloor();return;}
    if (!b) { if (e.target === doc) { const r=doc.getBoundingClientRect(); if(e.clientX<r.left || e.clientX>r.right || e.clientY<r.top || e.clientY>r.bottom) doc.close(); } return; }
    if (b === pause) {paused=!paused;playFeed();}
    else if (b.dataset.open) render(b.dataset.open);
    else if (b.dataset.person !== undefined) selectRecord(Number(b.dataset.person));
    else if (b.dataset.step) changeFrame(Number(b.dataset.step));
    else if (b === effects) {
      preferred = !preferred;
      try { localStorage.setItem('be19.fx',preferred?'on':'off'); } catch {}
      setEffects();
    } else if (b.classList.contains('close')) doc.close();
  }
  function change(e) {}
  function closed() { if (opener && opener.isConnected) opener.focus({preventScroll:true}); }
  root.addEventListener('click',click);root.addEventListener('change',change);doc.addEventListener('close',closed);
  preference.addEventListener('change',setEffects);
  setEffects();schedule();
  return () => {
    video.pause();preference.removeEventListener('change',motionChange);clearTimeout(timer); preference.removeEventListener('change',setEffects);root.removeEventListener('click',click);
    root.removeEventListener('change',change);doc.removeEventListener('close',closed);
  };
}
mountArchive(document.querySelector('.be19'));
