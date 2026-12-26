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
const CLIENTE_SESION_KEY = 'da_cliente_sesion';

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

  resumenCarrito: document.getElementById('resumenCarrito'),
  listaCarrito: document.getElementById('listaCarrito'),
  btnLimpiarCarrito: document.getElementById('btnLimpiarCarrito'),
  btnEnviarWhatsapp: document.getElementById('btnEnviarWhatsapp'),
  resumenCuentaCliente: document.getElementById('resumenCuentaCliente'),
  tbodyHistorialCliente: document.getElementById('tbodyHistorialCliente'),

  btnVerTienda: document.getElementById('btnVerTienda'),
  btnCerrarSesionAdmin: document.getElementById('btnCerrarSesionAdmin'),

  tbodyGanancias: document.getElementById('tbodyGanancias'),

  formMarca: document.getElementById('formMarca'),
  marcaNombre: document.getElementById('marcaNombre'),
  marcaCategoria: document.getElementById('marcaCategoria'),
  marcaLogoUrl: document.getElementById('marcaLogoUrl'),
  marcaLogoArchivo: document.getElementById('marcaLogoArchivo'),

  modalEditarMarca: document.getElementById('modalEditarMarca'),
  formEditarMarca: document.getElementById('formEditarMarca'),
  editMarcaId: document.getElementById('editMarcaId'),
  editMarcaNombre: document.getElementById('editMarcaNombre'),
  editMarcaCategoria: document.getElementById('editMarcaCategoria'),
  editMarcaLogoUrl: document.getElementById('editMarcaLogoUrl'),
  editMarcaLogoArchivo: document.getElementById('editMarcaLogoArchivo'),
  editMarcaPreview: document.getElementById('editMarcaPreview'),
  editMarcaQuitarLogo: document.getElementById('editMarcaQuitarLogo'),
  btnCancelarEditarMarca: document.getElementById('btnCancelarEditarMarca'),
  editarMarcaEstado: document.getElementById('editarMarcaEstado'),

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
  productoColoresJson: document.getElementById('productoColoresJson'),

  archivoCsv: document.getElementById('archivoCsv'),
  btnImportarCsv: document.getElementById('btnImportarCsv'),
  catalogoEstado: document.getElementById('catalogoEstado'),
  buscarAdminProducto: document.getElementById('buscarAdminProducto'),
  inventarioPorMarca: document.getElementById('inventarioPorMarca'),

  modalEditarProducto: document.getElementById('modalEditarProducto'),
  formEditarProducto: document.getElementById('formEditarProducto'),
  editProductoId: document.getElementById('editProductoId'),
  editProductoNombre: document.getElementById('editProductoNombre'),
  editProductoPrecio: document.getElementById('editProductoPrecio'),
  editProductoCosto: document.getElementById('editProductoCosto'),
  editProductoStock: document.getElementById('editProductoStock'),
  editProductoColoresJson: document.getElementById('editProductoColoresJson'),
  btnCancelarEditarProducto: document.getElementById('btnCancelarEditarProducto'),
  editarProductoEstado: document.getElementById('editarProductoEstado'),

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

  formTanda: document.getElementById('formTanda'),
  tandaNombre: document.getElementById('tandaNombre'),
  tandaMonto: document.getElementById('tandaMonto'),
  tandaFrecuencia: document.getElementById('tandaFrecuencia'),
  tandaEstado: document.getElementById('tandaEstado'),
  tandasEstado: document.getElementById('tandasEstado'),
  tbodyTandas: document.getElementById('tbodyTandas'),

  resumenParticipantes: document.getElementById('resumenParticipantes'),
  formParticipanteTanda: document.getElementById('formParticipanteTanda'),
  participanteTandaSelect: document.getElementById('participanteTandaSelect'),
  participanteCodigo: document.getElementById('participanteCodigo'),
  participanteNombre: document.getElementById('participanteNombre'),
  participanteTurno: document.getElementById('participanteTurno'),
  participanteEstadoTurno: document.getElementById('participanteEstadoTurno'),
  participantesEstado: document.getElementById('participantesEstado'),
  tbodyParticipantesTanda: document.getElementById('tbodyParticipantesTanda'),

  formCms: document.getElementById('formCms'),
  cmsTitulo: document.getElementById('cmsTitulo'),
  cmsAviso: document.getElementById('cmsAviso'),
  cmsWhatsapp: document.getElementById('cmsWhatsapp'),
  cmsEstado: document.getElementById('cmsEstado'),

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

  modalGaleria: document.getElementById('modalGaleria'),
  galeriaTitulo: document.getElementById('galeriaTitulo'),
  galeriaColores: document.getElementById('galeriaColores'),
  galeriaPrincipal: document.getElementById('galeriaPrincipal'),
  galeriaContador: document.getElementById('galeriaContador'),
  galeriaThumbs: document.getElementById('galeriaThumbs'),
  btnCerrarGaleria: document.getElementById('btnCerrarGaleria'),
  btnFotoAnterior: document.getElementById('btnFotoAnterior'),
  btnFotoSiguiente: document.getElementById('btnFotoSiguiente'),
};

function leerCarritoStorage() {
  try {
    const raw = JSON.parse(
      localStorage.getItem(CARRITO_KEY) || sessionStorage.getItem(CARRITO_KEY) || '[]'
    );
    return Array.isArray(raw) ? raw : [];
  } catch {
    return [];
  }
}

function leerClienteStorage() {
  try {
    const raw = JSON.parse(localStorage.getItem(CLIENTE_SESION_KEY) || 'null');
    return raw && raw.nombre ? raw : null;
  } catch {
    return null;
  }
}

function guardarClienteStorage(cliente) {
  if (cliente) localStorage.setItem(CLIENTE_SESION_KEY, JSON.stringify(cliente));
  else localStorage.removeItem(CLIENTE_SESION_KEY);
}

let estadoApp = {
  vistaActual: 'auth',
  esAdmin: false,
  previewAdmin:
    localStorage.getItem(PREVIEW_KEY) === '1' || sessionStorage.getItem(PREVIEW_KEY) === '1',
  cliente: leerClienteStorage(),
  carrito: leerCarritoStorage(),
  marcas: [],
  productos: [],
  colorSeleccionadoPorProd: {},
  tandas: [],
  cuentasAbono: [],
  cuentaSeleccionadaId: null,
  config: {},
  galeriaActiva: { productoId: null, variantes: [], colorIdx: 0, fotos: [], indice: 0, titulo: '' },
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
  return Number(valor || 0).toLocaleString('es-MX', { style: 'currency', currency: 'MXN' });
}

function escaparHtml(texto = '') {
  return String(texto)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}

