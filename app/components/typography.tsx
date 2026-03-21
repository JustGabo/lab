import React, { ReactNode, ElementType, createElement } from 'react'

// Simple utility function to combine class names
const cn = (...classes: (string | undefined)[]) => {
  return classes.filter(Boolean).join(' ')
}

type TypographyVariant = 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6' | 'p' | 'small' | 'label'
type TypographyWeight = 'normal' | 'medium' | 'semibold' | 'bold'
type TypographyColor = 'default' | 'muted' | 'primary' | 'secondary' | 'error'

interface TypographyProps {
  variant?: TypographyVariant
  weight?: TypographyWeight
  color?: TypographyColor
  className?: string
  children: ReactNode
}

const Typography = ({
  variant = 'p',
  weight = 'normal',
  color = 'default',
  className,
  children,
}: TypographyProps) => {
  const variantStyles = {
    h1: 'text-4xl',
    h2: 'text-3xl',
    h3: 'text-2xl',
    h4: 'text-xl',
    h5: 'text-lg',
    h6: 'text-base',
    p: 'text-base',
    small: 'text-sm',
    label: 'text-sm',
  }

  const weightStyles = {
    normal: 'font-normal',
    medium: 'font-medium',
    semibold: 'font-semibold',
    bold: 'font-bold',
  }

  const colorStyles = {
    default: 'text-[#B1B1B1]',
    muted: 'text-gray-500 dark:text-gray-400',
    primary: 'text-blue-600 dark:text-blue-400',
    secondary: 'text-[#B1B1B1]',
    error: 'text-red-600 dark:text-red-400',
  }

  const componentMap: Record<TypographyVariant, ElementType> = {
    h1: 'h1',
    h2: 'h2',
    h3: 'h3',
    h4: 'h4',
    h5: 'h5',
    h6: 'h6',
    p: 'p',
    small: 'small',
    label: 'label',
  }

  const Component = componentMap[variant]

  return createElement(
    Component,
    {
      className: cn(
        variantStyles[variant],
        weightStyles[weight],
        colorStyles[color],
        className
      ),
    },
    children
  )
}

export default Typography