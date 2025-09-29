let currentSection = 'dashboard';
let yandexMap = null;
let trackingMap = null;

const mockData = {
    routes: [
        { id: 1, name: 'Маршрут #001', driver: 'Иванов И.И.', status: 'active', progress: 75, start: 'Москва', end: 'СПб', distance: '635 км' },
        { id: 2, name: 'Маршрут #002', driver: 'Петров П.П.', status: 'warning', progress: 45, start: 'Москва', end: 'Казань', distance: '820 км' },
        { id: 3, name: 'Маршрут #003', driver: 'Сидоров С.С.', status: 'active', progress: 90, start: 'СПб', end: 'Новосибирск', distance: '3400 км' },
        { id: 4, name: 'Маршрут #004', driver: 'Козлов К.К.', status: 'danger', progress: 20, start: 'Москва', end: 'Ростов', distance: '1070 км' }
    ],
    corrections: [
        { time: '14:30', route: 'Маршрут #001', reason: 'Пробка на МКАД', changes: 'Обход через Варшавское шоссе', status: 'applied' },
        { time: '15:45', route: 'Маршрут #002', reason: 'ДТП на трассе', changes: 'Альтернативный маршрут', status: 'pending' },
        { time: '16:20', route: 'Маршрут #003', reason: 'Плохие погодные условия', changes: 'Задержка на 2 часа', status: 'applied' }
    ],
    incidents: [
        { time: '13:15', type: 'breakdown', vehicle: 'ТС-001', description: 'Поломка двигателя', severity: 'high', status: 'resolved' },
        { time: '14:30', type: 'delay', vehicle: 'ТС-002', description: 'Опоздание на 45 мин', severity: 'medium', status: 'active' },
        { time: '15:00', type: 'breakdown', vehicle: 'ТС-003', description: 'Прокол колеса', severity: 'low', status: 'resolved' }
    ],
    vehicles: [
        { id: 'ТС-001', driver: 'Иванов И.И.', status: 'online', location: 'Москва, МКАД', speed: '65 км/ч', fuel: '85%' },
        { id: 'ТС-002', driver: 'Петров П.П.', status: 'online', location: 'СПб, КАД', speed: '70 км/ч', fuel: '92%' },
        { id: 'ТС-003', driver: 'Сидоров С.С.', status: 'offline', location: 'Казань, склад', speed: '0 км/ч', fuel: '45%' },
        { id: 'ТС-004', driver: 'Козлов К.К.', status: 'warning', location: 'Ростов, центр', speed: '25 км/ч', fuel: '15%' }
    ],
    crmUpdates: [
        { time: '16:45', client: 'ООО "Альфа"', type: 'address_change', description: 'Изменен адрес доставки' },
        { time: '16:30', client: 'ИП Сидоров', type: 'time_change', description: 'Изменены часы работы' },
        { time: '16:15', client: 'ООО "Бета"', type: 'new_order', description: 'Новый заказ на завтра' }
    ],
    metrics: [
        { driver: 'Иванов И.И.', timeOnAddress: '15 мин', delays: '0', problems: 'Нет', experience: '5 лет' },
        { driver: 'Петров П.П.', timeOnAddress: '25 мин', delays: '1', problems: 'Пробка', experience: '3 года' },
        { driver: 'Сидоров С.С.', timeOnAddress: '10 мин', delays: '0', problems: 'Нет', experience: '8 лет' },
        { driver: 'Козлов К.К.', timeOnAddress: '35 мин', delays: '2', problems: 'Поломка', experience: '1 год' }
    ]
};

document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
    setupEventListeners();
    loadDashboardData();
});

function initializeApp() {
    console.log('Инициализация автономной ИИ-системы маршрутизации');
    
    if (typeof ymaps !== 'undefined') {
        initYandexMaps();
    } else {
        console.warn('Яндекс.Карты не загружены');
    }
    
    loadRoutesData();
    loadCorrectionsData();
    loadIncidentsData();
    loadAnalyticsData();
    loadTrackingData();
    loadCRMData();
    loadMetricsData();
    loadScalingData();
}

