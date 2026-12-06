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
  const floors = [
    ['−1 · Администрация и безопасность','Кабинеты Бодуэна и Вермера, серверная и закрытый архив Марты Де Смет. Здесь хранят записи о людях и принимают решения об их допусках.'],
    ['−2 · Жилой блок','Каюты сотрудников, столовая, кабинет психолога. За отдельной решёткой — оружейная и спортзал «Гончих Порога». Вахта под землёй длится от трёх до шести месяцев.'],
    ['−3 · Наука и медицина','Лаборатории Астрид Кляйн, кабинет Девоса и медицинское крыло Клер Ванденберг. Визит в лабораторию и визит в медблок могут уместиться в одну смену.'],
    ['−4 · Блок D и техзона','Камеры персонала класса D соседствуют со шлюзами дезинфекции и генераторной Якорей реальности. Гул оборудования слышен через бетон.'],
    ['−5 · Галерея','Сто метров армированного бетона. В нишах — двери из разных концов Европы, каждая со своим куском стены, электромагнитным засовом и датчиками. Вдоль ниш по полу идёт жёлтая линия.']
  ];
  const frames = [
    ['gallery','Галерея, ярус −5','05','Тёмная Галерея с одинокой фигурой у красного Порога'],
    ['mine','Шахта, внешний периметр','01','Надшахтная башня под дождём в Валлонии'],
    ['pool','Порог-04, полевой кадр','04','Пустые кафельные залы бассейна']
  ];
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
  function changeFrame(step) {
    index = (index + step + frames.length) % frames.length;
    const [name, caption, id, alt] = frames[index];
    camera.style.backgroundImage = 'url("' + art(name) + '")';
    camera.setAttribute('aria-label',alt);
    get('#caption').textContent = caption; get('#camId').textContent = 'CAM / ' + id;
    get('#frameNo').textContent = String(index + 1).padStart(2,'0');
    glitch();
  }
  function paintRecord() {
    const [name, job, unit, bio, note, image] = records[person];
    get('#record').innerHTML = photo(image,'Служебный портрет — '+name,'face') + '<div><div class="unit">'+unit+'</div><h3>'+name+'</h3><p class="role">'+job+'</p><p>'+bio+'</p><div class="fieldnote">'+note+'</div></div>';
  }
  function render(key) {
    if (!pages[key]) return;
    if (!doc.open) opener = document.activeElement;
    heading.textContent = pages[key][0]; get('#docMark').textContent = 'BE-19 / ' + pages[key][1];
    if (key === 'people') {
      body.innerHTML = '<label class="personSelect">Выбрать личное дело<select id="who">'+records.map((r,i)=>'<option value="'+i+'">'+r[0]+' — '+r[1]+'</option>').join('')+'</select></label><div class="record" id="record" aria-live="polite"></div>';
      get('#who').value = String(person); paintRecord();
    } else if (key === 'brief') {
      body.innerHTML = '<p class="lead">Вход в Зону — через два бронированных лифта под угольной шахтой близ Шарлеруа. На последней остановке в кабину иногда тянет хлоркой. Здесь давно нет работающего бассейна.</p><h3>Что здесь делает Фонд</h3><p>Фонд SCP находит и изолирует аномалии. Местный отдел Девоса работает с Порогами — дверями, за которыми пространство перестаёт подчиняться привычным правилам. Дверь извлекают из здания целиком и перевозят в Галерею на ярусе −5.</p><h3>У кого последнее слово</h3><p>Комплексом руководит директор Бодуэн. Допуски проверяет внутренняя безопасность Вермера. За научную группу отвечает доктор Девос, за полевое прикрытие — капитан Деккер.</p><p class="rule">За жёлтую линию — только по приказу Девоса. Даже если с другой стороны зовут по имени.</p>'+next(link('people','Узнать сотрудников'),link('levels','Открыть план'));
    } else if (key === 'levels') {
      body.innerHTML = photo('mine','Заброшенная угольная шахта над комплексом','locationPlate')+'<p>Два бронированных лифта соединяют поверхность с комплексом. Доступ к каждому сектору проверяют по бейджу и биометрии.</p><h3>Остановки лифта</h3>'+floors.map(f=>field(f[0],f[1])).join('');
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
    if (!b) { if (e.target === doc) { const r=doc.getBoundingClientRect(); if(e.clientX<r.left || e.clientX>r.right || e.clientY<r.top || e.clientY>r.bottom) doc.close(); } return; }
    if (b.dataset.open) render(b.dataset.open);
    else if (b.dataset.step) changeFrame(Number(b.dataset.step));
    else if (b === effects) {
      preferred = !preferred;
      try { localStorage.setItem('be19.fx',preferred?'on':'off'); } catch {}
      setEffects();
    } else if (b.classList.contains('close')) doc.close();
  }
  function change(e) { if(e.target.id === 'who') {person=Number(e.target.value);paintRecord();} }
  function closed() { if (opener && opener.isConnected) opener.focus({preventScroll:true}); }
  root.addEventListener('click',click);root.addEventListener('change',change);doc.addEventListener('close',closed);
  preference.addEventListener('change',setEffects);
  setEffects();schedule();
  return () => {
    clearTimeout(timer); preference.removeEventListener('change',setEffects);root.removeEventListener('click',click);
    root.removeEventListener('change',change);doc.removeEventListener('close',closed);
  };
}
mountArchive(document.querySelector('.be19'));
