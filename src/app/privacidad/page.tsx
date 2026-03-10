export const metadata = {
  title: 'Privacidad',
  description: 'Política de privacidad y protección de datos.',
};

export default function PrivacyPage() {
  return (
    <div className="container mx-auto px-4 py-12">
      <div className="max-w-2xl mx-auto prose prose-slate">
        <h1>Política de privacidad</h1>
        <p>
          En AutoPremium respetamos tu privacidad. Esta política describe cómo recopilamos, usamos y protegemos tu información.
        </p>
        <h2>Datos que recopilamos</h2>
        <p>
          Recopilamos información que nos proporcionas al completar formularios: nombre, email, teléfono y datos relacionados con solicitudes de crédito, trade-in o reservas.
        </p>
        <h2>Uso de los datos</h2>
        <p>
          Utilizamos tus datos para procesar solicitudes, contactarte y mejorar nuestros servicios. No vendemos tu información a terceros.
        </p>
        <h2>Contacto</h2>
        <p>
          Para ejercer tus derechos sobre tus datos personales, contáctanos por los canales indicados en el sitio.
        </p>
      </div>
    </div>
  );
}
