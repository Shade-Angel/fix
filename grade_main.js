let userData ={
    personalInfo:{},
    selectedTests:[],
    testResults: {}, // <-- Новое: для хранения ответов (1-10)
    allReports:[]
};//переменная для хранения данных и дальнейшей деструктуризации

// === НОВЫЙ БЛОК: ВСЕ ВОПРОСЫ ТЕСТОВ ===
const allTests = {
    'hard': [
        { q: "Знание языков программирования (Python, Java, C# и т.д.) и фреймворков. Насколько глубоко вы владеете языками, используемыми в ваших проектах?", l: "1 - Знаю базовый синтаксис, могу писать простые скрипты.", r: "10 - Глубоко понимаю архитектуру, могу разрабатывать высоконагруженные и отказоустойчивые приложения." },
        { q: "Работа с базами данных (SQL, Oracle, PostgreSQL). Насколько свободно вы владеете языком SQL?", l: "1 - Выполняю простые SELECT, INSERT, UPDATE.", r: "10 - Проектирую нормализованные/денормализованные схемы, пишу сложные запросы (оконные функции, CTE), оптимизирую производительность." },
        { q: "Системы контроля версий (Git). Насколько эффективно вы используете Git в командной работе (ветвление, мердж, разрешение конфликтов)?", l: "1 - Использую основные команды (commit, push, pull) в одиночной работе.", r: "10 - Организую эффективные workflow в команде (например, GitFlow), уверенно разрешаю сложные конфликты." },
        { q: "Администрирование ОС (Linux, Windows Server). Насколько вы уверенно управляете серверными операционными системами?", l: "1 - Выполняю базовые задачи по инструкции.", r: "10 - Глубоко настраиваю ОС, автоматизирую задачи, обеспечиваю безопасность и производительность, диагностирую сложные сбои." },
        { q: "Управление виртуализацией и облачными/Private Cloud платформами (VMware, vSphere, OpenStack, KVM).", l: "1 - Могу создать виртуальную машину по готовому шаблону.", r: "10 - Проектирую и разворачиваю отказоустойчивые кластеры виртуализации, настраиваю распределенные системы хранения данных." },
        { q: "Понимание сетевых технологий (TCP/IP, DNS, DHCP, VPN, Firewalls).", l: "1 - Знаю базовые принципы модели OSI/TCP-IP.", r: "10 - Могу спроектировать сегмент сети, настроить маршрутизацию, ACLs, VPN-туннели и диагностировать сложные сетевые проблемы." },
        { q: "Знание принципов ИБ и применение их на практике (Криптография, МСЭ, СЗИ).", l: "1 - Знаю базовые принципы (логин/пароль, антивирусы).", r: "10 - Настраиваю системы криптографической защиты информации (СКЗИ), провожу аудит безопасности и расследование инцидентов." },
        { q: "Работа с ERP-системами (SAP, 1С) и корпоративными сервисами.", l: "1 - Владею базовыми функциями пользователя.", r: "10 - Понимаю архитектуру, могу настраивать модули, писать запросы, участвовать в разработке отчетов или интеграции." },
        { q: "Документирование и регламенты. Способность четко и грамотно вести техническую документацию.", l: "1 - Заполняю готовые шаблоны и формы.", r: "10 - Самостоятельно разрабатываю и поддерживаю полный комплект технической документации на системы и процессы." },
        { q: "Контроль и мониторинг ИТ-инфраструктуры (Zabbix, Prometheus, Grafana).", l: "1 - Вижу критичные сбои, когда они уже произошли.", r: "10 - Настраиваю систему мониторинга 'под ключ', создаю дашборды, пишу кастомные проверки и настраиваю алертинг." }
    ],
    'soft': [
        { q: "Коммуникация с нетехническими специалистами. Насколько легко вам объяснить сложную техническую проблему менеджеру проекта?", l: "1 - Мне проще написать технический отчет, чем объяснять «на пальцах».", r: "10 - Я всегда нахожу простые аналогии и могу донести суть проблемы до любого человека." },
        { q: "Работа в команде / Коллаборация. Когда вы видите, что коллега в команде допустил ошибку, как вы поступаете?", l: "1 - Это его зона ответственности, он сам разберется.", r: "10 - Я тактично укажу на ошибку, предложу вариант решения и помогу исправить, если нужно." },
        { q: "Тайм-менеджмент и оценка задач. Насколько точно вы оцениваете сроки выполнения задачи?", l: "1 - Я часто оптимистично оцениваю задачи и потом зашиваюсь, чтобы успеть в дедлайн.", r: "10 - Я всегда закладываю буфер на непредвиденные обстоятельства и сдаю задачи точно в срок." },
        { q: "Решение сложных проблем (Debugging & Beyond). Когда вы сталкиваетесь с особенно сложной и неочевидной проблемой?", l: "1 - После нескольких неудачных попыток я могу надолго застрять.", r: "10 - Я системно подхожу к проблеме: разбиваю ее на части, проверяю гипотезы, использую логирование." },
        { q: "Эмоциональный интеллект в переговорах. Во время жаркого обсуждения коллега агрессивно продвигает свою слабую идею. Ваша реакция?", l: "1 - Я буду так же агрессивно доказывать его неправоту, потому что истина важнее.", r: "10 - Я постараюсь понять мотивы его позиции, задам уточняющие вопросы и спокойно предложу альтернативу." },
        { q: "Адаптивность к изменениям. Вам поставили срочную задачу с высоким приоритетом, когда вы были в середине спринта. Как вы отреагируете?", l: "1 - Это срыв спринта! Я буду сопротивляться и доказывать, что нужно придерживаться плана.", r: "10 - Я быстро перестрою свой рабочий день, оценю новую задачу и приступлю к выполнению." },
        { q: "Критическое мышление и техдолг. Вам предлагают быстрое, но 'костыльное' решение, чтобы закрыть срочный баг.", l: "1 - Главное — чтобы работало. Сделаю костыль и пойду дальше.", r: "10 - Я всегда взвешиваю краткосрочную выгоду и долгосрочные последствия (техдолг) и предлагаю оптимальный путь." },
        { q: "Лидерство и менторство. К вам обратился junior-разработчик с просьбой помочь.", l: "1 - Я быстро решу проблему за него, чтобы не тратить время на объяснения.", r: "10 - Я потрачу время, чтобы объяснить принцип, направлю его на верный путь, чтобы он сам нашел решение." },
        { q: "Управление конфликтами (например, при Code Review). Вам оставили резкий или необоснованный комментарий в ревью.", l: "1 - Я обижусь, восприму это как личную атаку и начну спор.", r: "10 - Я отделю эмоции от сути, вежливо попрошу уточнить замечание и готов к конструктивному диалогу." },
        { q: "Самомотивация и обучение. Как вы относитесь к изучению нового фреймворка, который пока не требуется в проектах?", l: "1 - Я учусь только тому, что нужно для решения сиюминутных задач.", r: "10 - Я постоянно изучаю что-то новое в свободное время, чтобы быть в курсе трендов." }
    ],
    'psycho': [
        { q: "Стрессоустойчивость. Когда на работе возникает аврал или давление со стороны руководства, я...", l: "1 - ...теряю концентрацию, начинаю нервничать, и это сильно снижает мою эффективность.", r: "10 - ...сохраняю спокойствие, могу системно мыслить и принимать взвешенные решения даже в условиях хаоса." },
        { q: "Работа в команде. Для меня комфортнее работать...", l: "1 - ...полностью независимо. Я сам несу ответственность за свой участок.", r: "10 - ...в тесной коллаборации. Я считаю, что синергия команды дает лучший результат." },
        { q: "Ориентация на результат. Для меня главный критерий успеха в работе — это...", l: "1 - ...процесс и соблюдение всех регламентов. Если все сделано по правилам, я доволен.", r: "10 - ...конкретный измеримый результат (дедлайн, KPI). Процесс — лишь средство его достижения." },
        { q: "Инициативность. Если я вижу возможность улучшить процесс, продукт или подход, я...", l: "1 - ...скорее промолчу, чтобы не брать на себя лишнюю ответственность.", r: "10 - ...обязательно озвучу свою идею, подготовлю обоснование и буду готов взять на себя часть работы." },
        { q: "Обучаемость и любопытство. Когда появляется новая технология или инструмент, который мне не знаком, я...", l: "1 - ...стараюсь придерживаться проверенных методов. Освоение нового требует слишком много сил.", r: "10 - ...испытываю искренний интерес и стремлюсь разобраться в этом как можно скорее." },
        { q: "Лояльность к компании. Я воспринимаю компанию, в которой работаю, как...", l: "1 - ...в первую очередь, место, где я зарабатываю деньги.", r: "10 - ...часть своей жизни, свой 'второй дом'. Я переживаю за ее успех и готов вкладываться." },
        { q: "Конфликтность. В ситуации спора или разногласия с коллегой я обычно...", l: "1 - ...избегаю открытой конфронтации, готов уступить, лишь бы сохранить мир.", r: "10 - ...активно отстаиваю свою позицию, даже если это приводит к напряженности." },
        { q: "Самоконтроль и эмоциональность. На критику в свой адрес или неудачу в проекте я обычно реагирую...", l: "1 - ...эмоционально (могу расстроиться, разозлиться).", r: "10 - ...рационально. Я сразу же начинаю анализировать, что пошло не так и как это можно исправить." },
        { q: "Адаптивность. Если руководство внезапно меняет приоритеты или старую задачу отменяют ради новой, я...", l: "1 - ...раздражаюсь, мне трудно быстро переключиться.", r: "10 - ...легко принимаю изменения, быстро 'переобуваюсь' и с интересом включаюсь в новую задачу." },
        { q: "Ответственность. Если я допустил ошибку, которая привела к негативным последствиям, мое первое действие — это...", l: "1 - ...подумать, как можно ее скрыть или минимизировать свою вину.", r: "10 - ...немедленно сообщить о ней руководству, проанализировать причины и предложить план по исправлению." }
    ]
};
// === КОНЕЦ БЛОКА ВОПРОСОВ ===