function parsearColoresVariantes(raw) {
  if (!raw) return [];
  let arr = raw;
  if (typeof raw === 'string') {
    const trimmed = raw.trim();
    if (!trimmed) return [];
    arr = JSON.parse(trimmed);
  }
  if (!Array.isArray(arr)) return [];
  return arr
    .filter((v) => v && v.nombre)
    .map((v) => ({
      nombre: String(v.nombre).trim(),
      hex: /^#[0-9a-fA-F]{3,8}$/.test(String(v.hex || '').trim())
        ? String(v.hex).trim()
        : '#6d28d9',
      imagen: v.imagen ? String(v.imagen).trim() : '',
      galeria: Array.isArray(v.galeria) ? v.galeria.filter(Boolean) : [],
    }));
}

function obtenerFotosBaseProducto(producto) {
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

function obtenerVariantesColor(producto) {
  const baseFotos = obtenerFotosBaseProducto(producto);
  const variantes = parsearColoresVariantes(producto.colores_variantes);
  if (!variantes.length) {
    return [{ nombre: 'Original', hex: '#6d28d9', fotos: baseFotos, esDefault: true }];
  }
  return variantes.map((v) => {
    const fotos = [...new Set([v.imagen, ...v.galeria].filter(Boolean))];
    return {
      nombre: v.nombre,
      hex: v.hex,
      fotos: fotos.length ? fotos : baseFotos,
      esDefault: false,
    };
  });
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
  el.bannerPreview.classList.toggle(
    'activo',
    nombre === 'tienda' && estadoApp.esAdmin && estadoApp.previewAdmin
  );
}

async function verificarEsAdmin(userId) {
  if (!userId) return false;
  const { data, error } = await supabase
    .from('admins')
    .select('user_id')
    .eq('user_id', userId)
    .maybeSingle();
  if (error) return false;
  return Boolean(data);
}

function extraerRutaStorage(urlPublica, bucket = BUCKET_IMAGENES) {
  if (!urlPublica) return null;
  const marcador = `/object/public/${bucket}/`;
  const idx = urlPublica.indexOf(marcador);
  if (idx === -1) return null;
  return decodeURIComponent(urlPublica.slice(idx + marcador.length).split('?')[0]);
}

async function borrarArchivoStorageSiAplica(urlAnterior) {
  const ruta = extraerRutaStorage(urlAnterior);
  if (!ruta) return;
  const { error } = await supabase.storage.from(BUCKET_IMAGENES).remove([ruta]);
  if (error) console.warn('Storage remove:', error.message);
}

async function subirArchivo(archivo, carpeta) {
  if (archivo.size > 6 * 1024 * 1024) throw new Error('Cada imagen debe pesar máximo 6 MB.');
  const ext = (archivo.name.split('.').pop() || 'png').toLowerCase();
  const ruta = `${carpeta}/${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ext}`;
  const { error: uploadError } = await supabase.storage
    .from(BUCKET_IMAGENES)
    .upload(ruta, archivo, { cacheControl: '3600', upsert: false });
  if (uploadError) throw uploadError;
  return supabase.storage.from(BUCKET_IMAGENES).getPublicUrl(ruta).data.publicUrl;
}

async function subirImagenSiAplica(archivo, urlFallback, carpeta) {
  if (archivo && archivo.size > 0) return subirArchivo(archivo, carpeta);
  return (urlFallback || '').trim() || null;
}

async function subirMultiplesImagenes(archivos, textoUrls, carpeta) {
  const urls = (textoUrls || '')
    .split(/[,|]/)
    .map((u) => u.trim())
    .filter(Boolean);
  for (const archivo of Array.from(archivos || [])) {
    if (!archivo || archivo.size === 0) continue;
    urls.push(await subirArchivo(archivo, carpeta));
  }
  return [...new Set(urls)];
}

async function cargarConfigTienda() {
  const { data, error } = await supabase.from('config_tienda').select('clave,valor');
  if (error) return;
  const mapa = Object.fromEntries((data || []).map((row) => [row.clave, row.valor]));
  estadoApp.config = mapa;
  if (mapa.titulo) {
    el.tituloTienda.textContent = mapa.titulo;
    document.title = mapa.titulo;
    if (el.cmsTitulo) el.cmsTitulo.value = mapa.titulo;
  }
  if (mapa.aviso) {
    el.avisoTienda.textContent = mapa.aviso;
    if (el.cmsAviso) el.cmsAviso.value = mapa.aviso;
  }
  if (el.cmsWhatsapp) el.cmsWhatsapp.value = mapa.whatsapp || '';
  if (el.fondoAuthUrl) el.fondoAuthUrl.value = mapa.fondo_auth_url || '';
  if (el.fondoTiendaUrl) el.fondoTiendaUrl.value = mapa.fondo_tienda_url || '';
  if (el.fondoAdminUrl) el.fondoAdminUrl.value = mapa.fondo_admin_url || '';
  if (el.veloOpacidad) el.veloOpacidad.value = mapa.velo_opacidad || '0.84';
  if (el.radioTarjetas) el.radioTarjetas.value = mapa.radio_tarjetas || '16';
  aplicarEsteticaEnDom(mapa);
}

async function cargarCatalogo() {
  const [{ data: marcas }, { data: productos }] = await Promise.all([
    supabase.from('marcas').select('*').order('nombre'),
    supabase.from('productos').select('*').order('id', { ascending: false }),
  ]);
  estadoApp.marcas = marcas || [];
  estadoApp.productos = productos || [];

  const marcaActualFiltro = el.filtroMarca.value;
  el.filtroMarca.innerHTML = '<option value="">Todas las marcas</option>';
  for (const m of estadoApp.marcas) {
    el.filtroMarca.add(new Option(m.nombre, m.id));
  }
  el.filtroMarca.value = marcaActualFiltro;

  const marcaActualForm = el.productoMarca.value;
  el.productoMarca.innerHTML = '';
  for (const m of estadoApp.marcas) {
    el.productoMarca.add(new Option(m.nombre, m.id));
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
      const variantes = obtenerVariantesColor(p);
      const idx = Math.min(estadoApp.colorSeleccionadoPorProd[p.id] || 0, variantes.length - 1);
      const varActiva = variantes[idx];
      const principal = varActiva.fotos[0];
      const marca = mapaMarcas[p.marca_id] || 'Catálogo';
      const stock = Number(p.existencias ?? 0);
      const swatchesHtml = !varActiva.esDefault
        ? `<div class="swatches">${variantes
            .map(
              (v, i) =>
                `<button type="button" class="swatch-btn ${i === idx ? 'activa' : ''}" data-color-idx="${i}" title="${escaparHtml(v.nombre)}" style="background:${escaparHtml(v.hex)};"></button>`
            )
            .join('')} <small class="subtitulo" style="margin:0;">${escaparHtml(varActiva.nombre)}</small></div>`
        : '';

      return `
        <article class="card-producto" data-producto-id="${p.id}">
          <img src="${escaparHtml(principal)}" alt="${escaparHtml(p.nombre || 'Producto')}" loading="lazy" />
          <div class="acciones" style="gap:6px;">
            <span class="badge-morado">${escaparHtml(marca)}</span>
            ${varActiva.fotos.length > 1 ? `<span class="badge-morado">${varActiva.fotos.length} fotos</span>` : ''}
          </div>
          <strong>${escaparHtml(p.nombre || 'Producto')}</strong>
          ${swatchesHtml}
          <span>${formatoMoneda(p.precio)}</span>
          <small class="subtitulo" style="margin:0;">Existencias: ${stock}</small>
          <div class="acciones" style="gap:6px;">
            <button type="button" class="btn-secundario btn-ver-galeria" style="flex:1;">Galería</button>
            <button type="button" class="btn-primario btn-agregar-carrito" style="flex:1;" ${stock <= 0 ? 'disabled' : ''}>
              ${stock <= 0 ? 'Agotado' : 'Agregar'}
            </button>
          </div>
        </article>
      `;
    })
    .join('');
}

