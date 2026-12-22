import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  console.error('Faltan VITE_SUPABASE_URL o VITE_SUPABASE_ANON_KEY en .env.local');
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

const BUCKET_IMAGENES = 'distribuidora-anita';
const PREVIEW_KEY = 'da_admin_preview';
const CARRITO_KEY = 'da_carrito_cliente';

const el = {
  escenarioFondo: document.getElementById('escenarioFondo'),
  bannerPreview: document.getElementById('bannerPreview'),
  btnVolverAdmin: document.getElementById('btnVolverAdmin'),

  vistaAuth: document.getElementById('vistaAuth'),
  vistaTienda: document.getElementById('vistaTienda'),
  vistaAdmin: document.getElementById('vistaAdmin'),

  formCliente: document.getElementById('formCliente'),
  codigoCliente: document.getElementById('codigoCliente'),
  nombreCliente: document.getElementById('nombreCliente'),
  correoCliente: document.getElementById('correoCliente'),
  authEstado: document.getElementById('authEstado'),
  btnAbrirAdmin: document.getElementById('btnAbrirAdmin'),

  modalAdmin: document.getElementById('modalAdmin'),
  formLoginAdmin: document.getElementById('formLoginAdmin'),
  adminEmail: document.getElementById('adminEmail'),
  adminPassword: document.getElementById('adminPassword'),
  btnCancelarAdmin: document.getElementById('btnCancelarAdmin'),
  adminLoginEstado: document.getElementById('adminLoginEstado'),

  tituloTienda: document.getElementById('tituloTienda'),
  avisoTienda: document.getElementById('avisoTienda'),
  etiquetaCliente: document.getElementById('etiquetaCliente'),
  btnSalirCliente: document.getElementById('btnSalirCliente'),
  filtroMarca: document.getElementById('filtroMarca'),
  buscarProducto: document.getElementById('buscarProducto'),
  catalogoGrid: document.getElementById('catalogoGrid'),

  // Carrito y consulta cliente
  resumenCarrito: document.getElementById('resumenCarrito'),
  listaCarrito: document.getElementById('listaCarrito'),
  btnLimpiarCarrito: document.getElementById('btnLimpiarCarrito'),
  btnEnviarWhatsapp: document.getElementById('btnEnviarWhatsapp'),
  resumenCuentaCliente: document.getElementById('resumenCuentaCliente'),
  tbodyHistorialCliente: document.getElementById('tbodyHistorialCliente'),

  btnVerTienda: document.getElementById('btnVerTienda'),
  btnCerrarSesionAdmin: document.getElementById('btnCerrarSesionAdmin'),

  tbodyGanancias: document.getElementById('tbodyGanancias'),

  // Marcas y productos
  formMarca: document.getElementById('formMarca'),
  marcaNombre: document.getElementById('marcaNombre'),
  marcaCategoria: document.getElementById('marcaCategoria'),
  marcaLogoUrl: document.getElementById('marcaLogoUrl'),
  marcaLogoArchivo: document.getElementById('marcaLogoArchivo'),

  formProducto: document.getElementById('formProducto'),
  productoMarca: document.getElementById('productoMarca'),
  productoNombre: document.getElementById('productoNombre'),
  productoPrecio: document.getElementById('productoPrecio'),
  productoCosto: document.getElementById('productoCosto'),
  productoStock: document.getElementById('productoStock'),
  productoImgUrl: document.getElementById('productoImgUrl'),
  productoImgArchivo: document.getElementById('productoImgArchivo'),
  productoGaleriaArchivos: document.getElementById('productoGaleriaArchivos'),
  productoGaleriaUrls: document.getElementById('productoGaleriaUrls'),

  archivoCsv: document.getElementById('archivoCsv'),
  btnImportarCsv: document.getElementById('btnImportarCsv'),
  catalogoEstado: document.getElementById('catalogoEstado'),
  buscarAdminProducto: document.getElementById('buscarAdminProducto'),
  inventarioPorMarca: document.getElementById('inventarioPorMarca'),

  // Modal editar producto
  modalEditarProducto: document.getElementById('modalEditarProducto'),
  formEditarProducto: document.getElementById('formEditarProducto'),
  editProductoId: document.getElementById('editProductoId'),
  editProductoNombre: document.getElementById('editProductoNombre'),
  editProductoPrecio: document.getElementById('editProductoPrecio'),
  editProductoCosto: document.getElementById('editProductoCosto'),
  editProductoStock: document.getElementById('editProductoStock'),
  btnCancelarEditarProducto: document.getElementById('btnCancelarEditarProducto'),
  editarProductoEstado: document.getElementById('editarProductoEstado'),

  // Abonos
  formCuentaAbono: document.getElementById('formCuentaAbono'),
  abonoCodigo: document.getElementById('abonoCodigo'),
  abonoClienteNombre: document.getElementById('abonoClienteNombre'),
  abonoTandaSelect: document.getElementById('abonoTandaSelect'),
  abonoTotalCuenta: document.getElementById('abonoTotalCuenta'),
  formMovimientoAbono: document.getElementById('formMovimientoAbono'),
  movCuentaSelect: document.getElementById('movCuentaSelect'),
  movTipo: document.getElementById('movTipo'),
  movMonto: document.getElementById('movMonto'),
  movMetodo: document.getElementById('movMetodo'),
  movNota: document.getElementById('movNota'),
  abonosEstado: document.getElementById('abonosEstado'),
  tbodyAbonos: document.getElementById('tbodyAbonos'),
  tituloHistorialAbonos: document.getElementById('tituloHistorialAbonos'),
  tbodyHistorialAbonos: document.getElementById('tbodyHistorialAbonos'),

  // Tandas
  formTanda: document.getElementById('formTanda'),
  tandaNombre: document.getElementById('tandaNombre'),
  tandaMonto: document.getElementById('tandaMonto'),
  tandaFrecuencia: document.getElementById('tandaFrecuencia'),
  tandaEstado: document.getElementById('tandaEstado'),
  tandasEstado: document.getElementById('tandasEstado'),
  tbodyTandas: document.getElementById('tbodyTandas'),

  // Participantes de tanda
  resumenParticipantes: document.getElementById('resumenParticipantes'),
  formParticipanteTanda: document.getElementById('formParticipanteTanda'),
  participanteTandaSelect: document.getElementById('participanteTandaSelect'),
  participanteCodigo: document.getElementById('participanteCodigo'),
  participanteNombre: document.getElementById('participanteNombre'),
  participanteTurno: document.getElementById('participanteTurno'),
  participanteEstadoTurno: document.getElementById('participanteEstadoTurno'),
  participantesEstado: document.getElementById('participantesEstado'),
  tbodyParticipantesTanda: document.getElementById('tbodyParticipantesTanda'),

  // CMS
  formCms: document.getElementById('formCms'),
  cmsTitulo: document.getElementById('cmsTitulo'),
  cmsAviso: document.getElementById('cmsAviso'),
  cmsWhatsapp: document.getElementById('cmsWhatsapp'),
  cmsEstado: document.getElementById('cmsEstado'),

  // Estética
  formEstetica: document.getElementById('formEstetica'),
  fondoAuthUrl: document.getElementById('fondoAuthUrl'),
  fondoAuthArchivo: document.getElementById('fondoAuthArchivo'),
  fondoTiendaUrl: document.getElementById('fondoTiendaUrl'),
  fondoTiendaArchivo: document.getElementById('fondoTiendaArchivo'),
  fondoAdminUrl: document.getElementById('fondoAdminUrl'),
  fondoAdminArchivo: document.getElementById('fondoAdminArchivo'),
  veloOpacidad: document.getElementById('veloOpacidad'),
  radioTarjetas: document.getElementById('radioTarjetas'),
  esteticaEstado: document.getElementById('esteticaEstado'),

  // Galería
  modalGaleria: document.getElementById('modalGaleria'),
  galeriaTitulo: document.getElementById('galeriaTitulo'),
  galeriaPrincipal: document.getElementById('galeriaPrincipal'),
  galeriaContador: document.getElementById('galeriaContador'),
  galeriaThumbs: document.getElementById('galeriaThumbs'),
  btnCerrarGaleria: document.getElementById('btnCerrarGaleria'),
  btnFotoAnterior: document.getElementById('btnFotoAnterior'),
  btnFotoSiguiente: document.getElementById('btnFotoSiguiente'),
};

