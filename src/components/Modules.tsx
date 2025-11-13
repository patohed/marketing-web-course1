import { ModuleHeader, ConceptBox, Comparison, KeyPoint, ExampleBox } from './ModuleComponents'
import { Home } from 'lucide-react'

export function Module1() {
  return (
    <div>
      <ModuleHeader number={1} title="¿Qué es una Página Web en el Contexto del Marketing?" />
      
      <ConceptBox title="Tu Casa Digital" icon={<Home className="w-6 h-6" />}>
        <p>Una página web es como tu local comercial, pero en internet. Es el único espacio digital que realmente te pertenece y controlás al 100%.</p>
      </ConceptBox>

      <Comparison
        withWeb={{
          title: "✅ Con Página Web",
          items: [
            "Controlás todo el contenido",
            "No dependés de algoritmos",
            "Abierto 24/7 sin límites",
            "Tu propio dominio (tumarca.com)",
            "Datos y estadísticas propias"
          ]
        }}
        withoutWeb={{
          title: "❌ Solo Redes Sociales",
          items: [
            "Las plataformas deciden qué ven tus seguidores",
            "Pueden cambiar reglas o desaparecer",
            "Límites de formato y contenido",
            "Competís con miles de distracciones",
            "No tenés control total de tus datos"
          ]
        }}
      />

      <KeyPoint title="Punto Clave">
        <p>Las redes sociales son excelentes para conectar con tu audiencia, pero tu página web es tu base de operaciones. Es donde llevás a la gente cuando quieren conocerte en serio.</p>
      </KeyPoint>

      <ExampleBox title="Ejemplo Real">
        <p><strong>Situación:</strong> María tiene una peluquería y solo usa Instagram.</p>
        <p><strong>Problema:</strong> Instagram cambia su algoritmo y ahora solo el 10% de sus seguidores ven sus publicaciones. Perdió visibilidad de un día para el otro.</p>
        <p><strong>Solución:</strong> Con una página web, María puede capturar emails, aparecer en Google cuando buscan "peluquería en [su zona]" y tener un sistema de reservas que funciona independientemente de las redes sociales.</p>
      </ExampleBox>
    </div>
  )
}

export function Module2() {
  return (
    <div>
      <ModuleHeader number={2} title="Credibilidad y Profesionalismo" />
      
      <ConceptBox title="Primera Impresión Digital">
        <p>En 2025, no tener página web es como no tener un local bien puesto. Los clientes investigan online antes de comprar, y tu sitio web es tu carta de presentación.</p>
      </ConceptBox>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 my-6">
        <div className="bg-white border border-gray-200 rounded-lg p-6 text-center hover:border-gray-900 transition-colors">
          <div className="text-4xl font-bold mb-2 text-gray-900">81%</div>
          <div className="text-sm text-gray-600 leading-snug">de las personas investigan online antes de comprar</div>
        </div>
        <div className="bg-white border border-gray-200 rounded-lg p-6 text-center hover:border-gray-900 transition-colors">
          <div className="text-4xl font-bold mb-2 text-gray-900">0.05s</div>
          <div className="text-sm text-gray-600 leading-snug">es lo que tarda alguien en formarse una opinión sobre tu sitio</div>
        </div>
        <div className="bg-white border border-gray-200 rounded-lg p-6 text-center hover:border-gray-900 transition-colors">
          <div className="text-4xl font-bold mb-2 text-gray-900">75%</div>
          <div className="text-sm text-gray-600 leading-snug">juzga la credibilidad de una empresa por su sitio web</div>
        </div>
      </div>

      <ConceptBox title="Elementos que Generan Confianza">
        <ul className="space-y-2 list-disc list-inside">
          <li><strong>Diseño profesional:</strong> Un sitio moderno y bien diseñado transmite que sos serio</li>
          <li><strong>Información clara:</strong> Dirección, teléfono, horarios, políticas</li>
          <li><strong>Testimonios reales:</strong> Opiniones de clientes verificables</li>
          <li><strong>Certificados de seguridad:</strong> HTTPS, sellos de confianza</li>
          <li><strong>Contenido actualizado:</strong> Blog, noticias, novedades recientes</li>
          <li><strong>Facilidad de contacto:</strong> Formularios, chat, múltiples vías</li>
        </ul>
      </ConceptBox>

      <ExampleBox title="Ejemplo Comparativo">
        <p><strong>Empresa A:</strong> Solo tiene una página de Facebook con información desactualizada y pocas publicaciones.</p>
        <p><strong>Empresa B:</strong> Tiene un sitio web profesional con casos de éxito, equipo presentado, blog con contenido útil y formulario de contacto.</p>
        <p><strong>Resultado:</strong> Cuando un cliente potencial busca en Google, encuentra ambas. ¿A cuál le va a escribir? La Empresa B transmite profesionalismo, mientras que la Empresa A genera dudas.</p>
      </ExampleBox>

      <KeyPoint title="Punto Clave">
        <p>Tu página web trabaja como vendedor silencioso. Mientras dormís, está generando confianza en personas que ni siquiera sabés que están evaluando trabajar con vos.</p>
      </KeyPoint>
    </div>
  )
}

