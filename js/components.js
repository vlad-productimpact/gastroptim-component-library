/* Reusable component behaviour. Content and links remain readable without JavaScript. */
{
    const all = (selector, root = document) => [...root.querySelectorAll(selector)];
    const isEnabled = (item) => !item.disabled && item.getAttribute('aria-disabled') !== 'true';

    // Single selection with a roving tab stop. Consumers can listen for go:change.
    function selectionGroup(container, selector, attribute, onChange) {
        const items = all(selector, container);
        const select = (item, focus = false, notify = true) => {
            if (!items.includes(item) || !isEnabled(item)) {
                return;
            }
            for (const candidate of items) {
                const selected = candidate === item;
                candidate.classList.toggle('is-on', selected);
                candidate.setAttribute(attribute, String(selected));
                candidate.tabIndex = selected ? 0 : -1;
            }
            onChange?.(item);
            if (focus) {
                item.focus();
            }
            if (notify) {
                container.dispatchEvent(
                    new CustomEvent('go:change', {
                        bubbles: true,
                        detail: { item },
                    })
                );
            }
        };

        const initial =
            items.find((item) => isEnabled(item) && item.getAttribute(attribute) === 'true') || items.find(isEnabled);
        if (initial) {
            select(initial, false, false);
        }

        container.addEventListener('click', (event) => select(event.target.closest(selector)));
        container.addEventListener('keydown', (event) => {
            const enabled = items.filter(isEnabled);
            const index = enabled.indexOf(document.activeElement);
            if (index < 0) {
                return;
            }
            const step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[event.key];
            let next;
            if (step) {
                next = enabled[(index + step + enabled.length) % enabled.length];
            }
            if (event.key === 'Home') {
                next = enabled[0];
            }
            if (event.key === 'End') {
                next = enabled[enabled.length - 1];
            }
            if (next) {
                event.preventDefault();
                select(next, true);
            }
        });
    }

    for (const segment of all('.go-seg')) {
        selectionGroup(segment, '.go-seg__item', 'aria-checked');
    }

    for (const tabs of all('.go-tabs')) {
        const panels = all('.go-tab', tabs).map((item) => ({
            item,
            panel: document.getElementById(item.getAttribute('aria-controls')),
        }));
        selectionGroup(tabs, '.go-tab', 'aria-selected', (selected) => {
            for (const { item, panel } of panels) {
                if (panel) {
                    panel.hidden = item !== selected;
                }
            }
        });
    }

    for (const row of all('[data-chip-group]')) {
        const chips = all('.go-chip', row);
        row.addEventListener('click', (event) => {
            const chip = event.target.closest('.go-chip');
            if (!chips.includes(chip) || !isEnabled(chip)) {
                return;
            }
            for (const item of chips) {
                const selected = item === chip;
                item.classList.toggle('is-on', selected);
                item.setAttribute('aria-pressed', String(selected));
            }
            row.dispatchEvent(
                new CustomEvent('go:change', {
                    bubbles: true,
                    detail: { item: chip },
                })
            );
        });
    }

    // Button-based navigation is a component state specimen; links navigate normally.
    for (const nav of all('.go-nav')) {
        const items = all('.go-nav__item', nav);
        nav.addEventListener('click', (event) => {
            const button = event.target.closest('button.go-nav__item');
            if (!button || !nav.contains(button) || !isEnabled(button)) {
                return;
            }
            for (const item of items) {
                const selected = item === button;
                item.classList.toggle('is-on', selected);
                if (selected) {
                    item.setAttribute('aria-current', 'page');
                } else {
                    item.removeAttribute('aria-current');
                }
            }
        });
    }
}
