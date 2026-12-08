
import { useState } from 'react';
import { Link } from 'react-router-dom';
import './Home.css';

function Home() {

    // Productos destacados de nuestra tienda
    const productos = [
        {
            id: 1,
            nombre: 'iPhone 16',
            marca: 'Apple',
            descripcion: '128 GB · Negro',
            precio: 899,
            imagen: '/images/iphone-16.png',
            etiqueta: 'Destacado'
        },
        {
            id: 2,
            nombre: 'Samsung Galaxy S25',
            marca: 'Samsung',
            descripcion: '256 GB · Gris oscuro',
            precio: 849,
            imagen: '/images/samsung-s25.png',
            etiqueta: 'Novedad'
        },
        {
            id: 3,
            nombre: 'Xiaomi 15',
            marca: 'Xiaomi',
            descripcion: '256 GB · Gris oscuro',
            precio: 800,
            imagen: '/images/xiaomi-15.png',
            etiqueta: 'Novedad'
        }
    ];

    // Estado del carrito
    const [carrito, setCarrito] = useState([]);
    const [carritoAbierto, setCarritoAbierto] = useState(false);

    // Calcula el número total de unidades
    const cantidadTotal = carrito.reduce(
        (total, producto) => total + producto.cantidad,
        0
    );

    // Calcula el precio total
    const precioTotal = carrito.reduce(
        (total, producto) => total + producto.precio * producto.cantidad,
        0
    );

    // Añade un producto al carrito
    const agregarAlCarrito = (producto) => {

        setCarrito((carritoActual) => {

            const productoExistente = carritoActual.find(
                (item) => item.id === producto.id
            );

            if (productoExistente) {

                return carritoActual.map((item) =>
                    item.id === producto.id
                        ? { ...item, cantidad: item.cantidad + 1 }
                        : item
                );

            }

            return [
                ...carritoActual,
                { ...producto, cantidad: 1 }
            ];

        });

    };

    // Elimina un producto del carrito
    const eliminarDelCarrito = (id) => {

        setCarrito((carritoActual) =>
            carritoActual.filter((producto) => producto.id !== id)
        );

    };

    // Modifica la cantidad de un producto
    const cambiarCantidad = (id, cambio) => {

        setCarrito((carritoActual) =>
            carritoActual
                .map((producto) =>
                    producto.id === id
                        ? {
                            ...producto,
                            cantidad: producto.cantidad + cambio
                        }
                        : producto
                )
                .filter((producto) => producto.cantidad > 0)
        );

    };

    return (

        <div className="home-page">

            {/* BANNER PRINCIPAL */}

            <section className="hero-section">

                <div className="hero-container">

                    <div className="hero-content">

                        <span className="hero-tag">
                            MOBILESTORE · TECNOLOGÍA
                        </span>

                        <h1>
                            La tecnología que
                            <span> te mueve.</span>
                        </h1>

                        <p>
                            Descubre los últimos smartphones de las
                            mejores marcas. Encuentra el dispositivo
                            perfecto para ti.
                        </p>

                        <a href="#productos" className="hero-button">
                            Descubrir productos
                            <span>→</span>
                        </a>

                        <div className="hero-features">

                            <div>
                                <strong>Últimos</strong>
                                <span>lanzamientos</span>
                            </div>

                            <div>
                                <strong>Grandes</strong>
                                <span>marcas</span>
                            </div>

                            <div>
                                <strong>Calidad</strong>
                                <span>garantizada</span>
                            </div>

                        </div>

                    </div>

                    <div className="hero-image-container">

                        <img
                            src="/images/iphone-16.png"
                            alt="iPhone 16 visto desde delante y detrás"
                            className="hero-image"
                        />

                        <div className="hero-image-label">
                            <span>APPLE</span>
                            <strong>iPhone 16</strong>
                        </div>

                    </div>

                </div>

            </section>


            {/* PRODUCTOS DESTACADOS */}

            <main className="products-section" id="productos">

                <div className="products-heading">

                    <div>

                        <span className="section-label">
                            NUESTRA SELECCIÓN
                        </span>

                        <h2>Productos destacados</h2>

                        <p>
                            Descubre algunos de nuestros smartphones.
                        </p>

                    </div>

                    <span className="products-count">
                        {productos.length} productos
                    </span>

                </div>


                {/* CARRITO DE COMPRA */}

                <div className="cart-container">

                    <button
                        type="button"
                        className="cart-toggle"
                        onClick={() => setCarritoAbierto(!carritoAbierto)}
                        aria-expanded={carritoAbierto}
                    >
                        <span>🛒 Mi carrito</span>

                        <span className="cart-counter">
                            {cantidadTotal}
                        </span>

                        <span>
                            {carritoAbierto ? '▲' : '▼'}
                        </span>

                    </button>


                    {/* CONTENIDO DESPLEGABLE */}

                    {carritoAbierto && (

                        <div className="cart-dropdown">

                            <div className="cart-header">

                                <h3>Mi carrito</h3>

                                <button
                                    type="button"
                                    className="cart-close"
                                    onClick={() => setCarritoAbierto(false)}
                                >
                                    ✕
                                </button>

                            </div>


                            {carrito.length === 0 ? (

                                <p className="cart-empty">
                                    Tu carrito está vacío.
                                </p>

                            ) : (

                                <>

                                    <div className="cart-products">

                                        {carrito.map((producto) => (

                                            <div
                                                className="cart-product"
                                                key={producto.id}
                                            >

                                                <img
                                                    src={producto.imagen}
                                                    alt={producto.nombre}
                                                />

                                                <div className="cart-product-info">

                                                    <strong>
                                                        {producto.nombre}
                                                    </strong>

                                                    <span>
                                                        {producto.precio.toLocaleString('es-ES')} €
                                                    </span>

                                                    <div className="cart-quantity">

                                                        <button
                                                            type="button"
                                                            onClick={() => cambiarCantidad(producto.id, -1)}
                                                        >
                                                            -
                                                        </button>

                                                        <span>
                                                            {producto.cantidad}
                                                        </span>

                                                        <button
                                                            type="button"
                                                            onClick={() => cambiarCantidad(producto.id, 1)}
                                                        >
                                                            +
                                                        </button>

                                                    </div>

                                                </div>

                                                <button
                                                    type="button"
                                                    className="cart-remove"
                                                    onClick={() => eliminarDelCarrito(producto.id)}
                                                    aria-label={`Eliminar ${producto.nombre}`}
                                                >
                                                    🗑
                                                </button>

                                            </div>

                                        ))}

                                    </div>


                                    <div className="cart-total">

                                        <span>Total:</span>

                                        <strong>
                                            {precioTotal.toLocaleString('es-ES')} €
                                        </strong>

                                    </div>


                                    <button
                                        type="button"
                                        className="cart-clear"
                                        onClick={() => setCarrito([])}
                                    >
                                        Vaciar carrito
                                    </button>

                                </>

                            )}

                        </div>

                    )}

                </div>


                {/* TARJETAS DE PRODUCTOS */}

                <div className="products-grid">

                    {productos.map((producto) => (

                        <article
                            className="product-card"
                            key={producto.id}
                        >

                            <div className="product-image-container">

                                <span className="product-tag">
                                    {producto.etiqueta}
                                </span>

                                <img
                                    src={producto.imagen}
                                    alt={producto.nombre}
                                    className="product-image"
                                />

                            </div>


                            <div className="product-information">

                                <span className="product-brand">
                                    {producto.marca}
                                </span>

                                <h3>{producto.nombre}</h3>

                                <p className="product-description">
                                    {producto.descripcion}
                                </p>


                                <div className="product-bottom">

                                    <div>

                                        <span className="price-label">
                                            Precio
                                        </span>

                                        <strong className="product-price">
                                            {producto.precio.toLocaleString('es-ES')} €
                                        </strong>

                                    </div>

                                    <button
                                        type="button"
                                        className="product-button"
                                        onClick={() => agregarAlCarrito(producto)}
                                    >
                                        Añadir al carrito +
                                    </button>

                                </div>

                            </div>

                        </article>

                    ))}

                </div>

            </main>


            {/* BANNER DE REGISTRO */}

            <section className="register-banner">

                <div className="register-banner-content">

                    <span>ÚNETE A MOBILESTORE</span>

                    <h2>
                        Tu próxima experiencia
                        <br />
                        tecnológica empieza aquí.
                    </h2>

                    <p>
                        Crea tu cuenta y descubre nuestra tienda.
                    </p>

                    <Link
                        to="/register"
                        className="register-banner-button"
                    >
                        Crear una cuenta →
                    </Link>

                </div>

                <div className="register-banner-decoration">
                    MS
                </div>

            </section>

        </div>

    );

}

export default Home;