export function Module3() {
  return (
    <div>
      <ModuleHeader number={3} title="SEO y Visibilidad Orgánica" />
      
      <ConceptBox title="¿Qué es SEO?">
        <p><strong>SEO (Search Engine Optimization)</strong> es el conjunto de técnicas para aparecer en los primeros resultados de Google cuando alguien busca lo que ofrecés.</p>
        <p className="mt-2">Es como poner tu negocio en la esquina más transitada de la ciudad, pero en el mundo digital.</p>
      </ConceptBox>

      <Comparison
        withWeb={{
          title: "🌟 Con Página Web y SEO",
          items: [
            "Aparecés en Google 24/7",
            "La gente te encuentra cuando busca tu servicio",
            "Tráfico \"gratuito\" y constante",
            "Crecimiento acumulativo (cada contenido suma)",
            "Te posicionás como experto en tu nicho"
          ]
        }}
        withoutWeb={{
          title: "🚫 Solo con Redes Sociales",
          items: [
            "No aparecés en búsquedas de Google",
            "Dependés de que te encuentren por casualidad",
            "Tenés que pagar publicidad constantemente",
            "El contenido \"muere\" rápido en el feed",
            "Muy difícil que te descubran nuevos clientes"
          ]
        }}
      />

      <ConceptBox title="Cómo Funciona el SEO">
        <p>Cuando alguien busca en Google "electricista en Buenos Aires", Google muestra páginas web que considera relevantes y confiables. Tu objetivo es estar entre esas primeras opciones.</p>
        
        <div className="mt-4">
          <strong>Factores importantes para SEO:</strong>
          <ul className="mt-2 space-y-2 list-disc list-inside">
            <li><strong>Contenido de calidad:</strong> Artículos útiles que respondan preguntas de tus clientes</li>
            <li><strong>Palabras clave:</strong> Usar los términos que tu público busca</li>
            <li><strong>Velocidad:</strong> Sitio rápido para mejorar experiencia</li>
            <li><strong>Mobile-friendly:</strong> Que funcione perfecto en celulares</li>
            <li><strong>Enlaces:</strong> Que otros sitios enlacen al tuyo (recomendaciones digitales)</li>
            <li><strong>Actualización constante:</strong> Google premia sitios activos</li>
          </ul>
        </div>
      </ConceptBox>

      <ExampleBox title="Valor Real del SEO">
        <p><strong>Caso:</strong> Un contador en Córdoba optimiza su web para aparecer en búsquedas locales.</p>
        <p className="mt-2"><strong>Resultados después de 6 meses:</strong></p>
        <ul className="mt-2 space-y-1 list-disc list-inside">
          <li>50 visitas mensuales desde Google → 5 consultas → 2 clientes nuevos/mes</li>
          <li>Cliente promedio factura $500.000/año</li>
          <li>Ganancia: $1.000.000/año de clientes que "llegaron solos"</li>
          <li>Costo: Solo el tiempo invertido en crear contenido</li>
        </ul>
        <p className="mt-3"><strong>Alternativa sin web:</strong> Para conseguir la misma cantidad de clientes solo con publicidad paga, tendría que gastar mínimo $300.000/año en ads.</p>
      </ExampleBox>

      <KeyPoint title="Punto Clave">
        <p>El SEO es una inversión a largo plazo. Los primeros meses requieren trabajo sin ver resultados inmediatos, pero después generás tráfico constante sin pagar por cada click.</p>
      </KeyPoint>
    </div>
  )
}
