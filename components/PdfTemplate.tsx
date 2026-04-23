"use client";

type Props = {
    data: any;
};

export default function PdfTemplate({ data }: Props) {
    return (
        <div
            id="pdf-content"
            style={{
                width: "210mm",
                fontFamily: "Arial, sans-serif",
                fontSize: "8pt",
                lineHeight: "1.08",
                overflow: "hidden"
            }}
        >
            <div style={{ padding: "6mm", boxSizing: "border-box" }}>

                {/* HEADER */}
                <div className="flex justify-between items-center">
                    <img src="/LogoPan.png" style={{ height: "70px" }} />
                    <div className="text-right text-[11px]">
                        <p><b>Ciudad:</b> {data.ciudad}</p>
                        <p><b>Fecha:</b> {data.fecha}</p>
                    </div>
                </div>

                <h2 className="text-center font-bold text-[10px] border pt-1 pb-4">
                    REGISTRO PARA ATENCIÓN MÉDICA EN LA RED AMBULATORIA PALIG MED
                </h2>

                {/* PÓLIZA */}
                <div className="border mt-1 pt-1 pb-4 px-2">
                    <h3 className="font-bold text-center">DATOS DE PÓLIZA</h3>
                    <p><b>Empresa:</b> {data.empresa_contratante}</p>
                    <p><b>Póliza:</b> {data.numero_poliza}</p>
                    <p><b>Certificado:</b> {data.numero_certificado}</p>
                    <p>
                        <b>Tipo:</b>
                        {data.tipo_poliza.corp && " CORP"}
                        {data.tipo_poliza.mma && " MMA"}
                        {data.tipo_poliza.ht && " HT"}
                    </p>
                </div>

                {/* TITULAR */}
                <div className="border mt-1 pt-1 pb-4 px-2">
                    <h3 className="font-bold text-center">DATOS DE TITULAR</h3>
                    <p><b>Nombre:</b> {data.titular_nombre_completo}</p>
                    <p><b>Cédula:</b> {data.titular_cedula}</p>
                    <p><b>Email:</b> {data.titular_email}</p>
                </div>

                {/* PACIENTE */}
                <div className="border mt-1 pt-1 pb-4 px-2">
                    <h3 className="font-bold text-center">DATOS DE PACIENTE</h3>
                    <p><b>Nombre:</b> {data.paciente_nombre_completo}</p>
                    <p><b>Parentesco:</b> {data.parentesco}</p>
                </div>

                {/* MÉDICO */}
                <div className="border mt-1 pt-1 pb-4 px-2">
                    <h3 className="font-bold text-center">INFORMACIÓN MÉDICA</h3>
                    <p><b>Motivo:</b> {data.motivo_consulta}</p>
                    <p><b>Accidente:</b> {data.accidente}</p>
                    <p><b>Diagnóstico:</b> {data.diagnostico}</p>
                </div>

                {/* FIRMAS */}
                <div className="border mt-1 pt-1 pb-4 px-2">
                    <p>
                        Por este medio certifico que las respuestas que antesceden son verídicas y cables, según mi leal saber y entender, y autorizo
                        a todos los Doctores y otras personas que me atendieron, y a todos los Hospitales y otras instituciones que suministren a la 
                        Compañía de Seguros, cualquier información, incluyendo copias exactas de sus archivos pertenecientes a este reclamo.
                    </p>

                    <div className="flex justify-between mt-8 text-center">

                        <div className="w-1/2">
                            <div className="border-t h-[1px] w-40 mx-auto mt-15 mb-2"></div>
                            <span>Firma Asegurado</span>
                        </div>

                        <div className="w-1/2">
                            <div className="border-t h-[1px] w-40 mx-auto mt-15 mb-2"></div>
                            <span>Médico</span>
                        </div>

                        <br />
                        <br />

                    </div>
                </div>

                {/* AUTORIZACIÓN */}
                <div
                    className="border mt-2  pt-1 pb-4 px-2"
                    style={{
                        fontSize: "7pt",
                        lineHeight: "1.05",
                        textAlign: "justify"
                    }}
                >

                    <h3 className="text-center font-bold mb-1">
                        AUTORIZACIÓN PARA EL TRATAMIENTO DE DATOS PERSONALES
                    </h3>

                    <br />

                    <p>
                        De conformidad con lo previsto en la Ley Orgánica de Protección de Datos Personales,
                        su Reglamento, y la demás normativa relacionada o vinculante (ley aplicable), en calidad
                        de TITULAR DE LOS DATOS de mis datos personales, DECLARO que he sido informado por
                        Pan-American Life de Ecuador Compañía de Seguros S.A., en adelante EL RESPONSABLE,
                        de lo siguiente:
                    </p>

                    <br />

                    <ol className="list-decimal ml-4 mt-1 space-y-[1px]">
                        <li>De la inclusión de mis datos personales en una base de datos.</li>
                        <li>
                            Que los fines de recolección y tratamiento son el mantenimiento de la relación contractual
                            o de aseguramiento, y en general el ofrecimiento de servicios y productos comercializados por EL RESPONSABLE, inclyendo informacion
                            estadistica, financiera y administrativa.
                        </li>
                        <li>
                            Que la autorización de tratamiento incluye datos sensibles, relacionados con lo necesesario para la ejecución del contrato de seguro.
                            Para estos efectos, EL RESPONSABLE observará lo previsto en la ley aplicable.
                        </li>
                        <li>
                            Que EL RESPONSABLE será el responsable de la información, asi como las empresas que hacen parte de Pan American Life Insurance Group,
                            quienes podrán consultar, transferir, compartir, solicitar y procesar dicha información garantizando adecuadas condiciones de
                            conservacion, seguridad y confidencialidad para proteger los Datos Personales del TITULAR DE LOS DATOS.
                        </li>
                        <li>
                            Que el tratamiento que se dará a mis datos incluirá su recolección, acceso, registro, modificación, consulta, almacenamiento, conservación y transferencia.
                        </li>
                        <li>
                            Que puedo ejercer los derechos de acceso, rectificación, actualización, eliminación, oposición, portabilidad, suspensión del tratamiento,
                            no ser objeto de una decisión basada única o parcialmente en valoraciones automatizadas, contemplados en la Ley de protección de Datos personales,
                            por medio de solicitud escrita remitida al correo electrónico privacy@palig.com o en las oficinas de Pan-American Life de Ecuador,
                            en la Av. República de El Salvador 1082 y NN.UU. Edif. Mansión Blanca, Torre Londres, Piso 11 en la ciudad de Quito, Ecuador.
                        </li>
                        <li>
                            Al firmar este documento acepto que el ejercicio de tales derechos no impide el tratamiento de los datos por parte del RESPONSABLE, si dicho
                            tratamiento se fundamenta en el ejercicio de una obligación legal o de un derecho u obligación derivada de la relación contractual o precontractual.
                        </li>
                        <li>
                            Que mis datos podrán ser transferidos a: A. Agentes, brokers, intermediarios de seguros, en el marco de una relación contractual o pre-contractual.
                            B. Entidades de salud en el marco de reclamos que se formulen, compañías de asistencia.
                            C. Entidades bancarias o financieras, nacionales o internacionales, en caso de que se requieran o soliciten servicios bancarios o financieros de
                            llas, como el reembolso o pago de cualquier suma de dinero, derivada de un siniestro. D. Entidades públicas, en cumplimiento de obligaciones legales
                            o por requerimiento expreso de una autoridad competente.
                        </li>
                        <li>
                            A la firma de este documento, autorizo el envío de comunicaciones comerciales por cualquier medio tecnológico disponible suministrado en calidad de
                            TITULAR DE LOS DATOS.
                        </li>
                        <li>
                            Al firmar este documento, autorizo al RESPONSABLE a consultar mis datos personales, que se encuentren disponibles para consulta en cualquier base de
                            datos pública o privada, para los efectos antes indicados.
                        </li>
                    </ol>

                    <br />
                    <br />

                    <div className="mt-2 space-y-1">

                        <div>
                            <span><b>Nombre:</b> </span>
                            <span>{data.titular_nombre_completo}</span>
                        </div>

                        <div>
                            <span><b>Documento:</b> </span>
                            <span>{data.titular_cedula}</span>
                        </div>

                        <div>
                            <span><b>Email:</b> </span>
                            <span>{data.titular_email}</span>
                        </div>

                        <div>
                            <span><b>Celular:</b> </span>
                            <span>{data.telefono || "No disponible"}</span>
                        </div>

                        <div>
                            <span><b>Fecha:</b> </span>
                            <span>
                                {new Date().toLocaleDateString("es-EC", {
                                    year: "numeric",
                                    month: "2-digit",
                                    day: "2-digit"
                                })}
                            </span>
                        </div>

                        <br />
                        <br />

                    </div>

                    {/* FIRMA FINAL */}
                    <div className="mt-8 text-center">
                        <div className="border-t h-[1px] w-52 mx-auto mt-10 mb-2"></div>
                        <span>Firma del Titular</span>
                    </div>

                </div>

            </div>
        </div>
    );
}