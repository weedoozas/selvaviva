"use client"

import { useEffect } from "react"
import { X } from "lucide-react"
import { Button } from "@/components/ui/button"

interface PolicyModalProps {
  isOpen: boolean
  onClose: () => void
  title: string
}

export function PolicyModal({ isOpen, onClose, title }: PolicyModalProps) {
  // Lock body scroll when modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden"
    } else {
      document.body.style.overflow = "unset"
    }

    return () => {
      document.body.style.overflow = "unset"
    }
  }, [isOpen])

  // Close on ESC key
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) {
        onClose()
      }
    }

    document.addEventListener("keydown", handleEscape)
    return () => document.removeEventListener("keydown", handleEscape)
  }, [isOpen, onClose])

  if (!isOpen) return null

  const renderContent = () => {
    if (title === "Políticas de Cancelación") {
      return (
        <div className="space-y-6 text-gray-700">
          <div>
            <p className="text-sm leading-relaxed">
              Estas políticas se aplican a todas las reservas realizadas a través de nuestro sitio web, WhatsApp, redes
              sociales o canales autorizados. Son compatibles con las disposiciones del Código de Protección y Defensa
              del Consumidor (Ley N° 29571) y con las prácticas habituales del sector turístico peruano.
            </p>
          </div>

          <div>
            <h4 className="text-base font-bold text-gray-900 mb-2">1. Cancelaciones sin penalidad</h4>
            <p className="text-sm leading-relaxed mb-2">
              El cliente puede cancelar su reserva sin penalidad si la solicitud se realiza con más de 7 días
              calendarios de anticipación a la fecha de llegada o del servicio contratado.
            </p>
            <p className="text-sm leading-relaxed mb-2">
              En estos casos, si hubo pago previo, se realizará un reembolso del 100% del monto pagado o el monto podrá
              quedar como crédito a favor del cliente, si este así lo solicita.
            </p>
            <p className="text-sm leading-relaxed mb-1">
              <strong>Moneda de la reserva:</strong> US$ dólares o S/ Soles, de acuerdo a la preferencia del pasajero.
            </p>
            <p className="text-sm leading-relaxed">
              <strong>Plazo estimado para reembolsos:</strong> El plazo estimado para el reembolso es de 10 días
              hábiles.
            </p>
          </div>

          <div>
            <h4 className="text-base font-bold text-gray-900 mb-2">2. Cancelaciones con penalidad</h4>
            <p className="text-sm leading-relaxed mb-2">
              Se aplicarán las siguientes penalidades según el tiempo de aviso previo:
            </p>
            <ul className="list-disc list-inside space-y-1 text-sm ml-2">
              <li>
                Cancelaciones realizadas entre 7 y 3 días antes de la fecha del servicio: penalidad del 50% del monto
                total de la reserva.
              </li>
              <li>
                Cancelaciones realizadas con menos de 72 horas de anticipación: penalidad del 100% del monto total.
              </li>
              <li>
                No Show (no presentarse el día del servicio sin previo aviso): penalidad del 100% del monto total.
              </li>
            </ul>
            <p className="text-sm leading-relaxed mt-2">
              Las penalidades se calculan sobre el valor total del paquete turístico contratado.
            </p>
          </div>

          <div>
            <h4 className="text-base font-bold text-gray-900 mb-2">3. Modificación de reservas</h4>
            <p className="text-sm leading-relaxed mb-2">
              Los cambios de fecha solicitados con más de 7 días de anticipación podrán realizarse sin costo, siempre
              sujetos a disponibilidad.
            </p>
            <p className="text-sm leading-relaxed mb-2">
              Los cambios solicitados dentro de los 7 días previos al servicio pueden implicar variaciones de tarifa,
              dependiendo de la temporada y disponibilidad.
            </p>
            <p className="text-sm leading-relaxed">
              Las solicitudes de cambio realizadas con menos de 72 horas de anticipación se consideran cancelación y se
              aplicarán las penalidades correspondientes.
            </p>
          </div>

          <div>
            <h4 className="text-base font-bold text-gray-900 mb-2">4. Cancelaciones por fuerza mayor</h4>
            <p className="text-sm leading-relaxed mb-2">
              En caso de que el servicio no pueda brindarse por causas ajenas al cliente, tales como condiciones
              climáticas extremas, bloqueos, situaciones de riesgo, disposiciones gubernamentales u otros eventos que
              comprometan la seguridad del viajero, Selva Viva Amazon podrá aplicar, previa evaluación interna:
            </p>
            <ul className="list-disc list-inside space-y-1 text-sm ml-2">
              <li>Reprogramación del servicio sin costo adicional.</li>
              <li>Emisión de una nota de crédito.</li>
              <li>Reembolso parcial o total, según el caso.</li>
            </ul>
            <p className="text-sm leading-relaxed mt-2">
              Cada situación será evaluada de acuerdo a la solicitud del pasajero.
            </p>
          </div>

          <div>
            <h4 className="text-base font-bold text-gray-900 mb-2">5. Reservas realizadas a través de terceros</h4>
            <p className="text-sm leading-relaxed">
              Si la reserva fue realizada mediante plataformas intermediarias como Booking, Expedia, Airbnb u otras, se
              aplicarán las políticas de cancelación del intermediario, las cuales prevalecen sobre las presentes
              políticas.
            </p>
          </div>

          <div>
            <h4 className="text-base font-bold text-gray-900 mb-2">6. Procedimiento para cancelar una reserva</h4>
            <p className="text-sm leading-relaxed mb-2">
              Para solicitar una cancelación o modificación, el cliente deberá comunicarse a través de los canales
              oficiales de Selva Viva Amazon y proporcionar la siguiente información:
            </p>
            <ul className="list-disc list-inside space-y-1 text-sm ml-2">
              <li>Nombre completo del titular de la reserva.</li>
              <li>Fecha del servicio o llegada.</li>
              <li>Código de reserva (si aplica).</li>
              <li>Número de documento de identidad.</li>
              <li>Método de pago utilizado.</li>
            </ul>
            <p className="text-sm leading-relaxed mt-2">
              <strong>Canales oficiales de atención:</strong> Las solicitudes se aceptan únicamente por WhatsApp y
              correo electrónico.
            </p>
          </div>
        </div>
      )
    }

    if (title === "Términos y Condiciones") {
      return (
        <div className="space-y-6 text-gray-700">
          <div>
            <p className="text-sm leading-relaxed">
              El uso de este sitio web implica la aceptación de los presentes Términos y Condiciones, los cuales son
              compatibles con la legislación peruana y con el Código de Protección y Defensa del Consumidor (Ley N°
              29571).
            </p>
          </div>

          <div>
            <h4 className="text-base font-bold text-gray-900 mb-2">1. Identificación del proveedor del servicio</h4>
            <p className="text-sm leading-relaxed mb-2">
              Este sitio web pertenece a Selva Viva Amazon, empresa dedicada a la organización de expediciones,
              actividades turísticas, experiencias culturales y servicios complementarios en la Amazonía peruana.
            </p>
            <p className="text-sm leading-relaxed mb-2">
              A través de este sitio web, el usuario podrá acceder a información, realizar consultas y efectuar reservas
              de los servicios ofrecidos.
            </p>
            <p className="text-sm leading-relaxed mb-1">
              <strong>Razón social (si aplica):</strong> Selva Viva Amazon
            </p>
            <p className="text-sm leading-relaxed mb-1">
              <strong>RUC (si aplica):</strong> 10093814733
            </p>
            <p className="text-sm leading-relaxed">
              <strong>Domicilio fiscal o comercial:</strong> Calle Pevas 113 – Altos, Iquitos – Maynas – Loreto.
            </p>
          </div>

          <div>
            <h4 className="text-base font-bold text-gray-900 mb-2">2. Uso del sitio web</h4>
            <p className="text-sm leading-relaxed mb-2">El usuario se compromete a:</p>
            <ul className="list-disc list-inside space-y-1 text-sm ml-2">
              <li>Proporcionar información veraz, completa y actualizada al realizar consultas o reservas.</li>
              <li>No realizar acciones fraudulentas o contrarias a la ley.</li>
              <li>No generar reservas falsas, malintencionadas o sin intención real de contratación.</li>
              <li>
                No dañar, interferir o afectar el correcto funcionamiento del sitio web ni el acceso de otros usuarios.
              </li>
            </ul>
            <p className="text-sm leading-relaxed mt-2">
              Selva Viva Amazon se reserva el derecho de restringir o cancelar el acceso al sitio web en caso de
              incumplimiento de estas condiciones.
            </p>
          </div>

          <div>
            <h4 className="text-base font-bold text-gray-900 mb-2">3. Reservas y pagos</h4>
            <p className="text-sm leading-relaxed mb-2">
              La reserva se considera confirmada únicamente cuando el cliente recibe una confirmación oficial por parte
              de Selva Viva Amazon, ya sea por correo electrónico, WhatsApp u otro canal autorizado.
            </p>
            <p className="text-sm leading-relaxed mb-2">
              Los precios informados incluyen el IGV cuando corresponda, de acuerdo con la normativa vigente.
            </p>
            <p className="text-sm leading-relaxed mb-2">
              Antes de realizar cualquier pago, el cliente debe revisar y aceptar las Políticas de Cancelación.
            </p>
            <p className="text-sm leading-relaxed">
              Durante la prestación del servicio, Selva Viva Amazon podrá solicitar la presentación de un documento de
              identidad válido (DNI, Carné de Extranjería o Pasaporte), conforme a la normativa peruana.
            </p>
          </div>

          <div>
            <h4 className="text-base font-bold text-gray-900 mb-2">4. Modificaciones de tarifas y disponibilidad</h4>
            <p className="text-sm leading-relaxed mb-2">
              Las tarifas de los servicios pueden variar según la temporada (alta, media o baja), disponibilidad y
              condiciones específicas de cada experiencia.
            </p>
            <p className="text-sm leading-relaxed">
              En caso de detectarse un error evidente en tarifas, disponibilidad o información publicada, Selva Viva
              Amazon se reserva el derecho de corregirlo y comunicarlo oportunamente al cliente, ofreciendo alternativas
              razonables conforme al principio de información veraz establecido en la Ley N° 29571.
            </p>
          </div>

          <div>
            <h4 className="text-base font-bold text-gray-900 mb-2">5. Responsabilidad de Selva Viva Amazon</h4>
            <p className="text-sm leading-relaxed mb-2">
              Selva Viva Amazon se compromete a brindar un servicio idóneo, seguro y acorde a lo ofrecido. Sin embargo,
              no será responsable por situaciones ajenas a su control, tales como:
            </p>
            <ul className="list-disc list-inside space-y-1 text-sm ml-2">
              <li>
                Eventos de fuerza mayor (condiciones climáticas extremas, bloqueos, emergencias, disposiciones
                gubernamentales).
              </li>
              <li>
                Servicios prestados por terceros ajenos a Selva Viva Amazon (transporte externo, actividades contratadas
                con otros operadores).
              </li>
              <li>
                Pérdida o daño de objetos personales que no hayan sido depositados en zonas de custodia designadas, de
                existir.
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-base font-bold text-gray-900 mb-2">6. Derecho de admisión</h4>
            <p className="text-sm leading-relaxed">
              Selva Viva Amazon se reserva el derecho de admisión, siempre que su ejercicio no implique discriminación y
              se realice conforme a la normativa peruana vigente, en especial lo dispuesto por la Ley N° 27270.
            </p>
          </div>

          <div>
            <h4 className="text-base font-bold text-gray-900 mb-2">7. Propiedad intelectual</h4>
            <p className="text-sm leading-relaxed mb-2">
              Todo el contenido de este sitio web, incluyendo textos, imágenes, fotografías, videos, logotipos, diseños
              y material audiovisual, es propiedad de Selva Viva Amazon o se utiliza con la debida autorización de sus
              titulares.
            </p>
            <p className="text-sm leading-relaxed">
              Queda prohibida la reproducción, distribución o uso no autorizado de dicho contenido sin consentimiento
              previo y expreso.
            </p>
          </div>

          <div>
            <h4 className="text-base font-bold text-gray-900 mb-2">
              8. Legislación aplicable y resolución de controversias
            </h4>
            <p className="text-sm leading-relaxed mb-2">
              Los presentes Términos y Condiciones se rigen por las leyes de la República del Perú.
            </p>
            <p className="text-sm leading-relaxed">
              Cualquier controversia derivada del uso del sitio web o de la contratación de los servicios podrá ser
              resuelta mediante los mecanismos de protección al consumidor correspondientes, como Indecopi, o ante los
              tribunales competentes, según corresponda.
            </p>
          </div>
        </div>
      )
    }

    if (title === "Política de Privacidad") {
      return (
        <div className="space-y-6 text-gray-700">
          <div>
            <p className="text-sm leading-relaxed">
              La presente Política de Privacidad cumple con lo dispuesto en la Ley de Protección de Datos Personales
              (Ley N° 29733) y su Reglamento aprobado por Decreto Supremo N° 003-2013-JUS, que regulan el tratamiento de
              la información personal en el Perú.
            </p>
          </div>

          <div>
            <h4 className="text-base font-bold text-gray-900 mb-2">1. Responsable del tratamiento de los datos</h4>
            <p className="text-sm leading-relaxed mb-2">
              El responsable del tratamiento de los datos personales es Selva Viva Amazon, empresa dedicada a la
              organización de expediciones, actividades turísticas y experiencias en la Amazonía peruana.
            </p>
            <p className="text-sm leading-relaxed mb-1">
              <strong>Domicilio:</strong> Calle Pevas 113 – Altos, Iquitos – Maynas – Loreto
            </p>
            <p className="text-sm leading-relaxed mb-1">
              <strong>Correo electrónico de contacto:</strong> nrodriguez@acropolisperu.org
            </p>
            <p className="text-sm leading-relaxed text-gray-600 italic">
              (Este correo podrá ser actualizado posteriormente por el correo corporativo oficial)
            </p>
          </div>

          <div>
            <h4 className="text-base font-bold text-gray-900 mb-2">2. Datos personales que recopilamos</h4>
            <p className="text-sm leading-relaxed mb-2">
              Selva Viva Amazon puede recopilar y tratar los siguientes datos personales:
            </p>
            <ul className="list-disc list-inside space-y-1 text-sm ml-2">
              <li>Nombre y apellidos.</li>
              <li>
                Documento de identidad (DNI, Carné de Extranjería o Pasaporte), requerido para registros turísticos y
                cumplimiento de normas migratorias.
              </li>
              <li>Número de teléfono y dirección de correo electrónico.</li>
              <li>Fechas de reserva, número de pasajeros y preferencias del servicio.</li>
              <li>
                Información limitada de pago (los datos de tarjeta son procesados exclusivamente por pasarelas de pago
                seguras).
              </li>
              <li>Datos de navegación a través de cookies u otras tecnologías similares.</li>
            </ul>
          </div>

          <div>
            <h4 className="text-base font-bold text-gray-900 mb-2">3. Finalidades del tratamiento de los datos</h4>
            <p className="text-sm leading-relaxed mb-2">Los datos personales recopilados se utilizan para:</p>
            <ul className="list-disc list-inside space-y-1 text-sm ml-2">
              <li>Gestionar reservas, check-in y los servicios contratados.</li>
              <li>Emitir comprobantes de pago y cumplir obligaciones tributarias.</li>
              <li>Atender consultas, solicitudes y brindar soporte al cliente.</li>
              <li>Enviar comunicaciones relacionadas con la reserva y el servicio contratado.</li>
              <li>
                Enviar promociones, novedades o información comercial, únicamente con el consentimiento expreso del
                titular.
              </li>
              <li>Cumplir con requerimientos legales ante SUNAT, Policía de Turismo y Migraciones.</li>
            </ul>
          </div>

          <div>
            <h4 className="text-base font-bold text-gray-900 mb-2">4. Base legal para el tratamiento de los datos</h4>
            <p className="text-sm leading-relaxed mb-2">El tratamiento de los datos personales se realiza en base a:</p>
            <ul className="list-disc list-inside space-y-1 text-sm ml-2">
              <li>La ejecución de una relación contractual, para la gestión de reservas y prestación de servicios.</li>
              <li>El cumplimiento de obligaciones legales aplicables.</li>
              <li>El consentimiento del titular, en el caso de comunicaciones promocionales.</li>
              <li>El interés legítimo de Selva Viva Amazon, para mejorar la seguridad y la experiencia del usuario.</li>
            </ul>
          </div>

          <div>
            <h4 className="text-base font-bold text-gray-900 mb-2">5. Cesión y transferencia de datos personales</h4>
            <p className="text-sm leading-relaxed mb-2">Selva Viva Amazon no vende ni comercializa datos personales.</p>
            <p className="text-sm leading-relaxed mb-2">Los datos personales podrán ser compartidos únicamente con:</p>
            <ul className="list-disc list-inside space-y-1 text-sm ml-2">
              <li>SUNAT, para fines tributarios.</li>
              <li>Migraciones, para el registro de viajeros cuando corresponda.</li>
              <li>Policía de Turismo, en caso sea requerido conforme a ley.</li>
              <li>
                Proveedores tecnológicos necesarios para la operación del servicio (hosting, pasarelas de pago, sistemas
                de reservas).
              </li>
              <li>Autoridades administrativas o judiciales que lo soliciten conforme a la normativa vigente.</li>
            </ul>
          </div>

          <div>
            <h4 className="text-base font-bold text-gray-900 mb-2">6. Seguridad y protección de los datos</h4>
            <p className="text-sm leading-relaxed mb-2">
              Selva Viva Amazon adopta medidas técnicas, organizativas y administrativas razonables para proteger los
              datos personales, de conformidad con lo establecido en el artículo 28 de la Ley N° 29733.
            </p>
            <p className="text-sm leading-relaxed">
              Si bien no es posible garantizar una seguridad absoluta, se aplican estándares adecuados según la
              naturaleza de la información y las prácticas del sector turístico.
            </p>
          </div>

          <div>
            <h4 className="text-base font-bold text-gray-900 mb-2">
              7. Derechos ARCO (Acceso, Rectificación, Cancelación y Oposición)
            </h4>
            <p className="text-sm leading-relaxed mb-2">
              El titular de los datos personales puede ejercer en cualquier momento sus derechos de:
            </p>
            <ul className="list-disc list-inside space-y-1 text-sm ml-2">
              <li>Acceso a sus datos personales.</li>
              <li>Rectificación de datos inexactos o incompletos.</li>
              <li>Cancelación o eliminación de los datos cuando corresponda.</li>
              <li>Oposición al tratamiento de sus datos personales.</li>
            </ul>
            <p className="text-sm leading-relaxed mt-2 mb-2">
              Asimismo, podrá solicitar la limitación del tratamiento o la portabilidad de los datos cuando resulte
              aplicable.
            </p>
            <p className="text-sm leading-relaxed mb-1">
              Para ejercer estos derechos, el titular deberá enviar una solicitud al siguiente correo electrónico:{" "}
              <strong>nrodriguez@acropolisperu.org</strong>
            </p>
            <p className="text-sm leading-relaxed text-gray-600 italic">
              (Este correo podrá ser actualizado posteriormente por el correo corporativo oficial)
            </p>
          </div>

          <div>
            <h4 className="text-base font-bold text-gray-900 mb-2">8. Conservación de los datos personales</h4>
            <p className="text-sm leading-relaxed mb-2">Los datos personales serán conservados:</p>
            <ul className="list-disc list-inside space-y-1 text-sm ml-2">
              <li>Durante la vigencia de la relación contractual con el cliente.</li>
              <li>Mientras exista una obligación legal de conservación (SUNAT, Migraciones u otras autoridades).</li>
              <li>Hasta que el titular retire su consentimiento, en el caso de comunicaciones promocionales.</li>
            </ul>
          </div>

          <div>
            <h4 className="text-base font-bold text-gray-900 mb-2">9. Política de cookies</h4>
            <p className="text-sm leading-relaxed mb-2">
              El sitio web de Selva Viva Amazon utiliza cookies y tecnologías similares con la finalidad de mejorar la
              experiencia del usuario y analizar el uso del sitio.
            </p>
            <p className="text-sm leading-relaxed">
              El usuario puede configurar su navegador para aceptar, rechazar o eliminar las cookies en cualquier
              momento.
            </p>
          </div>

          <div>
            <h4 className="text-base font-bold text-gray-900 mb-2">10. Actualización de la política de privacidad</h4>
            <p className="text-sm leading-relaxed mb-2">
              Selva Viva Amazon se reserva el derecho de modificar o actualizar la presente Política de Privacidad en
              caso de cambios normativos o mejoras internas.
            </p>
            <p className="text-sm leading-relaxed">
              La versión vigente será siempre la última publicada en el sitio web.
            </p>
          </div>
        </div>
      )
    }

    // Default content for other policies
    return <p className="text-sm text-gray-500">Contenido en construcción.</p>
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60"
      onClick={onClose}
      aria-modal="true"
      role="dialog"
    >
      <div
        className="relative bg-white rounded-lg shadow-2xl w-full max-w-2xl max-h-[85vh] md:max-h-[90vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <h2 className="text-2xl font-bold text-gray-900">{title}</h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 transition-colors p-1 rounded-full hover:bg-gray-100"
            aria-label="Cerrar modal"
          >
            <X className="h-6 w-6" />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6">{renderContent()}</div>

        {/* Footer */}
        <div className="p-6 border-t border-gray-200">
          <Button onClick={onClose} className="w-full bg-primary hover:bg-primary/90 text-white">
            Cerrar
          </Button>
        </div>
      </div>
    </div>
  )
}