function setupEventListeners() {
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const section = this.getAttribute('href').substring(1);
            showSection(section);
        });
    });
    
    document.querySelectorAll('.card').forEach(card => {
        card.addEventListener('click', function() {
            const section = this.getAttribute('data-section');
            if (section) {
                showSection(section);
            }
        });
    });
    
    const modal = document.getElementById('modal');
    const closeBtn = document.querySelector('.close');
    
    closeBtn.addEventListener('click', function() {
        modal.style.display = 'none';
    });
    
    window.addEventListener('click', function(e) {
        if (e.target === modal) {
            modal.style.display = 'none';
        }
    });
    
    const generateReportBtn = document.querySelector('[onclick="generateReport()"]');
    if (generateReportBtn) {
        generateReportBtn.addEventListener('click', generateReport);
    }
    
    const driverFilter = document.getElementById('driverFilter');
    const metricType = document.getElementById('metricType');
    
    if (driverFilter) {
        driverFilter.addEventListener('change', filterMetrics);
    }
    if (metricType) {
        metricType.addEventListener('change', filterMetrics);
    }
}

function showSection(sectionId) {
    document.querySelectorAll('.content-section').forEach(section => {
        section.classList.remove('active');
    });
    
    const targetSection = document.getElementById(sectionId);
    if (targetSection) {
        targetSection.classList.add('active');
        currentSection = sectionId;
        
        document.querySelectorAll('.nav-link').forEach(link => {
            link.classList.remove('active');
        });
        document.querySelector(`[href="#${sectionId}"]`).classList.add('active');
        
        loadSectionData(sectionId);
    }
}

function loadSectionData(sectionId) {
    switch(sectionId) {
        case 'routes':
            loadRoutesData();
            break;
        case 'corrections':
            loadCorrectionsData();
            break;
        case 'incidents':
            loadIncidentsData();
            break;
        case 'analytics':
            loadAnalyticsData();
            break;
        case 'tracking':
            loadTrackingData();
            break;
        case 'reports':
            loadReportsData();
            break;
        case 'crm':
            loadCRMData();
            break;
        case 'metrics':
            loadMetricsData();
            break;
        case 'scaling':
            loadScalingData();
            break;
    }
}

function loadDashboardData() {
    updateCardStats();
}

function updateCardStats() {
    const cards = document.querySelectorAll('.card');
    cards.forEach(card => {
        const section = card.getAttribute('data-section');
        const statsElement = card.querySelector('.card-stats .stat strong');
        
        if (statsElement) {
            switch(section) {
                case 'routes':
                    statsElement.textContent = mockData.routes.length;
                    break;
                case 'corrections':
                    statsElement.textContent = mockData.corrections.length;
                    break;
                case 'incidents':
                    const activeIncidents = mockData.incidents.filter(i => i.status === 'active').length;
                    statsElement.textContent = `${(activeIncidents / mockData.incidents.length * 100).toFixed(1)}%`;
                    break;
                case 'analytics':
                    statsElement.textContent = '22.3%';
                    break;
                case 'tracking':
                    const onlineVehicles = mockData.vehicles.filter(v => v.status === 'online').length;
                    statsElement.textContent = `${onlineVehicles}/${mockData.vehicles.length}`;
                    break;
                case 'reports':
                    statsElement.textContent = '12';
                    break;
                case 'crm':
                    statsElement.textContent = '156';
                    break;
                case 'metrics':
                    statsElement.textContent = '342';
                    break;
                case 'scaling':
                    statsElement.textContent = '47';
                    break;
            }
        }
    });
}

function loadRoutesData() {
    const routesList = document.getElementById('routesList');
    if (!routesList) return;
    
    routesList.innerHTML = mockData.routes.map(route => `
        <div class="route-item">
            <div class="route-header">
                <h4>${route.name}</h4>
                <span class="status status-${route.status}">${getStatusText(route.status)}</span>
            </div>
            <div class="route-details">
                <p><strong>Водитель:</strong> ${route.driver}</p>
                <p><strong>Маршрут:</strong> ${route.start} → ${route.end}</p>
                <p><strong>Расстояние:</strong> ${route.distance}</p>
                <div class="progress-bar">
                    <div class="progress-fill" style="width: ${route.progress}%"></div>
                </div>
                <p class="progress-text">Выполнено: ${route.progress}%</p>
            </div>
        </div>
    `).join('');
}

