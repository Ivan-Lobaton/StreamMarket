// Luz que sigue al cursor en las tarjetas
document.querySelectorAll('.feature').forEach((tarjeta) => {
    tarjeta.addEventListener('pointermove', (e) => {
        const caja = tarjeta.getBoundingClientRect();
        tarjeta.style.setProperty('--x', `${e.clientX - caja.left}px`);
        tarjeta.style.setProperty('--y', `${e.clientY - caja.top}px`);
    });
});
