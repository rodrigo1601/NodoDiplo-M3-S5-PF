import {obtenerPaisesDesdeAPI, insertarPaisesDesdeApi, obtenerTodosLosPaises, eliminarPais , crearPais, obtenerPaisPorId, actualizarPais, buscarPaisPorAtributo} from '../services/paisesService.mjs'
import { renderizarPais, renderizarPaises } from "../views/responseView.mjs";

export async function indexController(req, res) {
    try {
        const paises = await obtenerTodosLosPaises();

        return res.render('index', { paises, title: 'Inicio - Paises' });

    }catch (error) {
        res.status(500).send({ mensaje: 'Error al obtener los paises', error: error.message });
    }
}

export async function insertarPaisesAPIController(req, res) {
    try {
        const paises = await obtenerPaisesDesdeAPI();

        const paisesInsertados = await insertarPaisesDesdeApi(paises);

        res.status(201).json({mensaje: 'Paises insertados correctamente', paisesInsertados});

    }catch (error) {
        res.status(500).send({ mensaje: 'Error al insertar los paises desde la API', error: error.message });
    }
}

export async function vistaDashboardController(req, res) {
    try {

        const paises = await obtenerTodosLosPaises();

        return res.render('dashboard', { paises, title: 'Listado de Paises' });

    }catch (error) {
        res.status(500).send({ mensaje: 'Error al obtener los paises', error: error.message });
    }
}

// Controlador para mostrar el formulario de agregar pais
export async function mostrarFormularioAgregarController(req, res) {
    try {
        res.render('addPais', { title: 'Agregar Nuevo Pais' });
    } catch (error) {
        res.status(500).send({ mensaje: 'Error al cargar el formulario', error: error.message });
    }
}

export async function crearPaisController(req, res) {
    try{

        const { nombreOficial} = req.body;
        const existe = await buscarPaisPorAtributo('nombreOficial', nombreOficial);

        if(existe.length > 0){
            return res.status(409).json({ mensaje: 'Ya existe un pais con ese nombre oficial' });
        }

        const nuevoPais = req.body;
        const paisCreado = await crearPais(nuevoPais);
        const paisFormateado = renderizarPais(paisCreado);
        res.status(201).json({
            mensaje: 'Pais creado correctamente',
            Pais: paisFormateado
        });

    }catch (error){
        res.status(500).send({ mensaje: 'Error al crear el pais', error: error.message });
    }
}

// Controlador para mostrar el formulario de editar pais
export async function mostrarFormularioEditarController(req, res) {
    try {
        const { id } = req.params;
        const pais = await obtenerPaisPorId(id);

        if (!pais) {
            return res.status(404).send({ mensaje: 'Pais no encontrado' });
        }

        res.render('editPais', { pais, title: 'Editar Pais' });
    } catch (error) {
        res.status(500).send({ mensaje: 'Error al cargar el formulario de edición', error: error.message });
    }
}

export async function actualizarPaisController(req, res) {
    try{
        const { id } = req.params;
        const paisData = req.body;

        const paisActualizado = await actualizarPais(id, paisData);
        
        if (!paisActualizado) {
            return res.status(404).send({ mensaje: 'Pais no encontrado para actualizar' });
        }
        const paisFormateado = renderizarPais(paisActualizado);
        res.status(200).json({
            mensaje: 'Pais actualizado correctamente',
            pais: paisFormateado
        });

    }catch (error){
        res.status(500).send({ mensaje: 'Error al actualizar el pais', error: error.message });
    }
}

export async function eliminarPaisController(req, res) {
    try {
        const { id } = req.params;

        const paisEliminado = await eliminarPais(id);

        if (!paisEliminado) {
            return res.status(404).send({ mensaje: "Pais no encontrado para eliminar" });
        }

        const paisFormateado = renderizarPais(paisEliminado);

        res.status(200).json({
            mensaje: "Pais eliminado correctamente",
            pais: paisFormateado
        });

    } catch (error) {
        res.status(500).send({ mensaje: "Error al eliminar el pais", error: error.message });
    }
}
