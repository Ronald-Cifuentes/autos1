export const metadata = {
  title: 'Aviso legal',
  description: 'Aviso legal y condiciones de uso.',
};

export default function LegalPage() {
  return (
    <div className="container mx-auto px-4 py-12">
      <div className="max-w-2xl mx-auto prose prose-slate">
        <h1>Aviso legal</h1>
        <p>
          Este sitio web es propiedad de AutoPremium. El acceso y uso del sitio implica la aceptación de las presentes condiciones.
        </p>
        <h2>Propiedad intelectual</h2>
        <p>
          Todos los contenidos, diseños y códigos son propiedad de AutoPremium o de sus licenciantes.
        </p>
        <h2>Condiciones de uso</h2>
        <p>
          El usuario se compromete a hacer un uso adecuado de los contenidos y servicios ofrecidos a través de este sitio.
        </p>
      </div>
    </div>
  );
}
