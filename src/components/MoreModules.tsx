import { ModuleHeader, ConceptBox, Comparison, KeyPoint, ExampleBox } from './ModuleComponents'
import { Target } from 'lucide-react'

export function Module4() {
  return (
    <div>
      <ModuleHeader number={4} title="Conversión: De Visitante a Cliente" />
      
      <ConceptBox title="¿Qué es la Conversión?" icon={<Target className="w-6 h-6" />}>
        <p><strong>Conversión</strong> es cuando un visitante realiza la acción que querés: comprar, agendar una reunión, dejar su email, llamarte, etc.</p>
        <p className="mt-2">Tu página web es una máquina de conversión diseñada específicamente para guiar al visitante hacia esa acción.</p>
      </ConceptBox>

      <ConceptBox title="El Camino del Cliente">
        <div className="bg-white p-6 rounded-lg mt-4">
          <ol className="space-y-3 text-lg">
            <li className="flex items-start gap-3">
              <span className="bg-purple-600 text-white rounded-full w-8 h-8 flex items-center justify-center flex-shrink-0 font-bold">1</span>
              <div><strong>Atracción:</strong> El cliente llega a tu sitio (Google, redes, publicidad)</div>
            </li>
            <li className="flex items-start gap-3">
              <span className="bg-purple-600 text-white rounded-full w-8 h-8 flex items-center justify-center flex-shrink-0 font-bold">2</span>
              <div><strong>Interés:</strong> Encuentra contenido relevante que lo engancha</div>
            </li>
            <li className="flex items-start gap-3">
              <span className="bg-purple-600 text-white rounded-full w-8 h-8 flex items-center justify-center flex-shrink-0 font-bold">3</span>
              <div><strong>Deseo:</strong> Ve beneficios claros de tu producto/servicio</div>
            </li>
            <li className="flex items-start gap-3">
              <span className="bg-purple-600 text-white rounded-full w-8 h-8 flex items-center justify-center flex-shrink-0 font-bold">4</span>
              <div><strong>Acción:</strong> Realiza la conversión (compra, contacto, registro)</div>
            </li>
          </ol>
        </div>
      </ConceptBox>

      <ConceptBox title="Elementos que Aumentan la Conversión">
        <ul className="space-y-2 list-disc list-inside">
          <li><strong>Llamados a la acción claros (CTA):</strong> Botones visibles como "Reservar Turno", "Solicitar Presupuesto"</li>
          <li><strong>Formularios simples:</strong> Solo pedís la información esencial</li>
          <li><strong>Prueba social:</strong> Testimonios, casos de éxito, cantidad de clientes</li>
          <li><strong>Urgencia y escasez:</strong> "Últimas 3 vacantes", "Oferta por tiempo limitado"</li>
          <li><strong>Garantías:</strong> "Devolución sin preguntas", "Primera consulta gratis"</li>
          <li><strong>Chat en vivo:</strong> Responder dudas en tiempo real</li>
          <li><strong>Diseño sin distracciones:</strong> El visitante ve claramente qué hacer</li>
        </ul>
      </ConceptBox>

      <Comparison
        withWeb={{
          title: "🌐 Tu Página Web",
          items: [
            "Cero distracciones, el visitante está enfocado en vos",
            "Diseñás el recorrido perfecto",
            "Total libertad creativa",
            "Medís cada paso del proceso"
          ]
        }}
        withoutWeb={{
          title: "📱 Redes Sociales",
          items: [
            "Competís con notificaciones y otros contenidos",
            "No controlás el recorrido del usuario",
            "Limitaciones de formato",
            "Difícil trackear conversiones exactas"
          ]
        }}
      />

      <ExampleBox title="Ejemplo con Números">
        <p><strong>Sitio web de un entrenador personal:</strong></p>
        <ul className="mt-2 space-y-1 list-disc list-inside">
          <li>1000 visitantes mensuales</li>
          <li>Tasa de conversión: 3% → 30 consultas</li>
          <li>De esas 30, cierra 10 clientes → 33%</li>
          <li>Cada cliente paga $50.000/mes promedio</li>
          <li><strong>Resultado: $500.000 mensuales generados por la web</strong></li>
        </ul>
        <p className="mt-3"><strong>Mejora solo el 1% en conversión:</strong></p>
        <ul className="mt-2 space-y-1 list-disc list-inside">
          <li>4% conversión → 40 consultas → 13 clientes</li>
          <li><strong>$650.000 mensuales → $150.000 más al mes</strong></li>
        </ul>
      </ExampleBox>

      <KeyPoint title="Punto Clave">
        <p>Tu página web no es solo informativa, es una herramienta de ventas activa. Cada elemento debe estar diseñado estratégicamente para mover al visitante hacia la conversión.</p>
      </KeyPoint>
    </div>
  )
}

