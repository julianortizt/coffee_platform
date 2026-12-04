import type { Metadata } from "next";
import { LegalDocument, type LegalSection } from "@/components/home/legal-document";

export const metadata: Metadata = {
  title: "Términos y condiciones",
  description:
    "Términos y condiciones de uso y compra de 444 CAFÉ S.A.S.: pedidos, precios, envíos, retracto, garantías, suscripciones y exportación.",
};

const updated = "diciembre de 2026";

const sections: LegalSection[] = [
  {
    id: "identificacion",
    title: "1. Identificación del prestador",
    body: (
      <>
        <p>
          Este sitio es operado por <strong>444 CAFÉ S.A.S.</strong>, sociedad constituida
          en Colombia, con NIT 901.444.444-4 y domicilio en Calle 4 # 44-44, Barrio
          Granada, Cali, Valle del Cauca. Correo de atención:{" "}
          <a href="mailto:hola@444cafe.com" className="underline decoration-bronze-500/60 underline-offset-2">
            hola@444cafe.com
          </a>
          . Teléfono: +57 (602) 444 4444.
        </p>
        <p>
          Las referencias a «444 CAFÉ», «nosotros» o «la marca» aluden a la sociedad
          mencionada. Las referencias a «el sitio» incluyen la plataforma web, la tienda
          nacional, el portal de exportación y cualquier servicio digital asociado.
        </p>
      </>
    ),
  },
  {
    id: "aceptacion",
    title: "2. Aceptación de los términos",
    body: (
      <>
        <p>
          El acceso y uso del sitio implican la aceptación de estos términos y condiciones,
          así como de la Política de tratamiento de datos personales. Si no estás de
          acuerdo, debes abstenerte de utilizar la plataforma y sus servicios.
        </p>
        <p>
          Estos términos se aplican a consumidores, empresas, importadores, tostadores y
          distribuidores que interactúen con el sitio. Cuando exista un contrato específico
          firmado con un cliente de exportación, prevalecerán las condiciones de ese
          contrato sobre las disposiciones generales aquí contenidas.
        </p>
      </>
    ),
  },
  {
    id: "objeto",
    title: "3. Objeto y alcance del sitio",
    body: (
      <>
        <p>
          444 CAFÉ comercializa café de especialidad colombiano, productos asociados y
          servicios de exportación. El sitio presenta el catálogo, la información de origen,
          la trazabilidad de los lotes y los canales de contacto comercial.
        </p>
        <p>
          <strong>Aviso de demostración:</strong> esta plataforma es un entorno de
          demostración. Los precios, inventarios, puntajes, certificaciones, documentos y
          datos de productores son ilustrativos y no constituyen una oferta vinculante. Las
          compras y cotizaciones generadas en el sitio no producen efectos contractuales
          reales.
        </p>
      </>
    ),
  },
  {
    id: "productos",
    title: "4. Productos y disponibilidad",
    body: (
      <>
        <p>
          La disponibilidad de cada café depende de la cosecha, el lote y el inventario
          vigente. Las fichas de producto indican región, finca, variedad, proceso, altura,
          puntaje y fecha de tostión de referencia.
        </p>
        <p>
          Las imágenes son ilustrativas. El empaque puede variar por temporada, lote o
          disponibilidad de materiales, sin afectar la cantidad neta ni las características
          esenciales del producto. Si un producto no está disponible después de tu compra,
          te contactaremos para ofrecer un reemplazo equivalente o el reembolso
          correspondiente.
        </p>
      </>
    ),
  },
  {
    id: "precios",
    title: "5. Precios, moneda e impuestos",
    body: (
      <>
        <p>
          Los precios de la tienda nacional se expresan en pesos colombianos (COP) e
          incluyen los impuestos aplicables, salvo indicación contraria. Los precios de
          exportación se expresan en dólares estadounidenses (USD) y son indicativos: no
          incluyen fletes, seguros, aranceles ni gastos de destino, y se confirman mediante
          cotización formal.
        </p>
        <p>
          Podemos modificar los precios en cualquier momento. El precio aplicable a tu
          pedido será el vigente al momento de la confirmación de la compra. Los errores
          evidentes de precio o digitación no obligan a 444 CAFÉ cuando sean manifiestos y
          hayan sido corregidos antes del despacho.
        </p>
      </>
    ),
  },
  {
    id: "pedidos",
    title: "6. Pedidos y pagos",
    body: (
      <>
        <p>
          Un pedido se considera confirmado cuando el pago es aprobado y recibes el correo
          de confirmación. Nos reservamos el derecho de rechazar pedidos por sospecha de
          fraude, error manifiesto, falta de disponibilidad o incumplimiento de estos
          términos.
        </p>
        <p>
          Los pagos se procesan mediante pasarelas especializadas. 444 CAFÉ no almacena
          números completos de tarjetas ni códigos de seguridad. La facturación se emite
          conforme a la normativa colombiana y se envía al correo registrado.
        </p>
      </>
    ),
  },
  {
    id: "envios",
    title: "7. Envíos y entregas",
    body: (
      <>
        <p>
          Los despachos nacionales se realizan desde Cali en un plazo de uno a dos (1–2)
          días hábiles después de la confirmación del pago. Los tiempos de transporte
          dependen del operador logístico y del destino: entre dos y cuatro (2–4) días
          hábiles en ciudades principales y hasta seis (6) días hábiles en zonas rurales.
        </p>
        <p>
          El riesgo de pérdida o daño se transfiere conforme a las condiciones del operador
          y la ley aplicable. Si el pedido llega incompleto, averiado o con signos de
          manipulación, debes reportarlo dentro de los cinco (5) días calendario siguientes
          a la entrega, conservando el empaque y las evidencias fotográficas.
        </p>
        <p>
          Para envíos internacionales, las condiciones de entrega, riesgo y responsabilidad
          se definen en la cotización y en el Incoterm pactado.
        </p>
      </>
    ),
  },
  {
    id: "retracto",
    title: "8. Derecho de retracto",
    body: (
      <>
        <p>
          En compras realizadas por canales no presenciales, como titular consumidor tienes
          derecho de retracto dentro de los cinco (5) días hábiles siguientes a la entrega
          del producto, conforme al Estatuto del Consumidor (Ley 1480 de 2011).
        </p>
        <p>
          Para ejercerlo, escribe a{" "}
          <a href="mailto:hola@444cafe.com" className="underline decoration-bronze-500/60 underline-offset-2">
            hola@444cafe.com
          </a>{" "}
          con el número de pedido y el motivo. El producto debe devolverse en su empaque
          original, sin abrir y en condiciones aptas para la reventa. Los costos de
          devolución se asumen conforme a la ley. El reembolso se realiza por el mismo medio
          de pago, dentro de los treinta (30) días calendario siguientes.
        </p>
        <p>
          El derecho de retracto no aplica a productos personalizados, perecederos, abiertos
          por razones de higiene ni a aquellos adquiridos mediante contrato de exportación
          con condiciones específicas.
        </p>
      </>
    ),
  },
  {
    id: "garantias",
    title: "9. Garantías y devoluciones",
    body: (
      <>
        <p>
          Todos los productos cuentan con la garantía legal por calidad, idoneidad y
          seguridad. Si el café presenta un defecto distinto de las variaciones naturales de
          sabor u origen, puedes solicitar la reparación, el reemplazo o la devolución,
          según corresponda.
        </p>
        <p>
          Las diferencias de perfil sensorial entre cosechas, los cambios de molienda
          solicitados por el cliente y el almacenamiento inadecuado después de la entrega no
          constituyen defectos de calidad. Recomendamos conservar el café en un recipiente
          hermético, lejos de la luz, el calor y la humedad, y consumirlo dentro de los
          plazos indicados en el empaque.
        </p>
      </>
    ),
  },
  {
    id: "suscripciones",
    title: "10. Suscripciones",
    body: (
      <>
        <p>
          Las suscripciones se renuevan según la frecuencia elegida y pueden pausarse,
          modificarse o cancelarse antes de la fecha de cada despacho. No existe permanencia
          mínima ni penalidad por cancelación.
        </p>
        <p>
          Si un pago recurrente es rechazado, intentaremos contactarte antes de suspender el
          envío. Los cambios de dirección deben informarse con al menos cuarenta y ocho (48)
          horas de anticipación a la fecha de despacho.
        </p>
      </>
    ),
  },
  {
    id: "exportacion",
    title: "11. Exportación y compras mayoristas",
    body: (
      <>
        <p>
          Las operaciones de exportación se rigen por la cotización formal, la confirmación
          de pedido y el contrato suscrito entre las partes. La cotización indica producto,
          cantidad, empaque, Incoterm, puerto, plazo de entrega y documentos incluidos.
        </p>
        <p>
          Los pedidos mínimos (MOQ), disponibilidad y precios indicativos publicados en el
          portal son referencias comerciales y pueden variar según cosecha, destino y
          logística. El comprador es responsable de verificar los requisitos de importación,
          etiquetado, aranceles y licencias de su país.
        </p>
        <p>
          444 CAFÉ no garantiza aprobaciones regulatorias, sanitarias o aduaneras en el país
          de destino. Nos comprometemos a entregar la documentación verificable que obre en
          el expediente de cada lote y a informar con transparencia el estado de las
          certificaciones.
        </p>
      </>
    ),
  },
  {
    id: "propiedad",
    title: "12. Propiedad intelectual",
    body: (
      <>
        <p>
          La marca 444 CAFÉ, el emblema, los textos editoriales, las ilustraciones, las
          fichas técnicas, las fotografías y el diseño del sitio están protegidos por
          derechos de propiedad intelectual. Su reproducción, distribución o uso comercial
          requiere autorización previa y escrita.
        </p>
        <p>
          Puedes compartir enlaces al sitio y citar fragmentos con atribución adecuada. No
          está permitido modificar, descompilar, extraer datos de forma masiva ni utilizar
          la marca de manera que genere confusión sobre el origen o el patrocinio de un
          producto.
        </p>
      </>
    ),
  },
  {
    id: "uso",
    title: "13. Uso permitido del sitio",
    body: (
      <>
        <p>Al usar la plataforma te comprometes a no:</p>
        <ul>
          <li>Introducir información falsa, fraudulenta o de terceros sin autorización.</li>
          <li>Interferir con la seguridad, el funcionamiento o la disponibilidad del sitio.</li>
          <li>Extraer datos de forma automatizada sin consentimiento expreso.</li>
          <li>Utilizar el sitio para fines ilícitos o contrarios a la buena fe comercial.</li>
        </ul>
        <p>
          Podemos suspender o cancelar el acceso cuando detectemos un uso abusivo o un
          incumplimiento de estos términos, sin perjuicio de las acciones legales
          correspondientes.
        </p>
      </>
    ),
  },
  {
    id: "datos",
    title: "14. Protección de datos personales",
    body: (
      <p>
        El tratamiento de datos personales se rige por nuestra{" "}
        <a href="/legal/privacidad" className="underline decoration-bronze-500/60 underline-offset-2">
          Política de tratamiento de datos personales
        </a>
        , que forma parte integral de estos términos. Allí se describen los datos
        recolectados, las finalidades, los derechos del titular y los canales para
        ejercerlos.
      </p>
    ),
  },
  {
    id: "responsabilidad",
    title: "15. Limitación de responsabilidad",
    body: (
      <>
        <p>
          El sitio se ofrece «tal como está». Realizamos esfuerzos razonables para mantener
          la información actualizada y la plataforma disponible, pero no garantizamos que el
          acceso sea ininterrumpido ni que esté libre de errores.
        </p>
        <p>
          En la medida permitida por la ley, 444 CAFÉ no responde por daños indirectos,
          lucro cesante o perjuicios derivados del uso indebido del sitio, de la
          interpretación de datos ilustrativos de demostración o de la imposibilidad de
          acceder a la plataforma por causas ajenas a su control.
        </p>
        <p>
          Nada en estos términos limita los derechos que la ley colombiana reconoce
          irrenunciablemente a los consumidores.
        </p>
      </>
    ),
  },
  {
    id: "ley",
    title: "16. Ley aplicable y resolución de conflictos",
    body: (
      <>
        <p>
          Estos términos se rigen por las leyes de la República de Colombia. Cualquier
          controversia se resolverá preferentemente mediante comunicación directa y buena fe
          entre las partes.
        </p>
        <p>
          Si no se alcanza un acuerdo, las partes podrán acudir a la Superintendencia de
          Industria y Comercio, a la jurisdicción ordinaria de Cali o a un mecanismo
          alternativo de resolución de conflictos, según la naturaleza del asunto y la
          calidad de las partes.
        </p>
      </>
    ),
  },
  {
    id: "modificaciones",
    title: "17. Modificaciones",
    body: (
      <p>
        Podemos actualizar estos términos para reflejar cambios legales, operativos o
        comerciales. La versión vigente estará publicada en esta página con su fecha de
        actualización. El uso continuado del sitio después de una modificación implica la
        aceptación de la nueva versión.
      </p>
    ),
  },
  {
    id: "contacto",
    title: "18. Contacto",
    body: (
      <>
        <p>
          Para consultas sobre estos términos, pedidos, garantías o exportaciones, escríbenos
          a{" "}
          <a href="mailto:hola@444cafe.com" className="underline decoration-bronze-500/60 underline-offset-2">
            hola@444cafe.com
          </a>{" "}
          o a{" "}
          <a href="mailto:export@444cafe.com" className="underline decoration-bronze-500/60 underline-offset-2">
            export@444cafe.com
          </a>
          . También puedes llamarnos al +57 (602) 444 4444, de lunes a viernes en horario
          de Colombia (GMT-5).
        </p>
      </>
    ),
  },
];

export default function TerminosPage() {
  return (
    <LegalDocument
      eyebrow="Legal · Términos"
      title={
        <>
          Términos y
          <br />
          <span className="display-italic text-bronze-300">condiciones.</span>
        </>
      }
      intro="Reglas de uso del sitio, compra de productos, suscripciones y operaciones de exportación de 444 CAFÉ, conforme a la legislación colombiana."
      updated={updated}
      sections={sections}
      crossLink={{ href: "/legal/privacidad", label: "Ver política de privacidad" }}
    />
  );
}
