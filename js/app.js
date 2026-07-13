document.addEventListener('DOMContentLoaded', () => {
    const tabs = document.querySelectorAll('.tab-btn');
    const rules = document.querySelectorAll('.rule-card');

    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            const category = tab.dataset.category;

            tabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');

            let visibleIndex = 0;
            rules.forEach((rule) => {
                if (rule.dataset.category === category) {
                    rule.classList.remove('hidden');
                    rule.style.animation = 'none';
                    rule.offsetHeight;
                    rule.style.animation = `slideIn 0.4s ease-out ${visibleIndex * 0.05}s forwards`;
                    visibleIndex++;
                } else {
                    rule.classList.add('hidden');
                }
            });
        });
    });
});