// --- Переменные для отслеживания состояния теста ---
let currentTestIndex = 0; // Индекс текущего теста из userData.selectedTests
let currentQuestionIndex = 0; // Индекс текущего вопроса в тесте
let currentTestAnswers = []; // Временный массив для ответов текущего теста


// Загрузка данных из localStorage
const savedData = localStorage.getItem('userData');
if(savedData){
    // Важно: не перезаписываем allReports, а сливаем, если нужно.
    // Но для простоты, просто загружаем все.
    userData = JSON.parse(savedData);
}

function showScreen(screenId){ //Эта функция нужна для переключения экранов
    const screens = document.querySelectorAll('.screen');// Сначала выполняется скрывание экранов
    screens.forEach(screen =>{
        screen.classList.remove('active');
    });

    const targetScreen = document.getElementById(screenId); //Показываем нужный экран по цели
    if (targetScreen){
        targetScreen.classList.add('active');
    };

    if(screenId === 'screen-report'){//логика для конкретных экранов
        displayReport();//Функция для заполнения данных
    };

    if(screenId === 'screen-overview'){
        const mainContent = document.querySelector('.main-content');
        if(mainContent){
            mainContent.style.display = 'none';
        }
        displayOverview();
    }else{
        const mainContent = document.querySelector('.main-content');
        if(mainContent){
            mainContent.style.display = 'flex';
        }
    }

    if (screenId === 'screen-test'){// Переход на экране тестирование
        resetTest();// Сброс
    };
};

