/* Painéis: modos de 1, 2 ou 3 painéis, larguras e arraste dos divisores.
   Também abre e fecha o 3º painel (Propriedades). */
(function () {
    const NN = window.NN;

    const section = document.getElementById('m-section');
    const pane1 = document.getElementById('m-pane-1');
    const pane3 = document.getElementById('m-pane-3');
    const resizer1 = document.getElementById('m-resizer');
    const resizer2 = document.getElementById('m-resizer-2');
    const openProps = document.getElementById('m-open-props');
    const MIN = 120; // largura mínima de um painel (px)
    const GAP = 4;   // espaço entre os painéis (px)

    // Modo atual da seção: '1', '2' ou '3' (data-layout)
    function layout() {
        return section.dataset.layout;
    }

    function thirdOpen() {
        return layout() === '3' && section.dataset.third === 'open';
    }

    function currentVar(name, fallback) {
        const v = parseFloat(section.style.getPropertyValue(name));
        return isNaN(v) ? fallback : v;
    }

    function setP1(px) {
        const W = section.clientWidth;
        const p3 = thirdOpen() ? pane3.offsetWidth : 0;
        const gaps = thirdOpen() ? 2 * GAP : GAP;
        const max = W - gaps - p3 - MIN;
        const v = Math.max(MIN, Math.min(px, max));
        section.style.setProperty('--pane-1-w', v + 'px');
    }

    function setP3(px) {
        const W = section.clientWidth;
        const p1 = pane1.offsetWidth;
        const max = W - 2 * GAP - p1 - MIN;
        const v = Math.max(MIN, Math.min(px, max));
        section.style.setProperty('--pane-3-w', v + 'px');
    }

    // Sem largura salva, o painel usa a medida atual (a proporção vem do CSS: panes.css e os modos)
    function reclamp() {
        if (layout() !== '1') setP1(currentVar('--pane-1-w', pane1.offsetWidth));
        if (thirdOpen()) setP3(currentVar('--pane-3-w', pane3.offsetWidth));
    }

    // Arraste de um divisor: guarda a largura inicial e aplica o deslocamento do ponteiro
    function startDrag(handle, getStart, onMove) {
        handle.addEventListener('pointerdown', function (e) {
            e.preventDefault();
            handle.setPointerCapture(e.pointerId);
            const startX = e.clientX;
            const startW = getStart();

            function move(ev) {
                onMove(startW, ev.clientX - startX);
            }
            function up(ev) {
                handle.releasePointerCapture(ev.pointerId);
                handle.removeEventListener('pointermove', move);
                handle.removeEventListener('pointerup', up);
                handle.removeEventListener('pointercancel', up);
            }
            handle.addEventListener('pointermove', move);
            handle.addEventListener('pointerup', up);
            handle.addEventListener('pointercancel', up);
        });
    }

    startDrag(resizer1, () => pane1.offsetWidth, (start, dx) => setP1(start + dx));
    startDrag(resizer2, () => pane3.offsetWidth, (start, dx) => setP3(start - dx));

    // Duplo clique no divisor volta à largura padrão
    resizer1.addEventListener('dblclick', function () {
        section.style.removeProperty('--pane-1-w');
        reclamp();
    });
    resizer2.addEventListener('dblclick', function () {
        section.style.removeProperty('--pane-3-w');
        reclamp();
    });

    // Troca de modo (1, 2 ou 3): volta às proporções padrão. O 3º painel nunca abre sozinho.
    function applyPanels(n) {
        section.dataset.layout = String(n);
        section.dataset.third = 'closed';
        // Cada troca de layout volta às proporções padrão (o arraste manual continua valendo até trocar)
        section.style.removeProperty('--pane-1-w');
        section.style.removeProperty('--pane-3-w');
        reclamp();
    }

    // "Abrir propriedades" abre o 3º painel em qualquer modo; ao fechar, volta ao modo anterior
    let layoutBeforeProps = '2';
    openProps.addEventListener('click', function () {
        layoutBeforeProps = layout();
        section.dataset.layout = '3';
        section.dataset.third = 'open';
        reclamp();
    });

    document.getElementById('m-close-props').addEventListener('click', function () {
        section.dataset.third = 'closed';
        section.dataset.layout = layoutBeforeProps;
        section.style.removeProperty('--pane-1-w');
        section.style.removeProperty('--pane-3-w');
        reclamp();
    });

    window.addEventListener('resize', reclamp);

    NN.panes = {
        layout: layout,
        reclamp: reclamp,
        applyPanels: applyPanels
    };
})();
