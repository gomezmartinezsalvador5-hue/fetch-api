// ============================================================================
// 1. MODELO (Se encarga exclusivamente de las peticiones HTTP y datos)
// ============================================================================
const UserModel = {
    urlBase: 'https://jsonplaceholder.typicode.com/users',

    // Obtiene la lista completa de usuarios (Ejercicio 1)
    async obtenerTodos() {
        const response = await fetch(this.urlBase);
        if (!response.ok) throw new Error(`Error al listar: ${response.status}`);
        return await response.json();
    },

    // Obtiene un usuario específico usando su ID (Ejercicio 2)
    async obtenerPorId(id) {
        const response = await fetch(`${this.urlBase}/${id}`);
        if (!response.ok) throw new Error(`Usuario con ID ${id} no encontrado.`);
        return await response.json();
    }
};

// ============================================================================
// 2. VISTA (Se encarga exclusivamente de manipular el DOM e inyectar HTML)
// ============================================================================
const UserView = {
    // Muestra la lista de usuarios en formato de filas de tabla HTML
    mostrarTabla(usuarios) {
        const tbody = document.getElementById('tablaUsuarios');
        let filas = '';

        usuarios.forEach(user => {
            filas += `
                <tr>
                    <td><span class="badge bg-secondary">${user.id}</span></td>
                    <td class="fw-bold">${user.name}</td>
                    <td>${user.email}</td>
                    <td>${user.address.city}</td>
                </tr>
            `;
        });
        tbody.innerHTML = filas;
    },

    // Muestra la información estructurada de un único usuario
    mostrarDetalleUsuario(user) {
        const contenedor = document.getElementById('resultadoUsuario');
        contenedor.innerHTML = `
            <div class="alert alert-success border-0 shadow-sm p-4">
                <h4 class="alert-heading fw-bold mb-3">🎯 Usuario Encontrado</h4>
                <p class="mb-1"><strong>ID:</strong> ${user.id}</p>
                <p class="mb-1"><strong>Nombre Completo:</strong> ${user.name}</p>
                <p class="mb-1"><strong>Nombre de Usuario (Username):</strong> ${user.username}</p>
                <p class="mb-1"><strong>Correo:</strong> ${user.email}</p>
                <p class="mb-1"><strong>Ciudad:</strong> ${user.address.city}</p>
                <p class="mb-0"><strong>Compañía:</strong> ${user.company.name}</p>
            </div>
        `;
    },

    // Muestra errores visuales en las secciones correspondientes
    mostrarError(idContenedor, mensaje) {
        const contenedor = document.getElementById(idContenedor);
        if (idContenedor === 'tablaUsuarios') {
            contenedor.innerHTML = `<tr><td colspan="4" class="text-danger text-center fw-bold">${mensaje}</td></tr>`;
        } else {
            contenedor.innerHTML = `<div class="alert alert-danger shadow-sm">${mensaje}</div>`;
        }
    }
};

// ============================================================================
// 3. CONTROLADOR (El intermediario: valida, invoca al Modelo y actualiza la Vista)
// ============================================================================
const UserController = {
    // Maneja la acción de listar usuarios (Ejercicio 1)
    async listar() {
        try {
            document.getElementById('tablaUsuarios').innerHTML = `<tr><td colspan="4" class="text-center text-muted">Cargando...</td></tr>`;
            const datosUsuarios = await UserModel.obtenerTodos(); // Invoca al modelo
            UserView.mostrarTabla(datosUsuarios); // Procesa en la vista
        } catch (error) {
            console.error(error);
            UserView.mostrarError('tablaUsuarios', `Hubo un problema: ${error.message}`);
        }
    },

    // Maneja la acción de buscar un usuario validando la entrada (Ejercicio 2)
    async buscarPorId() {
        const idInput = document.getElementById('userIdInput').value.trim();
        const contenedorDestino = 'resultadoUsuario';

        // VALIDACIÓN: Comprobar que el ID ingresado sea estrictamente numérico y no esté vacío
        if (!idInput || isNaN(idInput)) {
            UserView.mostrarError(contenedorDestino, 'Por favor, ingrese un ID estrictamente numérico.');
            return;
        }

        try {
            document.getElementById(contenedorDestino).innerHTML = '<p class="text-muted">Buscando información...</p>';
            const usuarioEncontrado = await UserModel.obtenerPorId(idInput); // Invoca al modelo
            UserView.mostrarDetalleUsuario(usuarioEncontrado); // Procesa en la vista
        } catch (error) {
            console.error(error);
            UserView.mostrarError(contenedorDestino, `Error: ${error.message}`);
        }
    }
};