function loadCorrectionsData() {
    const correctionsTable = document.getElementById('correctionsTable');
    if (!correctionsTable) return;
    
    correctionsTable.innerHTML = mockData.corrections.map(correction => `
        <tr>
            <td>${correction.time}</td>
            <td>${correction.route}</td>
            <td>${correction.reason}</td>
            <td>${correction.changes}</td>
            <td><span class="status status-${correction.status}">${getStatusText(correction.status)}</span></td>
            <td>
                <button class="btn btn-primary" onclick="showCorrectionDetails('${correction.route}')">
                    <i class="fas fa-eye"></i> Детали
                </button>
            </td>
        </tr>
    `).join('');
}

function loadIncidentsData() {
    const incidentsList = document.getElementById('incidentsList');
    if (!incidentsList) return;
    
    incidentsList.innerHTML = mockData.incidents.map(incident => `
        <div class="incident-item">
            <div class="incident-header">
                <h4>${incident.type === 'breakdown' ? 'Поломка' : 'Опоздание'}</h4>
                <span class="status status-${incident.severity}">${getSeverityText(incident.severity)}</span>
            </div>
            <div class="incident-details">
                <p><strong>Время:</strong> ${incident.time}</p>
                <p><strong>ТС:</strong> ${incident.vehicle}</p>
                <p><strong>Описание:</strong> ${incident.description}</p>
                <p><strong>Статус:</strong> ${getStatusText(incident.status)}</p>
            </div>
        </div>
    `).join('');
    
    createIncidentsChart();
}

function loadAnalyticsData() {
    createPerformanceChart();
    createDelaysChart();
    createFuelChart();
}

function loadTrackingData() {
    const vehiclesList = document.getElementById('vehiclesList');
    if (!vehiclesList) return;
    
    vehiclesList.innerHTML = mockData.vehicles.map(vehicle => `
        <div class="vehicle-item">
            <div class="vehicle-header">
                <h4>${vehicle.id}</h4>
                <span class="icon-status ${vehicle.status}"></span>
            </div>
            <div class="vehicle-details">
                <p><strong>Водитель:</strong> ${vehicle.driver}</p>
                <p><strong>Местоположение:</strong> ${vehicle.location}</p>
                <p><strong>Скорость:</strong> ${vehicle.speed}</p>
                <p><strong>Топливо:</strong> ${vehicle.fuel}</p>
            </div>
        </div>
    `).join('');
    
    initTrackingMap();
}

function loadCRMData() {
    const crmUpdatesList = document.getElementById('crmUpdatesList');
    if (!crmUpdatesList) return;
    
    crmUpdatesList.innerHTML = mockData.crmUpdates.map(update => `
        <div class="update-item">
            <div class="update-header">
                <h4>${update.client}</h4>
                <span class="update-time">${update.time}</span>
            </div>
            <div class="update-details">
                <p><strong>Тип:</strong> ${getUpdateTypeText(update.type)}</p>
                <p><strong>Описание:</strong> ${update.description}</p>
            </div>
        </div>
    `).join('');
}

function loadMetricsData() {
    const metricsList = document.getElementById('metricsList');
    if (!metricsList) return;
    
    metricsList.innerHTML = mockData.metrics.map(metric => `
        <div class="metric-item">
            <div class="metric-header">
                <h4>${metric.driver}</h4>
                <span class="experience">Опыт: ${metric.experience}</span>
            </div>
            <div class="metric-details">
                <p><strong>Время на адресе:</strong> ${metric.timeOnAddress}</p>
                <p><strong>Опоздания:</strong> ${metric.delays}</p>
                <p><strong>Проблемы:</strong> ${metric.problems}</p>
            </div>
        </div>
    `).join('');
}

function loadScalingData() {
    createScalingChart();
}

function initYandexMaps() {
    if (typeof ymaps === 'undefined') return;
    
    ymaps.ready(function() {
        const mapContainer = document.getElementById('yandex-map');
        if (mapContainer) {
            yandexMap = new ymaps.Map('yandex-map', {
                center: [55.7558, 37.6176], // Москва
                zoom: 10
            });
            
            addRouteMarkers();
        }
    });
}

function initTrackingMap() {
    if (typeof ymaps === 'undefined') return;
    
    ymaps.ready(function() {
        const trackingMapContainer = document.getElementById('tracking-map');
        if (trackingMapContainer) {
            trackingMap = new ymaps.Map('tracking-map', {
                center: [55.7558, 37.6176], // Москва
                zoom: 8
            });
            
            addVehicleMarkers();
        }
    });
}