function guardarCarrito() {
  localStorage.setItem(CARRITO_KEY, JSON.stringify(estadoApp.carrito));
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
        <thead><tr><th>Producto</th><th>Color</th><th>Precio</th><th>Cant.</th><th>Subtotal</th><th>Quitar</th></tr></thead>
        <tbody>
          ${estadoApp.carrito
            .map(
              (item) => `
              <tr>
                <td>${escaparHtml(item.nombre)}</td>
                <td>${escaparHtml(item.color || 'Original')}</td>
                <td>${formatoMoneda(item.precio)}</td>
                <td>${item.cantidad}</td>
                <td>${formatoMoneda(Number(item.precio) * item.cantidad)}</td>
                <td><button type="button" class="btn-peligro btn-quitar-carrito" data-id="${item.id}" data-color="${escaparHtml(item.color || 'Original')}">X</button></td>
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
  estadoApp.carrito = estadoApp.carrito.filter(
    (i) => !(String(i.id) === String(btn.dataset.id) && (i.color || 'Original') === btn.dataset.color)
  );
  guardarCarrito();
});

el.btnEnviarWhatsapp.addEventListener('click', () => {
  if (!estadoApp.carrito.length) return alert('Agrega al menos un producto al pedido.');
  const telefono = (estadoApp.config.whatsapp || '').replace(/\D/g, '');
  const cliente = estadoApp.cliente?.nombre || 'Cliente';
  const codigo = estadoApp.cliente?.codigo || 'Sin código';
  const lineas = estadoApp.carrito.map(
    (i) =>
      `- ${i.cantidad}x ${i.nombre} [Color: ${i.color || 'Original'}] (${formatoMoneda(Number(i.precio) * i.cantidad)})`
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
  window.open(
    telefono
      ? `https://wa.me/${telefono}?text=${encodeURIComponent(mensaje)}`
      : `https://wa.me/?text=${encodeURIComponent(mensaje)}`,
    '_blank',
    'noopener,noreferrer'
  );
});

async function cargarCuentaCliente(codigo) {
  const limpio = (codigo || '').trim().toUpperCase();
  if (!limpio) {
    el.resumenCuentaCliente.textContent =
      'Ingresa tu código de cliente al entrar para consultar tu saldo.';
    el.tbodyHistorialCliente.innerHTML =
      '<tr><td colspan="5">Sin movimientos para mostrar.</td></tr>';
    return;
  }
  const { data: cuenta } = await supabase
    .from('cuentas_abono')
    .select('*')
    .eq('codigo', limpio)
    .maybeSingle();
  if (!cuenta) {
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
        (m) =>
          `<tr><td>${new Date(m.creado_en).toLocaleString('es-MX')}</td><td><span class="badge-morado">${escaparHtml(m.tipo)}</span></td><td>${formatoMoneda(m.monto)}</td><td>${escaparHtml(m.metodo || '-')}</td><td>${escaparHtml(m.nota || '-')}</td></tr>`
      )
      .join('') || '<tr><td colspan="5">Sin movimientos registrados aún.</td></tr>';
}

function renderInventarioPorMarca() {
  if (!el.inventarioPorMarca) return;
  const filtro = (el.buscarAdminProducto?.value || '').trim().toLowerCase();
  const porMarca = new Map();
  for (const m of estadoApp.marcas) porMarca.set(String(m.id), { marca: m, items: [] });
  for (const p of estadoApp.productos) {
    const key = String(p.marca_id ?? 'sin-marca');
    if (!porMarca.has(key)) {
      porMarca.set(key, { marca: { id: key, nombre: 'Sin marca' }, items: [] });
    }
    const nombreMarca = porMarca.get(key).marca.nombre || '';
    if (
      !filtro ||
      (p.nombre || '').toLowerCase().includes(filtro) ||
      nombreMarca.toLowerCase().includes(filtro)
    ) {
      porMarca.get(key).items.push(p);
    }
  }
  const bloques = [...porMarca.values()].filter((g) => g.items.length > 0 || !filtro);
  if (!bloques.length) {
    el.inventarioPorMarca.innerHTML = '<p class="subtitulo">No hay productos que coincidan.</p>';
    return;
  }

  el.inventarioPorMarca.innerHTML = bloques
    .map(({ marca, items }) => {
      const stockTotal = items.reduce((acc, p) => acc + Number(p.existencias || 0), 0);
      const puedeEditarMarca = marca.id !== 'sin-marca' && marca.id !== undefined;
      const logoThumb = marca.logo_url
        ? `<img src="${escaparHtml(marca.logo_url)}" alt="${escaparHtml(marca.nombre)}" style="width:28px;height:28px;object-fit:cover;border-radius:6px;border:1px solid var(--borde);" />`
        : '';
      const filas = items
        .map((p) => {
          const margen = Number(p.precio || 0) - Number(p.costo || 0);
          const colores = parsearColoresVariantes(p.colores_variantes).length;
          return `
            <tr>
              <td><strong>${escaparHtml(p.nombre || 'Producto')}</strong> ${colores ? `<span class="badge-morado">${colores} color(es)</span>` : ''}</td>
              <td>${formatoMoneda(p.costo)}</td>
              <td>${formatoMoneda(p.precio)}</td>
              <td>${formatoMoneda(margen)}</td>
              <td>${p.existencias ?? 0}</td>
              <td class="acciones" style="gap:6px;">
                <button type="button" class="btn-secundario btn-editar-producto" data-id="${p.id}">Editar</button>
                <button type="button" class="btn-peligro btn-borrar-producto" data-id="${p.id}">Borrar</button>
              </td>
            </tr>
          `;
        })
        .join('');

      return `
        <details class="grupo-marca" open>
          <summary>
            ${logoThumb}
            <span>${escaparHtml(marca.nombre)}</span>
            <span class="badge-morado">${items.length} producto(s)</span>
            <span class="badge-morado">Stock: ${stockTotal}</span>
            ${
              puedeEditarMarca
                ? `<span class="acciones" style="margin-left:auto;gap:6px;">
                    <button type="button" class="btn-secundario btn-editar-marca" data-marca-id="${marca.id}" style="padding:5px 10px;font-size:0.8rem;">Editar / Logo</button>
                    <button type="button" class="btn-peligro btn-borrar-marca" data-marca-id="${marca.id}" style="padding:5px 10px;font-size:0.8rem;">Borrar marca</button>
                  </span>`
                : ''
            }
          </summary>
          <div class="tabla-wrap">
            <table>
              <thead><tr><th>Producto</th><th>Costo</th><th>Precio</th><th>Margen</th><th>Stock</th><th>Acciones</th></tr></thead>
              <tbody>${filas || '<tr><td colspan="6">Sin productos en esta marca.</td></tr>'}</tbody>
            </table>
          </div>
        </details>
      `;
    })
    .join('');
}