function getTestLabels() {
    return {
        'hard':'Hard skills',
        'soft':'Soft skills',
        'psycho':'Психометрия'
    };
}

function nextStep(currentStep){// Переход между шагами
    const step1 = document.getElementById('step1');
    const step2 = document.getElementById('step2');
    // const circles = document.querySelectorAll('.progress-circle'); // Закомментировано в оригинале

    if(currentStep === 1){// Проверка заполена ли форма, если нет отправляем заполнять
        const form = document.getElementById('infoForm');
        if(!form.checkValidity()){//встроенная в браузер функция, которая проверяет заполнены ли все поля
            alert('Пожалуйста, заполните все поля корректно.');
            return
        };

        const formData = new FormData(form);//Тут я сохраняю данные формы в переменную, с помощью объекта FormData(form)
        userData.personalInfo = {//Вот тут Рома, происходит сохранение данных в глобальную перменную!!!!!!!!!!!!!!!!!!!
            lastName: formData.get('lastName'),
            firstName: formData.get('firstName'),
            patronymic: formData.get('patronymic'),
            position: formData.get('position'),
            experience: formData.get('experience'),
        };
        
        // Сохраняем промежуточный результат
        localStorage.setItem('userData', JSON.stringify(userData));

        step1.classList.remove('active');// Если пользователь заполнил форму идем дальше и обновляем прогресс
        step2.classList.add('active');

    }else if(currentStep === 2){
        // === ЛОГИКА ШАГА 2 ИЗМЕНЕНА ===
        // Теперь мы не завершаем тест, а НАЧИНАЕМ его
        const checkboxes = document.querySelectorAll('input[name="testType"]:checked');
        userData.selectedTests = Array.from(checkboxes).map(cb => cb.value);

        if (userData.selectedTests.length === 0) {
            alert('Пожалуйста, выберите хотя бы один тест для прохождения.');
            return;
        }

        // Сбрасываем предыдущие результаты тестов для этого пользователя
        userData.testResults = {};
        
        // Переходим к шагу 3 (экран тестирования)
        step2.classList.remove('active');
        document.getElementById('step3').classList.add('active');
        
        startTests();
    };

};

