import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type CSSProperties,
  type RefObject,
} from 'react'
import { createPortal } from 'react-dom'
import { ChevronDown } from './icons/ChevronIcons'
import { toPersianNumber } from '../utils/toPersianNumber'

interface PageSizeDropdownProps {
  pageSize: number
  pageSizeOptions: number[]
  onPageSizeChange: (pageSize: number) => void
  compact?: boolean
}

function PageSizeMenu({
  pageSize,
  pageSizeOptions,
  onSelect,
  style,
  menuRef,
}: {
  pageSize: number
  pageSizeOptions: number[]
  onSelect: (size: number) => void
  style: CSSProperties
  menuRef: RefObject<HTMLDivElement | null>
}) {
  return (
    <div
      ref={menuRef}
      className="ddt-page-size__menu ddt-page-size__menu--anchored"
      style={style}
      role="listbox"
      onMouseDown={(e) => e.stopPropagation()}
    >
      {pageSizeOptions.map((size) => (
        <button
          key={size}
          type="button"
          role="option"
          aria-selected={pageSize === size}
          onClick={(e) => {
            e.stopPropagation()
            onSelect(size)
          }}
          className={`ddt-page-size__option${pageSize === size ? ' ddt-page-size__option--active' : ''}`}
        >
          {toPersianNumber(size)}
        </button>
      ))}
    </div>
  )
}

export function PageSizeDropdown({
  pageSize,
  pageSizeOptions,
  onPageSizeChange,
  compact = false,
}: PageSizeDropdownProps) {
  const [isOpen, setIsOpen] = useState(false)
  const [menuStyle, setMenuStyle] = useState<CSSProperties>({ visibility: 'hidden' })
  const triggerRef = useRef<HTMLButtonElement>(null)
  const menuRef = useRef<HTMLDivElement>(null)

  const updatePosition = useCallback(() => {
    const el = triggerRef.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const menuHeightEstimate = pageSizeOptions.length * 40 + 16
    const spaceAbove = rect.top
    const openUp = spaceAbove > menuHeightEstimate || spaceAbove > rect.bottom

    setMenuStyle({
      position: 'fixed',
      left: rect.left,
      minWidth: Math.max(rect.width, 72),
      zIndex: 99999,
      visibility: 'visible',
      ...(openUp
        ? { top: rect.top - 6, transform: 'translateY(-100%)' }
        : { top: rect.bottom + 6 }),
    })
  }, [pageSizeOptions.length])

  useLayoutEffect(() => {
    if (!isOpen) return
    updatePosition()
    window.addEventListener('resize', updatePosition)
    window.addEventListener('scroll', updatePosition, true)
    return () => {
      window.removeEventListener('resize', updatePosition)
      window.removeEventListener('scroll', updatePosition, true)
    }
  }, [isOpen, updatePosition])

  useEffect(() => {
    if (!isOpen) return

    const handleOutsideClick = (event: MouseEvent) => {
      const target = event.target as Node
      if (triggerRef.current?.contains(target)) return
      if (menuRef.current?.contains(target)) return
      setIsOpen(false)
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setIsOpen(false)
    }

    // بعد از کلیک بازکننده ثبت شود تا همان کلیک منو را نبندد
    const timerId = window.setTimeout(() => {
      document.addEventListener('click', handleOutsideClick, true)
      document.addEventListener('keydown', handleKeyDown)
    }, 0)

    return () => {
      window.clearTimeout(timerId)
      document.removeEventListener('click', handleOutsideClick, true)
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [isOpen])

  const handleSelect = (size: number) => {
    setIsOpen(false)
    if (size === pageSize) return
    onPageSizeChange(size)
  }

  return (
    <div className="ddt-page-size">
      <button
        ref={triggerRef}
        type="button"
        onClick={(e) => {
          e.stopPropagation()
          setIsOpen((v) => !v)
        }}
        className={
          compact
            ? 'ddt-page-size__trigger ddt-page-size__trigger--compact'
            : 'ddt-page-size__trigger'
        }
        aria-expanded={isOpen}
        aria-haspopup="listbox"
      >
        <span>{toPersianNumber(pageSize)}</span>
        <ChevronDown
          className={`ddt-page-size__chevron${isOpen ? ' ddt-page-size__chevron--open' : ''}`}
        />
      </button>

      {isOpen &&
        typeof document !== 'undefined' &&
        createPortal(
          <PageSizeMenu
            pageSize={pageSize}
            pageSizeOptions={pageSizeOptions}
            onSelect={handleSelect}
            style={menuStyle}
            menuRef={menuRef}
          />,
          document.body,
        )}
    </div>
  )
}