function addRouteMarkers() {
    if (!yandexMap) return;
    
    const routePoints = [
        { coords: [55.7558, 37.6176], name: 'Москва' },
        { coords: [59.9311, 30.3609], name: 'СПб' },
        { coords: [55.8304, 49.0661], name: 'Казань' },
        { coords: [47.2225, 39.7186], name: 'Ростов' }
    ];
    
    routePoints.forEach(point => {
        const marker = new ymaps.Placemark(point.coords, {
            balloonContent: point.name
        });
        yandexMap.geoObjects.add(marker);
    });
}

function addVehicleMarkers() {
    if (!trackingMap) return;
    
    const vehiclePoints = [
        { coords: [55.7558, 37.6176], id: 'ТС-001', status: 'online' },
        { coords: [59.9311, 30.3609], id: 'ТС-002', status: 'online' },
        { coords: [55.8304, 49.0661], id: 'ТС-003', status: 'offline' },
        { coords: [47.2225, 39.7186], id: 'ТС-004', status: 'warning' }
    ];
    
    vehiclePoints.forEach(point => {
        const marker = new ymaps.Placemark(point.coords, {
            balloonContent: `${point.id} - ${getStatusText(point.status)}`
        }, {
            preset: point.status === 'online' ? 'islands#greenDotIcon' : 
                    point.status === 'warning' ? 'islands#yellowDotIcon' : 'islands#redDotIcon'
        });
        trackingMap.geoObjects.add(marker);
    });
}

function createIncidentsChart() {
    const canvas = document.getElementById('incidentsChart');
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    const data = {
        labels: ['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Вс'],
        datasets: [{
            label: 'Срывы (%)',
            data: [0.2, 0.1, 0.3, 0.0, 0.4, 0.1, 0.2],
            borderColor: '#FF6600',
            backgroundColor: 'rgba(255, 102, 0, 0.1)',
            tension: 0.4
        }, {
            label: 'Поломки ТС',
            data: [1, 0, 2, 1, 0, 1, 0],
            borderColor: '#DC3545',
            backgroundColor: 'rgba(220, 53, 69, 0.1)',
            tension: 0.4
        }]
    };
    
    drawChart(ctx, data, 'line');
}

function createPerformanceChart() {
    const canvas = document.getElementById('performanceChart');
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    const data = {
        labels: ['Янв', 'Фев', 'Мар', 'Апр', 'Май', 'Июн'],
        datasets: [{
            data: [95, 97, 98, 99, 98, 99],
            backgroundColor: ['#FF6600', '#FF8533', '#FFA366', '#FFB380', '#FFC299', '#FFD1B3'],
            borderWidth: 0
        }]
    };
    
    drawChart(ctx, data, 'doughnut');
}

function createDelaysChart() {
    const canvas = document.getElementById('delaysChart');
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    const data = {
        labels: ['Янв', 'Фев', 'Мар', 'Апр', 'Май', 'Июн'],
        datasets: [{
            label: 'Опоздания (%)',
            data: [1.2, 0.8, 0.5, 0.3, 0.7, 0.4],
            borderColor: '#28A745',
            backgroundColor: 'rgba(40, 167, 69, 0.1)',
            tension: 0.4
        }]
    };
    
    drawChart(ctx, data, 'line');
}

function createFuelChart() {
    const canvas = document.getElementById('fuelChart');
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    const data = {
        labels: ['Янв', 'Фев', 'Мар', 'Апр', 'Май', 'Июн'],
        datasets: [{
            label: 'Экономия топлива (%)',
            data: [15, 18, 22, 25, 20, 23],
            borderColor: '#17A2B8',
            backgroundColor: 'rgba(23, 162, 184, 0.1)',
            tension: 0.4
        }]
    };
    
    drawChart(ctx, data, 'line');
}

function createScalingChart() {
    const canvas = document.getElementById('scalingChart');
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    const data = {
        labels: ['00:00', '04:00', '08:00', '12:00', '16:00', '20:00', '24:00'],
        datasets: [{
            label: 'Нагрузка (%)',
            data: [20, 15, 45, 78, 85, 60, 30],
            borderColor: '#FF6600',
            backgroundColor: 'rgba(255, 102, 0, 0.1)',
            tension: 0.4
        }, {
            label: 'Точки на маршруте',
            data: [10, 8, 25, 47, 52, 35, 18],
            borderColor: '#28A745',
            backgroundColor: 'rgba(40, 167, 69, 0.1)',
            tension: 0.4
        }]
    };
    
    drawChart(ctx, data, 'line');
}