async function eliminarMarcaSegura(marcaId) {
  const marca = estadoApp.marcas.find((m) => String(m.id) === String(marcaId));
  if (!marca) return;
  const productosDeMarca = estadoApp.productos.filter(
    (p) => String(p.marca_id) === String(marcaId)
  );

  if (productosDeMarca.length > 0) {
    const otrasMarcas = estadoApp.marcas.filter((m) => String(m.id) !== String(marcaId));
    if (!otrasMarcas.length) {
      setEstado(
        el.catalogoEstado,
        `No puedes borrar "${marca.nombre}": tiene ${productosDeMarca.length} producto(s) y no hay otra marca destino.`,
        'err'
      );
      return;
    }
    const opciones = otrasMarcas.map((m, i) => `${i + 1}) ${m.nombre}`).join('\n');
    const resp = prompt(
      `"${marca.nombre}" tiene ${productosDeMarca.length} producto(s).\nEscribe el número de la marca a donde moverlos:\n${opciones}`
    );
    const idx = Number(resp) - 1;
    if (!resp || Number.isNaN(idx) || !otrasMarcas[idx]) return;
    const { error: errMover } = await supabase
      .from('productos')
      .update({ marca_id: otrasMarcas[idx].id })
      .eq('marca_id', marcaId);
    if (errMover) return setEstado(el.catalogoEstado, errMover.message, 'err');
  }

  if (!confirm(`¿Eliminar permanentemente la marca "${marca.nombre}"?`)) return;
  const { error } = await supabase.from('marcas').delete().eq('id', marcaId);
  if (error) return setEstado(el.catalogoEstado, error.message, 'err');
  await borrarArchivoStorageSiAplica(marca.logo_url);
  setEstado(el.catalogoEstado, `Marca "${marca.nombre}" eliminada.`, 'ok');
  await cargarCatalogo();
}

el.inventarioPorMarca.addEventListener('click', async (e) => {
  const btnBorrarMarca = e.target.closest('.btn-borrar-marca');
  if (btnBorrarMarca) {
    e.preventDefault();
    await eliminarMarcaSegura(btnBorrarMarca.dataset.marcaId);
    return;
  }

  const btnMarca = e.target.closest('.btn-editar-marca');
  if (btnMarca && el.modalEditarMarca) {
    e.preventDefault();
    const marca = estadoApp.marcas.find(
      (m) => String(m.id) === String(btnMarca.dataset.marcaId)
    );
    if (!marca) return;
    el.editMarcaId.value = marca.id;
    el.editMarcaNombre.value = marca.nombre || '';
    el.editMarcaCategoria.value = marca.categoria_principal || '';
    el.editMarcaLogoUrl.value = marca.logo_url || '';
    if (el.editMarcaLogoArchivo) el.editMarcaLogoArchivo.value = '';
    if (el.editMarcaQuitarLogo) el.editMarcaQuitarLogo.checked = false;
    if (el.editMarcaPreview) {
      if (marca.logo_url) {
        el.editMarcaPreview.src = marca.logo_url;
        el.editMarcaPreview.style.display = 'block';
      } else {
        el.editMarcaPreview.style.display = 'none';
      }
    }
    setEstado(el.editarMarcaEstado, '');
    el.modalEditarMarca.classList.add('abierto');
    return;
  }

  const btnEditar = e.target.closest('.btn-editar-producto');
  if (btnEditar) {
    const prod = estadoApp.productos.find((p) => String(p.id) === String(btnEditar.dataset.id));
    if (!prod) return;
    el.editProductoId.value = prod.id;
    el.editProductoNombre.value = prod.nombre || '';
    el.editProductoPrecio.value = prod.precio ?? 0;
    el.editProductoCosto.value = prod.costo ?? 0;
    el.editProductoStock.value = prod.existencias ?? 0;
    if (el.editProductoColoresJson) {
      const colores = parsearColoresVariantes(prod.colores_variantes);
      el.editProductoColoresJson.value = colores.length ? JSON.stringify(colores) : '';
    }
    setEstado(el.editarProductoEstado, '');
    el.modalEditarProducto.classList.add('abierto');
    return;
  }

  const btnBorrar = e.target.closest('.btn-borrar-producto');
  if (btnBorrar) {
    if (!confirm('¿Eliminar este producto del catálogo?')) return;
    const { error } = await supabase.from('productos').delete().eq('id', btnBorrar.dataset.id);
    if (error) return setEstado(el.catalogoEstado, error.message, 'err');
    setEstado(el.catalogoEstado, 'Producto eliminado.', 'ok');
    await cargarCatalogo();
  }
});

el.btnCancelarEditarMarca?.addEventListener('click', () =>
  el.modalEditarMarca.classList.remove('abierto')
);

el.formEditarMarca?.addEventListener('submit', async (e) => {
  e.preventDefault();
  setEstado(el.editarMarcaEstado, 'Guardando marca...');
  try {
    const id = el.editMarcaId.value;
    const anterior = estadoApp.marcas.find((m) => String(m.id) === String(id));
    const nombre = el.editMarcaNombre.value.trim();
    const categoria = el.editMarcaCategoria.value.trim() || 'General';
    const logoUrl = el.editMarcaQuitarLogo?.checked
      ? null
      : await subirImagenSiAplica(
          el.editMarcaLogoArchivo?.files?.[0],
          el.editMarcaLogoUrl.value,
          'marcas'
        );

    const { error } = await supabase
      .from('marcas')
      .update({
        nombre,
        slug: slugify(nombre),
        categoria_principal: categoria,
        logo_url: logoUrl,
      })
      .eq('id', id);
    if (error) throw error;
    if (anterior?.logo_url && anterior.logo_url !== logoUrl) {
      await borrarArchivoStorageSiAplica(anterior.logo_url);
    }
    el.modalEditarMarca.classList.remove('abierto');
    setEstado(el.catalogoEstado, 'Marca actualizada.', 'ok');
    await cargarCatalogo();
  } catch (err) {
    setEstado(el.editarMarcaEstado, err.message || 'Error al actualizar marca', 'err');
  }
});

el.btnCancelarEditarProducto.addEventListener('click', () =>
  el.modalEditarProducto.classList.remove('abierto')
);

