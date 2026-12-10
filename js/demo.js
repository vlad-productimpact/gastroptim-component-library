/* Portfolio-only sample behaviour. This file is not part of the reusable library. */
{
    const all = (selector, root = document) => [...root.querySelectorAll(selector)];

    const themeSwitch = document.getElementById('theme-switch');
    const themeDemo = document.getElementById('theme-demo');
    if (themeSwitch && themeDemo) {
        themeSwitch.addEventListener('change', () => {
            themeDemo.dataset.theme = themeSwitch.checked ? 'inverted' : 'light';
        });
    }

    const sampleEndDate = Date.UTC(2025, 3, 7);
    const periods = {
        today: { label: '7 Apr 2025', start: sampleEndDate },
        week: { label: '1–7 Apr 2025', start: Date.UTC(2025, 3, 1) },
        month: { label: '9 Mar – 7 Apr 2025', start: Date.UTC(2025, 2, 9) },
        custom: { label: '1–7 Apr 2025 (sample range)', start: Date.UTC(2025, 3, 1) },
    };

    // Statistics demonstrates period selection; the supplied metric values are fixed.
    for (const segment of all('[data-demo-period="stats"]')) {
        const caption = segment.parentElement.querySelector('.go-meta');
        const updateLabel = (item) => {
            const period = periods[item.dataset.period];
            if (period && caption) {
                caption.textContent = `${period.label} · sample metrics`;
            }
        };
        segment.addEventListener('go:change', (event) => updateLabel(event.detail.item));
        const selected = segment.querySelector('[aria-checked="true"]');
        if (selected) {
            updateLabel(selected);
        }
    }

    for (const list of all('[data-patient-list]')) {
        const cards = all('.go-pcard', list);
        const grid = cards[0].parentElement;
        const search = list.querySelector('.go-search input');
        const doctor = list.querySelector('select[aria-label="Doctor"]');
        const sort = list.querySelector('select[aria-label="Sort"]');
        const segment = list.querySelector('[data-demo-period="list"]');
        const caption = segment.parentElement.querySelector('.go-meta');
        const chipGroup = list.querySelector('[data-patient-status]');
        const chips = all('.go-chip', chipGroup).map((button) => ({
            status: button.dataset.status,
            count: button.querySelector('.go-chip__count'),
        }));
        const pager = list.querySelector('.go-pager');
        const info = pager.querySelector('.go-pager__info');
        const previous = pager.querySelector('[data-page="previous"]');
        const next = pager.querySelector('[data-page="next"]');
        const pageButtons = all('.go-pager__n', pager);
        const empty = list.querySelector('.go-empty');
        const pageSize = Number(list.dataset.pageSize);
        const records = cards.map((card, index) => ({
            card,
            index,
            name: card.querySelector('.go-pcard__name').textContent.trim(),
            status: card.querySelector('.go-badge').textContent.trim(),
            doctor: card.querySelector('.go-pcard__doctor').textContent.trim(),
            date: Date.parse(`${card.dataset.updated}T00:00:00Z`),
            searchable: card.textContent.toLowerCase(),
        }));
        let status = 'All';
        let page = 1;
        let currentSort;
        let orderedRecords = records;

        function render() {
            if (currentSort !== sort.value) {
                currentSort = sort.value;
                orderedRecords = [...records].sort(
                    currentSort === 'Sort: Name'
                        ? (a, b) => a.name.localeCompare(b.name, 'en')
                        : (a, b) => b.date - a.date || a.index - b.index
                );
                // Reorder only when sorting changes, not on every filter or page action.
                grid.append(...orderedRecords.map((record) => record.card));
            }
            const period = periods[segment.querySelector('[aria-checked="true"]').dataset.period];
            const query = search.value.trim().toLowerCase();
            const matching = orderedRecords.filter(
                (record) =>
                    record.searchable.includes(query) &&
                    (doctor.value === 'Doctor: All' || record.doctor === doctor.value) &&
                    record.date >= period.start &&
                    record.date <= sampleEndDate
            );
            caption.textContent = period.label;
            for (const chip of chips) {
                chip.count.textContent = matching.filter(
                    (record) => chip.status === 'All' || record.status === chip.status
                ).length;
            }
            const filtered = matching.filter((record) => status === 'All' || record.status === status);
            const totalPages = Math.ceil(filtered.length / pageSize);
            page = Math.max(1, Math.min(page, totalPages));
            const offset = (page - 1) * pageSize;
            const visible = new Set(filtered.slice(offset, offset + pageSize).map((record) => record.card));
            for (const card of cards) {
                card.hidden = !visible.has(card);
            }
            info.textContent = `Showing ${filtered.length ? offset + 1 : 0}–${Math.min(offset + pageSize, filtered.length)} of ${filtered.length} patients`;
            empty.hidden = filtered.length !== 0;
            previous.disabled = page === 1;
            next.disabled = page >= totalPages;
            for (const button of pageButtons) {
                const number = Number(button.dataset.page);
                const current = number === page;
                button.hidden = number > totalPages;
                button.classList.toggle('is-on', current);
                if (current) {
                    button.setAttribute('aria-current', 'page');
                } else {
                    button.removeAttribute('aria-current');
                }
            }
            const focused = document.activeElement;
            if (pager.contains(focused) && (focused.hidden || focused.disabled)) {
                pageButtons.find((button) => !button.hidden && Number(button.dataset.page) === page)?.focus();
            }
        }

        const reset = () => {
            page = 1;
            render();
        };
        search.addEventListener('input', reset);
        doctor.addEventListener('change', reset);
        sort.addEventListener('change', reset);
        segment.addEventListener('go:change', reset);
        chipGroup.addEventListener('go:change', (event) => {
            status = event.detail.item.dataset.status;
            reset();
        });
        pager.addEventListener('click', (event) => {
            const button = event.target.closest('button[data-page]');
            if (!button || button.disabled) {
                return;
            }
            if (button === previous) {
                page -= 1;
            } else if (button === next) {
                page += 1;
            } else {
                page = Number(button.dataset.page);
            }
            render();
        });
        render();
        pager.hidden = false;
    }

    for (const root of all('[data-demo-actions]')) {
        const toast = document.createElement('div');
        toast.className = 'go-toast';
        toast.setAttribute('role', 'status');
        toast.setAttribute('aria-live', 'polite');
        root.append(toast);
        let timer;
        const say = (message) => {
            toast.textContent = message;
            toast.classList.add('is-on');
            clearTimeout(timer);
            timer = setTimeout(() => toast.classList.remove('is-on'), 4000);
        };
        root.addEventListener('click', (event) => {
            const button = event.target.closest('button.go-btn, button.go-ibtn, button.go-side__out');
            if (!button || button.closest('.go-pager') || button.disabled) {
                return;
            }
            const label = (button.getAttribute('aria-label') || button.textContent).trim();
            if (label === 'Save') {
                say('Demo only — changes are not saved.');
            } else if (label === 'Refresh') {
                say('Demo only — the supplied sample list is unchanged.');
            } else {
                say(`Demo only — “${label || 'This action'}” is not connected.`);
            }
        });
        root.addEventListener('submit', (event) => {
            if (!(event.target instanceof HTMLFormElement)) {
                return;
            }
            event.preventDefault();
            say('Demo only — changes are not saved or submitted.');
        });
    }
}
