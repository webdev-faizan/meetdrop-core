import {
  useEffect,
  useId,
  useImperativeHandle,
  useRef,
  useState,
  type ForwardedRef,
  type KeyboardEvent,
  type Ref,
} from 'react';
import { ChevronDown } from 'lucide-react';
import type {
  GlassInputElement,
  GlassInputOption,
  GlassInputSelectProps,
} from './GlassInput.types';
import { getFieldIds, InputFrame } from './InputFrame';
import { OptionRow } from './OptionRow';
import { useControllableValue } from './useControllableValue';
import { usePanelPosition } from './usePanelPosition';
import styles from './GlassInput.module.css';

const TYPEAHEAD_DELAY = 500;

type SelectControlProps = GlassInputSelectProps & {
  controlRef: ForwardedRef<GlassInputElement>;
};

type SelectChangeHandler = (
  value: string | string[],
  option: GlassInputOption | null,
) => void;

const filterByLabel = (options: GlassInputOption[], query: string) => {
  const text = query.trim().toLowerCase();
  return options.filter(option => option.label.toLowerCase().includes(text));
};

const joinLabels = (selected: GlassInputOption[]) =>
  selected.map(option => option.label).join(', ');

const isEnabled = (option?: GlassInputOption) =>
  Boolean(option && !option.disabled);

const findEnabled = (
  options: GlassInputOption[],
  from: number,
  step: 1 | -1,
) => {
  for (let index = from; index >= 0 && index < options.length; index += step) {
    if (isEnabled(options[index])) return index;
  }
  return -1;
};

