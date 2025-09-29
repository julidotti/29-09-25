document.getElementById("rol").addEventListener("change", function () {
  const datosEstudiante = document.getElementById("datosEstudiante");
  if (this.value === "estudiante") {
    datosEstudiante.classList.remove("d-none");
  } else {
    datosEstudiante.classList.add("d-none");
  }
});
const btnAbrirReporte = document.getElementById('btnAbrirReporte');
const formReporte = document.getElementById('form-reporte');
const overlayReporte = document.getElementById('overlayReporte');
const btnCerrarReporte = document.getElementById('btnCerrarReporte');

// Abrir formulario
btnAbrirReporte.addEventListener('click', () => {
    formReporte.style.display = 'block';
    overlayReporte.style.display = 'block';
});

// Cerrar formulario
function cerrarForm() {
    formReporte.style.display = 'none';
    overlayReporte.style.display = 'none';
    document.getElementById('mensajeReporte').innerHTML = '';
}

btnCerrarReporte.addEventListener('click', cerrarForm);
overlayReporte.addEventListener('click', cerrarForm);

// Fecha automática
const fechaInput = document.getElementById('fechaReporte');
if (fechaInput) {
    const hoy = new Date();
    const yyyy = hoy.getFullYear();
    let mm = hoy.getMonth() + 1;
    let dd = hoy.getDate();
    if (mm < 10) mm = '0' + mm;
    if (dd < 10) dd = '0' + dd;
    fechaInput.value = `${yyyy}-${mm}-${dd}`;
}

// Enviar formulario (solo mensaje dinámico)
const reporteForm = document.getElementById('reporteForm');
reporteForm.addEventListener('submit', (e) => {
    e.preventDefault();
    document.getElementById('mensajeReporte').innerHTML = '<span style="color:green;">¡Gracias! Tu reporte fue recibido.</span>';
    reporteForm.reset();
});
