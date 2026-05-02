
// --- Lógica de Navegación --- 
function showProject(projectId) { 
    // Ocultar todas las secciones 
    const sections = document.querySelectorAll('.project-section'); 
    sections.forEach(s => s.classList.remove('active')); 
 
    // Mostrar la sección seleccionada 
    const target = document.getElementById(projectId); 
    if (target) { 
        target.classList.add('active'); 
        window.scrollTo(0, 0); 
    } 
} 
 
// --- Código del Proyecto 1 (Calculadora) --- 
// Aquí puedes usar funciones autoejecutables o namespaces para no mezclar variables 
const calculadora = { 
    init: function() { 
        console.log("Calculadora inicializada"); 
    } 
}; 
 
// --- Código del Proyecto 2 (Lista Tareas) --- 
// ... tu código aquí ...