function leerCarritoStorage() {
  try {
    const raw = JSON.parse(sessionStorage.getItem(CARRITO_KEY) || '[]');
    return Array.isArray(raw) ? raw : [];
  } catch {
    return [];
  }
}

let estadoApp = {
  vistaActual: 'auth',
  esAdmin: false,
  previewAdmin: sessionStorage.getItem(PREVIEW_KEY) === '1',
  cliente: null,
  carrito: leerCarritoStorage(),
  marcas: [],
  productos: [],
  tandas: [],
  cuentasAbono: [],
  cuentaSeleccionadaId: null,
  config: {},
  galeriaActiva: { fotos: [], indice: 0, titulo: '' },
};

function setEstado(nodo, mensaje, tipo = '') {
  if (!nodo) return;
  nodo.textContent = mensaje || '';
  nodo.className = `estado-msg ${tipo}`.trim();
}

function slugify(texto = '') {
  return texto
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

function formatoMoneda(valor) {
  const num = Number(valor || 0);
  return num.toLocaleString('es-MX', { style: 'currency', currency: 'MXN' });
}

function escaparHtml(texto = '') {
  return String(texto)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}

function aplicarEsteticaEnDom(cfg = {}) {
  const root = document.documentElement;
  const setFondoVar = (variable, url) => {
    const limpia = (url || '').trim();
    root.style.setProperty(variable, limpia ? `url("${limpia.replaceAll('"', '%22')}")` : 'none');
  };

  setFondoVar('--fondo-auth', cfg.fondo_auth_url);
  setFondoVar('--fondo-tienda', cfg.fondo_tienda_url);
  setFondoVar('--fondo-admin', cfg.fondo_admin_url);

  const velo = Number(cfg.velo_opacidad);
  if (!Number.isNaN(velo) && velo >= 0.3 && velo <= 0.96) {
    root.style.setProperty('--velo-opacidad', String(velo));
  }

  const radio = Number(cfg.radio_tarjetas);
  if (!Number.isNaN(radio) && radio >= 6 && radio <= 28) {
    root.style.setProperty('--radio', `${radio}px`);
  }
}

function mostrarVista(nombre) {
  estadoApp.vistaActual = nombre;

  el.vistaAuth.style.display = nombre === 'auth' ? 'block' : 'none';
  el.vistaTienda.style.display = nombre === 'tienda' ? 'block' : 'none';
  el.vistaAdmin.style.display = nombre === 'admin' ? 'block' : 'none';

  el.escenarioFondo.classList.remove('modo-auth', 'modo-tienda', 'modo-admin');
  el.escenarioFondo.classList.add(`modo-${nombre}`);

  const mostrarBanner = nombre === 'tienda' && estadoApp.esAdmin && estadoApp.previewAdmin;
  el.bannerPreview.classList.toggle('activo', mostrarBanner);
}

async function verificarEsAdmin(userId) {
  if (!userId) return false;
  const { data, error } = await supabase
    .from('admins')
    .select('user_id')
    .eq('user_id', userId)
    .maybeSingle();

  if (error) {
    console.warn('Aviso al verificar admins:', error.message);
    return false;
  }
  return Boolean(data);
}

async function subirArchivo(archivo, carpeta) {
  if (archivo.size > 6 * 1024 * 1024) {
    throw new Error('Cada imagen debe pesar máximo 6 MB.');
  }
  const ext = (archivo.name.split('.').pop() || 'png').toLowerCase();
  const ruta = `${carpeta}/${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ext}`;

  const { error: uploadError } = await supabase.storage
    .from(BUCKET_IMAGENES)
    .upload(ruta, archivo, { cacheControl: '3600', upsert: false });

  if (uploadError) throw uploadError;

  const { data } = supabase.storage.from(BUCKET_IMAGENES).getPublicUrl(ruta);
  return data.publicUrl;
}

async function subirImagenSiAplica(archivo, urlFallback, carpeta) {
  if (archivo && archivo.size > 0) {
    return subirArchivo(archivo, carpeta);
  }
  return (urlFallback || '').trim() || null;
}

async function subirMultiplesImagenes(archivos, textoUrls, carpeta) {
  const urls = [];

  const urlsManuales = (textoUrls || '')
    .split(/[,|]/)
    .map((u) => u.trim())
    .filter(Boolean);
  urls.push(...urlsManuales);

  for (const archivo of Array.from(archivos || [])) {
    if (!archivo || archivo.size === 0) continue;
    const url = await subirArchivo(archivo, carpeta);
    urls.push(url);
  }

  return [...new Set(urls)];
}

function obtenerFotosProducto(producto) {
  const extra = Array.isArray(producto.galeria_urls)
    ? producto.galeria_urls
    : typeof producto.galeria_urls === 'string'
      ? producto.galeria_urls.split(/[,|]/).map((s) => s.trim())
      : [];
  const base = producto.imagen_url ? [producto.imagen_url, ...extra] : extra;
  const limpias = [...new Set(base.filter(Boolean))];
  return limpias.length
    ? limpias
    : ['https://placehold.co/600x420/f5f3ff/5b21b6?text=Sin+imagen'];
}

async function cargarConfigTienda() {
  const { data, error } = await supabase.from('config_tienda').select('clave,valor');
  if (error) {
    console.warn('No se pudo cargar config_tienda:', error.message);
    return;
  }

  const mapa = Object.fromEntries((data || []).map((row) => [row.clave, row.valor]));
  estadoApp.config = mapa;

  if (mapa.titulo) {
    el.tituloTienda.textContent = mapa.titulo;
    document.title = mapa.titulo;
    el.cmsTitulo.value = mapa.titulo;
  }
  if (mapa.aviso) {
    el.avisoTienda.textContent = mapa.aviso;
    el.cmsAviso.value = mapa.aviso;
  }
  if (el.cmsWhatsapp) {
    el.cmsWhatsapp.value = mapa.whatsapp || '';
  }

  el.fondoAuthUrl.value = mapa.fondo_auth_url || '';
  el.fondoTiendaUrl.value = mapa.fondo_tienda_url || '';
  el.fondoAdminUrl.value = mapa.fondo_admin_url || '';
  el.veloOpacidad.value = mapa.velo_opacidad || '0.84';
  el.radioTarjetas.value = mapa.radio_tarjetas || '16';

  aplicarEsteticaEnDom(mapa);
}

async function cargarCatalogo() {
  const [{ data: marcas, error: errMarcas }, { data: productos, error: errProd }] =
    await Promise.all([
      supabase.from('marcas').select('*').order('nombre'),
      supabase.from('productos').select('*').order('id', { ascending: false }),
    ]);

  if (errMarcas) console.warn('Error marcas:', errMarcas.message);
  if (errProd) console.warn('Error productos:', errProd.message);

  estadoApp.marcas = marcas || [];
  estadoApp.productos = productos || [];

  const marcaActualFiltro = el.filtroMarca.value;
  el.filtroMarca.innerHTML = '<option value="">Todas las marcas</option>';
  for (const m of estadoApp.marcas) {
    const opt = document.createElement('option');
    opt.value = m.id;
    opt.textContent = m.nombre;
    el.filtroMarca.appendChild(opt);
  }
  el.filtroMarca.value = marcaActualFiltro;

  const marcaActualForm = el.productoMarca.value;
  el.productoMarca.innerHTML = '';
  for (const m of estadoApp.marcas) {
    const opt = document.createElement('option');
    opt.value = m.id;
    opt.textContent = m.nombre;
    el.productoMarca.appendChild(opt);
  }
  if (marcaActualForm) el.productoMarca.value = marcaActualForm;

  renderCatalogoCliente();
  renderInventarioPorMarca();
  renderCarrito();
}

function renderCatalogoCliente() {
  const marcaId = el.filtroMarca.value;
  const texto = (el.buscarProducto.value || '').trim().toLowerCase();
  const mapaMarcas = Object.fromEntries(estadoApp.marcas.map((m) => [m.id, m.nombre]));

  const filtrados = estadoApp.productos.filter((p) => {
    const coincideMarca = !marcaId || String(p.marca_id) === String(marcaId);
    const coincideTexto =
      !texto ||
      (p.nombre || '').toLowerCase().includes(texto) ||
      (p.categoria || '').toLowerCase().includes(texto);
    return coincideMarca && coincideTexto;
  });

  if (!filtrados.length) {
    el.catalogoGrid.innerHTML = '<p class="subtitulo">No hay productos que coincidan.</p>';
    return;
  }

  el.catalogoGrid.innerHTML = filtrados
    .map((p) => {
      const fotos = obtenerFotosProducto(p);
      const principal = fotos[0];
      const marca = mapaMarcas[p.marca_id] || 'Catálogo';
      const extraBadge =
        fotos.length > 1 ? `<span class="badge-morado">${fotos.length} fotos</span>` : '';
      const stock = Number(p.existencias ?? 0);

      return `
        <article class="card-producto" data-producto-id="${p.id}">
          <img src="${escaparHtml(principal)}" alt="${escaparHtml(p.nombre || 'Producto')}" loading="lazy" />
          <div class="acciones" style="gap:6px;">
            <span class="badge-morado">${escaparHtml(marca)}</span>
            ${extraBadge}
          </div>
          <strong>${escaparHtml(p.nombre || 'Producto')}</strong>
          <span>${formatoMoneda(p.precio)}</span>
          <small class="subtitulo" style="margin:0;">Existencias: ${stock}</small>
          <div class="acciones" style="gap:6px;">
            <button type="button" class="btn-secundario btn-ver-galeria" style="flex:1;" data-producto-id="${p.id}">
              Galería
            </button>
            <button
              type="button"
              class="btn-primario btn-agregar-carrito"
              style="flex:1;"
              data-producto-id="${p.id}"
              ${stock <= 0 ? 'disabled' : ''}
            >
              ${stock <= 0 ? 'Agotado' : 'Agregar'}
            </button>
          </div>
        </article>
      `;
    })
    .join('');
}

// Carrito cliente
function guardarCarrito() {
  sessionStorage.setItem(CARRITO_KEY, JSON.stringify(estadoApp.carrito));
  renderCarrito();
}

function renderCarrito() {
  const totalArticulos = estadoApp.carrito.reduce((acc, item) => acc + item.cantidad, 0);
  const totalMonto = estadoApp.carrito.reduce(
    (acc, item) => acc + Number(item.precio || 0) * item.cantidad,
    0
  );

  el.resumenCarrito.textContent = `${totalArticulos} artículo(s) · ${formatoMoneda(totalMonto)}`;

  if (!estadoApp.carrito.length) {
    el.listaCarrito.innerHTML = '<p class="subtitulo" style="margin:0;">Tu pedido está vacío.</p>';
    return;
  }

  el.listaCarrito.innerHTML = `
    <div class="tabla-wrap" style="margin-top:0;">
      <table>
        <thead>
          <tr>
            <th>Producto</th>
            <th>Precio</th>
            <th>Cant.</th>
            <th>Subtotal</th>
            <th>Quitar</th>
          </tr>
        </thead>
        <tbody>
          ${estadoApp.carrito
            .map(
              (item) => `
              <tr>
                <td>${escaparHtml(item.nombre)}</td>
                <td>${formatoMoneda(item.precio)}</td>
                <td>${item.cantidad}</td>
                <td>${formatoMoneda(Number(item.precio) * item.cantidad)}</td>
                <td>
                  <button type="button" class="btn-peligro btn-quitar-carrito" data-id="${item.id}">
                    X
                  </button>
                </td>
              </tr>
            `
            )
            .join('')}
        </tbody>
      </table>
    </div>
  `;
}

el.btnLimpiarCarrito.addEventListener('click', () => {
  estadoApp.carrito = [];
  guardarCarrito();
});

el.listaCarrito.addEventListener('click', (e) => {
  const btn = e.target.closest('.btn-quitar-carrito');
  if (!btn) return;
  estadoApp.carrito = estadoApp.carrito.filter((i) => String(i.id) !== String(btn.dataset.id));
  guardarCarrito();
});

el.btnEnviarWhatsapp.addEventListener('click', () => {
  if (!estadoApp.carrito.length) {
    alert('Agrega al menos un producto al pedido.');
    return;
  }

  const telefono = (estadoApp.config.whatsapp || '').replace(/\D/g, '');
  const cliente = estadoApp.cliente?.nombre || 'Cliente';
  const codigo = estadoApp.cliente?.codigo || 'Sin código';
  const lineas = estadoApp.carrito.map(
    (i) => `- ${i.cantidad}x ${i.nombre} (${formatoMoneda(Number(i.precio) * i.cantidad)})`
  );
  const total = estadoApp.carrito.reduce(
    (acc, i) => acc + Number(i.precio || 0) * i.cantidad,
    0
  );

  const mensaje = [
    `Hola, soy *${cliente}* (${codigo}). Me gustaría pedir:`,
    ...lineas,
    `Total estimado: *${formatoMoneda(total)}*`,
  ].join('\n');

  const url = telefono
    ? `https://wa.me/${telefono}?text=${encodeURIComponent(mensaje)}`
    : `https://wa.me/?text=${encodeURIComponent(mensaje)}`;

  window.open(url, '_blank', 'noopener,noreferrer');
});

// Consulta de abono del cliente (solo lectura)
async function cargarCuentaCliente(codigo) {
  const limpio = (codigo || '').trim().toUpperCase();
  if (!limpio) {
    el.resumenCuentaCliente.textContent =
      'Ingresa tu código de cliente al entrar para consultar tu saldo.';
    el.tbodyHistorialCliente.innerHTML =
      '<tr><td colspan="5">Sin movimientos para mostrar.</td></tr>';
    return;
  }

  const { data: cuenta, error } = await supabase
    .from('cuentas_abono')
    .select('*')
    .eq('codigo', limpio)
    .maybeSingle();

  if (error || !cuenta) {
    el.resumenCuentaCliente.textContent = `No se encontró cuenta de abono para el código ${limpio}.`;
    el.tbodyHistorialCliente.innerHTML =
      '<tr><td colspan="5">Sin movimientos para mostrar.</td></tr>';
    return;
  }

  const total = Number(cuenta.total_cuenta ?? cuenta.saldo ?? 0);
  const abonado = Number(cuenta.abonado ?? 0);
  const resta = cuenta.saldo !== undefined ? Number(cuenta.saldo) : Math.max(total - abonado, 0);

  el.resumenCuentaCliente.textContent = `${cuenta.nombre} (${cuenta.codigo}) · Total: ${formatoMoneda(total)} · Abonado: ${formatoMoneda(abonado)} · Resta: ${formatoMoneda(resta)} · Estado: ${cuenta.estado || 'Activa'}`;

  const { data: hist } = await supabase
    .from('abonos_historial')
    .select('*')
    .eq('cuenta_id', cuenta.id)
    .order('creado_en', { ascending: false });

  el.tbodyHistorialCliente.innerHTML =
    (hist || [])
      .map(
        (m) => `
        <tr>
          <td>${new Date(m.creado_en).toLocaleString('es-MX')}</td>
          <td><span class="badge-morado">${escaparHtml(m.tipo)}</span></td>
          <td>${formatoMoneda(m.monto)}</td>
          <td>${escaparHtml(m.metodo || '-')}</td>
          <td>${escaparHtml(m.nota || '-')}</td>
        </tr>
      `
      )
      .join('') || '<tr><td colspan="5">Sin movimientos registrados aún.</td></tr>';
}

// Inventario por marca en Admin (con editar / borrar)
function renderInventarioPorMarca() {
  if (!el.inventarioPorMarca) return;

  const filtro = (el.buscarAdminProducto?.value || '').trim().toLowerCase();
  const porMarca = new Map();

  for (const m of estadoApp.marcas) {
    porMarca.set(String(m.id), { marca: m, items: [] });
  }
  for (const p of estadoApp.productos) {
    const key = String(p.marca_id ?? 'sin-marca');
    if (!porMarca.has(key)) {
      porMarca.set(key, { marca: { id: key, nombre: 'Sin marca' }, items: [] });
    }
    const nombreMarca = porMarca.get(key).marca.nombre || '';
    const coincide =
      !filtro ||
      (p.nombre || '').toLowerCase().includes(filtro) ||
      nombreMarca.toLowerCase().includes(filtro);
    if (coincide) porMarca.get(key).items.push(p);
  }

  const bloques = [...porMarca.values()].filter((g) => g.items.length > 0 || !filtro);

  if (!bloques.length) {
    el.inventarioPorMarca.innerHTML = '<p class="subtitulo">No hay productos que coincidan.</p>';
    return;
  }

  el.inventarioPorMarca.innerHTML = bloques
    .map(({ marca, items }) => {
      const stockTotal = items.reduce((acc, p) => acc + Number(p.existencias || 0), 0);
      const filas = items
        .map((p) => {
          const margen = Number(p.precio || 0) - Number(p.costo || 0);
          const fotos = obtenerFotosProducto(p).length;
          return `
            <tr>
              <td>
                <strong>${escaparHtml(p.nombre || 'Producto')}</strong>
                <span class="badge-morado" style="margin-left:6px;">${fotos} foto${fotos === 1 ? '' : 's'}</span>
              </td>
              <td>${formatoMoneda(p.costo)}</td>
              <td>${formatoMoneda(p.precio)}</td>
              <td>${formatoMoneda(margen)}</td>
              <td>${p.existencias ?? 0}</td>
              <td class="acciones" style="gap:6px;">
                <button type="button" class="btn-secundario btn-editar-producto" data-id="${p.id}">
                  Editar
                </button>
                <button type="button" class="btn-peligro btn-borrar-producto" data-id="${p.id}">
                  Borrar
                </button>
              </td>
            </tr>
          `;
        })
        .join('');

      return `
        <details class="grupo-marca" open>
          <summary>
            <span>${escaparHtml(marca.nombre)}</span>
            <span class="badge-morado">${items.length} producto(s)</span>
            <span class="badge-morado">Stock: ${stockTotal}</span>
          </summary>
          <div class="tabla-wrap">
            <table>
              <thead>
                <tr>
                  <th>Producto</th>
                  <th>Costo</th>
                  <th>Precio</th>
                  <th>Margen</th>
                  <th>Stock</th>
                  <th>Acciones</th>
                </tr>
              </thead>
              <tbody>
                ${filas || '<tr><td colspan="6">Sin productos en esta marca.</td></tr>'}
              </tbody>
            </table>
          </div>
        </details>
      `;
    })
    .join('');
}

el.inventarioPorMarca.addEventListener('click', async (e) => {
  const btnEditar = e.target.closest('.btn-editar-producto');
  if (btnEditar) {
    const prod = estadoApp.productos.find((p) => String(p.id) === String(btnEditar.dataset.id));
    if (!prod) return;
    el.editProductoId.value = prod.id;
    el.editProductoNombre.value = prod.nombre || '';
    el.editProductoPrecio.value = prod.precio ?? 0;
    el.editProductoCosto.value = prod.costo ?? 0;
    el.editProductoStock.value = prod.existencias ?? 0;
    setEstado(el.editarProductoEstado, '');
    el.modalEditarProducto.classList.add('abierto');
    return;
  }

  const btnBorrar = e.target.closest('.btn-borrar-producto');
  if (btnBorrar) {
    if (!confirm('¿Eliminar este producto del catálogo?')) return;
    const { error } = await supabase.from('productos').delete().eq('id', btnBorrar.dataset.id);
    if (error) {
      setEstado(el.catalogoEstado, error.message, 'err');
      return;
    }
    setEstado(el.catalogoEstado, 'Producto eliminado.', 'ok');
    await cargarCatalogo();
  }
});

el.btnCancelarEditarProducto.addEventListener('click', () => {
  el.modalEditarProducto.classList.remove('abierto');
});

el.formEditarProducto.addEventListener('submit', async (e) => {
  e.preventDefault();
  setEstado(el.editarProductoEstado, 'Guardando cambios...');

  const id = el.editProductoId.value;
  const payload = {
    nombre: el.editProductoNombre.value.trim(),
    precio: Number(el.editProductoPrecio.value || 0),
    costo: Number(el.editProductoCosto.value || 0),
    existencias: Number(el.editProductoStock.value || 0),
  };

  const { error } = await supabase.from('productos').update(payload).eq('id', id);
  if (error) {
    setEstado(el.editarProductoEstado, error.message, 'err');
    return;
  }

  el.modalEditarProducto.classList.remove('abierto');
  setEstado(el.catalogoEstado, 'Producto actualizado.', 'ok');
  await cargarCatalogo();
});

// Visor de galería + agregar al carrito
function abrirGaleriaProducto(productoId) {
  const prod = estadoApp.productos.find((p) => String(p.id) === String(productoId));
  if (!prod) return;

  estadoApp.galeriaActiva = {
    fotos: obtenerFotosProducto(prod),
    indice: 0,
    titulo: prod.nombre || 'Producto',
  };
  renderVisorGaleria();
  el.modalGaleria.classList.add('abierto');
}

function renderVisorGaleria() {
  const { fotos, indice, titulo } = estadoApp.galeriaActiva;
  if (!fotos.length) return;

  const idx = ((indice % fotos.length) + fotos.length) % fotos.length;
  estadoApp.galeriaActiva.indice = idx;

  el.galeriaTitulo.textContent = titulo;
  el.galeriaPrincipal.src = fotos[idx];
  el.galeriaPrincipal.alt = `${titulo} - foto ${idx + 1}`;
  el.galeriaContador.textContent = `${idx + 1} / ${fotos.length}`;

  el.galeriaThumbs.innerHTML = fotos
    .map(
      (url, i) => `
      <img
        src="${escaparHtml(url)}"
        alt="Miniatura ${i + 1}"
        class="${i === idx ? 'activa' : ''}"
        data-indice="${i}"
      />
    `
    )
    .join('');
}

el.galeriaThumbs.addEventListener('click', (e) => {
  const img = e.target.closest('img[data-indice]');
  if (!img) return;
  estadoApp.galeriaActiva.indice = Number(img.dataset.indice);
  renderVisorGaleria();
});

el.btnFotoAnterior.addEventListener('click', () => {
  estadoApp.galeriaActiva.indice -= 1;
  renderVisorGaleria();
});

el.btnFotoSiguiente.addEventListener('click', () => {
  estadoApp.galeriaActiva.indice += 1;
  renderVisorGaleria();
});

el.btnCerrarGaleria.addEventListener('click', () => {
  el.modalGaleria.classList.remove('abierto');
});

el.modalGaleria.addEventListener('click', (e) => {
  if (e.target === el.modalGaleria) el.modalGaleria.classList.remove('abierto');
});

el.catalogoGrid.addEventListener('click', (e) => {
  const card = e.target.closest('.card-producto');
  if (!card) return;

  const btnCarrito = e.target.closest('.btn-agregar-carrito');
  if (btnCarrito) {
    const prod = estadoApp.productos.find((p) => String(p.id) === String(card.dataset.productoId));
    if (!prod) return;
    const existente = estadoApp.carrito.find((i) => String(i.id) === String(prod.id));
    if (existente) {
      existente.cantidad += 1;
    } else {
      estadoApp.carrito.push({
        id: prod.id,
        nombre: prod.nombre || 'Producto',
        precio: Number(prod.precio || 0),
        cantidad: 1,
      });
    }
    guardarCarrito();
    return;
  }

  const disparador = e.target.closest('.btn-ver-galeria, img');
  if (disparador) {
    abrirGaleriaProducto(card.dataset.productoId);
  }
});

async function cargarGanancias() {
  const { data, error } = await supabase.rpc('reporte_ganancias_por_marca');
  if (error) {
    el.tbodyGanancias.innerHTML = `<tr><td colspan="6">Error: ${escaparHtml(error.message)}</td></tr>`;
    return;
  }

  const filas = data || [];
  if (!filas.length) {
    el.tbodyGanancias.innerHTML = '<tr><td colspan="6">Sin datos de ganancias todavía.</td></tr>';
    return;
  }

  el.tbodyGanancias.innerHTML = filas
    .map(
      (r) => `
      <tr>
        <td>${escaparHtml(r.marca_nombre || '-')}</td>
        <td>${escaparHtml(r.categoria_principal || 'General')}</td>
        <td>${r.pedidos_count ?? 0}</td>
        <td>${formatoMoneda(r.ingresos_brutos)}</td>
        <td>${formatoMoneda(r.costo_estimado)}</td>
        <td><strong>${formatoMoneda(r.ganancia_estimada)}</strong></td>
      </tr>
    `
    )
    .join('');
}

async function cargarHistorialCuenta(cuentaId, nombreCliente = '') {
  if (!cuentaId) return;
  estadoApp.cuentaSeleccionadaId = cuentaId;

  if (el.tituloHistorialAbonos) {
    el.tituloHistorialAbonos.textContent = nombreCliente
      ? `Historial de movimientos · ${nombreCliente}`
      : 'Historial de movimientos';
  }

  const { data, error } = await supabase
    .from('abonos_historial')
    .select('*')
    .eq('cuenta_id', cuentaId)
    .order('creado_en', { ascending: false });

  if (error) {
    el.tbodyHistorialAbonos.innerHTML = `<tr><td colspan="5">${escaparHtml(error.message)}</td></tr>`;
    return;
  }

  el.tbodyHistorialAbonos.innerHTML =
    (data || [])
      .map(
        (m) => `
        <tr>
          <td>${new Date(m.creado_en).toLocaleString('es-MX')}</td>
          <td><span class="badge-morado">${escaparHtml(m.tipo)}</span></td>
          <td>${formatoMoneda(m.monto)}</td>
          <td>${escaparHtml(m.metodo || '-')}</td>
          <td>${escaparHtml(m.nota || '-')}</td>
        </tr>
      `
      )
      .join('') || '<tr><td colspan="5">Sin movimientos registrados aún.</td></tr>';
}

async function cargarParticipantesTanda(tandaIdFiltro = '') {
  if (!el.tbodyParticipantesTanda) return;

  const mapaTandas = Object.fromEntries(
    (estadoApp.tandas || []).map((t) => [String(t.id), t.nombre])
  );

  let query = supabase
    .from('tanda_participantes')
    .select('*')
    .order('turno', { ascending: true });

  if (tandaIdFiltro) {
    query = query.eq('tanda_id', tandaIdFiltro);
  }

  const { data, error } = await query;
  if (error) {
    el.tbodyParticipantesTanda.innerHTML = `<tr><td colspan="6">${escaparHtml(error.message)}</td></tr>`;
    return;
  }

  const filas = data || [];
  const pagados = filas.filter((p) => p.estado_turno === 'Pagado').length;
  const entregados = filas.filter((p) => p.estado_turno === 'Entregado').length;
  el.resumenParticipantes.textContent = `${filas.length} inscritos · ${pagados} pagados · ${entregados} entregados`;

  if (!filas.length) {
    el.tbodyParticipantesTanda.innerHTML =
      '<tr><td colspan="6">No hay participantes registrados en esta tanda.</td></tr>';
    return;
  }

  el.tbodyParticipantesTanda.innerHTML = filas
    .map((p) => {
      const nombreTanda = mapaTandas[String(p.tanda_id)] || 'Tanda';
      const siguienteEstado = p.estado_turno === 'Pagado' ? 'Entregado' : 'Pagado';
      return `
        <tr>
          <td>${escaparHtml(nombreTanda)}</td>
          <td>#${p.turno}</td>
          <td>${escaparHtml(p.codigo || '-')}</td>
          <td><strong>${escaparHtml(p.nombre)}</strong></td>
          <td><span class="badge-morado">${escaparHtml(p.estado_turno || 'Pendiente')}</span></td>
          <td class="acciones" style="gap:6px;">
            <button
              type="button"
              class="btn-secundario btn-estado-turno"
              data-id="${p.id}"
              data-tanda-id="${p.tanda_id}"
              data-estado="${siguienteEstado}"
            >
              Marcar ${siguienteEstado}
            </button>
            <button
              type="button"
              class="btn-peligro btn-borrar-participante"
              data-id="${p.id}"
              data-tanda-id="${p.tanda_id}"
            >
              Quitar
            </button>
          </td>
        </tr>
      `;
    })
    .join('');
}

async function cargarAbonosYTandas() {
  const [{ data: abonos, error: errAbonos }, { data: tandas, error: errTandas }] =
    await Promise.all([
      supabase.from('cuentas_abono').select('*').order('creado_en', { ascending: false }),
      supabase.from('tandas').select('*').order('creado_en', { ascending: false }),
    ]);

  estadoApp.tandas = errTandas ? [] : tandas || [];
  estadoApp.cuentasAbono = errAbonos ? [] : abonos || [];

  const tandaPrevia = el.abonoTandaSelect.value;
  el.abonoTandaSelect.innerHTML = '<option value="">Sin tanda</option>';
  for (const t of estadoApp.tandas) {
    const opt = document.createElement('option');
    opt.value = t.id;
    opt.textContent = `${t.nombre} (${formatoMoneda(t.monto)})`;
    el.abonoTandaSelect.appendChild(opt);
  }
  if (tandaPrevia) el.abonoTandaSelect.value = tandaPrevia;

  const tandaPartPrevia = el.participanteTandaSelect.value;
  el.participanteTandaSelect.innerHTML = '';
  for (const t of estadoApp.tandas) {
    const opt = document.createElement('option');
    opt.value = t.id;
    opt.textContent = `${t.nombre} (${formatoMoneda(t.monto)})`;
    el.participanteTandaSelect.appendChild(opt);
  }
  const tandaActivaId = tandaPartPrevia || estadoApp.tandas[0]?.id || '';
  if (tandaActivaId) el.participanteTandaSelect.value = String(tandaActivaId);

  const cuentaPrevia = el.movCuentaSelect.value;
  el.movCuentaSelect.innerHTML = '';
  for (const a of estadoApp.cuentasAbono) {
    const total = Number(a.total_cuenta ?? a.saldo ?? 0);
    const abonado = Number(a.abonado ?? 0);
    const resta = a.saldo !== undefined ? Number(a.saldo) : Math.max(total - abonado, 0);
    const opt = document.createElement('option');
    opt.value = a.id;
    opt.textContent = `${a.nombre} (${a.codigo}) · Resta: ${formatoMoneda(resta)}`;
    el.movCuentaSelect.appendChild(opt);
  }
  if (cuentaPrevia) el.movCuentaSelect.value = cuentaPrevia;

  el.tbodyTandas.innerHTML = errTandas
    ? `<tr><td colspan="5">${escaparHtml(errTandas.message)}</td></tr>`
    : estadoApp.tandas
        .map(
          (t) => `
          <tr>
            <td>${escaparHtml(t.nombre || '-')}</td>
            <td>${formatoMoneda(t.monto)}</td>
            <td>${escaparHtml(t.frecuencia || 'semanal')}</td>
            <td>${escaparHtml(t.estado || 'Abierta')}</td>
            <td>
              <button type="button" class="btn-peligro btn-borrar-tanda" data-id="${t.id}">
                Borrar
              </button>
            </td>
          </tr>
        `
        )
        .join('') || '<tr><td colspan="5">Sin tandas registradas.</td></tr>';

  el.tbodyAbonos.innerHTML = errAbonos
    ? `<tr><td colspan="7">${escaparHtml(errAbonos.message)}</td></tr>`
    : estadoApp.cuentasAbono
        .map((a) => {
          const total = Number(a.total_cuenta ?? a.saldo ?? 0);
          const abonado = Number(a.abonado ?? 0);
          const resta = a.saldo !== undefined ? Number(a.saldo) : Math.max(total - abonado, 0);
          return `
            <tr>
              <td>${escaparHtml(a.nombre || '-')}</td>
              <td>${escaparHtml(a.codigo || '-')}</td>
              <td>${formatoMoneda(total)}</td>
              <td>${formatoMoneda(abonado)}</td>
              <td><strong>${formatoMoneda(resta)}</strong></td>
              <td>${escaparHtml(a.estado || 'Activa')}</td>
              <td class="acciones" style="gap:6px;">
                <button type="button" class="btn-secundario btn-ver-historial" data-cuenta-id="${a.id}" data-nombre="${escaparHtml(a.nombre || '')}">
                  Historial
                </button>
                <button type="button" class="btn-peligro btn-borrar-cuenta" data-id="${a.id}">
                  Borrar
                </button>
              </td>
            </tr>
          `;
        })
        .join('') || '<tr><td colspan="7">Sin cuentas de abono.</td></tr>';

  await cargarParticipantesTanda(tandaActivaId);

  if (estadoApp.cuentaSeleccionadaId) {
    const actual = estadoApp.cuentasAbono.find(
      (c) => String(c.id) === String(estadoApp.cuentaSeleccionadaId)
    );
    await cargarHistorialCuenta(estadoApp.cuentaSeleccionadaId, actual?.nombre || '');
  }
}

el.tbodyTandas.addEventListener('click', async (e) => {
  const btn = e.target.closest('.btn-borrar-tanda');
  if (!btn) return;
  if (!confirm('¿Eliminar esta tanda?')) return;
  const { error } = await supabase.from('tandas').delete().eq('id', btn.dataset.id);
  if (error) return setEstado(el.tandasEstado, error.message, 'err');
  setEstado(el.tandasEstado, 'Tanda eliminada.', 'ok');
  await cargarAbonosYTandas();
});

el.tbodyAbonos.addEventListener('click', async (e) => {
  const btnHist = e.target.closest('.btn-ver-historial');
  if (btnHist) {
    await cargarHistorialCuenta(btnHist.dataset.cuentaId, btnHist.dataset.nombre);
    return;
  }

  const btnBorrar = e.target.closest('.btn-borrar-cuenta');
  if (btnBorrar) {
    if (!confirm('¿Eliminar esta cuenta de abono y su historial?')) return;
    const { error } = await supabase.from('cuentas_abono').delete().eq('id', btnBorrar.dataset.id);
    if (error) return setEstado(el.abonosEstado, error.message, 'err');
    if (String(estadoApp.cuentaSeleccionadaId) === String(btnBorrar.dataset.id)) {
      estadoApp.cuentaSeleccionadaId = null;
      el.tbodyHistorialAbonos.innerHTML =
        '<tr><td colspan="5">Selecciona una cuenta para ver su historial.</td></tr>';
    }
    setEstado(el.abonosEstado, 'Cuenta eliminada.', 'ok');
    await cargarAbonosYTandas();
  }
});

// Registrar tanda
el.formTanda.addEventListener('submit', async (e) => {
  e.preventDefault();
  setEstado(el.tandasEstado, 'Guardando tanda...');

  const payload = {
    nombre: el.tandaNombre.value.trim(),
    monto: Number(el.tandaMonto.value || 0),
    frecuencia: el.tandaFrecuencia.value,
    estado: el.tandaEstado.value,
  };

  const { error } = await supabase.from('tandas').insert(payload);
  if (error) return setEstado(el.tandasEstado, error.message, 'err');

  el.formTanda.reset();
  setEstado(el.tandasEstado, 'Tanda registrada.', 'ok');
  await cargarAbonosYTandas();
});

// Participantes de tanda
el.participanteTandaSelect.addEventListener('change', async (e) => {
  await cargarParticipantesTanda(e.target.value);
});

el.formParticipanteTanda.addEventListener('submit', async (e) => {
  e.preventDefault();
  setEstado(el.participantesEstado, 'Agregando participante...');

  const tandaId = el.participanteTandaSelect.value;
  if (!tandaId) {
    return setEstado(el.participantesEstado, 'Primero registra una tanda.', 'err');
  }

  const payload = {
    tanda_id: tandaId,
    codigo: el.participanteCodigo.value.trim().toUpperCase() || null,
    nombre: el.participanteNombre.value.trim(),
    turno: Number(el.participanteTurno.value || 1),
    estado_turno: el.participanteEstadoTurno.value,
  };

  const { error } = await supabase.from('tanda_participantes').insert(payload);
  if (error) return setEstado(el.participantesEstado, error.message, 'err');

  el.participanteCodigo.value = '';
  el.participanteNombre.value = '';
  setEstado(el.participantesEstado, 'Participante agregado.', 'ok');
  await cargarParticipantesTanda(tandaId);
});

el.tbodyParticipantesTanda.addEventListener('click', async (e) => {
  const btnEstado = e.target.closest('.btn-estado-turno');
  if (btnEstado) {
    const { error } = await supabase
      .from('tanda_participantes')
      .update({ estado_turno: btnEstado.dataset.estado })
      .eq('id', btnEstado.dataset.id);

    if (error) return setEstado(el.participantesEstado, error.message, 'err');
    await cargarParticipantesTanda(btnEstado.dataset.tandaId);
    return;
  }

  const btnBorrar = e.target.closest('.btn-borrar-participante');
  if (btnBorrar) {
    const { error } = await supabase
      .from('tanda_participantes')
      .delete()
      .eq('id', btnBorrar.dataset.id);

    if (error) return setEstado(el.participantesEstado, error.message, 'err');
    await cargarParticipantesTanda(btnBorrar.dataset.tandaId);
  }
});

// Crear cuenta de abono
el.formCuentaAbono.addEventListener('submit', async (e) => {
  e.preventDefault();
  setEstado(el.abonosEstado, 'Creando cuenta...');

  const tandaVal = el.abonoTandaSelect.value;
  const payload = {
    codigo: el.abonoCodigo.value.trim().toUpperCase(),
    nombre: el.abonoClienteNombre.value.trim(),
    tanda_id: tandaVal || null,
    total_cuenta: Number(el.abonoTotalCuenta.value || 0),
    abonado: 0,
  };

  const { data, error } = await supabase.from('cuentas_abono').insert(payload).select().single();
  if (error) return setEstado(el.abonosEstado, error.message, 'err');

  el.formCuentaAbono.reset();
  estadoApp.cuentaSeleccionadaId = data?.id || null;
  setEstado(el.abonosEstado, 'Cuenta creada.', 'ok');
  await cargarAbonosYTandas();
});

// Registrar abono o cargo en historial
el.formMovimientoAbono.addEventListener('submit', async (e) => {
  e.preventDefault();
  setEstado(el.abonosEstado, 'Guardando movimiento...');

  const cuentaId = el.movCuentaSelect.value;
  if (!cuentaId) return setEstado(el.abonosEstado, 'Selecciona una cuenta.', 'err');

  const payload = {
    cuenta_id: cuentaId,
    tipo: el.movTipo.value,
    monto: Number(el.movMonto.value || 0),
    metodo: el.movMetodo.value.trim() || 'Efectivo',
    nota: el.movNota.value.trim() || null,
  };

  const { error } = await supabase.from('abonos_historial').insert(payload);
  if (error) return setEstado(el.abonosEstado, error.message, 'err');

  el.movMonto.value = '';
  el.movNota.value = '';
  estadoApp.cuentaSeleccionadaId = cuentaId;
  setEstado(el.abonosEstado, 'Movimiento guardado y saldo actualizado.', 'ok');
  await cargarAbonosYTandas();
});

// Pestañas Admin
document.querySelectorAll('.tab-btn').forEach((btn) => {
  btn.addEventListener('click', async () => {
    document.querySelectorAll('.tab-btn').forEach((b) => b.classList.remove('activa'));
    document.querySelectorAll('.panel-tab').forEach((p) => p.classList.remove('activa'));

    btn.classList.add('activa');
    const targetId = btn.dataset.tab;
    document.getElementById(targetId)?.classList.add('activa');

    if (targetId === 'tabGanancias') await cargarGanancias();
    if (targetId === 'tabCatalogo') await cargarCatalogo();
    if (targetId === 'tabAbonos' || targetId === 'tabTandas') await cargarAbonosYTandas();
    if (targetId === 'tabCms' || targetId === 'tabEstetica') await cargarConfigTienda();
  });
});

// Acceso cliente
el.formCliente.addEventListener('submit', async (e) => {
  e.preventDefault();
  setEstado(el.authEstado, 'Entrando a la tienda...');

  const nombre = el.nombreCliente.value.trim();
  const correo = el.correoCliente.value.trim();
  const codigo =
    el.codigoCliente.value.trim().toUpperCase() ||
    `DA-${Math.floor(1000 + Math.random() * 9000)}`;

  estadoApp.cliente = { nombre, correo, codigo };
  el.etiquetaCliente.textContent = `${nombre} · ${codigo}`;
  estadoApp.previewAdmin = false;
  sessionStorage.removeItem(PREVIEW_KEY);

  await Promise.all([cargarConfigTienda(), cargarCatalogo(), cargarCuentaCliente(codigo)]);
  mostrarVista('tienda');
  setEstado(el.authEstado, '');
});

el.btnSalirCliente.addEventListener('click', () => {
  estadoApp.cliente = null;
  estadoApp.previewAdmin = false;
  sessionStorage.removeItem(PREVIEW_KEY);
  mostrarVista('auth');
});

// Modal Login Admin
el.btnAbrirAdmin.addEventListener('click', () => {
  setEstado(el.adminLoginEstado, '');
  el.modalAdmin.classList.add('abierto');
  el.adminEmail.focus();
});

el.btnCancelarAdmin.addEventListener('click', () => {
  el.modalAdmin.classList.remove('abierto');
});

el.formLoginAdmin.addEventListener('submit', async (e) => {
  e.preventDefault();
  setEstado(el.adminLoginEstado, 'Validando sesión...');

  const { data, error } = await supabase.auth.signInWithPassword({
    email: el.adminEmail.value.trim(),
    password: el.adminPassword.value,
  });

  if (error) {
    setEstado(el.adminLoginEstado, error.message, 'err');
    return;
  }

  const esAdmin = await verificarEsAdmin(data.user?.id);
  if (!esAdmin) {
    setEstado(el.adminLoginEstado, 'Tu cuenta no está registrada en public.admins.', 'err');
    return;
  }

  estadoApp.esAdmin = true;
  estadoApp.previewAdmin = false;
  sessionStorage.removeItem(PREVIEW_KEY);
  el.modalAdmin.classList.remove('abierto');

  await Promise.all([cargarConfigTienda(), cargarCatalogo(), cargarGanancias(), cargarAbonosYTandas()]);
  mostrarVista('admin');
});

// Admin Preview <-> Volver al Admin
el.btnVerTienda.addEventListener('click', async () => {
  estadoApp.previewAdmin = true;
  sessionStorage.setItem(PREVIEW_KEY, '1');
  el.etiquetaCliente.textContent = 'Vista previa Dueña';
  await Promise.all([cargarConfigTienda(), cargarCatalogo(), cargarCuentaCliente('')]);
  mostrarVista('tienda');
});

el.btnVolverAdmin.addEventListener('click', async () => {
  estadoApp.previewAdmin = false;
  sessionStorage.removeItem(PREVIEW_KEY);
  await Promise.all([cargarCatalogo(), cargarGanancias(), cargarAbonosYTandas()]);
  mostrarVista('admin');
});

el.btnCerrarSesionAdmin.addEventListener('click', async () => {
  await supabase.auth.signOut();
  estadoApp.esAdmin = false;
  estadoApp.previewAdmin = false;
  sessionStorage.removeItem(PREVIEW_KEY);
  mostrarVista('auth');
});

// Guardar Marca
el.formMarca.addEventListener('submit', async (e) => {
  e.preventDefault();
  setEstado(el.catalogoEstado, 'Guardando marca...');

  try {
    const nombre = el.marcaNombre.value.trim();
    const categoria = el.marcaCategoria.value.trim() || 'General';
    const logoUrl = await subirImagenSiAplica(
      el.marcaLogoArchivo.files?.[0],
      el.marcaLogoUrl.value,
      'marcas'
    );

    const { error } = await supabase.from('marcas').insert({
      nombre,
      slug: slugify(nombre),
      categoria_principal: categoria,
      logo_url: logoUrl,
    });

    if (error) throw error;

    el.formMarca.reset();
    await cargarCatalogo();
    setEstado(el.catalogoEstado, 'Marca guardada correctamente.', 'ok');
  } catch (err) {
    alert(err.message || 'Error al guardar marca');
    setEstado(el.catalogoEstado, err.message, 'err');
  }
});

// Guardar Producto
el.formProducto.addEventListener('submit', async (e) => {
  e.preventDefault();
  setEstado(el.catalogoEstado, 'Guardando producto y galería...');

  try {
    const principal = await subirImagenSiAplica(
      el.productoImgArchivo.files?.[0],
      el.productoImgUrl.value,
      'productos'
    );

    const secundarias = await subirMultiplesImagenes(
      el.productoGaleriaArchivos.files,
      el.productoGaleriaUrls.value,
      'productos'
    );

    const galeriaFinal = secundarias.filter((u) => u && u !== principal);
    const imagenPrincipalFinal = principal || galeriaFinal[0] || null;

    const payload = {
      marca_id: Number(el.productoMarca.value),
      nombre: el.productoNombre.value.trim(),
      precio: Number(el.productoPrecio.value),
      costo: Number(el.productoCosto.value),
      existencias: Number(el.productoStock.value),
      imagen_url: imagenPrincipalFinal,
      galeria_urls: galeriaFinal,
    };

    const { error } = await supabase.from('productos').insert(payload);
    if (error) throw error;

    el.formProducto.reset();
    await cargarCatalogo();
    setEstado(el.catalogoEstado, 'Producto y galería guardados correctamente.', 'ok');
  } catch (err) {
    alert(err.message || 'Error al guardar producto');
    setEstado(el.catalogoEstado, err.message, 'err');
  }
});

// Importar CSV
el.btnImportarCsv.addEventListener('click', async () => {
  const archivo = el.archivoCsv.files?.[0];
  if (!archivo) {
    setEstado(el.catalogoEstado, 'Selecciona un archivo CSV primero.', 'err');
    return;
  }

  setEstado(el.catalogoEstado, 'Importando CSV...');

  try {
    const texto = await archivo.text();
    const lineas = texto
      .split(/\r?\n/)
      .map((l) => l.trim())
      .filter(Boolean);

    if (lineas.length < 2) throw new Error('El CSV no tiene filas de datos.');

    const separador = lineas[0].includes(';') && !lineas[0].includes(',') ? ';' : ',';
    const encabezados = lineas[0].split(separador).map((h) => h.trim());
    const mapaSlugMarca = Object.fromEntries(
      estadoApp.marcas.map((m) => [slugify(m.slug || m.nombre), m.id])
    );

    const filas = lineas.slice(1).map((linea) => {
      const cols = linea.split(separador).map((c) => c.trim());
      const obj = Object.fromEntries(encabezados.map((h, i) => [h, cols[i] ?? '']));
      const galeria = (obj.galeria_urls || '')
        .split('|')
        .map((u) => u.trim())
        .filter(Boolean);

      return {
        marca_id: mapaSlugMarca[slugify(obj.marca_slug)] || estadoApp.marcas[0]?.id || null,
        nombre: obj.nombre,
        categoria: obj.categoria || 'General',
        precio: Number(obj.precio || 0),
        costo: Number(obj.costo || 0),
        existencias: Number(obj.existencias || 0),
        imagen_url: obj.imagen_url || galeria[0] || null,
        galeria_urls: galeria,
      };
    });

    const { error } = await supabase.from('productos').insert(filas);
    if (error) throw error;

    el.archivoCsv.value = '';
    await cargarCatalogo();
    setEstado(el.catalogoEstado, `Se importaron ${filas.length} productos.`, 'ok');
  } catch (err) {
    setEstado(el.catalogoEstado, err.message || 'Error al importar CSV', 'err');
  }
});

// Guardar CMS
el.formCms.addEventListener('submit', async (e) => {
  e.preventDefault();
  setEstado(el.cmsEstado, 'Guardando configuración...');

  const registros = [
    { clave: 'titulo', valor: el.cmsTitulo.value.trim() || 'Distribuidora Anita' },
    { clave: 'aviso', valor: el.cmsAviso.value.trim() || 'Catálogo disponible' },
    { clave: 'whatsapp', valor: (el.cmsWhatsapp?.value || '').replace(/\D/g, '') },
  ];

  const { error } = await supabase.from('config_tienda').upsert(registros, { onConflict: 'clave' });
  if (error) {
    setEstado(el.cmsEstado, error.message, 'err');
    return;
  }

  await cargarConfigTienda();
  setEstado(el.cmsEstado, 'Configuración guardada.', 'ok');
});

// Guardar Estética
el.formEstetica.addEventListener('submit', async (e) => {
  e.preventDefault();
  setEstado(el.esteticaEstado, 'Guardando estética...');

  try {
    const fondoAuth = await subirImagenSiAplica(
      el.fondoAuthArchivo.files?.[0],
      el.fondoAuthUrl.value,
      'estetica'
    );
    const fondoTienda = await subirImagenSiAplica(
      el.fondoTiendaArchivo.files?.[0],
      el.fondoTiendaUrl.value,
      'estetica'
    );
    const fondoAdmin = await subirImagenSiAplica(
      el.fondoAdminArchivo.files?.[0],
      el.fondoAdminUrl.value,
      'estetica'
    );

    const registros = [
      { clave: 'fondo_auth_url', valor: fondoAuth || '' },
      { clave: 'fondo_tienda_url', valor: fondoTienda || '' },
      { clave: 'fondo_admin_url', valor: fondoAdmin || '' },
      { clave: 'velo_opacidad', valor: String(el.veloOpacidad.value || '0.84') },
      { clave: 'radio_tarjetas', valor: String(el.radioTarjetas.value || '16') },
    ];

    const { error } = await supabase
      .from('config_tienda')
      .upsert(registros, { onConflict: 'clave' });

    if (error) throw error;

    el.fondoAuthArchivo.value = '';
    el.fondoTiendaArchivo.value = '';
    el.fondoAdminArchivo.value = '';

    await cargarConfigTienda();
    setEstado(el.esteticaEstado, 'Estética guardada y aplicada.', 'ok');
  } catch (err) {
    setEstado(el.esteticaEstado, err.message || 'Error al guardar estética', 'err');
  }
});

// Filtros catálogo y admin
el.filtroMarca.addEventListener('change', renderCatalogoCliente);
el.buscarProducto.addEventListener('input', renderCatalogoCliente);
el.buscarAdminProducto.addEventListener('input', renderInventarioPorMarca);

// Arranque inicial
async function iniciar() {
  await cargarConfigTienda();
  renderCarrito();

  const { data } = await supabase.auth.getSession();
  const userId = data.session?.user?.id;

  if (userId) {
    estadoApp.esAdmin = await verificarEsAdmin(userId);
    if (estadoApp.esAdmin) {
      await Promise.all([cargarCatalogo(), cargarGanancias(), cargarAbonosYTandas()]);
      mostrarVista(estadoApp.previewAdmin ? 'tienda' : 'admin');
      if (estadoApp.previewAdmin) {
        el.etiquetaCliente.textContent = 'Vista previa Dueña';
      }
      return;
    }
  }

  mostrarVista('auth');
}

iniciar();