export function Module5() {
  return (
    <div>
      <ModuleHeader number={5} title="Recopilación de Datos e Inteligencia" />
      
      <ConceptBox title="El Poder de los Datos">
        <p>Con herramientas como Google Analytics, tu página web te da información detallada sobre quién te visita, qué les interesa y cómo se comportan. Esto es ORO para mejorar tu marketing.</p>
      </ConceptBox>

      <ConceptBox title="Qué Podés Saber con Analytics">
        <ul className="space-y-2 list-disc list-inside">
          <li><strong>¿Cuántas personas te visitan?</strong> Tráfico diario, semanal, mensual</li>
          <li><strong>¿De dónde vienen?</strong> Google, redes sociales, publicidad, directo</li>
          <li><strong>¿Qué páginas ven más?</strong> Qué contenido les interesa</li>
          <li><strong>¿Cuánto tiempo se quedan?</strong> Si el contenido los engancha</li>
          <li><strong>¿En qué punto se van?</strong> Dónde perdés visitantes</li>
          <li><strong>¿Qué dispositivos usan?</strong> Celular, tablet, computadora</li>
          <li><strong>¿Desde dónde te visitan?</strong> Ciudad, país, región</li>
          <li><strong>¿Qué buscan en Google para encontrarte?</strong> Palabras clave efectivas</li>
        </ul>
      </ConceptBox>

      <ExampleBox title="Ejemplo de Uso de Datos">
        <p><strong>Situación:</strong> Una tienda de ropa tiene su web hace 3 meses.</p>
        <p className="mt-2"><strong>Descubrimientos con Analytics:</strong></p>
        <ul className="mt-2 space-y-1 list-disc list-inside">
          <li>70% del tráfico viene de celulares, pero la tasa de conversión en móvil es 1% vs 5% en desktop</li>
          <li>La página "Cómo elegir tu talla" es la más visitada</li>
          <li>El 80% abandona el carrito en el paso del formulario de envío</li>
        </ul>
        <p className="mt-3"><strong>Acciones tomadas:</strong></p>
        <ul className="mt-2 space-y-1 list-disc list-inside">
          <li>Optimizó la experiencia móvil → conversión móvil subió a 3.5%</li>
          <li>Creó más contenido de guías → tráfico orgánico aumentó 40%</li>
          <li>Simplificó el checkout → abandonos bajaron a 50%</li>
        </ul>
        <p className="mt-3"><strong>Resultado:</strong> Ventas online aumentaron 250% en 2 meses, solo con ajustes basados en datos.</p>
      </ExampleBox>

      <Comparison
        withWeb={{
          title: "📈 Con Analítica Web",
          items: [
            "Decisiones basadas en datos reales",
            "Optimizás lo que funciona",
            "Invertís eficientemente",
            "Mejorás continuamente"
          ]
        }}
        withoutWeb={{
          title: "❓ Sin Analítica Web",
          items: [
            "Tomás decisiones \"a ojo\"",
            "No sabés qué funciona",
            "Desperdiciás presupuesto",
            "Dependés de suposiciones"
          ]
        }}
      />

      <KeyPoint title="Punto Clave">
        <p>Los datos que te da tu web son como tener una ventana directa a la mente de tus clientes. En redes sociales tenés mucho menos acceso a esta información, y en negocios físicos prácticamente nada.</p>
      </KeyPoint>
    </div>
  )
}

