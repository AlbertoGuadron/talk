import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Política de Privacidad",
  description: "Política de privacidad de Digital Insights Latinamerica.",
  robots: { index: false },
};

export default function PoliticaPrivacidadPage() {
  return (
    <main className="min-h-screen py-16 px-4" style={{ background: "#060B1F" }}>
      <div className="max-w-3xl mx-auto">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-slate-400 hover:text-white text-sm mb-10 transition-colors"
        >
          ← Volver al inicio
        </Link>

        <h1 className="text-3xl font-bold text-white mb-2">
          Política de privacidad de Digital Insights
        </h1>
        <p className="text-slate-500 text-sm mb-10">
          Última actualización: 30 de noviembre de 2026
        </p>

        <div className="space-y-10 text-slate-300 leading-relaxed">
          <section>
            <h2 className="text-lg font-semibold text-white mb-3">
              1. Quiénes somos
            </h2>
            <p>
              Digital Insights Latinamerica (en adelante, "nosotros" o "la empresa") es
              responsable del tratamiento de los datos personales recabados a través de
              esta plataforma. Puedes contactarnos en:
            </p>
            <ul className="mt-3 space-y-1 text-slate-400">
              <li>Correo: info@digitalinsightsla.com</li>
              <li>Teléfono: +503 2508-3970</li>
            </ul>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-white mb-3">
              2. Qué datos recopilamos
            </h2>
            <p>Podemos recopilar los siguientes tipos de datos personales:</p>
            <ul className="mt-3 space-y-1 list-disc list-inside text-slate-400">
              <li>Nombre y apellido</li>
              <li>Correo electrónico y número de teléfono</li>
              <li>Nombre de empresa y cargo</li>
              <li>País de residencia o empresa</li>
              <li>
                Datos de navegación (dirección IP, tipo de navegador, páginas
                visitadas, tiempo de visita)
              </li>
              <li>
                Información proporcionada al solicitar una demostración o
                cotización
              </li>
            </ul>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-white mb-3">
              3. Cómo usamos tus datos
            </h2>
            <p>Utilizamos la información recopilada para:</p>
            <ul className="mt-3 space-y-1 list-disc list-inside text-slate-400">
              <li>Gestionar solicitudes de demostración o cotización</li>
              <li>
                Enviarte información comercial relacionada con nuestros
                productos y servicios (solo con tu consentimiento)
              </li>
              <li>Mejorar la experiencia de uso de nuestra plataforma</li>
              <li>Cumplir con obligaciones legales aplicables</li>
              <li>
                Realizar análisis estadísticos internos de forma anonimizada
              </li>
            </ul>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-white mb-3">
              4. Compartir información con terceros
            </h2>
            <p>
              No vendemos, alquilamos ni compartimos tu información personal con
              terceros con fines comerciales propios. Podemos compartir datos
              con proveedores de servicios que actúan en nuestro nombre
              (plataformas de correo, análisis web, almacenamiento en la nube),
              bajo estrictos acuerdos de confidencialidad. También podemos
              divulgar información cuando sea requerido por ley o autoridad
              competente.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-white mb-3">
              5. Retención de datos
            </h2>
            <p>
              Conservamos tus datos personales durante el tiempo necesario para
              cumplir con los fines para los que fueron recabados, o según lo
              exija la legislación aplicable. Una vez cumplido el propósito, los
              datos serán eliminados o anonimizados de forma segura.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-white mb-3">
              6. Tus derechos
            </h2>
            <p>
              Dependiendo de la legislación de tu país, puedes tener derecho a:
            </p>
            <ul className="mt-3 space-y-1 list-disc list-inside text-slate-400">
              <li>Acceder a los datos personales que tenemos sobre ti</li>
              <li>Solicitar la corrección de datos inexactos</li>
              <li>Solicitar la eliminación de tus datos</li>
              <li>Oponerte al tratamiento de tus datos</li>
              <li>
                Retirar tu consentimiento en cualquier momento (sin afectar la
                licitud del tratamiento previo)
              </li>
            </ul>
            <p className="mt-3">
              Para ejercer cualquiera de estos derechos, contáctanos en{" "}
              <a
                href="mailto:info@digitalinsightsla.com"
                className="text-blue-400 hover:text-blue-300 transition-colors"
              >
                info@digitalinsightsla.com
              </a>
              .
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-white mb-3">
              7. Seguridad de los datos
            </h2>
            <p>
              Implementamos medidas técnicas y organizativas apropiadas para
              proteger tu información contra accesos no autorizados, pérdida,
              alteración o divulgación. Sin embargo, ningún sistema de
              transmisión por Internet es completamente seguro, por lo que no
              podemos garantizar la seguridad absoluta.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-white mb-3">
              8. Cambios a esta política
            </h2>
            <p>
              Podemos actualizar esta política periódicamente. Cuando lo
              hagamos, revisaremos la fecha de "última actualización" al inicio
              del documento. Te recomendamos revisar esta página con
              regularidad. El uso continuado de nuestra plataforma después de
              cualquier modificación constituye tu aceptación de los cambios.
            </p>
          </section>
        </div>

        <div className="mt-12 pt-8 border-t border-white/5 text-slate-600 text-sm">
          © 2026 TALK by Digital Insights · Todos los derechos reservados
        </div>
      </div>
    </main>
  );
}