// === НОВЫЕ ФУНКЦИИ ДЛЯ ЛОГИКИ ТЕСТИРОВАНИЯ ===

function startTests() {
    currentTestIndex = 0;
    loadTest(currentTestIndex);
}

function loadTest(testIndex) {
    const testType = userData.selectedTests[testIndex];
    const testLabel = getTestLabels()[testType] || testType;
    
    document.getElementById('test-title').innerText = `Тест: ${testLabel}`;
    
    currentQuestionIndex = 0;
    currentTestAnswers = []; // Сбрасываем ответы для нового теста
    
    loadQuestion(currentQuestionIndex);
}

function loadQuestion(questionIndex) {
    const testType = userData.selectedTests[currentTestIndex];
    const questions = allTests[testType];
    const qData = questions[questionIndex];

    // Обновляем элементы интерфейса
    document.getElementById('test-progress').innerText = `Вопрос ${questionIndex + 1} из ${questions.length}`;
    document.getElementById('question-text').innerText = qData.q;
    document.getElementById('label-min').innerText = qData.l;
    document.getElementById('label-max').innerText = qData.r;

    // Сбрасываем слайдер
    const slider = document.getElementById('test-slider');
    slider.value = 5;
    document.getElementById('slider-value').innerText = '5';

    // Меняем текст кнопки
    const btn = document.querySelector('#step3 .button1');
    if (questionIndex === questions.length - 1) {
        // Это последний вопрос в ТЕКУЩЕМ тесте
        btn.innerText = 'Завершить тест';
    } else {
        btn.innerText = 'Следующий вопрос';
    }
}

