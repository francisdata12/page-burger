document.addEventListener('DOMContentLoaded', () => {
    
    const menuToggle = document.getElementById('menu-toggle');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-menu a');

    menuToggle.addEventListener('click', () => {
        navMenu.classList.toggle('abierto');
        const icono = menuToggle.querySelector('i');
        icono.classList.toggle('fa-bars');
        icono.classList.toggle('fa-times');
    });

    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('abierto');
            const icono = menuToggle.querySelector('i');
            icono.classList.add('fa-bars');
            icono.classList.remove('fa-times');
        });
    });

    const botonesFiltro = document.querySelectorAll('.btn-filtro');
    const tarjetasPlatillo = document.querySelectorAll('.tarjeta-platillo');

    botonesFiltro.forEach(boton => {
        boton.addEventListener('click', (e) => {
            botonesFiltro.forEach(btn => btn.classList.remove('active'));
            e.target.classList.add('active');

            const categoriaSeleccionada = e.target.getAttribute('data-categoria');
            tarjetasPlatillo.forEach(tarjeta => {
                const categoriaTarjeta = tarjeta.getAttribute('data-categoria');

                if (categoriaSeleccionada === 'todos' || categoriaTarjeta === 'hamburguesas' && categoriaSeleccionada === 'hamburguesas' || categoriaTarjeta === 'bebidas' && categoriaSeleccionada === 'bebidas') {
                    tarjeta.classList.remove('ocultar');
                } else {
                    tarjeta.classList.add('ocultar');
                }
            });
        });
    });

    const TELEFONO_NEGOCIO = "584120000000"; 
    const botonesPedir = document.querySelectorAll('.btn-pedir');

    botonesPedir.forEach(boton => {
        boton.addEventListener('click', (e) => {
        
            const botonActual = e.target.closest('.btn-pedir');
            const nombrePlatillo = botonActual.getAttribute('data-nombre');
            
            const mensaje = `Hola Rustik Burger! 🍔 Me gustaría ordenar el siguiente platillo de la carta: *${nombrePlatillo}*. ¿Me podrían indicar el tiempo de espera?`;
            
            const urlWhatsApp = `https://api.whatsapp.com/send?phone=${TELEFONO_NEGOCIO}&text=${encodeURIComponent(mensaje)}`;
            
            window.open(urlWhatsApp, '_blank');
        });
    });

    const formularioContacto = document.getElementById('contacto-form');

    formularioContacto.addEventListener('submit', (e) => {
        e.preventDefault(); 

        const nombreCliente = document.getElementById('form-nombre').value;
        const notaCliente = document.getElementById('form-nota').value;

        let mensajeForm = `*NUEVO PEDIDO DESDE LA WEB* 📝\n\n`;
        mensajeForm += `👤 *Cliente:* ${nombreCliente}\n`;
        mensajeForm += `💬 *Nota especial:* ${notaCliente || 'Ninguna'}`;

        const urlWhatsAppForm = `https://api.whatsapp.com/send?phone=${TELEFONO_NEGOCIO}&text=${encodeURIComponent(mensajeForm)}`;
        
        window.open(urlWhatsAppForm, '_blank');
        formularioContacto.reset();
    });
});