const propiedades = [
  {
    id: 'casa-palermo',
    titulo: 'Casa moderna en Palermo',
    operacion: 'Venta',
    tipo: 'Casa',
    ubicacion: 'Palermo, Buenos Aires',
    precio: '$ 420.000',
    metros: 210,
    ambientes: 5,
    imagen: 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=800&q=80',
    descripcion: 'Casa de dos plantas con patio interno, muy luminosa y cercana a parques y comercios.',
    caracteristicas: ['Cochera doble', 'Patio con parrilla', 'Suite principal con vestidor']
  },
  {
    id: 'depto-belgrano',
    titulo: 'Departamento con balcón en Belgrano',
    operacion: 'Venta',
    tipo: 'Departamento',
    ubicacion: 'Belgrano, Buenos Aires',
    precio: '$ 280.000',
    metros: 98,
    ambientes: 3,
    imagen: 'https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=800&q=80',
    descripcion: 'Piso alto con vista abierta, balcon aterrazado y amenities de categoría.',
    caracteristicas: ['Piscina y SUM', 'Baulera', 'Cocina integrada']
  },
  {
    id: 'loft-centro',
    titulo: 'Loft en microcentro',
    operacion: 'Alquiler',
    tipo: 'Departamento',
    ubicacion: 'Microcentro, Buenos Aires',
    precio: '$ 280.000 / mes',
    metros: 65,
    ambientes: 2,
    imagen: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=800&q=80',
    descripcion: 'Espacio moderno con doble altura y excelente conexión a transporte público.',
    caracteristicas: ['Seguridad 24 hs', 'Cowork en el edificio', 'Balcón francés']
  },
  {
    id: 'oficina-retiro',
    titulo: 'Oficina premium en Retiro',
    operacion: 'Alquiler',
    tipo: 'Oficina',
    ubicacion: 'Retiro, Buenos Aires',
    precio: '$ 950.000 / mes',
    metros: 240,
    ambientes: 8,
    imagen: 'https://images.unsplash.com/photo-1483478550801-ceba5fe50e8e?auto=format&fit=crop&w=800&q=80',
    descripcion: 'Planta completa con salas de reunión, recepción y privados vidriados.',
    caracteristicas: ['Climatización VRV', 'Cocheras fijas', 'Cableado estructurado']
  },
  {
    id: 'local-norte',
    titulo: 'Local a la calle zona norte',
    operacion: 'Venta',
    tipo: 'Local',
    ubicacion: 'Vicente López, Buenos Aires',
    precio: '$ 360.000',
    metros: 140,
    ambientes: 3,
    imagen: 'https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=800&q=80',
    descripcion: 'Local con vidriera amplia, depósito y opción de dividir en dos módulos.',
    caracteristicas: ['Frente vidriado', 'Depósito con montacargas', 'Zona comercial consolidada']
  },
  {
    id: 'casa-norte',
    titulo: 'Casa con jardín en Zona Norte',
    operacion: 'Alquiler',
    tipo: 'Casa',
    ubicacion: 'San Isidro, Buenos Aires',
    precio: '$ 650.000 / mes',
    metros: 260,
    ambientes: 6,
    imagen: 'https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?auto=format&fit=crop&w=800&q=80',
    descripcion: 'Jardín arbolado, pileta climatizada y quincho vidriado para reuniones.',
    caracteristicas: ['Pileta', 'Quincho', 'Calefacción central']
  },
  {
    id: 'ph-villa',
    titulo: 'PH reciclado con patio',
    operacion: 'Venta',
    tipo: 'Departamento',
    ubicacion: 'Villa Crespo, Buenos Aires',
    precio: '$ 190.000',
    metros: 85,
    ambientes: 3,
    imagen: 'https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=800&q=80',
    descripcion: 'PH al fondo con patio propio, refaccionado con detalles de diseño.',
    caracteristicas: ['Patio privado', 'Parrilla', 'Bajas expensas']
  },
  {
    id: 'oficina-norte',
    titulo: 'Oficina boutique en corredor norte',
    operacion: 'Venta',
    tipo: 'Oficina',
    ubicacion: 'Olivos, Buenos Aires',
    precio: '$ 310.000',
    metros: 120,
    ambientes: 4,
    imagen: 'https://images.unsplash.com/photo-1483478550801-ceba5fe50e8e?auto=format&fit=crop&w=800&q=80',
    descripcion: 'Espacio flexible con terraza compartida y excelentes accesos.',
    caracteristicas: ['Terraza común', 'Cocheras de cortesía', 'Seguridad 24 hs']
  }
];

const grid = document.getElementById('grid-propiedades');
const modal = document.getElementById('modal');
const modalImg = document.getElementById('modal-img');
const modalOperacion = document.getElementById('modal-operacion');
const modalTitle = document.getElementById('modal-title');
const modalUbicacion = document.getElementById('modal-ubicacion');
const modalDescripcion = document.getElementById('modal-descripcion');
const modalCaracteristicas = document.getElementById('modal-caracteristicas');
const modalPrecio = document.getElementById('modal-precio');
const modalMetros = document.getElementById('modal-metros');
const modalAmbientes = document.getElementById('modal-ambientes');
const modalContactoBtn = document.getElementById('modal-contacto');
const modalClose = document.querySelector('.modal-close');
const buscador = document.getElementById('buscador');
const filtroOperacion = document.getElementById('filtro-operacion');
const filtroTipo = document.getElementById('filtro-tipo');
const filtroUbicacion = document.getElementById('filtro-ubicacion');
const chips = document.querySelectorAll('.chip');
const menuToggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');
const contactoForm = document.getElementById('contacto-form');
const propiedadInteres = document.getElementById('propiedad-interes');
const feedback = document.getElementById('form-feedback');
const yearSpan = document.getElementById('year');

