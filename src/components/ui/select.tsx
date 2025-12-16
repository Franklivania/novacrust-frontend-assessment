import React, {
  createContext,
  useContext,
  useMemo,
  useState,
  useRef,
  useCallback,
  useEffect,
} from "react";

import { cn } from "@/lib/utils";
import { Icon } from "@iconify/react";

type SelectValueType = string | number | null;

type OnValueChange = (value: string) => void;

type NativeSelectProps = React.SelectHTMLAttributes<HTMLSelectElement>;

interface SelectContextValue {
  open: boolean;
  setOpen: (open: boolean) => void;
  value: SelectValueType;
  setValue: (value: SelectValueType) => void;
  onValueChange?: OnValueChange;
  disabled?: boolean;
  name?: string;
  placeholder?: string;
  isSearchable: boolean;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  selectedDisplay: React.ReactNode | null;
  setSelectedDisplay: (node: React.ReactNode | null) => void;
  contentRef: React.RefObject<HTMLDivElement | null>;
  activeValue: string | null;
  setActiveValue: (value: string | null) => void;
  activeItemId: string | null;
  setActiveItemId: (id: string | null) => void;
  listboxId: string;
}

const SelectContext = createContext<SelectContextValue | null>(null);

function useSelectContext(component: string): SelectContextValue {
  const ctx = useContext(SelectContext);
  if (!ctx) {
    throw new Error(`${component} must be used within a Select`);
  }
  return ctx;
}

interface SelectProps
  extends Omit<
    NativeSelectProps,
    "multiple" | "size" | "onChange" | "value" | "defaultValue" | "children"
  > {
  /**
   * Controlled value of the select.
   */
  value?: string;
  /**
   * Uncontrolled initial value.
   */
  defaultValue?: string;
  /**
   * Value change callback (string-based to match native select).
   */
  onValueChange?: OnValueChange;
  /**
   * Optional placeholder shown when no value is selected.
   */
  placeholder?: string;
  /**
   * Enables a sticky search input inside the content list.
   */
  isSearchable?: boolean;
  /**
   * Root container className (does not affect the hidden native select).
   */
  className?: string;
  children: React.ReactNode;
}

export function Select(props: SelectProps) {
  const {
    value,
    defaultValue,
    onValueChange,
    placeholder,
    isSearchable = false,
    className,
    children,
    ...nativeProps
  } = props;

  const { name, disabled } = nativeProps;

  const [open, setOpen] = useState(false);
  const [internalValue, setInternalValue] = useState<SelectValueType>(
    value ?? defaultValue ?? null
  );
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedDisplay, setSelectedDisplay] =
    useState<React.ReactNode | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const [activeValue, setActiveValue] = useState<string | null>(null);
  const [activeItemId, setActiveItemId] = useState<string | null>(null);
  const listboxId = React.useId();

  const currentValue = value ?? internalValue;

  const setValue = useCallback(
    (newValue: SelectValueType) => {
      if (disabled) return;
      if (onValueChange && typeof newValue === "string") {
        onValueChange(newValue);
      }
      if (value === undefined) {
        setInternalValue(newValue);
      }
    },
    [disabled, onValueChange, value]
  );

  const contextValue = useMemo<SelectContextValue>(
    () => ({
      open,
      setOpen,
      value: currentValue,
      setValue,
      onValueChange,
      disabled,
      name,
      placeholder,
      isSearchable,
      searchQuery,
      setSearchQuery,
      selectedDisplay,
      setSelectedDisplay,
      contentRef,
      activeValue,
      setActiveValue,
      activeItemId,
      setActiveItemId,
      listboxId,
    }),
    [
      open,
      currentValue,
      setValue,
      onValueChange,
      disabled,
      name,
      placeholder,
      isSearchable,
      searchQuery,
      selectedDisplay,
      activeValue,
      activeItemId,
      listboxId,
    ]
  );

  useEffect(() => {
    if (!open) return;

    const handlePointerDown = (event: MouseEvent | TouchEvent) => {
      const target = event.target as Node | null;
      if (!containerRef.current || !target) return;
      if (!containerRef.current.contains(target)) {
        setOpen(false);
      }
    };

    document.addEventListener("mousedown", handlePointerDown);
    document.addEventListener("touchstart", handlePointerDown);

    return () => {
      document.removeEventListener("mousedown", handlePointerDown);
      document.removeEventListener("touchstart", handlePointerDown);
    };
  }, [open]);

  return (
    <SelectContext.Provider value={contextValue}>
      <div
        ref={containerRef}
        className={cn("relative inline-block w-full bg-white border border-gray-200 rounded focus-within:ring-1 focus-within:ring-primary", className)}
        data-state={open ? "open" : "closed"}
        data-disabled={disabled ? "" : undefined}
      >
        {name && (
          <select
            value={currentValue ?? ""}
            onChange={(e) => setValue(e.target.value)}
            className="hidden"
            {...nativeProps}
          >
          </select>
        )}
        {children}
      </div>
    </SelectContext.Provider>
  );
}

interface SelectTriggerProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children?: React.ReactNode;
}

