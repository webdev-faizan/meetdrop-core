import { forwardRef } from 'react';
import type {
  GlassInputElement,
  GlassInputProps,
  GlassInputSelectProps,
} from './GlassInput.types';
import { SelectControl } from './SelectControl';
import { TextControl } from './TextControl';

const isSelect = (props: GlassInputProps): props is GlassInputSelectProps =>
  props.variant === 'select' || props.variant === 'autocomplete';

export const GlassInput = forwardRef<GlassInputElement, GlassInputProps>(
  (props, ref) => {
    if (isSelect(props)) {
      return <SelectControl {...props} controlRef={ref} />;
    }

    return <TextControl {...props} controlRef={ref} />;
  },
);

GlassInput.displayName = 'GlassInput';