const renderPropiedades = (listado) => {
  grid.innerHTML = '';
  listado.forEach((prop) => {
    const card = document.createElement('article');
    card.className = 'card';
    card.innerHTML = `
      <img src="${prop.imagen}" alt="${prop.titulo}">
      <div class="card-body">
        <div class="badge">${prop.operacion}</div>
        <h3>${prop.titulo}</h3>
        <p class="muted">${prop.ubicacion}</p>
        <div class="card-meta">
          <span>• ${prop.tipo}</span>
          <span>• ${prop.metros} m²</span>
          <span>• ${prop.ambientes} amb</span>
        </div>
        <div class="card-price">${prop.precio}</div>
        <div class="card-actions">
          <button class="btn btn-primary ver-mas" data-id="${prop.id}">Ver más</button>
        </div>
      </div>
    `;
    grid.appendChild(card);
  });
};

const scrollSuave = (id) => {
  document.querySelector(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
};

const filtrarPropiedades = () => {
  const operacion = filtroOperacion.value;
  const tipo = filtroTipo.value;
  const ubicacion = filtroUbicacion.value.toLowerCase();

  const resultado = propiedades.filter((prop) => {
    const coincideOperacion = operacion ? prop.operacion === operacion : true;
    const coincideTipo = tipo ? prop.tipo === tipo : true;
    const coincideUbicacion = ubicacion ? prop.ubicacion.toLowerCase().includes(ubicacion) : true;
    return coincideOperacion && coincideTipo && coincideUbicacion;
  });

  renderPropiedades(resultado);
};

const setActiveChip = (operacion) => {
  chips.forEach((chip) => {
    chip.classList.toggle('active', chip.dataset.operacion === operacion);
  });
};

const abrirModal = (prop) => {
  modalImg.src = prop.imagen;
  modalImg.alt = prop.titulo;
  modalOperacion.textContent = prop.operacion;
  modalTitle.textContent = prop.titulo;
  modalUbicacion.textContent = prop.ubicacion;
  modalDescripcion.textContent = prop.descripcion;
  modalCaracteristicas.innerHTML = prop.caracteristicas.map((c) => `<li>${c}</li>`).join('');
  modalPrecio.textContent = prop.precio;
  modalMetros.textContent = `${prop.metros} m²`;
  modalAmbientes.textContent = `${prop.ambientes} amb`;
  modal.dataset.id = prop.id;
  modal.classList.add('show');
  modal.setAttribute('aria-hidden', 'false');
};

const cerrarModal = () => {
  modal.classList.remove('show');
  modal.setAttribute('aria-hidden', 'true');
};

const setPropiedadInteres = (id) => {
  const prop = propiedades.find((p) => p.id === id);
  if (prop) {
    propiedadInteres.value = prop.titulo;
  }
};

const guardarConsulta = (datos) => {
  const almacenadas = JSON.parse(localStorage.getItem('consultas') || '[]');
  almacenadas.push(datos);
  localStorage.setItem('consultas', JSON.stringify(almacenadas));
};

renderPropiedades(propiedades);

buscador.addEventListener('submit', (e) => {
  e.preventDefault();
  filtrarPropiedades();
});

chips.forEach((chip) => {
  chip.addEventListener('click', () => {
    const operacion = chip.dataset.operacion;
    filtroOperacion.value = operacion;
    setActiveChip(operacion);
    filtrarPropiedades();
    scrollSuave('#propiedades');
  });
});

grid.addEventListener('click', (e) => {
  const btn = e.target.closest('.ver-mas');
  if (btn) {
    const prop = propiedades.find((p) => p.id === btn.dataset.id);
    if (prop) {
      abrirModal(prop);
    }
  }
});

modalClose.addEventListener('click', cerrarModal);
modal.addEventListener('click', (e) => {
  if (e.target === modal) cerrarModal();
});

modalContactoBtn.addEventListener('click', () => {
  const id = modal.dataset.id;
  cerrarModal();
  setPropiedadInteres(id);
  scrollSuave('#contacto');
});

menuToggle.addEventListener('click', () => {
  nav.classList.toggle('show');
});

nav.addEventListener('click', (e) => {
  if (e.target.tagName === 'A') {
    e.preventDefault();
    const href = e.target.getAttribute('href');
    scrollSuave(href);
    nav.classList.remove('show');
  }
});

window.addEventListener('click', (e) => {
  if (!nav.contains(e.target) && e.target !== menuToggle) {
    nav.classList.remove('show');
  }
});

contactoForm.addEventListener('submit', (e) => {
  e.preventDefault();
  feedback.textContent = '';
  const data = new FormData(contactoForm);
  const nombre = data.get('nombre').trim();
  const email = data.get('email').trim();
  const telefono = data.get('telefono').trim();
  const tipo = data.get('tipo');
  const propiedad = data.get('propiedad').trim();
  const mensaje = data.get('mensaje').trim();

  if (!nombre || !email || !telefono || !tipo || !mensaje) {
    feedback.textContent = 'Por favor, completá los campos obligatorios.';
    feedback.style.color = '#dc2626';
    return;
  }

  const consulta = {
    nombre,
    email,
    telefono,
    tipo,
    propiedad,
    mensaje,
    fecha: new Date().toISOString()
  };

  guardarConsulta(consulta);
  feedback.textContent = '¡Gracias! Tu consulta fue enviada con éxito.';
  feedback.style.color = 'var(--secondary)';
  contactoForm.reset();
});

yearSpan.textContent = new Date().getFullYear();
