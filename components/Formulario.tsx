"use client";

import { useState } from "react";
import PdfTemplate from "./PdfTemplate";
import { obtenerDatosPorCedula } from "@/services/api";

type FormType = {
    ciudad: string;
    fecha: string;

    empresa_contratante: string;
    numero_poliza: string;
    numero_certificado: string;

    tipo_poliza: {
        corp: boolean;
        mma: boolean;
        ht: boolean;
    };

    titular_nombre_completo: string;
    titular_cedula: string;
    titular_email: string;
    telefono: string;

    paciente_nombre_completo: string;

    parentesco: "Titular" | "Conyuge" | "Hijo";

    motivo_consulta: string;

    accidente: "si" | "no";

    diagnostico: string;
};

export default function Formulario() {

    const getFechaActual = () => {
        const hoy = new Date();
        return hoy.toISOString().split("T")[0];
    };

    const [loading, setLoading] = useState(false);
    const [errorMsg, setErrorMsg] = useState("");

    const [form, setForm] = useState<FormType>({
        ciudad: "Ambato",
        fecha: getFechaActual(),

        empresa_contratante: "Unidad Oncológica Tungurahua",
        numero_poliza: "",
        numero_certificado: "",

        tipo_poliza: {
            corp: false,
            mma: false,
            ht: false,
        },

        titular_nombre_completo: "",
        titular_cedula: "",
        titular_email: "",
        telefono: "",

        paciente_nombre_completo: "",

        parentesco: "Titular",

        motivo_consulta: "Medico",

        accidente: "no",

        diagnostico: "",

    });

    const handleChange = (
        e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
    ) => {
        const { name, value } = e.target;
        setForm((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    const handleCheckbox = (field: "corp" | "mma" | "ht") => {
        setForm((prev) => ({
            ...prev,
            tipo_poliza: {
                ...prev.tipo_poliza,
                [field]: !prev.tipo_poliza[field],
            },
        }));
    };

    const generarPDF = async () => {
        const element = document.getElementById("pdf-content");
        if (!element) return;

        // ✅ IMPORT DINÁMICO (SOLO CLIENTE)
        const html2pdf = (await import("html2pdf.js")).default;

        html2pdf()
            .from(element)
            .set({
                margin: [0, 0, 0, 0],
                filename: "formulario_medico.pdf",
                pagebreak: { mode: ["avoid-all", "css", "legacy"] },
                html2canvas: {
                    scale: 2,
                },
                jsPDF: {
                    unit: "mm",
                    format: "a4",
                    orientation: "portrait",
                },
            } as any) // 👈 🔥 aquí está la clave
            .save();
    };


    const buscarPorCedula = async () => {
        if (!form.titular_cedula) {
            alert("Ingrese una cédula");
            return;
        }

        setLoading(true);

        const response = await obtenerDatosPorCedula(form.titular_cedula);

        if (
            !response ||
            response.statusCode !== 200 ||
            !response.result ||
            !response.result.numeroIdentificacion
        ) {
            setErrorMsg("Paciente no encontrado");

            setForm((prev) => ({
                ...prev,
                titular_nombre_completo: "",
                titular_email: "",
                telefono: "",
                paciente_nombre_completo: "",

            }));

            setLoading(false);
            return;
        }

        const paciente = response.result;

        const nombreCompleto = `${paciente.nombres || ""} ${paciente.primerApellido || ""} ${paciente.segundoApellido || ""}`.trim();

        console.log("TELÉFONO API:", paciente.telefono);

        setForm((prev) => ({
            ...prev,

            // 🔥 MAPEO CORRECTO
            titular_nombre_completo: nombreCompleto || "",
            titular_cedula: paciente.numeroIdentificacion || "",
            titular_email: paciente.email || "",
            telefono: paciente.telefono || "",

            paciente_nombre_completo: nombreCompleto || "",
        }));

        setLoading(false);
    };

    return (
        <div className="min-h-screen bg-[#f5f7fa] py-10">

            {errorMsg && (
                <div className="fixed inset-0 flex items-center justify-center bg-black/40 z-50">
                    <div className="bg-white rounded-2xl shadow-xl p-6 w-[300px] text-center">

                        <p className="text-gray-700">{errorMsg}</p>

                        <button
                            onClick={() => setErrorMsg("")}
                            className="mt-4 bg-[#005baa] hover:bg-[#004080] text-white px-4 py-2 rounded-xl"
                        >
                            Cerrar
                        </button>
                    </div>
                </div>
            )}

            <div className="max-w-4xl mx-auto bg-white shadow-xl rounded-2xl p-8 space-y-6">

                {/* HEADER */}
                <div className="flex items-center justify-between border-b-2 border-[#00a859] pb-4">
                    <div className="flex items-center gap-4">
                        <img
                            src="/LogoSolca.jpg"
                            alt="SOLCA"
                            className="h-40 object-contain"
                        />
                        <h1 className="text-3xl font-bold text-[#005baa]">
                            REGISTRO PARA ATENCIÓN MEDICA EN RED AMBULATORIA PALIG
                        </h1>
                    </div>
                </div>

                {/* CIUDAD Y FECHA */}
                <div className="grid grid-cols-2 gap-4">
                    <input
                        name="ciudad"
                        value={form.ciudad}
                        onChange={handleChange}
                        placeholder="Ciudad"
                        className="input-style"
                    />

                    <input
                        type="date"
                        name="fecha"
                        value={form.fecha}
                        onChange={handleChange}
                        className="input-style"
                    />
                </div>

                {/* PÓLIZA */}
                <h2 className="section-title">Datos de Póliza</h2>

                <input
                    name="empresa_contratante"
                    value={form.empresa_contratante}
                    onChange={handleChange}
                    placeholder="Empresa"
                    className="input-style"
                />

                <div className="grid grid-cols-2 gap-4">
                    <input
                        name="numero_poliza"
                        value={form.numero_poliza}
                        onChange={handleChange}
                        placeholder="Número de póliza"
                        className="input-style"
                    />

                    <input
                        name="numero_certificado"
                        value={form.numero_certificado}
                        onChange={handleChange}
                        placeholder="Numero de Certificado"
                        className="input-style"
                    />
                </div>

                {/* CHECKBOX */}
                <div className="flex gap-4">

                    {["corp", "mma", "ht"].map((t) => (
                        <label key={t} className="flex items-center gap-2">
                            <input
                                type="radio"
                                name="tipo_poliza"
                                value={t}
                                checked={form.tipo_poliza[t as "corp" | "mma" | "ht"]}
                                onChange={() =>
                                    handleCheckbox(t as "corp" | "mma" | "ht")
                                }
                                className="accent-[#005baa]"
                            />
                            {t.toUpperCase()}
                        </label>
                    ))}
                </div>

                {/* TITULAR */}
                <h2 className="section-title">Datos de Titular</h2>

                <input
                    name="titular_nombre_completo"
                    value={form.titular_nombre_completo}
                    onChange={handleChange}
                    placeholder="Nombre completo"
                    className="input-style"
                />

                <div className="grid grid-cols-3 gap-4 items-end">

                    {/* 🔍 CÉDULA + BUSCADOR */}
                    <div className="col-span-2">
                        <input
                            name="titular_cedula"
                            value={form.titular_cedula}
                            onChange={handleChange}
                            placeholder="Ingrese cédula y presione buscar"
                            className="input-style"
                        />
                    </div>

                    <button
                        onClick={buscarPorCedula}
                        className="bg-[#00a859] hover:bg-[#008f4a] text-white rounded-xl h-[48px]"
                    >
                        {loading ? "Buscando..." : "Buscar"}
                    </button>

                    {/* EMAIL */}
                    <input
                        name="titular_email"
                        value={form.titular_email}
                        onChange={handleChange}
                        placeholder="Correo"
                        className="input-style col-span-3"
                    />

                </div>

                {/* PACIENTE */}
                <h2 className="section-title">Datos de Paciente</h2>

                <input
                    name="paciente_nombre_completo"
                    value={form.paciente_nombre_completo}
                    onChange={handleChange}
                    placeholder="Nombre paciente"
                    className="input-style"
                />

                {/* RADIO */}
                <div className="flex gap-4">
                    {["Titular", "Conyuge", "Hijo"].map((p) => (
                        <label key={p} className="flex items-center gap-2">
                            <input
                                type="radio"
                                name="parentesco"
                                value={p}
                                checked={form.parentesco === p}
                                onChange={handleChange}
                                className="accent-[#005baa]"
                            />
                            {p}
                        </label>
                    ))}
                </div>

                {/* MÉDICO */}
                <h2 className="section-title">Información Médica</h2>

                <input
                    name="motivo_consulta"
                    value={form.motivo_consulta}
                    onChange={handleChange}
                    placeholder="Motivo"
                    className="input-style"
                />

                <div className="flex gap-4">
                    {["si", "no"].map((a) => (
                        <label key={a} className="flex items-center gap-2">
                            <input
                                type="radio"
                                name="accidente"
                                value={a}
                                checked={form.accidente === a}
                                onChange={handleChange}
                                className="accent-[#005baa]"
                            />
                            {a.toUpperCase()}
                        </label>
                    ))}
                </div>

                <textarea
                    name="diagnostico"
                    value={form.diagnostico}
                    onChange={handleChange}
                    placeholder="Diagnóstico"
                    className="input-style"
                />

                <div style={{ position: "absolute", left: "-9999px" }}>
                    <PdfTemplate data={form} />
                </div>

                <button
                    onClick={generarPDF}
                    className="w-full bg-[#005baa] hover:bg-[#004080] text-white py-3 rounded-xl"
                >
                    Descargar PDF
                </button>

            </div>
        </div>
    );

}