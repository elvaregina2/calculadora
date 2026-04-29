function calcular() {
    const cuenta = parseFloat(document.getElementById('cuenta').value);
    const porsentaje = parseFloat(document.getElementById('porsentaje').value);
    const personas = parseInt(document.getElementById('peronas').value)

    if (isNaN(cuenta) || cuenta <=0) {
    alert('por favor ingrese un numero valido ');
    return;
}
if (isNaN(personas) || personas < 1) {
    alert('por favor ingrese un numero valido de personas ');
    return;
}
const propina = cuenta = (porcentaje / 100);
const total = cuenta + propina;
const porPersona = total / personas;

document.getElementById('propina').textContent = 'Q' + propina.toFixed(2);
document.getElementById('total').textContent = 'Q' + total.toFixed(2);
document.getElementById('porPersona').textContent = 'Q' + porPersona.toFixed(2);
document.getElementById('resultado').style.display = 'block';
}