function drawChart(ctx, data, type) {
    // Простая реализация графиков без внешних библиотек
    ctx.clearRect(0, 0, ctx.canvas.width, ctx.canvas.height);
    
    if (type === 'line') {
        drawLineChart(ctx, data);
    } else if (type === 'doughnut') {
        drawDoughnutChart(ctx, data);
    }
}

function drawLineChart(ctx, data) {
    const padding = 40;
    const width = ctx.canvas.width - padding * 2;
    const height = ctx.canvas.height - padding * 2;
    
    ctx.strokeStyle = '#ddd';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(padding, padding);
    ctx.lineTo(padding, height + padding);
    ctx.lineTo(width + padding, height + padding);
    ctx.stroke();
    
    if (data.datasets && data.datasets.length > 0) {
        const dataset = data.datasets[0];
        const maxValue = Math.max(...dataset.data);
        const minValue = Math.min(...dataset.data);
        const range = maxValue - minValue || 1;
        
        ctx.strokeStyle = dataset.borderColor || '#FF6600';
        ctx.lineWidth = 2;
        ctx.beginPath();
        
        dataset.data.forEach((value, index) => {
            const x = padding + (index / (dataset.data.length - 1)) * width;
            const y = height + padding - ((value - minValue) / range) * height;
            
            if (index === 0) {
                ctx.moveTo(x, y);
            } else {
                ctx.lineTo(x, y);
            }
        });
        
        ctx.stroke();
    }
}

function drawDoughnutChart(ctx, data) {
    const centerX = ctx.canvas.width / 2;
    const centerY = ctx.canvas.height / 2;
    const radius = Math.min(centerX, centerY) - 20;
    
    let currentAngle = 0;
    const total = data.datasets[0].data.reduce((sum, value) => sum + value, 0);
    
    data.datasets[0].data.forEach((value, index) => {
        const sliceAngle = (value / total) * 2 * Math.PI;
        
        ctx.fillStyle = data.datasets[0].backgroundColor[index] || '#FF6600';
        ctx.beginPath();
        ctx.moveTo(centerX, centerY);
        ctx.arc(centerX, centerY, radius, currentAngle, currentAngle + sliceAngle);
        ctx.closePath();
        ctx.fill();
        
        currentAngle += sliceAngle;
    });
}

function updateRoutes() {
    showNotification('Маршруты обновлены', 'success');
    loadRoutesData();
}

function showTraffic() {
    showNotification('Данные о пробках загружены', 'info');
}

function showCorrectionDetails(routeName) {
    const correction = mockData.corrections.find(c => c.route === routeName);
    if (correction) {
        showModal(`
            <h3>Детали корректировки</h3>
            <div class="correction-details">
                <p><strong>Маршрут:</strong> ${correction.route}</p>
                <p><strong>Время:</strong> ${correction.time}</p>
                <p><strong>Причина:</strong> ${correction.reason}</p>
                <p><strong>Изменения:</strong> ${correction.changes}</p>
                <p><strong>Статус:</strong> ${getStatusText(correction.status)}</p>
            </div>
        `);
    }
}

function generateReport() {
    const reportType = document.getElementById('reportType').value;
    const reportContent = document.getElementById('reportContent');
    
    showNotification('Генерация отчета...', 'info');
    
    setTimeout(() => {
        let reportHtml = '';
        
        switch(reportType) {
            case 'kpi':
                reportHtml = generateKPIReport();
                break;
            case 'fuel':
                reportHtml = generateFuelReport();
                break;
            case 'delays':
                reportHtml = generateDelaysReport();
                break;
            case 'routes':
                reportHtml = generateRoutesReport();
                break;
        }
        
        reportContent.innerHTML = reportHtml;
        showNotification('Отчет сгенерирован', 'success');
    }, 2000);
}