el.formEditarProducto.addEventListener('submit', async (e) => {
  e.preventDefault();
  setEstado(el.editarProductoEstado, 'Guardando cambios...');
  try {
    const coloresVariantes = el.editProductoColoresJson
      ? parsearColoresVariantes(el.editProductoColoresJson.value)
      : [];
    const { error } = await supabase
      .from('productos')
      .update({
        nombre: el.editProductoNombre.value.trim(),
        precio: Number(el.editProductoPrecio.value || 0),
        costo: Number(el.editProductoCosto.value || 0),
        existencias: Number(el.editProductoStock.value || 0),
        colores_variantes: coloresVariantes,
      })
      .eq('id', el.editProductoId.value);
    if (error) throw error;
    el.modalEditarProducto.classList.remove('abierto');
    setEstado(el.catalogoEstado, 'Producto actualizado.', 'ok');
    await cargarCatalogo();
  } catch (err) {
    setEstado(el.editarProductoEstado, err.message || 'JSON de colores inválido', 'err');
  }
});

function abrirGaleriaProducto(productoId, colorIdx = null) {
  const prod = estadoApp.productos.find((p) => String(p.id) === String(productoId));
  if (!prod) return;
  const variantes = obtenerVariantesColor(prod);
  const idx = colorIdx !== null ? colorIdx : estadoApp.colorSeleccionadoPorProd[prod.id] || 0;
  const varActiva = variantes[Math.min(idx, variantes.length - 1)];
  estadoApp.galeriaActiva = {
    productoId: prod.id,
    variantes,
    colorIdx: Math.min(idx, variantes.length - 1),
    fotos: varActiva.fotos,
    indice: 0,
    titulo: prod.nombre || 'Producto',
  };
  renderVisorGaleria();
  el.modalGaleria.classList.add('abierto');
}

function renderVisorGaleria() {
  const { variantes, colorIdx, fotos, indice, titulo } = estadoApp.galeriaActiva;
  if (!fotos.length) return;
  const idx = ((indice % fotos.length) + fotos.length) % fotos.length;
  estadoApp.galeriaActiva.indice = idx;

  el.galeriaTitulo.textContent = titulo;
  if (el.galeriaColores) {
    el.galeriaColores.innerHTML = variantes.some((v) => !v.esDefault)
      ? variantes
          .map(
            (v, i) =>
              `<button type="button" class="swatch-btn ${i === colorIdx ? 'activa' : ''}" data-modal-color="${i}" title="${escaparHtml(v.nombre)}" style="background:${escaparHtml(v.hex)};"></button>`
          )
          .join('') +
        `<span class="badge-morado">${escaparHtml(variantes[colorIdx]?.nombre || '')}</span>`
      : '';
  }

  el.galeriaPrincipal.src = fotos[idx];
  el.galeriaContador.textContent = `${idx + 1} / ${fotos.length}`;
  el.galeriaThumbs.innerHTML = fotos
    .map(
      (url, i) =>
        `<img src="${escaparHtml(url)}" alt="Miniatura ${i + 1}" class="${i === idx ? 'activa' : ''}" data-indice="${i}" />`
    )
    .join('');
}

el.galeriaColores?.addEventListener('click', (e) => {
  const btn = e.target.closest('[data-modal-color]');
  if (!btn) return;
  const cIdx = Number(btn.dataset.modalColor);
  const v = estadoApp.galeriaActiva.variantes[cIdx];
  if (!v) return;
  estadoApp.colorSeleccionadoPorProd[estadoApp.galeriaActiva.productoId] = cIdx;
  estadoApp.galeriaActiva.colorIdx = cIdx;
  estadoApp.galeriaActiva.fotos = v.fotos;
  estadoApp.galeriaActiva.indice = 0;
  renderVisorGaleria();
  renderCatalogoCliente();
});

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
el.btnCerrarGaleria.addEventListener('click', () => el.modalGaleria.classList.remove('abierto'));
el.modalGaleria.addEventListener('click', (e) => {
  if (e.target === el.modalGaleria) el.modalGaleria.classList.remove('abierto');
});

el.catalogoGrid.addEventListener('click', (e) => {
  const card = e.target.closest('.card-producto');
  if (!card) return;
  const prodId = card.dataset.productoId;

  const swatch = e.target.closest('[data-color-idx]');
  if (swatch) {
    estadoApp.colorSeleccionadoPorProd[prodId] = Number(swatch.dataset.colorIdx);
    renderCatalogoCliente();
    return;
  }

  const btnCarrito = e.target.closest('.btn-agregar-carrito');
  if (btnCarrito) {
    const prod = estadoApp.productos.find((p) => String(p.id) === String(prodId));
    if (!prod) return;
    const variantes = obtenerVariantesColor(prod);
    const varActiva =
      variantes[Math.min(estadoApp.colorSeleccionadoPorProd[prod.id] || 0, variantes.length - 1)];
    const colorNombre = varActiva?.nombre || 'Original';
    const existente = estadoApp.carrito.find(
      (i) => String(i.id) === String(prod.id) && (i.color || 'Original') === colorNombre
    );
    if (existente) existente.cantidad += 1;
    else
      estadoApp.carrito.push({
        id: prod.id,
        nombre: prod.nombre || 'Producto',
        color: colorNombre,
        precio: Number(prod.precio || 0),
        cantidad: 1,
      });
    guardarCarrito();
    return;
  }

  if (e.target.closest('.btn-ver-galeria, img')) abrirGaleriaProducto(prodId);
});

async function cargarGanancias() {
  const { data, error } = await supabase.rpc('reporte_ganancias_por_marca');
  if (error) {
    el.tbodyGanancias.innerHTML = `<tr><td colspan="6">Error: ${escaparHtml(error.message)}</td></tr>`;
    return;
  }
  const filas = data || [];
  el.tbodyGanancias.innerHTML = filas.length
    ? filas
        .map(
          (r) =>
            `<tr><td>${escaparHtml(r.marca_nombre || '-')}</td><td>${escaparHtml(r.categoria_principal || 'General')}</td><td>${r.pedidos_count ?? 0}</td><td>${formatoMoneda(r.ingresos_brutos)}</td><td>${formatoMoneda(r.costo_estimado)}</td><td><strong>${formatoMoneda(r.ganancia_estimada)}</strong></td></tr>`
        )
        .join('')
    : '<tr><td colspan="6">Sin datos de ganancias todavía.</td></tr>';
}

