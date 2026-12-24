



Raul Aguirre


main

Exportar

(() => {
  "use strict";

  const STORAGE_KEY = "anita_store_state_v1";
  const CACHE_ESTETICA_KEY = "anita_estetica_cache_v1";

  const defaultState = {
    sesion: { activa: false, rol: "invitado", email: "" },
    cms: {
      nombre: "Distribuidora Anita",
      mensaje: "Catálogo y apartados por tanda",
      whatsapp: "",
      logoUrl: "",
      amigas: [
        {
          nombre: "Molly Cat Studio",
          url: "https://example.com",
          descripcion: "Tienda y catálogo con estética rotativa.",
          activa: true
        }
      ]
    },
    estetica: {
      colorPrimario: "#6d28d9",
      radioTarjeta: 14,
      velo: 0.72,
      fondos: {
        auth: [],
        tienda: [],
        admin: []
      },
      indiceRotacion: { auth: 0, tienda: 0, admin: 0 }
    },
    marcas: ["General", "Avon", "Jafra", "Fuller"],
    productos: [
      {
        id: "p-1",
        nombre: "Set Cuidado Facial",
        marca: "Avon",
        precio: 349,
        stock: 6,
        descripcion: "Rutina de limpieza e hidratación diaria.",
        imagen: "",
        galeria: []
      }
    ],
    carrito: [],
    cuentasAbono: [
      {
        codigo: "ANITA-104",
        cliente: "María López",
        total: 1200,
        pagos: [{ fecha: "2026-12-01", monto: 400 }]
      }
    ]
  };

  function esUrlSegura(url) {
    if (!url || typeof url !== "string") return false;
    const limpia = url.trim();
    try {
      const parsed = new URL(limpia, window.location.origin);
      return parsed.protocol === "https:" || parsed.protocol === "http:";
    } catch {
      return false;
    }
  }

  function formatoMoneda(valor) {
    return new Intl.NumberFormat("es-MX", {
      style: "currency",
      currency: "MXN"
    }).format(Number(valor) || 0);
  }

  function toast(msg) {
    const wrap = document.getElementById("toastWrap");
    if (!wrap) return;
    const el = document.createElement("div");
    el.className = "toast";
    el.textContent = msg;
    wrap.appendChild(el);
    setTimeout(() => el.remove(), 3000);
  }

  function clonarDefault() {
    if (typeof structuredClone === "function") {
      return structuredClone(defaultState);
    }
    return JSON.parse(JSON.stringify(defaultState));
  }

  function cargarEstado() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return clonarDefault();
      const parsed = JSON.parse(raw);
      const base = clonarDefault();
      return {
        ...base,
        ...parsed,
        cms: { ...base.cms, ...(parsed.cms || {}) },
        estetica: {
          ...base.estetica,
          ...(parsed.estetica || {}),
          fondos: {
            ...base.estetica.fondos,
            ...((parsed.estetica && parsed.estetica.fondos) || {})
          },
          indiceRotacion: {
            ...base.estetica.indiceRotacion,
            ...((parsed.estetica && parsed.estetica.indiceRotacion) || {})
          }
        }
      };
    } catch {
      return clonarDefault();
    }
  }

  let state = cargarEstado();
  let cuentaSeleccionadaCodigo = state.cuentasAbono[0]?.codigo || null;
  let csvPendiente = [];
  let modalImgIdx = 0;

  // Hook opcional para conectar Supabase desde un módulo externo si lo deseas:
  // window.ANITA_ADAPTER = { async cargarRemoto() {}, async guardarRemoto(state) {} }
  const adapter = window.ANITA_ADAPTER || null;

  function guardarEstado() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      localStorage.setItem(CACHE_ESTETICA_KEY, JSON.stringify(state.estetica));
    } catch (e) {
      console.warn("No se pudo guardar en localStorage:", e);
    }
    if (adapter && typeof adapter.guardarRemoto === "function") {
      adapter.guardarRemoto(state).catch((err) => {
        console.warn("Error guardando remoto:", err);
      });
    }
  }

  function aplicarEstetica() {
    let est = state.estetica;
    try {
      const cached = localStorage.getItem(CACHE_ESTETICA_KEY);
      if ((!est.fondos?.tienda || !est.fondos.tienda.length) && cached) {
        const parsedCache = JSON.parse(cached);
        est = {
          ...est,
          ...parsedCache,
          fondos: { ...est.fondos, ...(parsedCache.fondos || {}) },
          indiceRotacion: { ...est.indiceRotacion, ...(parsedCache.indiceRotacion || {}) }
        };
      }
    } catch {}

    const root = document.documentElement;
    root.style.setProperty("--primario", est.colorPrimario || "#6d28d9");
    root.style.setProperty("--radio-tarjeta", `${Number(est.radioTarjeta) || 14}px`);
    root.style.setProperty("--velo-opacidad", String(est.velo ?? 0.72));

    ["auth", "tienda", "admin"].forEach((vista) => {
      const lista = (est.fondos?.[vista] || []).filter(esUrlSegura);
      if (lista.length) {
        const idx = (est.indiceRotacion?.[vista] || 0) % lista.length;
        const url = lista[idx];
        const img = new Image();
        img.src = url;
        root.style.setProperty(`--fondo-${vista}`, `url("${url}")`);
      } else {
        root.style.setProperty(`--fondo-${vista}`, "none");
      }
    });
  }

  function rotarFondoVista(vista) {
    const lista = (state.estetica.fondos?.[vista] || []).filter(esUrlSegura);
    if (lista.length > 1) {
      state.estetica.indiceRotacion[vista] =
        ((state.estetica.indiceRotacion[vista] || 0) + 1) % lista.length;
      guardarEstado();
      aplicarEstetica();
    }
  }

  function mostrarVista(idVista) {
    document.querySelectorAll(".vista").forEach((v) => v.classList.remove("activa"));
    const target = document.getElementById(idVista);
    if (target) target.classList.add("activa");

    if (idVista === "vistaAuth") rotarFondoVista("auth");
    if (idVista === "vistaTienda") rotarFondoVista("tienda");
    if (idVista === "vistaAdmin") rotarFondoVista("admin");
  }

  function renderCms() {
    const { nombre, mensaje, logoUrl, amigas } = state.cms;
    document.title = `${nombre} — Tienda y Administración`;
    ["authNombre", "tiendaNombre"].forEach((id) => {
      const el = document.getElementById(id);
      if (el) el.textContent = nombre;
    });
    const authSub = document.getElementById("authSubtitulo");
    const tiendaMsg = document.getElementById("tiendaMensaje");
    if (authSub) authSub.textContent = mensaje;
    if (tiendaMsg) tiendaMsg.textContent = mensaje;

    ["authLogo", "tiendaLogo", "adminLogo"].forEach((id) => {
      const img = document.getElementById(id);
      if (!img) return;
      if (esUrlSegura(logoUrl)) {
        img.src = logoUrl;
        img.style.display = "block";
      } else {
        img.style.display = "none";
      }
    });

    const activas = (amigas || []).filter((a) => a && a.activa !== false && esUrlSegura(a.url));
    const authLinks = document.getElementById("authAmigasLinks");
    const tiendaGrid = document.getElementById("tiendaAmigasGrid");
    if (authLinks) authLinks.innerHTML = "";
    if (tiendaGrid) tiendaGrid.innerHTML = "";

    if (tiendaGrid && !activas.length) {
      tiendaGrid.innerHTML = '<p class="muted">Sin páginas amigas configuradas.</p>';
    }

    activas.forEach((a) => {
      if (authLinks) {
        const link = document.createElement("a");
        link.className = "btn ghost";
        link.href = a.url;
        link.target = "_blank";
        link.rel = "noopener noreferrer";
        link.textContent = a.nombre;
        authLinks.appendChild(link);
      }

      if (tiendaGrid) {
        const card = document.createElement("div");
        card.className = "amiga-card";
        card.innerHTML = `
          <div>
            <strong>${a.nombre}</strong>
            <p class="muted" style="margin:4px 0 0;">${a.descripcion || ""}</p>
          </div>
          <a class="btn secundario" href="${a.url}" target="_blank" rel="noopener noreferrer">Visitar</a>
        `;
        tiendaGrid.appendChild(card);
      }
    });

    const cmsNombre = document.getElementById("cmsNombre");
    const cmsWhatsapp = document.getElementById("cmsWhatsapp");
    const cmsLogoUrl = document.getElementById("cmsLogoUrl");
    const cmsMensaje = document.getElementById("cmsMensaje");
    const cmsAmigasJson = document.getElementById("cmsAmigasJson");

    if (cmsNombre) cmsNombre.value = nombre;
    if (cmsWhatsapp) cmsWhatsapp.value = state.cms.whatsapp || "";
    if (cmsLogoUrl) cmsLogoUrl.value = logoUrl || "";
    if (cmsMensaje) cmsMensaje.value = mensaje || "";
    if (cmsAmigasJson) cmsAmigasJson.value = JSON.stringify(amigas || [], null, 2);
  }

  function renderSelectsMarca() {
    const selects = [
      document.getElementById("filtroMarca"),
      document.getElementById("prodMarca"),
      document.getElementById("editProdMarca")
    ].filter(Boolean);

    selects.forEach((sel, idx) => {
      const prev = sel.value;
      sel.innerHTML = idx === 0 ? '<option value="">Todas las marcas</option>' : "";
      state.marcas.forEach((m) => {
        const opt = document.createElement("option");
        opt.value = m;
        opt.textContent = m;
        sel.appendChild(opt);
      });
      if (state.marcas.includes(prev)) sel.value = prev;
    });

    const listaMarcas = document.getElementById("listaMarcasAdmin");
    if (listaMarcas) {
      listaMarcas.innerHTML = "";
      state.marcas.forEach((m) => {
        const span = document.createElement("span");
        span.className = "badge";
        span.textContent = m;
        listaMarcas.appendChild(span);
      });
    }
  }

  function renderCatalogo() {
    const grid = document.getElementById("gridCatalogo");
    if (!grid) return;

    const q = (document.getElementById("filtroBuscar")?.value || "").trim().toLowerCase();
    const marca = document.getElementById("filtroMarca")?.value || "";
    const stockFiltro = document.getElementById("filtroStock")?.value || "";

    const filtrados = state.productos.filter((p) => {
      if (marca && p.marca !== marca) return false;
      if (stockFiltro === "disponible" && p.stock <= 0) return false;
      if (stockFiltro === "bajo" && !(p.stock > 0 && p.stock <= 3)) return false;
      if (q) {
        const texto = `${p.nombre} ${p.marca} ${p.descripcion || ""}`.toLowerCase();
        if (!texto.includes(q)) return false;
      }
      return true;
    });

    grid.innerHTML = "";
    if (!filtrados.length) {
      grid.innerHTML = '<div class="card"><p class="muted" style="margin:0;">No hay productos que coincidan.</p></div>';
      return;
    }

    const fallbackSvg =
      "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='240'%3E%3Crect width='100%25' height='100%25' fill='%23ede9fe'/%3E%3Ctext x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle' fill='%236d28d9' font-family='sans-serif' font-size='18'%3ESin imagen%3C/text%3E%3C/svg%3E";

    filtrados.forEach((p) => {
      const card = document.createElement("article");
      card.className = "producto-card";
      const imgSrc = esUrlSegura(p.imagen) ? p.imagen : fallbackSvg;
      const stockBadge =
        p.stock <= 0
          ? '<span class="badge danger">Agotado</span>'
          : p.stock <= 3
          ? `<span class="badge warn">Quedan ${p.stock}</span>`
          : `<span class="badge ok">Stock: ${p.stock}</span>`;

      card.innerHTML = `
        <img class="producto-img" src="${imgSrc}" alt="${p.nombre}" />
        <div class="producto-body">
          <div class="fila-flex" style="justify-content:space-between;">
            <span class="badge">${p.marca}</span>
            ${stockBadge}
          </div>
          <strong>${p.nombre}</strong>
          <p class="muted" style="margin:0; flex:1;">${p.descripcion || ""}</p>
          <div class="producto-precio">${formatoMoneda(p.precio)}</div>
          <div class="fila-flex">
            <button type="button" class="btn-agregar" ${p.stock <= 0 ? "disabled" : ""} style="flex:1;">Agregar</button>
            <button type="button" class="secundario btn-galeria">Ver</button>
          </div>
        </div>
      `;

      card.querySelector(".producto-img")?.addEventListener("click", () => abrirModalGaleria(p));
      card.querySelector(".btn-galeria")?.addEventListener("click", () => abrirModalGaleria(p));
      card.querySelector(".btn-agregar")?.addEventListener("click", () => agregarAlCarrito(p.id));
      grid.appendChild(card);
    });
  }

  function renderAdminProductos() {
    const tbody = document.getElementById("tbodyProductosAdmin");
    if (!tbody) return;
    tbody.innerHTML = "";

    state.productos.forEach((p) => {
      const tr = document.createElement("tr");
      tr.innerHTML = `
        <td><strong>${p.nombre}</strong></td>
        <td>${p.marca}</td>
        <td>${formatoMoneda(p.precio)}</td>
        <td>${p.stock}</td>
        <td class="fila-flex">
          <button type="button" class="secundario btn-edit">Editar</button>
          <button type="button" class="peligro btn-del">Eliminar</button>
        </td>
      `;
      tr.querySelector(".btn-edit")?.addEventListener("click", () => abrirModalEditarProducto(p));
      tr.querySelector(".btn-del")?.addEventListener("click", () => {
        state.productos = state.productos.filter((item) => item.id !== p.id);
        guardarEstado();
        renderCatalogo();
        renderAdminProductos();
        toast("Producto eliminado");
      });
      tbody.appendChild(tr);
    });
  }

  function calcularRestante(cuenta) {
    const abonado = (cuenta.pagos || []).reduce((acc, pago) => acc + (Number(pago.monto) || 0), 0);
    return Math.max(0, (Number(cuenta.total) || 0) - abonado);
  }

  function renderAbonosAdmin() {
    const tbody = document.getElementById("tbodyCuentasAbono");
    if (!tbody) return;

    const totalCuentas = state.cuentasAbono.length;
    let pendientes = 0;
    let saldoTotal = 0;
    tbody.innerHTML = "";

    state.cuentasAbono.forEach((c) => {
      const rest = calcularRestante(c);
      if (rest > 0) pendientes++;
      saldoTotal += rest;

      const tr = document.createElement("tr");
      if (c.codigo === cuentaSeleccionadaCodigo) tr.classList.add("fila-activa");
      tr.innerHTML = `
        <td><strong>${c.codigo}</strong></td>
        <td>${c.cliente}</td>
        <td>${formatoMoneda(rest)}</td>
        <td>${rest <= 0 ? '<span class="badge ok">Liquidada</span>' : '<span class="badge warn">Pendiente</span>'}</td>
      `;
      tr.style.cursor = "pointer";
      tr.addEventListener("click", () => {
        cuentaSeleccionadaCodigo = c.codigo;
        renderAbonosAdmin();
      });
      tbody.appendChild(tr);
    });

    const kpiTotal = document.getElementById("kpiCuentasTotal");
    const kpiPend = document.getElementById("kpiCuentasPendientes");
    const kpiSaldo = document.getElementById("kpiSaldoTotal");
    if (kpiTotal) kpiTotal.textContent = String(totalCuentas);
    if (kpiPend) kpiPend.textContent = String(pendientes);
    if (kpiSaldo) kpiSaldo.textContent = formatoMoneda(saldoTotal);

    const seleccionada = state.cuentasAbono.find((c) => c.codigo === cuentaSeleccionadaCodigo);
    const det = document.getElementById("detalleCuentaSeleccionada");
    const formPago = document.getElementById("formRegistrarPago");
    const ulPagos = document.getElementById("listaPagosCuenta");
    if (ulPagos) ulPagos.innerHTML = "";

    if (!seleccionada) {
      if (det) det.textContent = "Selecciona una cuenta para ver o registrar pagos.";
      if (formPago) formPago.style.display = "none";
      return;
    }

    const rest = calcularRestante(seleccionada);
    if (det) {
      det.innerHTML = `<strong>${seleccionada.cliente}</strong> (${seleccionada.codigo}) — Total: ${formatoMoneda(seleccionada.total)} · Restante: <strong>${formatoMoneda(rest)}</strong>`;
    }
    if (formPago) formPago.style.display = "flex";

    (seleccionada.pagos || []).forEach((p) => {
      const li = document.createElement("li");
      li.textContent = `${p.fecha}: ${formatoMoneda(p.monto)}`;
      ulPagos?.appendChild(li);
    });
  }

  function renderFondosAdmin() {
    const vista = document.getElementById("estVistaFondo")?.value || "tienda";
    const wrap = document.getElementById("listaFondosVista");
    if (!wrap) return;
    wrap.innerHTML = "";

    const lista = state.estetica.fondos?.[vista] || [];
    if (!lista.length) {
      wrap.innerHTML = '<p class="muted">Sin fondos configurados para esta vista.</p>';
      return;
    }

    lista.forEach((url, idx) => {
      const item = document.createElement("div");
      item.className = "fondo-item";
      const activa = (state.estetica.indiceRotacion?.[vista] || 0) % lista.length === idx;
      item.innerHTML = `
        <div class="fila-flex">
          <img src="${url}" alt="Fondo" />
          <span class="muted" style="word-break:break-all;">${url}</span>
          ${activa ? '<span class="badge ok">Actual</span>' : ""}
        </div>
        <div class="fila-flex">
          <button type="button" class="secundario btn-prioridad">Primero</button>
          <button type="button" class="peligro btn-quitar">Quitar</button>
        </div>
      `;
      item.querySelector(".btn-prioridad")?.addEventListener("click", () => {
        state.estetica.indiceRotacion[vista] = idx;
        guardarEstado();
        aplicarEstetica();
        renderFondosAdmin();
      });
      item.querySelector(".btn-quitar")?.addEventListener("click", () => {
        state.estetica.fondos[vista].splice(idx, 1);
        state.estetica.indiceRotacion[vista] = 0;
        guardarEstado();
        aplicarEstetica();
        renderFondosAdmin();
      });
      wrap.appendChild(item);
    });
  }

  function renderCarritoBadge() {
    const el = document.getElementById("carritoCount");
    if (!el) return;
    const count = state.carrito.reduce((acc, item) => acc + item.cantidad, 0);
    el.textContent = String(count);
  }

  function agregarAlCarrito(prodId) {
    const prod = state.productos.find((p) => p.id === prodId);
    if (!prod || prod.stock <= 0) return;

    const existente = state.carrito.find((i) => i.id === prodId);
    const actualQty = existente ? existente.cantidad : 0;
    if (actualQty + 1 > prod.stock) {
      toast("No hay más stock disponible");
      return;
    }
    if (existente) existente.cantidad++;
    else state.carrito.push({ id: prod.id, cantidad: 1 });

    guardarEstado();
    renderCarritoBadge();
    toast(`Agregado: ${prod.nombre}`);
  }

  function abrirModalGaleria(prod) {
    modalImgIdx = 0;
    const imgs = [prod.imagen, ...(prod.galeria || [])].filter(esUrlSegura);
    const titulo = document.getElementById("modalProdTitulo");
    const desc = document.getElementById("modalProdDesc");
    const precio = document.getElementById("modalProdPrecio");
    if (titulo) titulo.textContent = prod.nombre;
    if (desc) desc.textContent = prod.descripcion || "";
    if (precio) precio.textContent = formatoMoneda(prod.precio);

    const renderImg = () => {
      const src = imgs[modalImgIdx] || "";
      const imgEl = document.getElementById("modalProdImg");
      if (imgEl) imgEl.src = src;

      const thumbs = document.getElementById("modalProdThumbs");
      if (!thumbs) return;
      thumbs.innerHTML = "";
      imgs.forEach((u, i) => {
        const t = document.createElement("img");
        t.src = u;
        if (i === modalImgIdx) t.classList.add("activa");
        t.addEventListener("click", () => {
          modalImgIdx = i;
          renderImg();
        });
        thumbs.appendChild(t);
      });
    };
    renderImg();

    const btnPrev = document.getElementById("btnImgPrev");
    const btnNext = document.getElementById("btnImgNext");
    const btnAdd = document.getElementById("btnAgregarDesdeModal");
    if (btnPrev) {
      btnPrev.onclick = () => {
        if (!imgs.length) return;
        modalImgIdx = (modalImgIdx - 1 + imgs.length) % imgs.length;
        renderImg();
      };
    }
    if (btnNext) {
      btnNext.onclick = () => {
        if (!imgs.length) return;
        modalImgIdx = (modalImgIdx + 1) % imgs.length;
        renderImg();
      };
    }
    if (btnAdd) btnAdd.onclick = () => agregarAlCarrito(prod.id);
    document.getElementById("modalProducto")?.classList.add("abierto");
  }

  function abrirModalEditarProducto(prod) {
    renderSelectsMarca();
    document.getElementById("editProdId").value = prod.id;
    document.getElementById("editProdNombre").value = prod.nombre;
    document.getElementById("editProdMarca").value = prod.marca;
    document.getElementById("editProdPrecio").value = prod.precio;
    document.getElementById("editProdStock").value = prod.stock;
    document.getElementById("editProdImagen").value = prod.imagen || "";
    document.getElementById("editProdGaleria").value = (prod.galeria || []).join(", ");
    document.getElementById("editProdDesc").value = prod.descripcion || "";
    document.getElementById("modalEditarProducto")?.classList.add("abierto");
  }

  function abrirModalCarrito() {
    const wrap = document.getElementById("listaCarrito");
    if (!wrap) return;
    wrap.innerHTML = "";
    let total = 0;

    if (!state.carrito.length) {
      wrap.innerHTML = '<p class="muted">Tu carrito está vacío.</p>';
    } else {
      state.carrito.forEach((item) => {
        const prod = state.productos.find((p) => p.id === item.id);
        if (!prod) return;
        const sub = prod.precio * item.cantidad;
        total += sub;
        const row = document.createElement("div");
        row.className = "fondo-item";
        row.innerHTML = `
          <div>
            <strong>${prod.nombre}</strong>
            <div class="muted">${item.cantidad} × ${formatoMoneda(prod.precio)}</div>
          </div>
          <strong>${formatoMoneda(sub)}</strong>
        `;
        wrap.appendChild(row);
      });
    }

    const totalEl = document.getElementById("carritoTotal");
    if (totalEl) totalEl.textContent = formatoMoneda(total);
    document.getElementById("modalCarrito")?.classList.add("abierto");
  }

  function bindEventos() {
    document.getElementById("formLogin")?.addEventListener("submit", (e) => {
      e.preventDefault();
      const email = (document.getElementById("loginEmail")?.value || "").trim().toLowerCase();
      const esAdmin = email.includes("admin") || email.includes("anita");
      state.sesion = { activa: true, rol: esAdmin ? "admin" : "cliente", email };
      guardarEstado();

      const btnAdmin = document.getElementById("btnIrAdmin");
      if (btnAdmin) btnAdmin.style.display = esAdmin ? "inline-flex" : "none";
      const adminInfo = document.getElementById("adminUsuarioInfo");
      if (adminInfo) adminInfo.textContent = `Sesión: ${email}`;

      if (esAdmin) {
        renderAdminProductos();
        renderAbonosAdmin();
        renderFondosAdmin();
        mostrarVista("vistaAdmin");
      } else {
        mostrarVista("vistaTienda");
      }
      toast("Sesión iniciada");
    });

    document.getElementById("btnEntrarDemo")?.addEventListener("click", () => {
      state.sesion = { activa: true, rol: "invitado", email: "" };
      const btnAdmin = document.getElementById("btnIrAdmin");
      if (btnAdmin) btnAdmin.style.display = "none";
      mostrarVista("vistaTienda");
    });

    document.getElementById("btnIrAdmin")?.addEventListener("click", () => {
      renderAdminProductos();
      renderAbonosAdmin();
      renderFondosAdmin();
      mostrarVista("vistaAdmin");
    });

    document.getElementById("btnVistaPreviaCliente")?.addEventListener("click", () => {
      const btnAdmin = document.getElementById("btnIrAdmin");
      if (btnAdmin) btnAdmin.style.display = "inline-flex";
      mostrarVista("vistaTienda");
    });

    document.getElementById("btnSalirTienda")?.addEventListener("click", () => mostrarVista("vistaAuth"));
    document.getElementById("btnSalirAdmin")?.addEventListener("click", () => {
      state.sesion = { activa: false, rol: "invitado", email: "" };
      guardarEstado();
      mostrarVista("vistaAuth");
    });

    document.querySelectorAll(".tab-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        document.querySelectorAll(".tab-btn").forEach((b) => b.classList.remove("activa"));
        document.querySelectorAll(".tab-panel").forEach((p) => p.classList.remove("activa"));
        btn.classList.add("activa");
        document.getElementById(btn.dataset.tab)?.classList.add("activa");
      });
    });

    ["filtroBuscar", "filtroMarca", "filtroStock"].forEach((id) => {
      const el = document.getElementById(id);
      el?.addEventListener("input", renderCatalogo);
      el?.addEventListener("change", renderCatalogo);
    });

    document.getElementById("btnConsultarAbono")?.addEventListener("click", () => {
      const codigo = (document.getElementById("inputCodigoAbono")?.value || "").trim().toUpperCase();
      const out = document.getElementById("resultadoAbonoCliente");
      if (!out) return;
      const cuenta = state.cuentasAbono.find((c) => c.codigo.toUpperCase() === codigo);
      if (!cuenta) {
        out.innerHTML = '<span class="badge danger">No se encontró la cuenta.</span>';
        return;
      }
      const rest = calcularRestante(cuenta);
      out.innerHTML = `
        <div class="fondo-item">
          <div>
            <strong>${cuenta.cliente}</strong> (${cuenta.codigo})<br/>
            <span class="muted">Total: ${formatoMoneda(cuenta.total)} · Pagos: ${(cuenta.pagos || []).length}</span>
          </div>
          <strong>Restante: ${formatoMoneda(rest)}</strong>
        </div>
      `;
    });

    document.getElementById("formMarca")?.addEventListener("submit", (e) => {
      e.preventDefault();
      const input = document.getElementById("nombreMarca");
      const nombre = (input?.value || "").trim();
      if (!nombre) return;
      if (!state.marcas.includes(nombre)) state.marcas.push(nombre);
      input.value = "";
      guardarEstado();
      renderSelectsMarca();
      toast("Marca agregada");
    });

    document.getElementById("formProducto")?.addEventListener("submit", (e) => {
      e.preventDefault();
      const imgUrl = (document.getElementById("prodImagen")?.value || "").trim();
      const nuevo = {
        id: `p-${Date.now()}`,
        nombre: (document.getElementById("prodNombre")?.value || "").trim(),
        marca: document.getElementById("prodMarca")?.value || "General",
        precio: Number(document.getElementById("prodPrecio")?.value) || 0,
        stock: Number(document.getElementById("prodStock")?.value) || 0,
        imagen: esUrlSegura(imgUrl) ? imgUrl : "",
        galeria: [],
        descripcion: (document.getElementById("prodDescripcion")?.value || "").trim()
      };
      state.productos.unshift(nuevo);
      e.target.reset();
      guardarEstado();
      renderCatalogo();
      renderAdminProductos();
      toast("Producto guardado");
    });

    document.getElementById("formEditarProducto")?.addEventListener("submit", (e) => {
      e.preventDefault();
      const id = document.getElementById("editProdId")?.value;
      const prod = state.productos.find((p) => p.id === id);
      if (!prod) return;

      const img = (document.getElementById("editProdImagen")?.value || "").trim();
      const galeria = (document.getElementById("editProdGaleria")?.value || "")
        .split(",")
        .map((s) => s.trim())
        .filter(esUrlSegura);

      prod.nombre = (document.getElementById("editProdNombre")?.value || "").trim();
      prod.marca = document.getElementById("editProdMarca")?.value || prod.marca;
      prod.precio = Number(document.getElementById("editProdPrecio")?.value) || 0;
      prod.stock = Number(document.getElementById("editProdStock")?.value) || 0;
      prod.imagen = esUrlSegura(img) ? img : "";
      prod.galeria = galeria;
      prod.descripcion = (document.getElementById("editProdDesc")?.value || "").trim();

      guardarEstado();
      renderCatalogo();
      renderAdminProductos();
      document.getElementById("modalEditarProducto")?.classList.remove("abierto");
      toast("Producto actualizado");
    });

    document.getElementById("inputCsvProductos")?.addEventListener("change", async (e) => {
      const file = e.target.files?.[0];
      csvPendiente = [];
      const btn = document.getElementById("btnImportarCsv");
      const info = document.getElementById("previewCsvInfo");
      if (!file) {
        if (btn) btn.disabled = true;
        if (info) info.textContent = "Sin archivo seleccionado.";
        return;
      }
      const texto = await file.text();
      const lineas = texto.split(/\r?\n/).map((l) => l.trim()).filter(Boolean);
      if (lineas.length <= 1) {
        if (btn) btn.disabled = true;
        if (info) info.textContent = "CSV vacío o sin filas de datos.";
        return;
      }
      let validas = 0;
      let invalidas = 0;
      for (let i = 1; i < lineas.length; i++) {
        const cols = lineas[i].split(",").map((c) => c.trim());
        const [nombre, marca, precio, stock, descripcion, imagen] = cols;
        if (!nombre || Number.isNaN(Number(precio))) {
          invalidas++;
          continue;
        }
        csvPendiente.push({
          id: `p-csv-${Date.now()}-${i}`,
          nombre,
          marca: marca || "General",
          precio: Number(precio) || 0,
          stock: Math.max(0, Number(stock) || 0),
          descripcion: descripcion || "",
          imagen: esUrlSegura(imagen) ? imagen : "",
          galeria: []
        });
        validas++;
      }
      if (info) info.textContent = `Vista previa: ${validas} filas válidas, ${invalidas} inválidas.`;
      if (btn) btn.disabled = validas === 0;
    });

    document.getElementById("btnImportarCsv")?.addEventListener("click", () => {
      if (!csvPendiente.length) return;
      csvPendiente.forEach((p) => {
        if (!state.marcas.includes(p.marca)) state.marcas.push(p.marca);
      });
      state.productos.unshift(...csvPendiente);
      csvPendiente = [];
      const inputCsv = document.getElementById("inputCsvProductos");
      if (inputCsv) inputCsv.value = "";
      const btn = document.getElementById("btnImportarCsv");
      if (btn) btn.disabled = true;
      const info = document.getElementById("previewCsvInfo");
      if (info) info.textContent = "Importación completada.";
      guardarEstado();
      renderSelectsMarca();
      renderCatalogo();
      renderAdminProductos();
      toast("Productos importados");
    });

    document.getElementById("formCuentaAbono")?.addEventListener("submit", (e) => {
      e.preventDefault();
      const codigo = (document.getElementById("abonoCodigo")?.value || "").trim().toUpperCase();
      const cliente = (document.getElementById("abonoCliente")?.value || "").trim();
      const total = Number(document.getElementById("abonoTotal")?.value) || 0;
      if (!codigo || !cliente) return;

      state.cuentasAbono.unshift({ codigo, cliente, total, pagos: [] });
      cuentaSeleccionadaCodigo = codigo;
      e.target.reset();
      guardarEstado();
      renderAbonosAdmin();
      toast("Cuenta creada");
    });

    document.getElementById("formRegistrarPago")?.addEventListener("submit", (e) => {
      e.preventDefault();
      const cuenta = state.cuentasAbono.find((c) => c.codigo === cuentaSeleccionadaCodigo);
      if (!cuenta) return;
      const monto = Number(document.getElementById("montoPago")?.value) || 0;
      if (monto <= 0) return;
      cuenta.pagos = cuenta.pagos || [];
      cuenta.pagos.push({ fecha: new Date().toISOString().slice(0, 10), monto });
      const inputPago = document.getElementById("montoPago");
      if (inputPago) inputPago.value = "";
      guardarEstado();
      renderAbonosAdmin();
      toast("Pago registrado");
    });

    document.getElementById("formCms")?.addEventListener("submit", (e) => {
      e.preventDefault();
      let amigas = state.cms.amigas;
      try {
        const parsed = JSON.parse(document.getElementById("cmsAmigasJson")?.value || "[]");
        if (Array.isArray(parsed)) amigas = parsed;
      } catch {
        toast("JSON de páginas amigas inválido; se mantuvo el anterior");
      }
      const logoUrl = (document.getElementById("cmsLogoUrl")?.value || "").trim();
      state.cms = {
        nombre: (document.getElementById("cmsNombre")?.value || "").trim() || "Distribuidora Anita",
        whatsapp: (document.getElementById("cmsWhatsapp")?.value || "").replace(/\D/g, ""),
        logoUrl: esUrlSegura(logoUrl) ? logoUrl : "",
        mensaje: (document.getElementById("cmsMensaje")?.value || "").trim(),
        amigas
      };
      guardarEstado();
      renderCms();
      toast("CMS guardado");
    });

    document.getElementById("btnGuardarEsteticaBase")?.addEventListener("click", () => {
      state.estetica.colorPrimario = document.getElementById("estColorPrimario")?.value || "#6d28d9";
      state.estetica.radioTarjeta = Number(document.getElementById("estRadioTarjeta")?.value) || 14;
      state.estetica.velo = Math.min(
        0.95,
        Math.max(0.1, Number(document.getElementById("estVelo")?.value) || 0.72)
      );
      guardarEstado();
      aplicarEstetica();
      toast("Estética aplicada");
    });

    document.getElementById("estVistaFondo")?.addEventListener("change", renderFondosAdmin);
    document.getElementById("btnAgregarFondo")?.addEventListener("click", () => {
      const vista = document.getElementById("estVistaFondo")?.value || "tienda";
      const input = document.getElementById("estFondoUrl");
      const url = (input?.value || "").trim();
      if (!esUrlSegura(url)) {
        toast("Ingresa una URL http/https válida");
        return;
      }
      state.estetica.fondos[vista] = state.estetica.fondos[vista] || [];
      state.estetica.fondos[vista].push(url);
      if (input) input.value = "";
      guardarEstado();
      aplicarEstetica();
      renderFondosAdmin();
      toast("Fondo agregado");
    });

    document.getElementById("btnVerCarrito")?.addEventListener("click", abrirModalCarrito);
    document.getElementById("btnCerrarModalCarrito")?.addEventListener("click", () => {
      document.getElementById("modalCarrito")?.classList.remove("abierto");
    });
    document.getElementById("btnVaciarCarrito")?.addEventListener("click", () => {
      state.carrito = [];
      guardarEstado();
      renderCarritoBadge();
      abrirModalCarrito();
    });
    document.getElementById("btnEnviarWhatsapp")?.addEventListener("click", () => {
      const tel = (state.cms.whatsapp || "").replace(/\D/g, "");
      if (tel.length < 10) {
        toast("Configura un número de WhatsApp válido en CMS");
        return;
      }
      if (!state.carrito.length) {
        toast("Tu carrito está vacío");
        return;
      }
      const lineas = state.carrito
        .map((item) => {
          const p = state.productos.find((x) => x.id === item.id);
          return p ? `- ${item.cantidad}x ${p.nombre} (${formatoMoneda(p.precio * item.cantidad)})` : null;
        })
        .filter(Boolean);
      const codigo = (document.getElementById("inputCodigoAbono")?.value || "").trim();
      const extra = codigo ? `%0ACódigo de abono: ${encodeURIComponent(codigo)}` : "";
      const texto = `Hola ${encodeURIComponent(state.cms.nombre)}, me gustaría pedir:%0A${encodeURIComponent(lineas.join("\n"))}${extra}`;
      window.open(`https://wa.me/${tel}?text=${texto}`, "_blank", "noopener,noreferrer");
    });

    document.getElementById("btnCerrarModalProd")?.addEventListener("click", () => {
      document.getElementById("modalProducto")?.classList.remove("abierto");
    });
    document.getElementById("btnCerrarModalEdit")?.addEventListener("click", () => {
      document.getElementById("modalEditarProducto")?.classList.remove("abierto");
    });
  }

  async function init() {
    const colorEl = document.getElementById("estColorPrimario");
    const radioEl = document.getElementById("estRadioTarjeta");
    const veloEl = document.getElementById("estVelo");
    if (colorEl) colorEl.value = state.estetica.colorPrimario;
    if (radioEl) radioEl.value = state.estetica.radioTarjeta;
    if (veloEl) veloEl.value = state.estetica.velo;

    bindEventos();
    aplicarEstetica();
    renderCms();
    renderSelectsMarca();
    renderCatalogo();
    renderAdminProductos();
    renderAbonosAdmin();
    renderFondosAdmin();
    renderCarritoBadge();

    if (adapter && typeof adapter.cargarRemoto === "function") {
      try {
        const remoto = await adapter.cargarRemoto();
        if (remoto && typeof remoto === "object") {
          state = { ...state, ...remoto };
          guardarEstado();
          aplicarEstetica();
          renderCms();
          renderSelectsMarca();
          renderCatalogo();
          renderAdminProductos();
          renderAbonosAdmin();
          renderFondosAdmin();
          renderCarritoBadge();
        }
      } catch (err) {
        console.warn("No se pudo sincronizar remoto:", err);
      }
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