function nextQuestion() {
    // 1. Сохраняем ответ
    const answer = document.getElementById('test-slider').value;
    currentTestAnswers.push(parseInt(answer));

    const testType = userData.selectedTests[currentTestIndex];
    const questions = allTests[testType];

    // 2. Переходим к следующему вопросу
    currentQuestionIndex++;

    if (currentQuestionIndex < questions.length) {
        // Если вопросы в этом тесте еще есть
        loadQuestion(currentQuestionIndex);
    } else {
        // Вопросы в этом тесте закончились
        finishCurrentTest();
    }
}

function finishCurrentTest() {
    // 1. Сохраняем результаты этого теста
    const testType = userData.selectedTests[currentTestIndex];
    userData.testResults[testType] = currentTestAnswers;

    // 2. Переходим к следующему тесту
    currentTestIndex++;

    if (currentTestIndex < userData.selectedTests.length) {
        // Если тесты еще есть
        loadTest(currentTestIndex);
    } else {
        // Все выбранные тесты пройдены
        finishAllTests();
    }
}

function finishAllTests() {
    // Считаем средние баллы
    let scores = {};
    for (const testType of userData.selectedTests) {
        const results = userData.testResults[testType];
        if (results && results.length > 0) {
            const sum = results.reduce((acc, val) => acc + val, 0);
            const avg = (sum / results.length).toFixed(1); // Округляем до 1 знака
            scores[testType] = avg;
        }
    }

    // Создаем новый отчет
    const newReport = {
        personalInfo: { ...userData.personalInfo },
        selectedTests: [ ...userData.selectedTests ],
        scores: scores, // <-- Добавляем баллы в отчет
        timestamp: new Date().toLocaleDateString("ru-RU")
    };

    userData.allReports.push(newReport);
    
    // Сохраняем ВСЕ данные в localStorage
    localStorage.setItem('userData', JSON.stringify(userData));

    alert('Тестирование завершено!');
    showScreen('screen-overview'); // Показываем экран результатов
}

// === КОНЕЦ НОВЫХ ФУНКЦИЙ ===


function resetTest(){//Если пользователь что-то неправильно сделал, функция реализовывает сброс
    const step1 = document.getElementById('step1');
    const step2 = document.getElementById('step2');
    const step3 = document.getElementById('step3'); // <-- Находим шаг 3
    // const circles = document.querySelectorAll('.progress-circle');
    const form = document.getElementById('infoForm');

    form.reset();//Сброс формы

    // Сброс чекбоксов
    const checkboxes = document.querySelectorAll('input[name="testType"]');
    checkboxes.forEach(cb => cb.checked = false);

    step1.classList.add('active');
    step2.classList.remove('active');
    step3.classList.remove('active'); // <-- Скрываем шаг 3

    // Сброс состояния теста
    currentTestIndex = 0;
    currentQuestionIndex = 0;
    currentTestAnswers = [];
    
    // Сброс данных ТЕКУЩЕГО пользователя (но не allReports)
    userData.personalInfo = {};
    userData.selectedTests = [];
    userData.testResults = {};
    
    // Сброс текста кнопки на шаге 3
    document.querySelector('#step3 .button1').innerText = 'Следующий вопрос';
};

function displayReport(){
    const reportContainer = document.getElementById('report-content');//Тут происходиттзамена старого кода на новый html код
    if(!reportContainer) return;

    if(userData.allReports.length === 0){
        reportContainer.innerHTML = '<p class="no-data">Нет данных</p>';
        return
    }
    
    let reportHTML = '';
    const testLabels = getTestLabels();

    // Показываем отчеты от нового к старому
    [...userData.allReports].reverse().forEach((report, index) => {
        const { personalInfo, selectedTests, timestamp, scores } = report;

        const selectedTestsLabels = selectedTests.map(value => testLabels[value] || value).join(', ');

        // === НОВЫЙ БЛОК: Форматирование баллов ===
        let scoresHTML = '<ul>';
        if (scores && Object.keys(scores).length > 0) {
            for (const [type, score] of Object.entries(scores)) {
                scoresHTML += `<li>${testLabels[type] || type}: <strong>${score} / 10</strong></li>`;
            }
        } else {
            scoresHTML += '<li>Результаты отсутствуют.</li>';
        }
        scoresHTML += '</ul>';
        // === КОНЕЦ БЛОКА ===

        reportHTML += `
            <div class="overview-card">
                <h2>Отчет #${userData.allReports.length - index} (${timestamp})</h2>
                <p><strong>ФИО:</strong> ${personalInfo.lastName || ''} ${personalInfo.firstName || ''} ${personalInfo.patronymic || ''}</p>
                <p><strong>Должность:</strong> ${personalInfo.position || ''} </p>
                <p><strong>Стаж:</strong> ${personalInfo.experience || ''} </p>
                <p><strong>Пройденные тесты:</strong> ${selectedTestsLabels || 'Не выбраны'} </p>
                <hr>
                <p><strong>Результаты (средний балл):</strong></p>
                ${scoresHTML}
            </div>
            `;
    });

    reportContainer.innerHTML = reportHTML;

};

