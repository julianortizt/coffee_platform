import type { Metadata } from "next";
import { LegalDocument, type LegalSection } from "@/components/home/legal-document";

export const metadata: Metadata = {
  title: "Política de privacidad",
  description:
    "Política de tratamiento de datos personales de 444 CAFÉ S.A.S., conforme a la Ley 1581 de 2012 y el Decreto 1377 de 2013 de Colombia.",
};

const updated = "diciembre de 2026";

const sections: LegalSection[] = [
  {
    id: "responsable",
    title: "1. Responsable del tratamiento",
    body: (
      <>
        <p>
          El responsable del tratamiento de los datos personales recolectados a través de
          este sitio es <strong>444 CAFÉ S.A.S.</strong>, sociedad domiciliada en Cali,
          Valle del Cauca, Colombia, identificada con NIT 901.444.444-4, con dirección
          comercial en Calle 4 # 44-44, Barrio Granada, Cali.
        </p>
        <p>
          Para cualquier asunto relacionado con la protección de datos personales puedes
          escribir a{" "}
          <a href="mailto:hola@444cafe.com" className="underline decoration-bronze-500/60 underline-offset-2">
            hola@444cafe.com
          </a>{" "}
          o a{" "}
          <a href="mailto:datos@444cafe.com" className="underline decoration-bronze-500/60 underline-offset-2">
            datos@444cafe.com
          </a>
          . El horario de atención es de lunes a viernes, de 8:00 a 17:00, hora de Colombia
          (GMT-5).
        </p>
      </>
    ),
  },
  {
    id: "marco",
    title: "2. Marco normativo aplicable",
    body: (
      <>
        <p>
          Esta política se rige por la Constitución Política de Colombia, la Ley 1581 de
          2012, el Decreto 1377 de 2013, el Decreto 1074 de 2015 y las instrucciones de la
          Superintendencia de Industria y Comercio (SIC) en materia de protección de datos
          personales. Cuando resulte aplicable, también observamos la Ley 1266 de 2008
          sobre información financiera y crediticia.
        </p>
        <p>
          El tratamiento se realiza bajo los principios de legalidad, finalidad, libertad,
          veracidad, transparencia, acceso y circulación restringida, seguridad y
          confidencialidad.
        </p>
      </>
    ),
  },
  {
    id: "datos",
    title: "3. Qué datos recopilamos",
    body: (
      <>
        <p>Dependiendo de tu interacción con la plataforma, podemos tratar:</p>
        <ul>
          <li>
            <strong>Datos de identificación y contacto:</strong> nombre, correo
            electrónico, teléfono, ciudad, dirección de entrega y empresa.
          </li>
          <li>
            <strong>Datos transaccionales:</strong> productos adquiridos, cantidades,
            valores, estado del pedido, número de guía y dirección de despacho.
          </li>
          <li>
            <strong>Datos comerciales:</strong> país de destino, volumen estimado, tipo de
            café, Incoterm y requisitos documentales, cuando solicitas una cotización de
            exportación.
          </li>
          <li>
            <strong>Datos de navegación:</strong> dirección IP, tipo de dispositivo,
            páginas visitadas y preferencias de idioma o moneda, obtenidos mediante cookies
            y tecnologías similares.
          </li>
          <li>
            <strong>Comunicaciones:</strong> el contenido de los mensajes que envías por el
            formulario de contacto, correo electrónico o canales de atención.
          </li>
        </ul>
        <p>
          No solicitamos datos sensibles, datos de salud ni datos biométricos. Tampoco
          almacenamos números completos de tarjetas de crédito o débito; los pagos se
          procesan a través de pasarelas especializadas.
        </p>
      </>
    ),
  },
  {
    id: "finalidades",
    title: "4. Para qué usamos tus datos",
    body: (
      <>
        <p>Los datos personales se utilizan para las siguientes finalidades:</p>
        <ul>
          <li>Gestionar pedidos, pagos, facturación, despachos y devoluciones.</li>
          <li>Atender consultas, solicitudes de muestra y cotizaciones de exportación.</li>
          <li>Administrar suscripciones, preferencias de molienda y frecuencia de envío.</li>
          <li>Enviar comunicaciones comerciales y editoriales cuando hayas autorizado su recepción.</li>
          <li>Prevenir fraudes, verificar identidad y cumplir obligaciones legales o contables.</li>
          <li>Analizar el uso del sitio para mejorar la experiencia, sin elaborar perfiles que produzcan efectos jurídicos.</li>
          <li>Atender requerimientos de autoridades judiciales o administrativas competentes.</li>
        </ul>
        <p>
          No vendemos, alquilamos ni cedemos tus datos personales a terceros para
          finalidades distintas de las aquí descritas.
        </p>
      </>
    ),
  },
  {
    id: "autorizacion",
    title: "5. Autorización y base del tratamiento",
    body: (
      <>
        <p>
          Al enviar un formulario, crear una cuenta, realizar una compra o suscribirte al
          boletín, otorgas tu autorización previa, expresa e informada para el tratamiento
          de tus datos conforme a esta política. La autorización se conserva en los
          registros de la plataforma y puede revocarse en cualquier momento.
        </p>
        <p>
          Cuando el tratamiento sea necesario para ejecutar un contrato, cumplir una
          obligación legal o atender un interés legítimo, actuaremos con base en la
          normativa aplicable y limitaremos el uso a lo estrictamente necesario.
        </p>
      </>
    ),
  },
  {
    id: "derechos",
    title: "6. Derechos del titular",
    body: (
      <>
        <p>Como titular de los datos personales tienes derecho a:</p>
        <ul>
          <li>Conocer, actualizar y rectificar tus datos personales.</li>
          <li>Solicitar prueba de la autorización otorgada, salvo las excepciones legales.</li>
          <li>Ser informado sobre el uso que se ha dado a tus datos.</li>
          <li>Presentar quejas ante la Superintendencia de Industria y Comercio.</li>
          <li>Revocar la autorización y solicitar la supresión de los datos, cuando no exista un deber legal o contractual de conservarlos.</li>
          <li>Acceder de forma gratuita a tus datos personales.</li>
          <li>Oponerte al tratamiento para fines de marketing directo.</li>
        </ul>
      </>
    ),
  },
  {
    id: "ejercicio",
    title: "7. Cómo ejercer tus derechos",
    body: (
      <>
        <p>
          Puedes ejercer tus derechos enviando una solicitud a{" "}
          <a href="mailto:datos@444cafe.com" className="underline decoration-bronze-500/60 underline-offset-2">
            datos@444cafe.com
          </a>
          , indicando tu nombre completo, documento de identidad, correo de contacto y la
          petición concreta. Si actúas como apoderado, adjunta el poder correspondiente.
        </p>
        <ul>
          <li>Las consultas se atienden dentro de los quince (15) días hábiles siguientes a su recepción.</li>
          <li>Los reclamos se resuelven dentro de los quince (15) días hábiles siguientes; si no es posible, se informará el motivo y la nueva fecha, sin exceder ocho (8) días hábiles adicionales.</li>
          <li>La supresión de datos procede cuando no exista un deber legal o contractual de conservación.</li>
        </ul>
        <p>
          Si consideras que no hemos atendido correctamente tu solicitud, puedes acudir a
          la Superintendencia de Industria y Comercio, Delegatura para la Protección de
          Datos Personales, en Bogotá.
        </p>
      </>
    ),
  },
  {
    id: "conservacion",
    title: "8. Conservación y seguridad",
    body: (
      <>
        <p>
          Conservamos los datos durante el tiempo necesario para cumplir las finalidades
          autorizadas y las obligaciones legales, contables y tributarias aplicables. Los
          datos asociados a compras se conservan por el término exigido por la normativa
          comercial y fiscal colombiana; los datos de marketing se eliminan cuando revocas
          la autorización.
        </p>
        <p>
          Aplicamos medidas administrativas, técnicas y físicas razonables para proteger la
          información, incluidos controles de acceso, cifrado en tránsito, registros de
          auditoría y políticas internas de confidencialidad. Ningún sistema es
          absolutamente infalible; si ocurre un incidente relevante, lo comunicaremos a los
          titulares y a las autoridades cuando corresponda.
        </p>
      </>
    ),
  },
  {
    id: "encargados",
    title: "9. Encargados y transferencias internacionales",
    body: (
      <>
        <p>
          Para operar la plataforma podemos apoyarnos en proveedores de alojamiento,
          pasarelas de pago, servicios de correo, analítica y logística. Estos encargados
          tratan los datos por cuenta de 444 CAFÉ y bajo obligaciones contractuales de
          confidencialidad y seguridad.
        </p>
        <p>
          Algunos proveedores pueden estar ubicados fuera de Colombia. En esos casos
          verificamos que el país receptor cuente con niveles adecuados de protección o que
          existan garantías contractuales apropiadas, conforme a las reglas de transferencia
          internacional vigentes.
        </p>
      </>
    ),
  },
  {
    id: "cookies",
    title: "10. Cookies y tecnologías similares",
    body: (
      <>
        <p>
          Utilizamos cookies necesarias para el funcionamiento del sitio, recordar el
          idioma y la moneda, y mantener la sesión del carrito. También podemos usar cookies
          analíticas para entender cómo se navega la plataforma y mejorar el contenido.
        </p>
        <p>
          Puedes configurar tu navegador para bloquear o eliminar cookies. Ten en cuenta que
          algunas funciones, como el carrito o las preferencias de idioma, pueden dejar de
          funcionar correctamente.
        </p>
      </>
    ),
  },
  {
    id: "menores",
    title: "11. Menores de edad",
    body: (
      <p>
        La plataforma está dirigida a personas mayores de edad. No recolectamos
        conscientemente datos de menores de edad. Si detectamos un registro sin la
        autorización de su representante legal, procederemos a eliminarlo.
      </p>
    ),
  },
  {
    id: "cambios",
    title: "12. Cambios a esta política",
    body: (
      <p>
        Podemos actualizar esta política para reflejar cambios normativos, operativos o de
        tratamiento. La versión vigente estará siempre publicada en esta página con su
        fecha de actualización. Los cambios sustanciales se comunicarán por los canales de
        contacto registrados, cuando resulte exigible.
      </p>
    ),
  },
  {
    id: "vigencia",
    title: "13. Vigencia y contacto",
    body: (
      <>
        <p>
          Esta política rige a partir de su publicación y permanece vigente mientras 444
          CAFÉ trate datos personales. Las bases de datos se mantienen conforme a las
          finalidades descritas.
        </p>
        <p>
          Para consultas, reclamos o solicitudes relacionadas con privacidad, escríbenos a{" "}
          <a href="mailto:hola@444cafe.com" className="underline decoration-bronze-500/60 underline-offset-2">
            hola@444cafe.com
          </a>{" "}
          o a{" "}
          <a href="mailto:datos@444cafe.com" className="underline decoration-bronze-500/60 underline-offset-2">
            datos@444cafe.com
          </a>
          . También puedes visitarnos en Calle 4 # 44-44, Barrio Granada, Cali, con cita
          previa.
        </p>
      </>
    ),
  },
];

export default function PrivacidadPage() {
  return (
    <LegalDocument
      eyebrow="Legal · Privacidad"
      title={
        <>
          Política de tratamiento
          <br />
          <span className="display-italic text-bronze-300">de datos personales.</span>
        </>
      }
      intro="Cómo recolectamos, usamos y protegemos tus datos personales en 444 CAFÉ, conforme a la Ley 1581 de 2012 y demás normas colombianas aplicables."
      updated={updated}
      sections={sections}
      crossLink={{ href: "/legal/terminos", label: "Ver términos y condiciones" }}
    />
  );
}
