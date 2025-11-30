"use strict";

function checkXSS(text){
    if(text == null){
        return '';
    }
    const map = {
        '&': '&amp;',
        '<': '&alt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#039;',
    };
    return text.toString().replace(/[&<>"']/g, function(xss) {return map[xss];});
}
const allTests = {
    'hard': [
        { q: "Знание языков программирования (Python, Java).", l: "1 - База", r: "10 - Эксперт" },
        { q: "Работа с SQL.", l: "1 - Select *", r: "10 - Оптимизация" },
        // ... (остальные вопросы из вашего исходного файла можно добавить сюда)
        { q: "Git.", l: "1 - Push/Pull", r: "10 - GitFlow" } 
    ],
    'soft': [
        { q: "Коммуникация.", l: "1 - Сложно", r: "10 - Легко" },
        { q: "Тайм-менеджмент.", l: "1 - Опаздываю", r: "10 - В срок" }
    ],
    'psycho': [
        { q: "Стрессоустойчивость.", l: "1 - Паника", r: "10 - Спокойствие" },
        { q: "Лидерство.", l: "1 - Исполнитель", r: "10 - Лидер" }
    ]
};

// Загрузка данных из localStorage
let userData = {
    personalInfo: {},
    selectedTests: [],
    testResults: {},
    allReports: []
};

const savedData = localStorage.getItem('userData');
if (savedData) {
    userData = JSON.parse(savedData);
}

// === ЛОГИКА ОПРЕДЕЛЕНИЯ СТРАНИЦЫ ===
document.addEventListener('DOMContentLoaded', () => {
    const path = window.location.pathname;
    
    // Инициализация конкретных страниц по наличию элементов
    if (document.getElementById('infoForm')) initRegistration();
    if (document.getElementById('selectionForm')) initSelection();
    if (document.getElementById('test-interface')) initTesting();
    if (document.getElementById('results-content')) initOverview(); // Результат текущий
    if (document.getElementById('report-content')) initReports();   // Архив отчетов
    if (document.getElementById('leaderboard-content')) displayLeaderboard();

    // Валидаторы для инпутов (если они есть на странице)
    ["lastName", "firstName", "patronymic", "faculty"].forEach(id => addRepetitionValidator(id));
});


// === 1. ЛОГИКА РЕГИСТРАЦИИ (index.html) ===
function initRegistration() {
    window.saveRegistration = function() {
        const form = document.getElementById('infoForm');
        if (!form.checkValidity()) {
            alert('Пожалуйста, заполните все поля корректно.');
            return;
        }

        const formData = new FormData(form);
        
        // Временное сохранение текущих данных (еще не в архив)
        userData.personalInfo = {
            lastName: checkXSS(formData.get('lastName')),
            firstName: checkXSS(formData.get('firstName')),
            patronymic: checkXSS(formData.get('patronymic')),
            faculty: checkXSS(formData.get('faculty')),
            studyYear: checkXSS(formData.get('studyYear')),
        };
        
        localStorage.setItem('userData', JSON.stringify(userData));
        
        // ПЕРЕХОД НА СЛЕДУЮЩУЮ СТРАНИЦУ
        window.location.href = 'selection.html';
    };
}

// === 2. ЛОГИКА ВЫБОРА ТЕСТОВ (selection.html) ===
function initSelection() {
    window.startTests = function() {
        const checkboxes = document.querySelectorAll('input[name="testType"]:checked');
        const selected = Array.from(checkboxes).map(cb => cb.value);

        if (selected.length === 0) {
            alert('Выберите хотя бы один тест.');
            return;
        }

        userData.selectedTests = selected;
        userData.testResults = {}; // Очищаем прошлые результаты текущей сессии
        localStorage.setItem('userData', JSON.stringify(userData));

        // ПЕРЕХОД НА СТРАНИЦУ ТЕСТИРОВАНИЯ
        window.location.href = 'testing.html';
    };
}

// === 3. ЛОГИКА ТЕСТИРОВАНИЯ (testing.html) ===
let currentTestIndex = 0;
let currentQuestionIndex = 0;
let currentTestAnswers = [];

function initTesting() {
    if (!userData.selectedTests || userData.selectedTests.length === 0) {
        alert("Тесты не выбраны. Возврат к выбору.");
        window.location.href = 'selection.html';
        return;
    }

    // Слушатель слайдера
    const slider = document.getElementById('test-slider');
    if(slider) {
        slider.addEventListener('input', function() {
            document.getElementById('slider-value').innerText = this.value;
        });
    }

    loadTest(0);

    window.nextQuestion = function() {
        // Сохраняем ответ
        const val = parseInt(document.getElementById('test-slider').value);
        currentTestAnswers.push(val);

        const testType = userData.selectedTests[currentTestIndex];
        const questions = allTests[testType];

        currentQuestionIndex++;

        if (currentQuestionIndex < questions.length) {
            loadQuestion(currentQuestionIndex);
        } else {
            // Тест завершен, переходим к следующему
            userData.testResults[testType] = currentTestAnswers;
            currentTestIndex++;
            currentTestAnswers = [];
            currentQuestionIndex = 0;

            if (currentTestIndex < userData.selectedTests.length) {
                loadTest(currentTestIndex);
            } else {
                finishAllTests();
            }
        }
    };
}

function loadTest(index) {
    const testType = userData.selectedTests[index];
    document.getElementById('test-title').innerText = `Тест: ${getTestLabel(testType)}`;
    currentQuestionIndex = 0;
    loadQuestion(0);
}

function loadQuestion(index) {
    const testType = userData.selectedTests[currentTestIndex];
    const qData = allTests[testType][index];
    const totalQ = allTests[testType].length;

    document.getElementById('test-progress').innerText = `Вопрос ${index + 1} из ${totalQ}`;
    document.getElementById('question-text').innerText = qData.q;
    document.getElementById('label-min').innerText = qData.l;
    document.getElementById('label-max').innerText = qData.r;
    
    // Сброс слайдера
    const slider = document.getElementById('test-slider');
    slider.value = 5;
    document.getElementById('slider-value').innerText = '5';

    // Текст кнопки
    const btn = document.getElementById('next-btn');
    if (index === totalQ - 1 && currentTestIndex === userData.selectedTests.length - 1) {
        btn.innerText = 'Завершить тестирование';
    } else if (index === totalQ - 1) {
        btn.innerText = 'Следующий раздел';
    } else {
        btn.innerText = 'Следующий вопрос';
    }
}

function finishAllTests() {
    // Расчет баллов
    let scores = {};
    let totalSum = 0;
    let count = 0;

    for (const type of userData.selectedTests) {
        const arr = userData.testResults[type];
        const avg = (arr.reduce((a, b) => a + b, 0) / arr.length).toFixed(1);
        scores[type] = avg;
        totalSum += parseFloat(avg);
        count++;
    }
    const totalAvg = (count > 0) ? (totalSum / count).toFixed(2) : 0;

    // Сохранение в архив
    const newReport = {
        personalInfo: userData.personalInfo,
        selectedTests: userData.selectedTests,
        scores: scores,
        totalAverage: totalAvg,
        timestamp: new Date().toLocaleDateString("ru-RU")
    };

    userData.allReports.push(newReport);
    localStorage.setItem('userData', JSON.stringify(userData));

    alert('Тестирование завершено!');
    window.location.href = 'results.html'; // ПЕРЕХОД НА РЕЗУЛЬТАТЫ
}

// === 4. ОТОБРАЖЕНИЕ РЕЗУЛЬТАТОВ (results.html) ===
function initOverview() {
    if (userData.allReports.length === 0) {
        document.getElementById('results-content').innerHTML = '<p>Нет данных.</p>';
        return;
    }
    const lastReport = userData.allReports[userData.allReports.length - 1];
    renderReportCard(document.getElementById('results-content'), lastReport, "Ваш результат");
}

// === 5. ОТОБРАЖЕНИЕ ВСЕХ ОТЧЕТОВ (reports.html) ===
function initReports() {
    const container = document.getElementById('report-content');
    if (userData.allReports.length === 0) {
        container.innerHTML = '<p class="no-data">Отчетов пока нет.</p>';
        return;
    }
    // Рендерим в обратном порядке
    [...userData.allReports].reverse().forEach((rep, idx) => {
        const div = document.createElement('div');
        renderReportCard(div, rep, `Отчет #${userData.allReports.length - idx}`);
        container.appendChild(div);
    });
}

// === ВСПОМОГАТЕЛЬНЫЕ ФУНКЦИИ ===
function getTestLabel(type) {
    const map = { 'hard': 'Hard Skills', 'soft': 'Soft Skills', 'psycho': 'Психометрия' };
    return map[type] || type;
}

function renderReportCard(container, report, title) {
    let scoresHTML = '<ul>';
    for (let [k, v] of Object.entries(report.scores || {})) {
        scoresHTML += `<li>${getTestLabel(k)}: <strong>${v}/10</strong></li>`;
    }
    scoresHTML += '</ul>';

    container.innerHTML += `
        <div class="overview-card">
            <h2>${title} (${report.timestamp})</h2>
            <p><strong>Студент:</strong> ${report.personalInfo.lastName} ${report.personalInfo.firstName}</p>
            <p><strong>Средний балл:</strong> ${report.totalAverage || 'N/A'}</p>
            <hr>
            ${scoresHTML}
        </div>
    `;
}

function displayLeaderboard() {
    const container = document.getElementById('leaderboard-content');
    const today = new Date().toLocaleDateString("ru-RU");
    const todayReports = userData.allReports.filter(r => r.timestamp === today);

    if (todayReports.length === 0) {
        container.innerHTML = '<p class="no-data">Сегодня данных нет.</p>';
        return;
    }

    todayReports.sort((a, b) => b.totalAverage - a.totalAverage);

    let html = '<ol>';
    todayReports.slice(0, 10).forEach(r => {
        html += `<li class="leaderboard-item">
            <span>${r.personalInfo.lastName} ${r.personalInfo.firstName}</span>
            <span class="leaderboard-score">${r.totalAverage}</span>
        </li>`;
    });
    html += '</ol>';
    container.innerHTML = html;
}

function addRepetitionValidator(id) {
    const el = document.getElementById(id);
    if (!el) {
        console.error(`Элемент с id="${id}" не найден`);
        return;
    }
    el.addEventListener('input', function() {
        if (/(.)\1{3}/.test(this.value)) {
            this.setCustomValidity("Не более 3 одинаковых символов подряд!");
            this.reportValidity();
        } else {
            this.setCustomValidity("");
        }
    });
}
addRepetitionValidator("lastName");
addRepetitionValidator("firstName");
addRepetitionValidator("patronymic");