export function SelectTrigger({
  children,
  className,
  ...props
}: SelectTriggerProps) {
  const {
    open,
    setOpen,
    disabled,
    value,
    setActiveValue,
    setActiveItemId,
  } = useSelectContext("SelectTrigger");

  return (
    <button
      type="button"
      className={cn(
        "flex w-full bg-transparent border-none px-3 py-2 items-center justify-between disabled:cursor-not-allowed disabled:opacity-50",
        className
      )}
      data-state={open ? "open" : "closed"}
      data-disabled={disabled ? "" : undefined}
      aria-haspopup="listbox"
      aria-expanded={open}
      onClick={() => !disabled && setOpen(!open)}
      onKeyDown={(event) => {
        if (disabled) return;
        if (
          event.key === "ArrowDown" ||
          event.key === "ArrowUp" ||
          event.key === "Enter" ||
          event.key === " "
        ) {
          event.preventDefault();
          if (!open) {
            setOpen(true);
            // When opening with keyboard, start from selected value if any
            if (typeof value === "string") {
              setActiveValue(value);
              setActiveItemId(null);
            }
          }
        }
      }}
      disabled={disabled}
      {...props}
    >
      {children ?? <SelectValue />}
      <span className="ml-2 inline-flex h-4 w-4 items-center justify-center text-gray-500">
        <svg
          className={cn("h-4 w-4 transition-transform", open && "rotate-180")}
          viewBox="0 0 20 20"
          fill="none"
        >
          <path
            d="M5 7.5L10 12.5L15 7.5"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </span>
    </button>
  );
}

interface SelectValueProps {
  placeholder?: string;
  className?: string;
}

export function SelectValue({ placeholder, className }: SelectValueProps) {
  const ctx = useSelectContext("SelectValue");
  const resolvedPlaceholder = placeholder ?? ctx.placeholder ?? "Select…";

  return (
    <div
      className={cn(
        "flex-1 inline-flex items-center gap-2 text-left text-sm",
        !ctx.value && "text-gray-400",
        className
      )}
    >
      {ctx.value ? ctx.selectedDisplay ?? ctx.value : resolvedPlaceholder}
    </div>
  );
}

interface SelectContentProps
  extends React.HTMLAttributes<HTMLDivElement> {
  isSearchable?: boolean;
}

export function SelectContent({
  className,
  children,
  isSearchable,
  ...props
}: SelectContentProps) {
  const {
    open,
    isSearchable: ctxSearchable,
    searchQuery,
    setSearchQuery,
    contentRef,
    activeValue,
    setActiveValue,
    setActiveItemId,
    listboxId,
  } = useSelectContext("SelectContent");

  const searchable = isSearchable ?? ctxSearchable;

  if (!open) return null;

  // Focus the listbox container when it opens for keyboard navigation
  useEffect(() => {
    if (open && contentRef.current) {
      contentRef.current.focus();
    }
  }, [open, contentRef]);

  const moveHighlight = (direction: "next" | "prev") => {
    const container = contentRef.current;
    if (!container) return;

    const items = Array.from(
      container.querySelectorAll<HTMLElement>(
        '[role="option"]:not([data-disabled])'
      )
    );
    if (items.length === 0) return;

    const currentIndex = items.findIndex((el) => {
      const val = el.getAttribute("data-value");
      return val != null && val === activeValue;
    });

    let nextIndex = 0;
    if (currentIndex === -1) {
      nextIndex = direction === "next" ? 0 : items.length - 1;
    } else if (direction === "next") {
      nextIndex = Math.min(items.length - 1, currentIndex + 1);
    } else {
      nextIndex = Math.max(0, currentIndex - 1);
    }

    const nextItem = items[nextIndex];
    const nextValue = nextItem.getAttribute("data-value");
    const nextId = nextItem.id || null;

    if (nextValue) {
      setActiveValue(nextValue);
      setActiveItemId(nextId);
      nextItem.scrollIntoView({ block: "nearest" });
    }
  };

  const selectHighlighted = () => {
    const container = contentRef.current;
    if (!container) return;
    const activeEl = container.querySelector<HTMLElement>(
      '[role="option"][data-value="' + activeValue + '"]'
    );
    if (activeEl) {
      activeEl.click();
    }
  };

  return (
    <div
      ref={contentRef}
      className={cn(
        "absolute z-50 mt-1 max-h-60 w-full overflow-auto rounded-md border border-gray-200 bg-white py-1 text-sm shadow-lg scrollbar-none",
        className
      )}
      role="listbox"
      id={listboxId}
      data-state={open ? "open" : "closed"}
      tabIndex={-1}
      aria-activedescendant={activeValue ? undefined : undefined}
      onKeyDown={(event) => {
        switch (event.key) {
          case "ArrowDown":
            event.preventDefault();
            moveHighlight("next");
            break;
          case "ArrowUp":
            event.preventDefault();
            moveHighlight("prev");
            break;
          case "Home":
            event.preventDefault();
            moveHighlight("next");
            break;
          case "End":
            event.preventDefault();
            moveHighlight("prev");
            break;
          case "Enter":
          case " ":
            event.preventDefault();
            selectHighlighted();
            break;
          case "Escape":
            event.preventDefault();
            // Close handled via clicking outside or trigger; here we just blur.
            (event.currentTarget as HTMLDivElement).blur();
            break;
        }
      }}
      {...props}
    >
      {searchable && (
        <div className="sticky top-0 z-10 bg-white px-2 pb-1">
          <Icon icon="heroicons:magnifying-glass-solid" className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 size-5" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search"
            className="mt-1 w-full rounded-full border border-gray-200 pl-8 pr-2 py-1 text-base outline-none focus:border-primary focus:ring-1 focus:ring-primary"
          />
        </div>
      )}
      {children}
    </div>
  );
}