function displayOverview(){
    const container = document.getElementById('overview-content');
    if(!container) return;

    if(userData.allReports.length === 0){
        container.innerHTML = '<p class="no-data">Error, not found. Пройдите тестирование.</p>';
        return;
    };

    const lastReport = userData.allReports[userData.allReports.length - 1];
    const { personalInfo, selectedTests, scores } = lastReport; // <-- Получаем scores

    const testLabels = getTestLabels();
    const selectedTestsLabels = selectedTests.map(value => testLabels[value] || value).join(', ');

    // === НОВЫЙ БЛОК: Форматирование баллов ===
    let scoresHTML = '<ul>';
    if (scores && Object.keys(scores).length > 0) {
        for (const [type, score] of Object.entries(scores)) {
            scoresHTML += `<li>${testLabels[type] || type}: <strong>${score} / 10</strong></li>`;
        }
    } else {
        scoresHTML += '<li>Результаты отсутствуют.</li>';
    }
    scoresHTML += '</ul>';
    // === КОНЕЦ БЛОКА ===

    const reportHTML = `
    <div class="overview-card">
        <h2>Персональные данные</h2>
        <p><strong>ФИО:</strong> ${personalInfo.lastName} ${personalInfo.firstName} ${personalInfo.patronymic}</p>
        <p><strong>Должность:</strong> ${personalInfo.position} </p>
        <p><strong>Стаж:</strong> ${personalInfo.experience} </p>
    </div>
    <div class="overview-card">
        <h2>Пройденные тесты</h2>
        <p> ${selectedTestsLabels||'Ни один тест не выбран или непройден.'}</p>
    </div>
    
    <div class="overview-card">
        <h2>Результаты (средний балл)</h2>
        ${scoresHTML}
    </div>

    <div class="overview-card">
        <h2>Статус</h2>
        <p style="color:green; font-weight:bold;">Тестирование заверщено</p>
    </div>
    `;

    container.innerHTML = reportHTML;
}

function addRepetitionValidator(inputId){
    const input = document.getElementById(inputId);
    if(!input){
        console.error(`Элемент с id="${inputId}" не найден`);
        return
    }
    input.addEventListener('input',function(){
        // Обновленный регэкс: (.),\1{3} -> (.\*?)\1{3} не работает
        // Используем простой: (буква)\1\1\1 - 4 подряд
        if(/(.)\1{3}/.test(this.value)){
            this.setCustomValidity("Нельзя вводить одиноковые символы более 3 раз подряд!");
            this.reportValidity();
        }else{
            this.setCustomValidity("");
        }
    });
}

addRepetitionValidator("lastName");
addRepetitionValidator("firstName");
addRepetitionValidator("patronymic");
// addRepetitionValidator("position"); // В HTML у position был 'prequired', исправил на 'required'

// === НОВЫЙ СЛУШАТЕЛЬ: Обновление значения слайдера ===
document.getElementById('test-slider').addEventListener('input', function() {
    document.getElementById('slider-value').innerText = this.value;
});