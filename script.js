document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('fichaMedica');
  const resultado = document.getElementById('resultado');
  const cerrarBtn = document.getElementById('cerrarBtn');
  const buscarApellido = document.getElementById('buscarApellido');
  const buscarBtn = document.getElementById('buscarBtn');
  const mostrarTodosBtn = document.getElementById('mostrarTodos');

  const campos = ['rut','nombres','apellidos','direccion','telefono','email','fechaNacimiento','estadoCivil','comentarios'];

  function leerPacientes() {
    return JSON.parse(localStorage.getItem('pacientes')) || [];
  }

  function guardarPacientes(pacientes) {
    localStorage.setItem('pacientes', JSON.stringify(pacientes));
  }

  function leerCampos() {
    const datos = {};
    campos.forEach(c => {
      const el = document.getElementById(c);
      datos[c] = el ? el.value.trim() : '';
    });
    return datos;
  }

  function mostrarFichas(pacientes) {
    if (pacientes.length === 0) {
      resultado.innerHTML = `<p class="has-text-danger">❌ No se encontraron pacientes.</p>`;
      return;
    }
    resultado.innerHTML = pacientes.map(p => `
      <div class="card mb-4">
        <header class="card-header">
          <p class="card-header-title">📋 ${p.nombres} ${p.apellidos}</p>
        </header>
        <div class="card-content">
          <div class="content">
            <p><strong>Rut:</strong> ${p.rut}</p>
            <p><strong>Dirección:</strong> ${p.direccion}</p>
            <p><strong>Teléfono:</strong> ${p.telefono}</p>
            <p><strong>Email:</strong> ${p.email}</p>
            <p><strong>Fecha de Nacimiento:</strong> ${p.fechaNacimiento}</p>
            <p><strong>Estado Civil:</strong> ${p.estadoCivil}</p>
            <p><strong>Comentarios:</strong> ${p.comentarios}</p>
          </div>
        </div>
      </div>
    `).join('');
  }

  // Validaciones
  function validarRut(rut) {
    const regex = /^[0-9]{1,2}\.?[0-9]{3}\.?[0-9]{3}-[0-9kK]$/;
    return regex.test(rut);
  }

  function validarTelefono(tel) {
    const regex = /^[0-9]{8,15}$/;
    return regex.test(tel.replace(/\D/g, ''));
  }

  // Guardar paciente
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const datos = leerCampos();

    if (!validarRut(datos.rut)) {
      alert("❌ Rut inválido. Debe tener formato 12.345.678-9 o 12345678-9");
      return;
    }

    if (!validarTelefono(datos.telefono)) {
      alert("❌ Teléfono inválido. Solo números, mínimo 8 dígitos.");
      return;
    }

    let pacientes = leerPacientes();
    const existe = pacientes.find(p => p.rut === datos.rut);

    if (existe) {
      const confirmar = confirm("⚠️ Ya existe un paciente con este RUT. ¿Desea sobrescribir sus datos?");
      if (confirmar) {
        pacientes = pacientes.map(p => p.rut === datos.rut ? datos : p);
        guardarPacientes(pacientes);
        mostrarFichas([datos]);
        alert("✅ Datos sobrescritos correctamente.");
      } else {
        mostrarFichas([existe]);
        alert("❌ No se realizaron cambios. Se muestra la ficha existente.");
      }
    } else {
      pacientes.push(datos);
      guardarPacientes(pacientes);
      mostrarFichas([datos]);
      alert("✅ Paciente registrado correctamente.");
    }

    form.reset();
  });

  form.addEventListener('reset', () => {
    resultado.innerHTML = "";
  });

  cerrarBtn.addEventListener('click', () => {
    if (confirm('¿Seguro que deseas cerrar la ficha?')) {
      document.querySelector('section.section').style.display = 'none';
    }
  });

  // Buscar por apellido
  buscarBtn.addEventListener('click', () => {
    const apellidoBuscado = buscarApellido.value.trim().toLowerCase();
    if (!apellidoBuscado) {
      alert("Por favor ingrese un apellido para buscar.");
      return;
    }
    const pacientes = leerPacientes();
    const encontrados = pacientes.filter(p => p.apellidos.toLowerCase().includes(apellidoBuscado));
    mostrarFichas(encontrados);
  });

  // Mostrar todos los pacientes
  mostrarTodosBtn.addEventListener('click', () => {
    const pacientes = leerPacientes();
    mostrarFichas(pacientes);
  });
});
