import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";

import { cn } from "@/lib/utils";

type TabsValue = string;

type TabsVariant = "underline" | "covered";

interface TabsContextValue {
  value: TabsValue | null;
  setValue: (value: TabsValue) => void;
  variant: TabsVariant;
  color: "primary" | "default";
  registerTrigger: (value: TabsValue, el: HTMLButtonElement | null) => void;
  indicatorStyle: React.CSSProperties | undefined;
}

const TabsContext = createContext<TabsContextValue | null>(null);

function useTabsContext(component: string): TabsContextValue {
  const ctx = useContext(TabsContext);
  if (!ctx) {
    throw new Error(`${component} must be used within Tabs`);
  }
  return ctx;
}

interface TabsProps {
  value?: TabsValue;
  defaultValue?: TabsValue;
  onValueChange?: (value: TabsValue) => void;
  variant?: TabsVariant;
  /**
   * Color theme for indicator / active state.
   * Currently supports "primary" and "default".
   */
  color?: "primary" | "default";
  className?: string;
  children: React.ReactNode;
}

export function Tabs({
  value,
  defaultValue,
  onValueChange,
  variant = "underline",
  color = "primary",
  className,
  children,
}: TabsProps) {
  const [internalValue, setInternalValue] = useState<TabsValue | null>(
    value ?? defaultValue ?? null
  );
  const [triggers, setTriggers] = useState<
    Record<string, HTMLButtonElement | null>
  >({});

  const [indicatorStyle, setIndicatorStyle] = useState<React.CSSProperties>();

  const currentValue = value ?? internalValue;

  const setValue = useCallback(
    (next: TabsValue) => {
      if (value === undefined) {
        setInternalValue(next);
      }
      onValueChange?.(next);
    },
    [onValueChange, value]
  );

  const registerTrigger = useCallback(
    (val: TabsValue, el: HTMLButtonElement | null) => {
      setTriggers((prev) => {
        if (prev[val] === el) return prev;
        return { ...prev, [val]: el };
      });
    },
    []
  );

  // Compute "special" covered indicator: width based on max text width with padding,
  // and position aligned to active trigger.
  useEffect(() => {
    const activeEl = currentValue ? triggers[currentValue] : null;
    if (!activeEl) {
      setIndicatorStyle(undefined);
      return;
    }

    // For covered variant we determine the max text width across triggers.
    let maxContentWidth = 0;
    Object.values(triggers).forEach((el) => {
      if (!el) return;
      const rect = el.getBoundingClientRect();
      // Approx content area (button width minus horizontal padding).
      const style = window.getComputedStyle(el);
      const paddingLeft = parseFloat(style.paddingLeft || "0");
      const paddingRight = parseFloat(style.paddingRight || "0");
      const contentWidth = rect.width - paddingLeft - paddingRight;
      if (contentWidth > maxContentWidth) {
        maxContentWidth = contentWidth;
      }
    });

    const activeRect = activeEl.getBoundingClientRect();
    const parentRect =
      activeEl.parentElement?.getBoundingClientRect() ?? activeRect;

    const basePadding = 16; // px padding each side
    const indicatorWidth = maxContentWidth + basePadding * 2;
    const centerX = activeRect.left + activeRect.width / 2;
    const left = centerX - indicatorWidth / 2 - parentRect.left;

    setIndicatorStyle({
      width: `${indicatorWidth}px`,
      transform: `translateX(${left}px)`,
    });
  }, [currentValue, triggers, variant]);

  const ctx = useMemo<TabsContextValue>(
    () => ({
      value: currentValue,
      setValue,
      variant,
      color,
      registerTrigger,
      indicatorStyle,
    }),
    [color, currentValue, indicatorStyle, registerTrigger, setValue, variant]
  );

  return (
    <TabsContext.Provider value={ctx}>
      <div
        className={cn("w-full", className)}
        data-orientation="horizontal"
        data-variant={variant}
        data-color={color}
      >
        {children}
      </div>
    </TabsContext.Provider>
  );
}

interface TabsListProps
  extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
}

export function TabsList({ className, children, ...props }: TabsListProps) {
  const { variant, color, indicatorStyle } = useTabsContext("TabsList");
  const listRef = useRef<HTMLDivElement | null>(null);

  const isUnderline = variant === "underline";
  const isCovered = variant === "covered";

  return (
    <div
      ref={listRef}
      role="tablist"
      className={cn(
        "relative inline-flex items-center gap-1 rounded-md bg-transparent",
        className
      )}
      data-variant={variant}
      data-color={color}
      {...props}
    >
      {isCovered && (
        <div
          aria-hidden="true"
          className={cn(
            "pointer-events-none absolute inset-y-0 my-0.5 rounded-full bg-primary/8 transition-all duration-200 ease-out",
            color === "primary" && "bg-primary text-white"
          )}
          style={indicatorStyle}
          data-indicator="covered"
        />
      )}
      {children}
      {isUnderline && (
        <div
          aria-hidden="true"
          className={cn(
            "pointer-events-none absolute bottom-0 left-0 h-1 w-full rounded-full bg-gray-50"
          )}
          data-indicator-track="underline"
        />
      )}
    </div>
  );
}

interface TabsTriggerProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  value: TabsValue;
}

export function TabsTrigger({
  value,
  className,
  children,
  ...props
}: TabsTriggerProps) {
  const {
    value: activeValue,
    setValue,
    variant,
    color,
    registerTrigger,
  } = useTabsContext("TabsTrigger");

  const ref = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!ref.current) return;
    registerTrigger(value, ref.current);
    return () => registerTrigger(value, null);
  }, [registerTrigger, value]);

  const isActive = activeValue === value;

  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    props.onClick?.(e);
    if (e.defaultPrevented) return;
    setValue(value);
  };

  const isUnderline = variant === "underline";
  const isCovered = variant === "covered";

  return (
    <button
      ref={ref}
      type="button"
      role="tab"
      aria-selected={isActive}
      data-state={isActive ? "active" : "inactive"}
      data-variant={variant}
      data-color={color}
      className={cn(
        "relative inline-flex items-center justify-center whitespace-nowrap px-4 py-2 text-sm font-medium outline-none transition-colors",
        isCovered && "rounded-full",
        isUnderline && "border-b-2 border-transparent",
        color === "primary" &&
          "text-gray-500 data-[state=active]:text-white",
        isUnderline &&
          "data-[state=active]:border-primary data-[state=inactive]:hover:text-gray-600",
        className
      )}
      onClick={handleClick}
      {...props}
    >
      {children}
      {isUnderline && isActive && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-2 bottom-0 h-1 rounded-full bg-primary"
          data-indicator="underline"
        />
      )}
    </button>
  );
}

interface TabsContentProps
  extends React.HTMLAttributes<HTMLDivElement> {
  value: TabsValue;
}

export function TabsContent({
  value,
  className,
  children,
  ...props
}: TabsContentProps) {
  const { value: activeValue } = useTabsContext("TabsContent");
  const isActive = activeValue === value;

  return (
    <div
      role="tabpanel"
      data-state={isActive ? "active" : "inactive"}
      hidden={!isActive}
      className={cn("mt-3 w-full", className)}
      {...props}
    >
      {children}
    </div>
  );
}

export default Tabs;


