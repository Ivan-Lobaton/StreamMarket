// Si la ventana se imprime, muestra todas las respuestas
window.addEventListener('beforeprint', () => {
    document.querySelectorAll('details').forEach((d) => { d.open = true; });
});
