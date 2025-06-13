// import React, { useState } from "react";
// import { Dialog } from "@headlessui/react";

// const CitasProgramadas = () => {
//   const [estadoFilas, setEstadoFilas] = useState({});
//   const [modalOpen, setModalOpen] = useState(false);
//   const [modalContent, setModalContent] = useState("");

//   const citas = [
//     { id: 1, paciente: "Ana Torres", hora: "08:00 AM" },
//     { id: 2, paciente: "Luis Mendoza", hora: "08:30 AM" },
//     { id: 3, paciente: "Carla Ríos", hora: "09:00 AM" },
//   ];

//   const marcarEstado = (id, estado) => {
//     setEstadoFilas((prev) => ({ ...prev, [id]: estado }));
//   };

//   const abrirModal = (tipo, paciente) => {
//     const contenido =
//       tipo === "triaje"
//         ? `Información de triaje del paciente ${paciente}. (Ejemplo de datos clínicos)`
//         : `Historial clínico del paciente ${paciente}. (Ejemplo de visitas previas)`;
//     setModalContent(contenido);
//     setModalOpen(true);
//   };

//   return (
//     <div className="mt-6 p-6 bg-white rounded-xl shadow-md">
//       <h2 className="text-xl font-bold text-blue-800 mb-4">Citas Programadas</h2>
//       <div className="overflow-x-auto">
//         <table className="min-w-full border border-gray-300 rounded-md">
//           <thead className="bg-blue-100 text-blue-800">
//             <tr>
//               <th className="py-2 px-4 border">#</th>
//               <th className="py-2 px-4 border">Paciente</th>
//               <th className="py-2 px-4 border">Horario</th>
//               <th className="py-2 px-4 border">Opciones</th>
//               <th className="py-2 px-4 border">Estado</th>
//             </tr>
//           </thead>
//           <tbody>
//             {citas.map((cita, index) => {
//               const estado = estadoFilas[cita.id];
//               const bgColor =
//                 estado === "atendido"
//                   ? "bg-green-100"
//                   : estado === "ausente"
//                   ? "bg-red-100"
//                   : "bg-white";

//               return (
//                 <tr key={cita.id} className={`${bgColor} transition-colors`}>
//                   <td className="py-2 px-4 border text-center">{index + 1}</td>
//                   <td className="py-2 px-4 border">{cita.paciente}</td>
//                   <td className="py-2 px-4 border text-center">{cita.hora}</td>
//                   <td className="py-2 px-4 border text-center">
//                     <button
//                       className="text-blue-600 hover:underline mr-4"
//                       onClick={() => abrirModal("triaje", cita.paciente)}
//                     >
//                       Ver Triaje
//                     </button>
//                     <button
//                       className="text-blue-600 hover:underline"
//                       onClick={() => abrirModal("historial", cita.paciente)}
//                     >
//                       Ver Historial
//                     </button>
//                   </td>
//                   <td className="py-2 px-4 border text-center">
//                     <button
//                       onClick={() => marcarEstado(cita.id, "atendido")}
//                       className="text-green-600 font-bold text-lg mr-2"
//                     >
//                       ✓
//                     </button>
//                     <button
//                       onClick={() => marcarEstado(cita.id, "ausente")}
//                       className="text-red-600 font-bold text-lg"
//                     >
//                       ✗
//                     </button>
//                   </td>
//                 </tr>
//               );
//             })}
//           </tbody>
//         </table>
//       </div>

//       {/* Modal emergente */}
//       <Dialog open={modalOpen} onClose={() => setModalOpen(false)} className="relative z-50">
//         <div className="fixed inset-0 bg-black/30" aria-hidden="true" />
//         <div className="fixed inset-0 flex items-center justify-center p-4">
//           <Dialog.Panel className="bg-white rounded-lg shadow-lg p-6 max-w-md w-full">
//             <Dialog.Title className="text-lg font-bold text-blue-800 mb-2">
//               Información del Paciente
//             </Dialog.Title>
//             <Dialog.Description className="text-gray-700">
//               {modalContent}
//             </Dialog.Description>
//             <div className="mt-4 text-right">
//               <button
//                 className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
//                 onClick={() => setModalOpen(false)}
//               >
//                 Cerrar
//               </button>
//             </div>
//           </Dialog.Panel>
//         </div>
//       </Dialog>
//     </div>
//   );
// };

// //export default CitasProgramadas;