async function cargarHistorialCuenta(cuentaId, nombreCliente = '') {
  if (!cuentaId) return;
  estadoApp.cuentaSeleccionadaId = cuentaId;
  if (el.tituloHistorialAbonos) {
    el.tituloHistorialAbonos.textContent = nombreCliente
      ? `Historial de movimientos · ${nombreCliente}`
      : 'Historial de movimientos';
  }
  const { data } = await supabase
    .from('abonos_historial')
    .select('*')
    .eq('cuenta_id', cuentaId)
    .order('creado_en', { ascending: false });
  el.tbodyHistorialAbonos.innerHTML =
    (data || [])
      .map(
        (m) =>
          `<tr><td>${new Date(m.creado_en).toLocaleString('es-MX')}</td><td><span class="badge-morado">${escaparHtml(m.tipo)}</span></td><td>${formatoMoneda(m.monto)}</td><td>${escaparHtml(m.metodo || '-')}</td><td>${escaparHtml(m.nota || '-')}</td></tr>`
      )
      .join('') || '<tr><td colspan="5">Sin movimientos registrados aún.</td></tr>';
}

async function cargarParticipantesTanda(tandaIdFiltro = '') {
  const mapaTandas = Object.fromEntries(
    (estadoApp.tandas || []).map((t) => [String(t.id), t.nombre])
  );
  let query = supabase.from('tanda_participantes').select('*').order('turno', { ascending: true });
  if (tandaIdFiltro) query = query.eq('tanda_id', tandaIdFiltro);
  const { data } = await query;
  const filas = data || [];
  const pagados = filas.filter((p) => p.estado_turno === 'Pagado').length;
  const entregados = filas.filter((p) => p.estado_turno === 'Entregado').length;
  el.resumenParticipantes.textContent = `${filas.length} inscritos · ${pagados} pagados · ${entregados} entregados`;
  el.tbodyParticipantesTanda.innerHTML = filas.length
    ? filas
        .map((p) => {
          const siguiente = p.estado_turno === 'Pagado' ? 'Entregado' : 'Pagado';
          return `<tr><td>${escaparHtml(mapaTandas[String(p.tanda_id)] || 'Tanda')}</td><td>#${p.turno}</td><td>${escaparHtml(p.codigo || '-')}</td><td><strong>${escaparHtml(p.nombre)}</strong></td><td><span class="badge-morado">${escaparHtml(p.estado_turno || 'Pendiente')}</span></td><td class="acciones" style="gap:6px;"><button type="button" class="btn-secundario btn-estado-turno" data-id="${p.id}" data-tanda-id="${p.tanda_id}" data-estado="${siguiente}">Marcar ${siguiente}</button><button type="button" class="btn-peligro btn-borrar-participante" data-id="${p.id}" data-tanda-id="${p.tanda_id}">Quitar</button></td></tr>`;
        })
        .join('')
    : '<tr><td colspan="6">No hay participantes registrados en esta tanda.</td></tr>';
}