function generateKPIReport() {
    return `
        <div class="report-header">
            <h3>KPI Отчет - ${new Date().toLocaleDateString('ru-RU')}</h3>
        </div>
        <div class="report-content">
            <table>
                <thead>
                    <tr>
                        <th>Метрика</th>
                        <th>Значение</th>
                        <th>Цель</th>
                        <th>Статус</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td>Выполнение планов</td>
                        <td>98.7%</td>
                        <td>95%</td>
                        <td><span class="status status-active">Выполнено</span></td>
                    </tr>
                    <tr>
                        <td>Опоздания</td>
                        <td>0.8%</td>
                        <td>< 1%</td>
                        <td><span class="status status-active">Выполнено</span></td>
                    </tr>
                    <tr>
                        <td>Экономия топлива</td>
                        <td>22.3%</td>
                        <td>15-25%</td>
                        <td><span class="status status-active">Выполнено</span></td>
                    </tr>
                </tbody>
            </table>
        </div>
    `;
}

function generateFuelReport() {
    return `
        <div class="report-header">
            <h3>Отчет по экономии топлива - ${new Date().toLocaleDateString('ru-RU')}</h3>
        </div>
        <div class="report-content">
            <p>Средняя экономия топлива: <strong>22.3%</strong></p>
            <p>Сэкономлено литров: <strong>1,245 л</strong></p>
            <p>Экономия в рублях: <strong>89,640 ₽</strong></p>
        </div>
    `;
}

function generateDelaysReport() {
    return `
        <div class="report-header">
            <h3>Отчет по опозданиям - ${new Date().toLocaleDateString('ru-RU')}</h3>
        </div>
        <div class="report-content">
            <p>Общее количество опозданий: <strong>3</strong></p>
            <p>Процент опозданий: <strong>0.8%</strong></p>
            <p>Среднее время опоздания: <strong>15 минут</strong></p>
        </div>
    `;
}

function generateRoutesReport() {
    return `
        <div class="report-header">
            <h3>Отчет по маршрутам - ${new Date().toLocaleDateString('ru-RU')}</h3>
        </div>
        <div class="report-content">
            <p>Активных маршрутов: <strong>4</strong></p>
            <p>Средняя загрузка: <strong>78%</strong></p>
            <p>Оптимизированных маршрутов: <strong>3</strong></p>
        </div>
    `;
}

function filterMetrics() {
    const driverFilter = document.getElementById('driverFilter').value;
    const metricType = document.getElementById('metricType').value;
    
    let filteredMetrics = mockData.metrics;
    
    if (driverFilter === 'experienced') {
        filteredMetrics = filteredMetrics.filter(m => parseInt(m.experience) >= 5);
    } else if (driverFilter === 'new') {
        filteredMetrics = filteredMetrics.filter(m => parseInt(m.experience) < 3);
    }
    
    
    loadMetricsData();
}

function showModal(content) {
    const modal = document.getElementById('modal');
    const modalBody = document.getElementById('modalBody');
    
    modalBody.innerHTML = content;
    modal.style.display = 'block';
}

function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <i class="fas fa-${type === 'success' ? 'check-circle' : type === 'error' ? 'exclamation-circle' : 'info-circle'}"></i>
        ${message}
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.remove();
    }, 3000);
}

function goBack() {
    showSection('dashboard');
}

function getStatusText(status) {
    const statusMap = {
        'active': 'Активно',
        'warning': 'Предупреждение',
        'danger': 'Критично',
        'pending': 'Ожидает',
        'applied': 'Применено',
        'resolved': 'Решено',
        'online': 'Онлайн',
        'offline': 'Офлайн'
    };
    return statusMap[status] || status;
}

function getSeverityText(severity) {
    const severityMap = {
        'low': 'Низкий',
        'medium': 'Средний',
        'high': 'Высокий'
    };
    return severityMap[severity] || severity;
}

function getUpdateTypeText(type) {
    const typeMap = {
        'address_change': 'Изменение адреса',
        'time_change': 'Изменение времени',
        'new_order': 'Новый заказ'
    };
    return typeMap[type] || type;
}

setInterval(() => {
    if (currentSection !== 'dashboard') {
        loadSectionData(currentSection);
    }
    updateCardStats();
}, 30000);

window.addEventListener('error', function(e) {
    console.error('Ошибка в приложении:', e.error);
    showNotification('Произошла ошибка в приложении', 'error');
});

window.showSection = showSection;
window.goBack = goBack;
window.updateRoutes = updateRoutes;
window.showTraffic = showTraffic;
window.showCorrectionDetails = showCorrectionDetails;
window.generateReport = generateReport;
window.filterMetrics = filterMetrics;
