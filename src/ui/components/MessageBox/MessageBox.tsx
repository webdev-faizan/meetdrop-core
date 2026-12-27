import {
  forwardRef,
  useImperativeHandle,
  useLayoutEffect,
  useRef,
  type ReactNode,
} from 'react';
import { Send } from 'lucide-react';
import { GlassIconButton } from '../GlassIconButton';
import { useControllableValue } from '../GlassInput/useControllableValue';
import styles from './MessageBox.module.css';

export interface MessageBoxProps {
  onSend: (message: string) => void;
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  label?: string;
  placeholder?: string;
  startActions?: ReactNode;
  actions?: ReactNode;
  sendLabel?: string;
  sendOnEnter?: boolean;
  canSendEmpty?: boolean;
  sending?: boolean;
  disabled?: boolean;
  maxLength?: number;
  maxRows?: number;
  autoFocus?: boolean;
  className?: string;
}

export const MessageBox = forwardRef<HTMLTextAreaElement, MessageBoxProps>(
  (
    {
      onSend,
      value: valueProp,
      defaultValue = '',
      onValueChange,
      label = 'Message',
      placeholder = 'Message',
      startActions,
      actions,
      sendLabel = 'Send',
      sendOnEnter = true,
      canSendEmpty = false,
      sending = false,
      disabled = false,
      maxLength,
      maxRows = 5,
      autoFocus = false,
      className,
    },
    ref,
  ) => {
    const textareaRef = useRef<HTMLTextAreaElement>(null);
    const [value, setValue] = useControllableValue(valueProp, defaultValue);
    const canSend =
      !disabled && !sending && (canSendEmpty || value.trim() !== '');

    useImperativeHandle(
      ref,
      () => textareaRef.current as HTMLTextAreaElement,
      [],
    );

    useLayoutEffect(() => {
      const textarea = textareaRef.current;
      if (!textarea) return;

      textarea.style.height = 'auto';
      const computed = getComputedStyle(textarea);
      const lineHeight = parseFloat(computed.lineHeight);
      if (!lineHeight) return;

      const padding =
        parseFloat(computed.paddingTop) + parseFloat(computed.paddingBottom);
      const limit = lineHeight * maxRows + padding;
      const { scrollHeight } = textarea;
      textarea.style.height = `${Math.min(scrollHeight, limit)}px`;
      textarea.style.overflowY = scrollHeight > limit ? 'auto' : 'hidden';
    }, [value, maxRows]);

    const updateValue = (next: string) => {
      setValue(next);
      onValueChange?.(next);
    };

    const send = () => {
      if (!canSend) return;
      onSend(value.trim());
      updateValue('');
      textareaRef.current?.focus();
    };

    return (
      <form
        className={[styles.box, disabled && styles.disabled, className]
          .filter(Boolean)
          .join(' ')}
        onSubmit={event => {
          event.preventDefault();
          event.stopPropagation();
          send();
        }}
      >
        {startActions && <div className={styles.actions}>{startActions}</div>}
        <textarea
          ref={textareaRef}
          rows={1}
          value={value}
          aria-label={label}
          placeholder={placeholder}
          disabled={disabled}
          maxLength={maxLength}
          autoFocus={autoFocus}
          enterKeyHint={sendOnEnter ? 'send' : 'enter'}
          className={styles.input}
          onChange={event => updateValue(event.target.value)}
          onKeyDown={event => {
            if (event.key !== 'Enter' || !sendOnEnter) return;
            if (event.shiftKey || event.nativeEvent.isComposing) return;
            event.preventDefault();
            send();
          }}
        />
        {actions && <div className={styles.actions}>{actions}</div>}
        <GlassIconButton
          type="submit"
          variant="contained"
          label={sendLabel}
          tooltip={false}
          loading={sending}
          disabled={!canSend}
        >
          <Send />
        </GlassIconButton>
      </form>
    );
  },
);

MessageBox.displayName = 'MessageBox';
