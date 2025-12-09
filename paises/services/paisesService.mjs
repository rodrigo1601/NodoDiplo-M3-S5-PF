import paisesRepository from "../repositories/PaisesRepository.mjs";

const repo = new paisesRepository();

export async function obtenerPaisesDesdeAPI(){
    return await repo.obtenerDesdeApi();
}

export async function insertarPaisesDesdeApi(paisesData){
    return await repo.insertarDesdeApi(paisesData);
}

export async function obtenerTodosLosPaises() {
    return await repo.obtenerTodos();
}

export async function obtenerPaisPorId(id) {
    return await repo.obtenerPorId(id);
}

export async function buscarPaisPorAtributo(atributo, valor) {
    return await repo.buscarPorAtributo(atributo, valor);
}

export async function crearPais(paisData) {
    return await repo.crear(paisData);
}

export async function actualizarPais(id, paisData) {
    return await repo.actualizar(id, paisData);
}

export async function eliminarPais(id) {
    return await repo.eliminar(id);
}
