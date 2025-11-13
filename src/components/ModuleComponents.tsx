import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'
import { Lightbulb, BookOpen, TrendingUp, CheckCircle, AlertCircle } from 'lucide-react'

interface ConceptBoxProps {
  title: string
  children: ReactNode
  icon?: ReactNode
  className?: string
}

export function ConceptBox({ title, children, icon, className }: ConceptBoxProps) {
  return (
    <div className={cn("bg-gray-50 border-l-2 border-gray-900 rounded-lg p-6 my-6", className)}>
      <h3 className="text-xl font-semibold text-gray-900 mb-4 flex items-center gap-3">
        {icon || <BookOpen className="w-5 h-5" />}
        {title}
      </h3>
      <div className="text-gray-700 space-y-3 leading-relaxed">
        {children}
      </div>
    </div>
  )
}

interface ExampleBoxProps {
  title: string
  children: ReactNode
}

export function ExampleBox({ title, children }: ExampleBoxProps) {
  return (
    <div className="bg-white border border-gray-200 rounded-lg p-6 my-6">
      <h4 className="text-lg font-semibold text-gray-900 mb-3 flex items-center gap-2">
        <TrendingUp className="w-5 h-5" />
        {title}
      </h4>
      <div className="text-gray-600 space-y-3 text-sm leading-relaxed">
        {children}
      </div>
    </div>
  )
}

interface KeyPointProps {
  title: string
  children: ReactNode
}

export function KeyPoint({ title, children }: KeyPointProps) {
  return (
    <div className="bg-gray-900 text-white rounded-lg p-6 my-6">
      <h4 className="text-lg font-semibold mb-3 flex items-center gap-2">
        <Lightbulb className="w-5 h-5" />
        {title}
      </h4>
      <div className="text-gray-100 leading-relaxed">
        {children}
      </div>
    </div>
  )
}

interface ComparisonProps {
  withWeb: {
    title: string
    items: string[]
  }
  withoutWeb: {
    title: string
    items: string[]
  }
}

export function Comparison({ withWeb, withoutWeb }: ComparisonProps) {
  return (
    <div className="grid md:grid-cols-2 gap-4 my-6">
      <div className="bg-white border-2 border-gray-900 rounded-lg p-6">
        <h4 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
          <CheckCircle className="w-5 h-5" />
          {withWeb.title}
        </h4>
        <ul className="space-y-3">
          {withWeb.items.map((item, index) => (
            <li key={index} className="flex items-start gap-3 text-sm">
              <CheckCircle className="w-4 h-4 mt-0.5 flex-shrink-0" />
              <span className="text-gray-700 leading-relaxed">{item}</span>
            </li>
          ))}
        </ul>
      </div>
      <div className="bg-gray-50 border border-gray-300 rounded-lg p-6">
        <h4 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
          <AlertCircle className="w-5 h-5" />
          {withoutWeb.title}
        </h4>
        <ul className="space-y-3">
          {withoutWeb.items.map((item, index) => (
            <li key={index} className="flex items-start gap-3 text-sm">
              <span className="text-gray-400 mt-0.5 flex-shrink-0">—</span>
              <span className="text-gray-600 leading-relaxed">{item}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

interface StatCardProps {
  number: string
  label: string
}

export function StatCard({ number, label }: StatCardProps) {
  return (
    <div className="bg-white border border-gray-200 rounded-lg p-6 text-center hover:border-gray-900 transition-colors">
      <div className="text-4xl font-bold mb-2 text-gray-900">{number}</div>
      <div className="text-sm text-gray-600 leading-snug">{label}</div>
    </div>
  )
}

interface StatGridProps {
  stats: Array<{ number: string; label: string }>
}

export function StatGrid({ stats }: StatGridProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 my-6">
      {stats.map((stat, index) => (
        <StatCard key={index} {...stat} />
      ))}
    </div>
  )
}

interface ModuleHeaderProps {
  number: number
  title: string
}

export function ModuleHeader({ number, title }: ModuleHeaderProps) {
  return (
    <div className="mb-8 pb-6 border-b border-gray-200">
      <div className="flex items-center gap-3 mb-3">
        <div className="bg-gray-900 text-white rounded-lg w-10 h-10 flex items-center justify-center text-lg font-bold flex-shrink-0">
          {number}
        </div>
        <span className="text-sm font-medium text-gray-500 uppercase tracking-wider">Módulo {number}</span>
      </div>
      <h2 className="text-2xl md:text-3xl font-bold text-gray-900 tracking-tight">
        {title}
      </h2>
    </div>
  )
}