interface SelectGroupProps {
  className?: string;
  children: React.ReactNode;
}

export function SelectGroup({ className, children }: SelectGroupProps) {
  return <div className={cn("py-1", className)}>{children}</div>;
}

interface SelectLabelProps {
  className?: string;
  children: React.ReactNode;
}

export function SelectLabel({ className, children }: SelectLabelProps) {
  return (
    <div
      className={cn(
        "px-3 py-1 text-xs font-medium uppercase tracking-wide text-gray-500",
        className
      )}
    >
      {children}
    </div>
  );
}

interface SelectItemProps
  extends React.HTMLAttributes<HTMLDivElement> {
  value: string;
  disabled?: boolean;
}

export function SelectItem({
  value,
  disabled,
  className,
  children,
  ...props
}: SelectItemProps) {
  const {
    value: selectedValue,
    setValue,
    setOpen,
    setSearchQuery,
    searchQuery,
    setSelectedDisplay,
    activeValue,
    setActiveValue,
    setActiveItemId,
  } = useSelectContext("SelectItem");

  const id = React.useId();

  const labelText = React.Children.toArray(children)
    .map((child) => {
      if (typeof child === "string" || typeof child === "number") {
        return String(child);
      }
      // Ignore non-text (icons, wrappers) when deriving display label
      return "";
    })
    .join(" ")
    .trim() || value;

  const matchesSearch =
    !searchQuery ||
    labelText.toLowerCase().includes(searchQuery.toLowerCase()) ||
    value.toLowerCase().includes(searchQuery.toLowerCase());

  if (!matchesSearch) return null;

  const isSelected = selectedValue === value;
  const isActive = activeValue === value;

  const handleClick = () => {
    if (disabled) return;
    setValue(value);
    setSelectedDisplay(children);
    setOpen(false);
    setSearchQuery("");
  };

  return (
    <div
      role="option"
      aria-selected={isSelected}
      data-disabled={disabled ? "" : undefined}
      data-state={isSelected ? "checked" : "unchecked"}
      data-value={value}
      data-highlighted={isActive ? "" : undefined}
      id={id}
      className={cn(
        "flex cursor-pointer select-none items-center px-3 py-2 text-sm text-gray-900 hover:bg-gray-100",
        isSelected && "bg-gray-100 font-medium",
        isActive && !isSelected && "bg-gray-50",
        disabled && "cursor-not-allowed opacity-50",
        className
      )}
      onClick={handleClick}
      onMouseMove={() => {
        if (disabled) return;
        setActiveValue(value);
        setActiveItemId(id);
      }}
      {...props}
    >
      <span className="flex-1">{children}</span>
      {isSelected && (
        <span className="ml-2 text-primary">
          <svg viewBox="0 0 20 20" className="h-4 w-4" fill="none">
            <path
              d="M5 10.5L8.5 14L15 6"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </span>
      )}
    </div>
  );
}

interface SelectScrollButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  direction: "up" | "down";
}

function SelectScrollButtonBase({
  direction,
  className,
  children,
  ...props
}: SelectScrollButtonProps) {
  const { contentRef } = useSelectContext("SelectScrollButton");

  const handleScroll = () => {
    const el = contentRef.current;
    if (!el) return;
    const delta = direction === "up" ? -80 : 80;
    el.scrollBy({ top: delta, behavior: "smooth" });
  };

  return (
    <button
      type="button"
      className={cn(
        "flex w-full items-center justify-center bg-white px-2 py-1 text-xs text-gray-500 hover:bg-gray-100",
        className
      )}
      onClick={handleScroll}
      {...props}
    >
      {children}
    </button>
  );
}

export function SelectScrollUpButton(
  props: Omit<SelectScrollButtonProps, "direction">
) {
  return (
    <SelectScrollButtonBase direction="up" {...props}>
      {props.children ?? "Scroll up"}
    </SelectScrollButtonBase>
  );
}

export function SelectScrollDownButton(
  props: Omit<SelectScrollButtonProps, "direction">
) {
  return (
    <SelectScrollButtonBase direction="down" {...props}>
      {props.children ?? "Scroll down"}
    </SelectScrollButtonBase>
  );
}

interface SelectSeparatorProps {
  className?: string;
}

export function SelectSeparator({ className }: SelectSeparatorProps) {
  return (
    <div
      role="separator"
      className={cn("my-1 border-t border-gray-200", className)}
    />
  );
}

export default Select;