export const SelectControl = ({
  controlRef,
  id,
  name,
  label,
  helperText,
  error,
  placeholder = 'Select an option',
  size,
  startIcon,
  endIcon,
  clearable = false,
  loading = false,
  disabled = false,
  readOnly = false,
  required = false,
  className,
  variant,
  options,
  multiple = false,
  value: valueProp,
  defaultValue,
  onValueChange,
  renderValue = joinLabels,
  filterOptions = filterByLabel,
  onSearch,
  onOpen,
  onClose,
  onFocus,
  onBlur,
  loadingText = 'Loading...',
  emptyText = 'No options',
  panelMaxHeight = 320,
  'aria-label': ariaLabel,
  ...rest
}: SelectControlProps) => {
  const generatedId = useId();
  const controlId = id ?? generatedId;
  const ids = getFieldIds(controlId);
  const getOptionId = (index: number) => `${ids.list}-${index}`;

  const rootRef = useRef<HTMLDivElement>(null);
  const fieldRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const elementRef = useRef<HTMLInputElement | HTMLDivElement | null>(null);
  const typeaheadRef = useRef({ text: '', time: 0 });

  useImperativeHandle(
    controlRef,
    () => elementRef.current as GlassInputElement,
    [],
  );

  const [value, setValue] = useControllableValue<string | string[]>(
    valueProp,
    defaultValue ?? (multiple ? [] : ''),
  );
  const [picked, setPicked] = useState<Record<string, GlassInputOption>>({});
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(-1);

  const isAutocomplete = variant === 'autocomplete';
  const isLocked = disabled || readOnly;
  const isOpen = open && !isLocked;

  const selectedValues = (Array.isArray(value) ? value : [value]).filter(
    Boolean,
  );
  const selectedOptions = selectedValues.map(
    selected =>
      options.find(option => option.value === selected) ??
      picked[selected] ?? { value: selected, label: selected },
  );
  const displayValue = selectedOptions.length
    ? renderValue(selectedOptions)
    : '';

  const visibleOptions =
    isAutocomplete && query && filterOptions
      ? filterOptions(options, query)
      : options;

  const getActiveIndex = () => {
    if (loading) return -1;
    if (isEnabled(visibleOptions[activeIndex])) return activeIndex;
    return query ? findEnabled(visibleOptions, 0, 1) : -1;
  };
  const currentIndex = getActiveIndex();
  const activeId =
    isOpen && currentIndex !== -1 ? getOptionId(currentIndex) : undefined;

  usePanelPosition(isOpen, fieldRef, panelRef, panelMaxHeight);

  useEffect(() => {
    if (!activeId) return;
    document.getElementById(activeId)?.scrollIntoView?.({ block: 'nearest' });
  }, [activeId]);

  const updateQuery = (next: string) => {
    if (next === query) return;
    setQuery(next);
    onSearch?.(next);
  };

  const openPanel = (fallbackIndex = -1) => {
    if (isLocked || open) return;
    const selectedIndex = options.findIndex(
      option => selectedValues.includes(option.value) && isEnabled(option),
    );
    setActiveIndex(selectedIndex === -1 ? fallbackIndex : selectedIndex);
    setOpen(true);
    onOpen?.();
  };

  const closePanel = () => {
    if (!open) return;
    setOpen(false);
    setActiveIndex(-1);
    updateQuery('');
    onClose?.();
  };

  const closePanelRef = useRef(closePanel);
  useEffect(() => {
    closePanelRef.current = closePanel;
  });

  useEffect(() => {
    if (!isOpen) return;

    const handlePointerDown = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) {
        closePanelRef.current();
      }
    };

    document.addEventListener('pointerdown', handlePointerDown);
    return () => document.removeEventListener('pointerdown', handlePointerDown);
  }, [isOpen]);

  const commit = (next: string | string[], option: GlassInputOption | null) => {
    setValue(next);
    (onValueChange as SelectChangeHandler | undefined)?.(next, option);
  };

  const clear = () => {
    commit(multiple ? [] : '', null);
    elementRef.current?.focus();
  };

  const select = (option?: GlassInputOption) => {
    if (!option || option.disabled) return;
    setPicked(current => ({ ...current, [option.value]: option }));

    if (multiple) {
      commit(
        selectedValues.includes(option.value)
          ? selectedValues.filter(selected => selected !== option.value)
          : [...selectedValues, option.value],
        option,
      );
      return;
    }

    if (option.value !== selectedValues[0]) commit(option.value, option);
    closePanel();
  };

  const moveActive = (step: 1 | -1) => {
    const edge = step === 1 ? 0 : visibleOptions.length - 1;
    const start = currentIndex === -1 ? edge : currentIndex + step;
    const next = findEnabled(visibleOptions, start, step);
    if (next !== -1) setActiveIndex(next);
  };

  const typeahead = (key: string) => {
    const now = Date.now();
    const { text, time } = typeaheadRef.current;
    const search =
      (now - time < TYPEAHEAD_DELAY ? text : '') + key.toLowerCase();
    typeaheadRef.current = { text: search, time: now };

    const match = options.findIndex(
      option =>
        isEnabled(option) && option.label.toLowerCase().startsWith(search),
    );
    if (match === -1) return;
    openPanel(match);
    setActiveIndex(match);
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLElement>) => {
    if (isLocked || event.ctrlKey || event.metaKey) return;
    if (event.nativeEvent.isComposing) return;

    const { key } = event;

    if (key === 'Tab') {
      closePanel();
      return;
    }

    if (key === 'ArrowDown' || key === 'ArrowUp') {
      event.preventDefault();
      const step = key === 'ArrowDown' ? 1 : -1;
      if (isOpen) moveActive(step);
      else {
        openPanel(
          findEnabled(options, step === 1 ? 0 : options.length - 1, step),
        );
      }
      return;
    }

    if (key === 'Escape' && isOpen) {
      event.preventDefault();
      event.stopPropagation();
      closePanel();
      return;
    }

    if (key === 'Enter' && (isOpen || !isAutocomplete)) {
      event.preventDefault();
      if (isOpen) select(visibleOptions[currentIndex]);
      else openPanel(findEnabled(options, 0, 1));
      return;
    }

    if (isAutocomplete) return;

    if (isOpen && (key === 'Home' || key === 'End')) {
      event.preventDefault();
      setActiveIndex(
        key === 'Home'
          ? findEnabled(options, 0, 1)
          : findEnabled(options, options.length - 1, -1),
      );
      return;
    }

    if (key === ' ') {
      event.preventDefault();
      if (isOpen) select(visibleOptions[currentIndex]);
      else openPanel(findEnabled(options, 0, 1));
      return;
    }

    if (clearable && (key === 'Backspace' || key === 'Delete')) {
      event.preventDefault();
      clear();
      return;
    }

    if (key.length === 1 && !event.altKey) typeahead(key);
  };

  const handleTyping = (typed: string) => {
    if (!isOpen && !typed && clearable) {
      clear();
      return;
    }

    const next =
      !isOpen && displayValue && typed.startsWith(displayValue)
        ? typed.slice(displayValue.length)
        : typed;

    openPanel();
    setActiveIndex(-1);
    updateQuery(next);
  };

  const hasMessage = Boolean(helperText || (error && error !== true));

  const sharedProps = {
    ...rest,
    id: controlId,
    role: 'combobox',
    'aria-label': ariaLabel,
    'aria-labelledby': label && !ariaLabel ? ids.label : undefined,
    'aria-describedby': hasMessage ? ids.message : undefined,
    'aria-haspopup': 'listbox' as const,
    'aria-expanded': isOpen,
    'aria-controls': isOpen ? ids.list : undefined,
    'aria-activedescendant': activeId,
    'aria-invalid': error ? true : undefined,
    'aria-required': required || undefined,
    'aria-busy': loading || undefined,
    onKeyDown: handleKeyDown,
    onFocus,
  };

  const status = loading
    ? loadingText
    : visibleOptions.length === 0 && emptyText;

  return (
    <div
      ref={rootRef}
      className={styles.selectRoot}
      onBlur={event => {
        if (event.currentTarget.contains(event.relatedTarget)) return;
        closePanel();
        onBlur?.(event);
      }}
    >
      <InputFrame
        controlId={controlId}
        label={label}
        helperText={helperText}
        error={error}
        size={size}
        startIcon={startIcon}
        endIcon={endIcon}
        loading={loading}
        disabled={disabled}
        required={required}
        className={className}
        fieldRef={fieldRef}
        open={isOpen}
        pointer={!isAutocomplete && !isLocked}
        indicator={
          <ChevronDown
            className={`${styles.chevron} ${isOpen ? styles.chevronOpen : ''}`}
            size={20}
            aria-hidden
          />
        }
        onClear={
          clearable && selectedValues.length > 0 && !isLocked
            ? clear
            : undefined
        }
        onLabelClick={() => elementRef.current?.focus()}
        onFieldClick={event => {
          elementRef.current?.focus();
          const isTyping =
            isAutocomplete && event.target === elementRef.current;
          if (isOpen && !isTyping) closePanel();
          else openPanel();
        }}
      >
        {isAutocomplete ? (
          <input
            {...sharedProps}
            ref={elementRef as Ref<HTMLInputElement>}
            type="text"
            autoComplete="off"
            aria-autocomplete="list"
            className={styles.control}
            disabled={disabled}
            readOnly={readOnly}
            placeholder={displayValue || placeholder}
            value={isOpen ? query : displayValue}
            onChange={event => handleTyping(event.target.value)}
          />
        ) : (
          <div
            {...sharedProps}
            ref={elementRef as Ref<HTMLDivElement>}
            className={styles.control}
            tabIndex={disabled ? undefined : 0}
            aria-disabled={disabled || undefined}
            aria-readonly={readOnly || undefined}
          >
            {displayValue || (
              <span className={styles.placeholder}>{placeholder}</span>
            )}
          </div>
        )}
      </InputFrame>

      {name &&
        !disabled &&
        selectedValues.map(selected => (
          <input key={selected} type="hidden" name={name} value={selected} />
        ))}

      {isOpen && (
        <div
          ref={panelRef}
          className={styles.panel}
          onMouseDown={event => event.preventDefault()}
        >
          {status && (
            <div className={styles.status} role="status">
              {status}
            </div>
          )}
          <div
            id={ids.list}
            role="listbox"
            aria-label={ariaLabel}
            aria-labelledby={label && !ariaLabel ? ids.label : undefined}
            aria-multiselectable={multiple || undefined}
          >
            {!loading &&
              visibleOptions.map((option, index) => (
                <OptionRow
                  key={option.value}
                  id={getOptionId(index)}
                  option={option}
                  active={index === currentIndex}
                  selected={selectedValues.includes(option.value)}
                  multiple={multiple}
                  onHover={() => {
                    if (!option.disabled && index !== activeIndex) {
                      setActiveIndex(index);
                    }
                  }}
                  onSelect={() => select(option)}
                />
              ))}
          </div>
        </div>
      )}
    </div>
  );
};
