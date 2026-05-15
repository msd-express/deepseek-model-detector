(function () {
    'use strict';

    // ============ ДЕТЕКТОР МОДЕЛИ ============
    function detectModel() {
        const thinkingSelectors = [
            '[class*="think"]',
            '[class*="reasoning"]',
            '[class*="deep-thinking"]',
            '.thought-process',
            '.model-thought',
            '[class*="thought"]'
        ];

        let hasThinkingBlocks = false;
        for (const sel of thinkingSelectors) {
            try {
                const el = document.querySelector(sel);
                if (el && el.textContent.trim().length > 10) {
                    hasThinkingBlocks = true;
                    break;
                }
            } catch (e) { }
        }

        const v4Selectors = [
            '[class*="next"]',
            '[class*="app-wrapper"]',
            '[data-testid*="chat"]',
            '.chat-layout-v2',
            '[class*="new-chat"]'
        ];

        let hasV4Markers = false;
        for (const sel of v4Selectors) {
            try {
                if (document.querySelector(sel)) {
                    hasV4Markers = true;
                    break;
                }
            } catch (e) { }
        }

        const pageText = (document.body.innerText || '').toLowerCase();
        const r1Phrases = [
            'размышляю над',
            'давайте подумаем',
            'я думаю, что',
            'рассмотрим задачу'
        ];
        const hasR1Phrases = r1Phrases.some(p => pageText.includes(p));

        if (hasThinkingBlocks || hasR1Phrases) {
            return {
                model: 'r1',
                name: 'R1',
                icon: '🧠',
                color: '#9b59b6',
                description: 'Глубокое мышление. Видно цепочку рассуждений. Для сложных задач.'
            };
        }
        if (hasV4Markers) {
            return {
                model: 'v4',
                name: 'V4',
                icon: '🚀',
                color: '#3498db',
                description: 'Новая архитектура. Быстрые ответы без показа мыслей.'
            };
        }
        return {
            model: 'v3',
            name: 'V3',
            icon: '⚡',
            color: '#2ecc71',
            description: 'Базовая модель. Быстрые и точные ответы без рассуждений.'
        };
    }

    // ============ UI ============
    function createBadge() {
        if (document.getElementById('model-detector-badge')) return;

        const model = detectModel();

        const badge = document.createElement('div');
        badge.id = 'model-detector-badge';
        badge.innerHTML = `
      <div class="md-container">
        <div class="md-badge-row">
          <span class="md-icon" id="md-icon">${model.icon}</span>
          <span class="md-model-name" id="md-model-name" style="background: ${model.color};">${model.name}</span>
          <button class="md-rescan-btn" id="md-rescan-btn" title="Обновить модель">🔄</button>
        </div>
        <div class="md-description" id="md-description">${model.description}</div>
        <div class="md-prompt-text" title="Выдели и скопируй (Ctrl+C)">📝 создай подробный промт для переноса чата в html</div>
        <div class="md-footer">by Пугачев Антон</div>
      </div>
    `;

        document.body.appendChild(badge);

        // Кнопка обновления модели
        document.getElementById('md-rescan-btn').addEventListener('click', () => {
            const btn = document.getElementById('md-rescan-btn');
            const icon = document.getElementById('md-icon');
            const name = document.getElementById('md-model-name');
            const desc = document.getElementById('md-description');

            btn.textContent = '⏳';
            btn.disabled = true;

            setTimeout(() => {
                const updated = detectModel();
                icon.textContent = updated.icon;
                name.textContent = updated.name;
                name.style.background = updated.color;
                desc.textContent = updated.description;

                btn.textContent = '🔄';
                btn.disabled = false;
            }, 150);
        });
    }

    // ============ INIT ============
    function init() {
        createBadge();
        console.log('✅ DeepSeek Model Detector v1.2 | Пугачев Антон');
        console.log('🔄 Нажмите кнопку обновления для переопределения модели.');
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();