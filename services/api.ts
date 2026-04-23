export type PacienteApi = {
  numeroIdentificacion: string;
  nombres: string;
  primerApellido: string;
  segundoApellido: string;
  email: string;
  telefono: string;
  
};

export type ApiResponse = {
  statusCode: number;
  result: PacienteApi;
};

export const obtenerDatosPorCedula = async (cedula: string) => {
  try {
    const res = await fetch(`/api/paciente?cedula=${cedula}`);

    if (!res.ok) throw new Error("Error al obtener datos");

    return await res.json();
  } catch (error) {
    console.error("Error API:", error);
    return null;
  }
};