export function Module6() {
  return (
    <div>
      <ModuleHeader number={6} title="Email Marketing y Construcción de Audiencia" />
      
      <ConceptBox title="Tu Lista de Email: Tu Activo Más Valioso">
        <p>Una lista de emails es como tener los números de teléfono de todos tus clientes potenciales. Podés contactarlos cuando quieras, sin depender de algoritmos ni pagar por cada mensaje.</p>
      </ConceptBox>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 my-6">
        <div className="bg-white border border-gray-200 rounded-lg p-6 text-center hover:border-gray-900 transition-colors">
          <div className="text-4xl font-bold mb-2 text-gray-900">$42</div>
          <div className="text-sm text-gray-600 leading-snug">retorno por cada $1 invertido en email marketing</div>
        </div>
        <div className="bg-white border border-gray-200 rounded-lg p-6 text-center hover:border-gray-900 transition-colors">
          <div className="text-4xl font-bold mb-2 text-gray-900">4x</div>
          <div className="text-sm text-gray-600 leading-snug">más efectivo que redes sociales para convertir</div>
        </div>
      </div>

      <ConceptBox title="Cómo Tu Web Construye Tu Lista">
        <ul className="space-y-2 list-disc list-inside">
          <li><strong>Lead magnets:</strong> Guías gratis, descuentos, contenido exclusivo a cambio del email</li>
          <li><strong>Pop-ups estratégicos:</strong> Ofrecé algo valioso cuando el visitante está por irse</li>
          <li><strong>Formularios de suscripción:</strong> En lugares clave de tu sitio</li>
          <li><strong>Contenido de calidad:</strong> Blog que hace que la gente quiera seguirte</li>
        </ul>
      </ConceptBox>

      <ExampleBox title="El Poder del Email Marketing">
        <p><strong>Caso:</strong> Una consultora de marketing digital.</p>
        <p className="mt-2"><strong>Estrategia:</strong></p>
        <ul className="mt-2 space-y-1 list-disc list-inside">
          <li>Ofrece un "Kit de Herramientas de Marketing Gratuito" en su web</li>
          <li>Captura 200 emails mensuales</li>
          <li>Envía un newsletter semanal con consejos valiosos</li>
          <li>Cada 3 meses hace una promoción especial</li>
        </ul>
        <p className="mt-3"><strong>Resultados:</strong></p>
        <ul className="mt-2 space-y-1 list-disc list-inside">
          <li>Tasa de apertura: 35% (muy buena)</li>
          <li>Por cada campaña promocional consigue 3-5 clientes nuevos</li>
          <li>Cliente promedio: $200.000 en servicios</li>
          <li><strong>Solo con email marketing genera $2.400.000 - $4.000.000/año</strong></li>
        </ul>
      </ExampleBox>

      <Comparison
        withWeb={{
          title: "✉️ Con Email Marketing",
          items: [
            "Comunicación directa con tu audiencia",
            "Controlás cuándo y qué enviar",
            "Segmentás por intereses y comportamiento",
            "Automatizás secuencias de venta",
            "Es TU lista, nadie te la puede quitar"
          ]
        }}
        withoutWeb={{
          title: "📱 Solo Redes Sociales",
          items: [
            "Algoritmos deciden quién ve tus posts",
            "Alcance orgánico cada vez menor",
            "No podés exportar tus seguidores",
            "Si cierran tu cuenta, perdés todo",
            "Dependencia total de la plataforma"
          ]
        }}
      />

      <KeyPoint title="Punto Clave">
        <p>Tu lista de emails es el único activo de marketing que realmente te pertenece. Mientras las redes sociales van y vienen, tu lista es tuya para siempre y te da acceso directo a tu audiencia.</p>
      </KeyPoint>

      <div className="mt-10 p-10 bg-gray-900 text-white rounded-xl text-center border-2 border-gray-900">
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-white text-gray-900 mb-6">
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-8 h-8">
            <path strokeLinecap="round" strokeLinejoin="round" d="M4.26 10.147a60.436 60.436 0 00-.491 6.347A48.627 48.627 0 0112 20.904a48.627 48.627 0 018.232-4.41 60.46 60.46 0 00-.491-6.347m-15.482 0a50.57 50.57 0 00-2.658-.813A59.905 59.905 0 0112 3.493a59.902 59.902 0 0110.399 5.84c-.896.248-1.783.52-2.658.814m-15.482 0A50.697 50.697 0 0112 13.489a50.702 50.702 0 017.74-3.342M6.75 15a.75.75 0 100-1.5.75.75 0 000 1.5zm0 0v-3.675A55.378 55.378 0 0112 8.443m-7.007 11.55A5.981 5.981 0 006.75 15.75v-1.5" />
          </svg>
        </div>
        <h2 className="text-3xl md:text-4xl font-bold mb-4">¡Felicitaciones!</h2>
        <p className="text-lg mb-2 text-gray-100">Has completado el curso</p>
        <p className="text-base text-gray-300 max-w-2xl mx-auto leading-relaxed">Ahora entendés por qué una página web no es solo "estar en internet", sino una herramienta estratégica fundamental para el crecimiento de tu negocio.</p>
      </div>
    </div>
  )
}