async function cargarAbonosYTandas() {
  const [{ data: abonos }, { data: tandas }] = await Promise.all([
    supabase.from('cuentas_abono').select('*').order('creado_en', { ascending: false }),
    supabase.from('tandas').select('*').order('creado_en', { ascending: false }),
  ]);
  estadoApp.tandas = tandas || [];
  estadoApp.cuentasAbono = abonos || [];

  el.abonoTandaSelect.innerHTML = '<option value="">Sin tanda</option>';
  el.participanteTandaSelect.innerHTML = '';
  for (const t of estadoApp.tandas) {
    el.abonoTandaSelect.add(new Option(`${t.nombre} (${formatoMoneda(t.monto)})`, t.id));
    el.participanteTandaSelect.add(new Option(`${t.nombre} (${formatoMoneda(t.monto)})`, t.id));
  }
  const tandaActivaId = estadoApp.tandas[0]?.id || '';
  if (tandaActivaId) el.participanteTandaSelect.value = String(tandaActivaId);

  el.movCuentaSelect.innerHTML = '';
  for (const a of estadoApp.cuentasAbono) {
    const total = Number(a.total_cuenta ?? a.saldo ?? 0);
    const abonado = Number(a.abonado ?? 0);
    const resta = a.saldo !== undefined ? Number(a.saldo) : Math.max(total - abonado, 0);
    el.movCuentaSelect.add(
      new Option(`${a.nombre} (${a.codigo}) · Resta: ${formatoMoneda(resta)}`, a.id)
    );
  }

  el.tbodyTandas.innerHTML =
    estadoApp.tandas
      .map(
        (t) =>
          `<tr><td>${escaparHtml(t.nombre)}</td><td>${formatoMoneda(t.monto)}</td><td>${escaparHtml(t.frecuencia)}</td><td>${escaparHtml(t.estado)}</td><td><button type="button" class="btn-peligro btn-borrar-tanda" data-id="${t.id}">Borrar</button></td></tr>`
      )
      .join('') || '<tr><td colspan="5">Sin tandas registradas.</td></tr>';
  el.tbodyAbonos.innerHTML =
    estadoApp.cuentasAbono
      .map((a) => {
        const total = Number(a.total_cuenta ?? a.saldo ?? 0);
        const abonado = Number(a.abonado ?? 0);
        const resta = a.saldo !== undefined ? Number(a.saldo) : Math.max(total - abonado, 0);
        return `<tr><td>${escaparHtml(a.nombre)}</td><td>${escaparHtml(a.codigo)}</td><td>${formatoMoneda(total)}</td><td>${formatoMoneda(abonado)}</td><td><strong>${formatoMoneda(resta)}</strong></td><td>${escaparHtml(a.estado || 'Activa')}</td><td class="acciones" style="gap:6px;"><button type="button" class="btn-secundario btn-ver-historial" data-cuenta-id="${a.id}" data-nombre="${escaparHtml(a.nombre)}">Historial</button><button type="button" class="btn-peligro btn-borrar-cuenta" data-id="${a.id}">Borrar</button></td></tr>`;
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
  if (!btn || !confirm('¿Eliminar esta tanda?')) return;
  await supabase.from('tandas').delete().eq('id', btn.dataset.id);
  await cargarAbonosYTandas();
});
el.tbodyAbonos.addEventListener('click', async (e) => {
  const btnHist = e.target.closest('.btn-ver-historial');
  if (btnHist) return cargarHistorialCuenta(btnHist.dataset.cuentaId, btnHist.dataset.nombre);
  const btnBorrar = e.target.closest('.btn-borrar-cuenta');
  if (!btnBorrar || !confirm('¿Eliminar esta cuenta de abono y su historial?')) return;
  await supabase.from('cuentas_abono').delete().eq('id', btnBorrar.dataset.id);
  await cargarAbonosYTandas();
});

el.formTanda.addEventListener('submit', async (e) => {
  e.preventDefault();
  await supabase.from('tandas').insert({
    nombre: el.tandaNombre.value.trim(),
    monto: Number(el.tandaMonto.value || 0),
    frecuencia: el.tandaFrecuencia.value,
    estado: el.tandaEstado.value,
  });
  el.formTanda.reset();
  await cargarAbonosYTandas();
});
el.participanteTandaSelect.addEventListener('change', (e) =>
  cargarParticipantesTanda(e.target.value)
);
el.formParticipanteTanda.addEventListener('submit', async (e) => {
  e.preventDefault();
  await supabase.from('tanda_participantes').insert({
    tanda_id: el.participanteTandaSelect.value,
    codigo: el.participanteCodigo.value.trim().toUpperCase() || null,
    nombre: el.participanteNombre.value.trim(),
    turno: Number(el.participanteTurno.value || 1),
    estado_turno: el.participanteEstadoTurno.value,
  });
  el.participanteCodigo.value = '';
  el.participanteNombre.value = '';
  await cargarParticipantesTanda(el.participanteTandaSelect.value);
});
el.tbodyParticipantesTanda.addEventListener('click', async (e) => {
  const btnEstado = e.target.closest('.btn-estado-turno');
  if (btnEstado) {
    await supabase
      .from('tanda_participantes')
      .update({ estado_turno: btnEstado.dataset.estado })
      .eq('id', btnEstado.dataset.id);
    return cargarParticipantesTanda(btnEstado.dataset.tandaId);
  }
  const btnBorrar = e.target.closest('.btn-borrar-participante');
  if (btnBorrar) {
    await supabase.from('tanda_participantes').delete().eq('id', btnBorrar.dataset.id);
    return cargarParticipantesTanda(btnBorrar.dataset.tandaId);
  }
});
el.formCuentaAbono.addEventListener('submit', async (e) => {
  e.preventDefault();
  const { data } = await supabase
    .from('cuentas_abono')
    .insert({
      codigo: el.abonoCodigo.value.trim().toUpperCase(),
      nombre: el.abonoClienteNombre.value.trim(),
      tanda_id: el.abonoTandaSelect.value || null,
      total_cuenta: Number(el.abonoTotalCuenta.value || 0),
      abonado: 0,
    })
    .select()
    .single();
  estadoApp.cuentaSeleccionadaId = data?.id || null;
  el.formCuentaAbono.reset();
  await cargarAbonosYTandas();
});
el.formMovimientoAbono.addEventListener('submit', async (e) => {
  e.preventDefault();
  await supabase.from('abonos_historial').insert({
    cuenta_id: el.movCuentaSelect.value,
    tipo: el.movTipo.value,
    monto: Number(el.movMonto.value || 0),
    metodo: el.movMetodo.value.trim() || 'Efectivo',
    nota: el.movNota.value.trim() || null,
  });
  el.movMonto.value = '';
  el.movNota.value = '';
  estadoApp.cuentaSeleccionadaId = el.movCuentaSelect.value;
  await cargarAbonosYTandas();
});

document.querySelectorAll('.tab-btn').forEach((btn) => {
  btn.addEventListener('click', async () => {
    document.querySelectorAll('.tab-btn').forEach((b) => b.classList.remove('activa'));
    document.querySelectorAll('.panel-tab').forEach((p) => p.classList.remove('activa'));
    btn.classList.add('activa');
    document.getElementById(btn.dataset.tab)?.classList.add('activa');
    if (btn.dataset.tab === 'tabGanancias') await cargarGanancias();
    if (btn.dataset.tab === 'tabCatalogo') await cargarCatalogo();
    if (btn.dataset.tab === 'tabAbonos' || btn.dataset.tab === 'tabTandas')
      await cargarAbonosYTandas();
    if (btn.dataset.tab === 'tabCms' || btn.dataset.tab === 'tabEstetica')
      await cargarConfigTienda();
  });
});

el.formCliente.addEventListener('submit', async (e) => {
  e.preventDefault();
  const cliente = {
    nombre: el.nombreCliente.value.trim(),
    correo: el.correoCliente.value.trim(),
    codigo:
      el.codigoCliente.value.trim().toUpperCase() ||
      estadoApp.cliente?.codigo ||
      `DA-${Math.floor(1000 + Math.random() * 9000)}`,
  };
  estadoApp.cliente = cliente;
  guardarClienteStorage(cliente);
  el.etiquetaCliente.textContent = `${cliente.nombre} · ${cliente.codigo}`;
  estadoApp.previewAdmin = false;
  localStorage.removeItem(PREVIEW_KEY);
  sessionStorage.removeItem(PREVIEW_KEY);
  await Promise.all([cargarConfigTienda(), cargarCatalogo(), cargarCuentaCliente(cliente.codigo)]);
  mostrarVista('tienda');
});

el.btnSalirCliente.addEventListener('click', () => {
  estadoApp.cliente = null;
  guardarClienteStorage(null);
  estadoApp.previewAdmin = false;
  localStorage.removeItem(PREVIEW_KEY);
  sessionStorage.removeItem(PREVIEW_KEY);
  mostrarVista('auth');
});
el.btnAbrirAdmin.addEventListener('click', () => {
  setEstado(el.adminLoginEstado, '');
  el.modalAdmin.classList.add('abierto');
  el.adminEmail.focus();
});
el.btnCancelarAdmin.addEventListener('click', () => el.modalAdmin.classList.remove('abierto'));

el.formLoginAdmin.addEventListener('submit', async (e) => {
  e.preventDefault();
  setEstado(el.adminLoginEstado, 'Validando sesión...');
  const { data, error } = await supabase.auth.signInWithPassword({
    email: el.adminEmail.value.trim(),
    password: el.adminPassword.value,
  });
  if (error) return setEstado(el.adminLoginEstado, error.message, 'err');
  if (!(await verificarEsAdmin(data.user?.id)))
    return setEstado(el.adminLoginEstado, 'Tu cuenta no está registrada en public.admins.', 'err');
  estadoApp.esAdmin = true;
  estadoApp.previewAdmin = false;
  localStorage.removeItem(PREVIEW_KEY);
  sessionStorage.removeItem(PREVIEW_KEY);
  el.modalAdmin.classList.remove('abierto');
  await Promise.all([cargarConfigTienda(), cargarCatalogo(), cargarGanancias(), cargarAbonosYTandas()]);
  mostrarVista('admin');
});

el.btnVerTienda.addEventListener('click', async () => {
  estadoApp.previewAdmin = true;
  localStorage.setItem(PREVIEW_KEY, '1');
  sessionStorage.setItem(PREVIEW_KEY, '1');
  el.etiquetaCliente.textContent = 'Vista previa Dueña';
  await Promise.all([cargarConfigTienda(), cargarCatalogo(), cargarCuentaCliente('')]);
  mostrarVista('tienda');
});
el.btnVolverAdmin.addEventListener('click', async () => {
  estadoApp.previewAdmin = false;
  localStorage.removeItem(PREVIEW_KEY);
  sessionStorage.removeItem(PREVIEW_KEY);
  await Promise.all([cargarCatalogo(), cargarGanancias(), cargarAbonosYTandas()]);
  mostrarVista('admin');
});
el.btnCerrarSesionAdmin.addEventListener('click', async () => {
  await supabase.auth.signOut();
  estadoApp.esAdmin = false;
  estadoApp.previewAdmin = false;
  localStorage.removeItem(PREVIEW_KEY);
  sessionStorage.removeItem(PREVIEW_KEY);
  mostrarVista('auth');
});

el.formMarca.addEventListener('submit', async (e) => {
  e.preventDefault();
  const logoUrl = await subirImagenSiAplica(
    el.marcaLogoArchivo.files?.[0],
    el.marcaLogoUrl.value,
    'marcas'
  );
  const { error } = await supabase.from('marcas').insert({
    nombre: el.marcaNombre.value.trim(),
    slug: slugify(el.marcaNombre.value.trim()),
    categoria_principal: el.marcaCategoria.value.trim() || 'General',
    logo_url: logoUrl,
  });
  if (error) return setEstado(el.catalogoEstado, error.message, 'err');
  el.formMarca.reset();
  setEstado(el.catalogoEstado, 'Marca guardada.', 'ok');
  await cargarCatalogo();
});

el.formProducto.addEventListener('submit', async (e) => {
  e.preventDefault();
  try {
    const coloresVariantes = el.productoColoresJson
      ? parsearColoresVariantes(el.productoColoresJson.value)
      : [];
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
    const { error } = await supabase.from('productos').insert({
      marca_id: Number(el.productoMarca.value),
      nombre: el.productoNombre.value.trim(),
      precio: Number(el.productoPrecio.value),
      costo: Number(el.productoCosto.value),
      existencias: Number(el.productoStock.value),
      imagen_url: principal || galeriaFinal[0] || null,
      galeria_urls: galeriaFinal,
      colores_variantes: coloresVariantes,
    });
    if (error) throw error;
    el.formProducto.reset();
    setEstado(el.catalogoEstado, 'Producto guardado.', 'ok');
    await cargarCatalogo();
  } catch (err) {
    setEstado(el.catalogoEstado, err.message || 'Error al guardar producto', 'err');
  }
});

el.btnImportarCsv.addEventListener('click', async () => {
  const archivo = el.archivoCsv.files?.[0];
  if (!archivo) return setEstado(el.catalogoEstado, 'Selecciona un CSV.', 'err');
  const lineas = (await archivo.text())
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter(Boolean);
  if (lineas.length < 2) return setEstado(el.catalogoEstado, 'CSV vacío.', 'err');
  const sep = lineas[0].includes(';') && !lineas[0].includes(',') ? ';' : ',';
  const headers = lineas[0].split(sep).map((h) => h.trim());
  const mapaSlug = Object.fromEntries(
    estadoApp.marcas.map((m) => [slugify(m.slug || m.nombre), m.id])
  );
  const filas = lineas.slice(1).map((l) => {
    const cols = l.split(sep).map((c) => c.trim());
    const obj = Object.fromEntries(headers.map((h, i) => [h, cols[i] ?? '']));
    const galeria = (obj.galeria_urls || '')
      .split('|')
      .map((u) => u.trim())
      .filter(Boolean);
    return {
      marca_id: mapaSlug[slugify(obj.marca_slug)] || estadoApp.marcas[0]?.id || null,
      nombre: obj.nombre,
      categoria: obj.categoria || 'General',
      precio: Number(obj.precio || 0),
      costo: Number(obj.costo || 0),
      existencias: Number(obj.existencias || 0),
      imagen_url: obj.imagen_url || galeria[0] || null,
      galeria_urls: galeria,
      colores_variantes: [],
    };
  });
  const { error } = await supabase.from('productos').insert(filas);
  if (error) return setEstado(el.catalogoEstado, error.message, 'err');
  el.archivoCsv.value = '';
  setEstado(el.catalogoEstado, `Se importaron ${filas.length} productos.`, 'ok');
  await cargarCatalogo();
});

el.formCms.addEventListener('submit', async (e) => {
  e.preventDefault();
  await supabase.from('config_tienda').upsert(
    [
      { clave: 'titulo', valor: el.cmsTitulo.value.trim() || 'Distribuidora Anita' },
      { clave: 'aviso', valor: el.cmsAviso.value.trim() || 'Catálogo disponible' },
      { clave: 'whatsapp', valor: (el.cmsWhatsapp?.value || '').replace(/\D/g, '') },
    ],
    { onConflict: 'clave' }
  );
  await cargarConfigTienda();
  setEstado(el.cmsEstado, 'Configuración guardada.', 'ok');
});

el.formEstetica.addEventListener('submit', async (e) => {
  e.preventDefault();
  const [fondoAuth, fondoTienda, fondoAdmin] = await Promise.all([
    subirImagenSiAplica(el.fondoAuthArchivo.files?.[0], el.fondoAuthUrl.value, 'estetica'),
    subirImagenSiAplica(el.fondoTiendaArchivo.files?.[0], el.fondoTiendaUrl.value, 'estetica'),
    subirImagenSiAplica(el.fondoAdminArchivo.files?.[0], el.fondoAdminUrl.value, 'estetica'),
  ]);
  await supabase.from('config_tienda').upsert(
    [
      { clave: 'fondo_auth_url', valor: fondoAuth || '' },
      { clave: 'fondo_tienda_url', valor: fondoTienda || '' },
      { clave: 'fondo_admin_url', valor: fondoAdmin || '' },
      { clave: 'velo_opacidad', valor: String(el.veloOpacidad.value || '0.84') },
      { clave: 'radio_tarjetas', valor: String(el.radioTarjetas.value || '16') },
    ],
    { onConflict: 'clave' }
  );
  await cargarConfigTienda();
  setEstado(el.esteticaEstado, 'Estética guardada.', 'ok');
});

el.filtroMarca.addEventListener('change', renderCatalogoCliente);
el.buscarProducto.addEventListener('input', renderCatalogoCliente);
el.buscarAdminProducto.addEventListener('input', renderInventarioPorMarca);

supabase.auth.onAuthStateChange(async (event, session) => {
  if (event === 'SIGNED_OUT' || !session?.user?.id) {
    estadoApp.esAdmin = false;
    estadoApp.previewAdmin = false;
    if (!estadoApp.cliente) mostrarVista('auth');
    return;
  }
  estadoApp.esAdmin = await verificarEsAdmin(session.user.id);
  if (estadoApp.esAdmin && estadoApp.vistaActual === 'auth') {
    await Promise.all([cargarCatalogo(), cargarGanancias(), cargarAbonosYTandas()]);
    mostrarVista(estadoApp.previewAdmin ? 'tienda' : 'admin');
  }
});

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
      if (estadoApp.previewAdmin) el.etiquetaCliente.textContent = 'Vista previa Dueña';
      return;
    }
  }
  if (estadoApp.cliente?.nombre) {
    el.etiquetaCliente.textContent = `${estadoApp.cliente.nombre} · ${estadoApp.cliente.codigo}`;
    await Promise.all([cargarCatalogo(), cargarCuentaCliente(estadoApp.cliente.codigo || '')]);
    mostrarVista('tienda');
    return;
  }
  mostrarVista('auth');
}

iniciar();
