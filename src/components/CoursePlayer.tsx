import { useState, useEffect } from 'react'
import { Button } from './ui/button'
import { Progress } from './ui/progress'
import { Card, CardContent, CardHeader, CardTitle } from './ui/card'
import { ChevronLeft, ChevronRight, BookOpen, CheckCircle2 } from 'lucide-react'
import { Module1, Module2, Module3 } from './Modules'
import { Module4, Module5, Module6 } from './MoreModules'

interface Module {
  id: number
  title: string
  content: React.ReactNode
}

const modules: Module[] = [
  {
    id: 1,
    title: "¿Qué es una Página Web en el Contexto del Marketing?",
    content: <Module1 />
  },
  {
    id: 2,
    title: "Credibilidad y Profesionalismo",
    content: <Module2 />
  },
  {
    id: 3,
    title: "SEO y Visibilidad Orgánica",
    content: <Module3 />
  },
  {
    id: 4,
    title: "Conversión: De Visitante a Cliente",
    content: <Module4 />
  },
  {
    id: 5,
    title: "Recopilación de Datos e Inteligencia",
    content: <Module5 />
  },
  {
    id: 6,
    title: "Email Marketing y Construcción de Audiencia",
    content: <Module6 />
  }
]

export default function CoursePlayer() {
  const [currentModule, setCurrentModule] = useState(0)
  const progress = Math.round(((currentModule + 1) / modules.length) * 100)

  const handleNext = () => {
    if (currentModule < modules.length - 1) {
      setCurrentModule(currentModule + 1)
    }
  }

  const handlePrev = () => {
    if (currentModule > 0) {
      setCurrentModule(currentModule - 1)
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4">
      <div className="max-w-5xl mx-auto space-y-8">
        {/* Header */}
        <div className="text-center space-y-4 animate-fadeIn">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-black text-white mb-4">
            <BookOpen className="w-8 h-8" />
          </div>
          <div className="inline-block px-4 py-1.5 bg-gray-100 text-gray-700 text-sm font-medium rounded-full mb-2">
            Curso de marketing básico orientado a páginas web • Nivel Inicial
          </div>
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-gray-900">
            Cómo una Página Web Influye en el Marketing
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Aprende a usar tu presencia digital como herramienta estratégica de crecimiento
          </p>
        </div>

        {/* Progress Bar */}
        <Card className="border shadow-sm">
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-3">
              <span className="text-sm font-medium text-gray-700">Progreso del curso</span>
              <span className="text-sm font-semibold text-gray-900">{progress}%</span>
            </div>
            <Progress value={progress} />
            <div className="flex items-center gap-2 mt-3 text-sm text-gray-600">
              <CheckCircle2 className="w-4 h-4" />
              <span>Módulo {currentModule + 1} de {modules.length}</span>
            </div>
          </CardContent>
        </Card>

        {/* Module Content */}
        <Card className="border shadow-sm animate-fadeIn">
          <CardContent className="p-8 md:p-12">
            {modules[currentModule].content}
          </CardContent>

          {/* Navigation */}
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4 p-6 border-t bg-gray-50/50">
            <Button
              variant="outline"
              onClick={handlePrev}
              disabled={currentModule === 0}
              className="flex items-center gap-2 w-full sm:w-auto"
              size="lg"
            >
              <ChevronLeft className="w-4 h-4" />
              Anterior
            </Button>

            <span className="text-sm text-gray-600 font-medium order-first sm:order-none">
              {modules[currentModule].title}
            </span>

            <Button
              variant="default"
              onClick={handleNext}
              disabled={currentModule === modules.length - 1}
              className="flex items-center gap-2 w-full sm:w-auto"
              size="lg"
            >
              Siguiente
              <ChevronRight className="w-4 h-4" />
            </Button>
          </div>
        </Card>
      </div>
    </div>
  )
}
