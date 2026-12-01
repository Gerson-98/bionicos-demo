/**
 * demo.js — Datos de demostración de Los Biónicos.
 *
 * Al abrir la app se asegura de que haya un catálogo con fotos, usuarios,
 * una caja abierta y un mes de ventas para que Reportes y Caja tengan
 * algo que mostrar. Luego inicia sesión sola como la administradora, sin
 * pedir usuario ni contraseña.
 *
 * Cuándo se vuelven a cargar los datos:
 *  - si la base está vacía (primer arranque);
 *  - si la última carga fue con otra versión de datos demo o en otro día
 *    (así cada demostración empieza con ventas "de hoy");
 *  - si se toca "Reiniciar demo" en Inicio.
 * Si el dispositivo tiene datos que no son de la demo (sin la marca en
 * localStorage), no se tocan.
 *
 * Perfiles de prueba (solo para la demo):
 *   Marta López   · administradora · usuario "marta"  · código 1111
 *   Carlos Pérez  · cajero         · usuario "carlos" · código 2222
 *   Ana Morales   · vendedora      ·                  · código 3333
 *   Luis Ramírez  · vendedor       ·                  · código 4444
 *   Contraseña de ambos usuarios: bionicos
 */
const Demo = (() => {
  const VERSION = 'bio-demo-3';
  const CLAVE = 'bionicos_demo';
  const PASSWORD_DEMO = 'bionicos';

  // [archivo, nombre, categoría, precio, peso de popularidad]
  const CATALOGO = [
    ['bionico-clasico', 'Biónico clásico', 'Biónicos', 25, 10],
    ['bionico-vasito', 'Biónico tropical', 'Biónicos', 28, 7],
    ['bionico-fresas-crema', 'Biónico de fresas con crema', 'Biónicos', 30, 6],
    ['bionico-miel-granola', 'Biónico con miel y granola', 'Biónicos', 30, 5],
    ['bionico-helado', 'Biónico con helado', 'Biónicos', 35, 4],
    ['bionico-mini', 'Biónico mini', 'Biónicos', 18, 5],
    ['ensalada-fruta', 'Ensalada de fruta', 'Fruta', 22, 6],
    ['ensalada-tropical', 'Plato tropical', 'Fruta', 32, 3],
    ['copa-fruta', 'Copa de fruta picada', 'Fruta', 18, 5],
    ['papaya', 'Papaya en rodajas', 'Fruta', 15, 3],
    ['sandia', 'Sandía picada', 'Fruta', 15, 3],
    ['fresas-crema', 'Fresas con crema', 'Fruta', 25, 5],
    ['fresas-chocolate', 'Fresas con chocolate', 'Fruta', 30, 3],
    ['brocheta-fruta', 'Brochetas de fruta', 'Fruta', 20, 2],
    ['licuado-fresa', 'Licuado de fresa', 'Licuados', 20, 7],
    ['licuado-banano', 'Licuado de banano y avena', 'Licuados', 18, 6],
    ['licuado-mango', 'Licuado de mango', 'Licuados', 20, 5],
    ['licuado-mora', 'Licuado de mora', 'Licuados', 22, 3],
    ['frappe-choco', 'Frappé de choco-banano', 'Licuados', 28, 4],
    ['licuado-verde', 'Licuado verde', 'Licuados', 24, 3],
    ['jugo-naranja', 'Jugo de naranja', 'Jugos', 15, 7],
    ['jugo-zanahoria', 'Jugo de zanahoria y naranja', 'Jugos', 18, 3],
    ['jugo-sandia', 'Jugo de sandía', 'Jugos', 15, 4],
    ['limonada', 'Limonada con hierbabuena', 'Jugos', 12, 5],
    ['jugo-pina', 'Jugo de piña', 'Jugos', 15, 3],
    ['agua-coco', 'Agua de coco', 'Jugos', 15, 3],
    ['waffle', 'Waffle con fruta', 'Antojos', 35, 4],
    ['panqueques', 'Panqueques con fresa y banano', 'Antojos', 32, 4],
    ['acai', 'Bowl de açaí', 'Antojos', 45, 3],
    ['yogur-granola', 'Yogur con granola', 'Antojos', 22, 3],
    ['helado-cono', 'Cono de helado', 'Antojos', 12, 4],
  ];

  // Ejemplos de lo que se arma en el pedido, por categoría: [nota, extra c/u]
  const ARMADOS = {
    'Biónicos': [['Mediano · Granola, Miel', 5], ['Grande', 8], ['Grande · Granola, Coco', 14], ['Mediano · Bola de helado', 8]],
    'Fruta': [['Regular · Chile y limón', 0], ['Grande · Crema', 10], ['Regular · Pepita', 3]],
    'Licuados': [['16 oz · Con leche · Avena', 3], ['24 oz · Con leche', 6], ['16 oz · Con agua · Sin azúcar', 0]],
    'Jugos': [['16 oz · Sin hielo', 5], ['12 oz · Jengibre', 2]],
    'Antojos': [['Nutella', 6], ['Bola de helado', 8]],
  };

  const CLIENTES = [
    { nombre: 'Sofía Hernández', telefono: '5521-4870', direccion: '6a. Calle 3-45, Zona 10', notas: 'Edificio Torre Azul, apto. 5B' },
    { nombre: 'Javier Castillo', telefono: '4412-9933', direccion: 'Calzada Roosevelt 22-10, Zona 7', notas: '' },
    { nombre: 'María José Ruiz', telefono: '3098-1122', direccion: '12 Avenida 8-60, Zona 1', notas: 'Portón negro' },
    { nombre: 'Oficinas Agroexport', telefono: '2366-7788', direccion: 'Diagonal 6, 10-01, Zona 10', notas: 'Recepción, 3er nivel' },
    { nombre: 'Daniela Méndez', telefono: '5733-2041', direccion: 'Colonia Mariscal, Zona 11', notas: 'Casa color celeste' },
  ];

  const BANCOS = ['Banco Industrial', 'Banrural', 'BAM', 'G&T Continental'];

  function leerMarca() {
    try {
      return JSON.parse(localStorage.getItem(CLAVE) || 'null');
    } catch (err) {
      return null;
    }
  }

  function guardarMarca() {
    try {
      localStorage.setItem(CLAVE, JSON.stringify({ version: VERSION, dia: diaDeHoy() }));
      // La franja de "haz tu respaldo" no tiene sentido en la demo.
      localStorage.setItem('bionicos_ultimo_respaldo', String(Date.now()));
    } catch (err) {
      // sin almacenamiento: la demo funciona igual, solo se volverá a cargar
    }
  }

  function diaDeHoy() {
    const d = new Date();
    return `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`;
  }

  // Generador pseudoaleatorio con semilla: los datos salen parecidos cada día.
  function crearAzar(semilla) {
    let s = semilla >>> 0;
    return () => {
      s = (s + 0x6d2b79f5) >>> 0;
      let t = s;
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  async function necesitaCarga() {
    const marca = leerMarca();
    const totalUsuarios = await DB.contar(DB.STORES.USUARIOS);
    const totalProductos = await DB.contar(DB.STORES.PRODUCTOS);
    if (totalUsuarios === 0 || totalProductos === 0) return true;
    if (!marca) return false; // datos reales: no se tocan
    return marca.version !== VERSION || marca.dia !== diaDeHoy();
  }

  async function cargarFotos(prefijo) {
    const fotos = {};
    await Promise.all(
      CATALOGO.map(async ([archivo]) => {
        try {
          const r = await fetch(`${prefijo}img/productos/${archivo}.webp`);
          if (r.ok) fotos[archivo] = await r.blob();
        } catch (err) {
          // sin foto: el producto se muestra con su inicial
        }
      })
    );
    return fotos;
  }

  async function crearUsuarios() {
    const usuarios = [];
    const perfiles = [
      { id: 1, nombre: 'Marta López', usuario: 'marta', rol: 'administrador', pin: '1111' },
      { id: 2, nombre: 'Carlos Pérez', usuario: 'carlos', rol: 'cajero', pin: '2222' },
      { id: 3, nombre: 'Ana Morales', rol: 'vendedor', pin: '3333' },
      { id: 4, nombre: 'Luis Ramírez', rol: 'vendedor', pin: '4444' },
    ];
    for (const p of perfiles) {
      const pin = await crearHashConSalt(p.pin);
      const u = {
        id: p.id,
        nombre: p.nombre,
        rol: p.rol,
        activo: true,
        pinSalt: pin.salt,
        pinHash: pin.hash,
        creadoEn: Date.now() - 30 * 864e5,
      };
      if (p.usuario) {
        const pw = await crearHashConSalt(PASSWORD_DEMO);
        u.usuario = p.usuario;
        u.passwordSalt = pw.salt;
        u.passwordHash = pw.hash;
      }
      usuarios.push(u);
    }
    return usuarios;
  }

  function generarMovimientos(fotos) {
    const ahora = Date.now();
    const hoy0 = new Date();
    hoy0.setHours(0, 0, 0, 0);
    const azar = crearAzar(hoy0.getTime() / 864e5);
    const elegir = (lista) => lista[Math.floor(azar() * lista.length)];

    const productos = CATALOGO.map(([archivo, nombre, categoria, precio], i) => {
      const p = { id: i + 1, nombre, categoria, precio, activo: true, creadoEn: ahora - 40 * 864e5 };
      if (fotos[archivo]) p.imagenBlob = fotos[archivo];
      return p;
    });
    const pesoTotal = CATALOGO.reduce((a, c) => a + c[4], 0);
    function productoAlAzar() {
      let r = azar() * pesoTotal;
      for (let i = 0; i < CATALOGO.length; i++) {
        r -= CATALOGO[i][4];
        if (r <= 0) return productos[i];
      }
      return productos[0];
    }

    const clientes = CLIENTES.map((c, i) => ({
      id: i + 1,
      telefonoAlterno: '',
      creadoEn: ahora - 20 * 864e5,
      ...c,
    }));
    const bancos = BANCOS.map((nombre, i) => ({ id: i + 1, nombre }));

    const cajas = [];
    const ventas = [];
    const detalle = [];
    const gastos = [];
    let numeroRecibo = 1;
    const vendedores = [1, 2, 3, 3, 4, 4];

    for (let diasAtras = 29; diasAtras >= 0; diasAtras--) {
      const dia0 = hoy0.getTime() - diasAtras * 864e5;
      const esHoy = diasAtras === 0;
      let apertura = dia0 + 7.5 * 36e5;
      let fin = dia0 + 19 * 36e5;
      if (esHoy) {
        apertura = Math.max(dia0 + 5 * 6e4, Math.min(apertura, ahora - 2 * 36e5));
        fin = Math.max(apertura + 30 * 6e4, ahora - 5 * 6e4);
      }
      const caja = {
        id: cajas.length + 1,
        usuarioId: 1,
        fechaApertura: apertura,
        montoInicial: 300,
        fechaCierre: null,
        montoContado: null,
        diferencia: null,
        cerrada: false,
      };
      cajas.push(caja);

      // Domingo (0) y sábado (6) se vende más.
      const diaSemana = new Date(dia0).getDay();
      const base = diaSemana === 0 || diaSemana === 6 ? 42 : 30;
      const horas = (fin - apertura) / 36e5;
      const cantidad = esHoy ? Math.max(4, Math.min(22, Math.round(horas * 3.2))) : base + Math.floor(azar() * 10);

      const tiempos = Array.from({ length: cantidad }, () => apertura + 10 * 6e4 + azar() * (fin - apertura - 10 * 6e4)).sort((a, b) => a - b);
      let efectivo = 0;

      for (const fecha of tiempos) {
        const id = ventas.length + 1;
        const lineas = [];
        const nLineas = 1 + (azar() < 0.45 ? 1 : 0) + (azar() < 0.15 ? 1 : 0);
        for (let k = 0; k < nLineas; k++) {
          const p = productoAlAzar();
          let extra = 0;
          let nota = '';
          if (azar() < 0.4 && ARMADOS[p.categoria]) {
            [nota, extra] = elegir(ARMADOS[p.categoria]);
          }
          const cantidadLinea = azar() < 0.25 ? 2 : 1;
          lineas.push({ p, extra, nota, cantidad: cantidadLinea });
        }

        const r = azar();
        const metodoPago = r < 0.58 ? 'efectivo' : r < 0.78 ? 'tarjeta' : r < 0.88 ? 'deposito' : 'pedidosya';
        const esPedidosYa = metodoPago === 'pedidosya';
        const esDomicilio = !esPedidosYa && azar() < 0.1;
        const cliente = esDomicilio || azar() < 0.12 ? elegir(clientes) : null;
        const costoEnvio = esDomicilio ? 10 : 0;
        const subtotal = lineas.reduce((a, l) => a + (l.p.precio + l.extra) * l.cantidad, 0);
        const total = subtotal + costoEnvio;
        if (metodoPago === 'efectivo') efectivo += total;

        const venta = {
          id,
          numeroRecibo: numeroRecibo++,
          fecha: Math.round(fecha),
          usuarioId: elegir(vendedores),
          metodoPago,
          total,
          cajaId: caja.id,
          esDomicilio,
          esPedidosYa,
          tipoEntrega: esPedidosYa ? 'pedidosya' : esDomicilio ? 'domicilio' : 'local',
          costoEnvio,
          clienteId: cliente ? cliente.id : null,
          clienteNombre: esDomicilio && cliente ? cliente.nombre : esPedidosYa ? elegir(['Andrea G.', 'Kevin S.', 'Paola R.', 'Diego M.']) : '',
          clienteTelefono: esDomicilio && cliente ? cliente.telefono : '',
          clienteDireccion: esDomicilio && cliente ? cliente.direccion : '',
          telefonoAlterno: '',
          notasEntrega: esDomicilio && cliente ? cliente.notas : '',
        };
        if (metodoPago === 'tarjeta' || metodoPago === 'deposito') {
          const banco = elegir(bancos);
          venta.bancoId = banco.id;
          venta.bancoNombre = banco.nombre;
          if (metodoPago === 'tarjeta') venta.numeroTransaccion = String(100000 + Math.floor(azar() * 899999));
          else venta.numeroCuenta = '';
        }
        ventas.push(venta);

        for (const l of lineas) {
          detalle.push({
            id: detalle.length + 1,
            ventaId: id,
            productoId: l.p.id,
            nombreProducto: l.p.nombre,
            precioUnitario: l.p.precio,
            cantidad: l.cantidad,
            extra: l.extra,
            nota: l.nota,
            subtotal: (l.p.precio + l.extra) * l.cantidad,
          });
        }
      }

      // Movimientos de caja del día.
      const movimientosDia = [
        ['Compra de fruta en La Terminal', 220 + Math.round(azar() * 140), 'gasto', apertura + 20 * 6e4],
        ['Hielo y vasos desechables', 45 + Math.round(azar() * 30), 'gasto', apertura + 3 * 36e5],
      ];
      // Hoy: la compra de fruta solo si el turno ya lleva rato (de madrugada
      // dejaría el efectivo esperado en negativo) y nada del resto.
      if (esHoy) movimientosDia.splice(horas >= 3 ? 1 : 0);
      let totalGastos = 0;
      for (const [descripcion, monto, tipo, fecha] of movimientosDia) {
        if (fecha > ahora) continue;
        gastos.push({ id: gastos.length + 1, fecha: Math.round(fecha), usuarioId: 1, cajaId: caja.id, descripcion, monto, tipo });
        totalGastos += monto;
      }

      if (!esHoy) {
        const esperado = caja.montoInicial + efectivo - totalGastos;
        const diferencia = azar() < 0.7 ? 0 : -Math.round(azar() * 10);
        caja.cerrada = true;
        caja.fechaCierre = dia0 + 19.25 * 36e5;
        caja.montoContado = esperado + diferencia;
        caja.diferencia = diferencia;
        caja.motivoDiferencia = diferencia ? 'Vuelto mal dado' : '';
        caja.usuarioCierreId = 1;
      }
    }

    return { productos, clientes, bancos, cajas, ventas, detalle, gastos };
  }

  async function cargar(prefijo) {
    const [fotos, usuarios] = await Promise.all([cargarFotos(prefijo), crearUsuarios()]);
    const datos = generarMovimientos(fotos);
    await DB.reemplazarTodo({
      [DB.STORES.USUARIOS]: usuarios,
      [DB.STORES.PRODUCTOS]: datos.productos,
      [DB.STORES.CLIENTES]: datos.clientes,
      [DB.STORES.BANCOS]: datos.bancos,
      [DB.STORES.CAJAS]: datos.cajas,
      [DB.STORES.VENTAS]: datos.ventas,
      [DB.STORES.DETALLE_VENTA]: datos.detalle,
      [DB.STORES.GASTOS]: datos.gastos,
      [DB.STORES.AJUSTES]: [{ id: 1, telefonoNegocio: '2233-4455', direccionNegocio: '4a. Avenida 5-20, Zona 1, Guatemala' }],
    });
    guardarMarca();
    Auth.logout();
  }

  // Inicia sesión sin contraseña con el perfil indicado (o la primera
  // administradora activa). Es lo que reemplaza la pantalla de login.
  async function entrarComo(id) {
    const usuarios = await DB.obtenerTodos(DB.STORES.USUARIOS);
    const conAcceso = usuarios.filter((u) => u.activo !== false && u.usuario);
    const elegido =
      conAcceso.find((u) => u.id === id) ||
      conAcceso.find((u) => Auth.esAdministrador(u)) ||
      conAcceso[0];
    if (!elegido) return null;
    const sesion = { id: elegido.id, nombre: elegido.nombre, usuario: elegido.usuario, rol: elegido.rol };
    localStorage.setItem('bionicos_sesion', JSON.stringify(sesion));
    return sesion;
  }

  async function asegurar(prefijo = '') {
    if (await necesitaCarga()) await cargar(prefijo);
    if (!Auth.obtenerSesion()) await entrarComo(null);
  }

  async function reiniciar(prefijo = '') {
    await cargar(prefijo);
    await entrarComo(null);
  }

  return { asegurar, reiniciar, entrarComo };
})();

window.Demo = Demo;
