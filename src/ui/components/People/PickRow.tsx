import { useId } from 'react';
import { ListRow } from '../GroupedList';
import { Avatar, type Presence } from '../PicturePicker';
import { SelectMark } from '../SelectMark';
import type { PersonRowProps } from './PersonRow.types';
import { getPresenceText, joinClasses } from './peopleText';
import styles from './People.module.css';

export interface PickRowProps extends Omit<
  PersonRowProps,
  'end' | 'href' | 'onClick' | 'selected'
> {
  checked: boolean;
  onCheckedChange: (checked: boolean) => void;
  presence?: Presence;
}

export const PickRow = ({
  name,
  checked,
  onCheckedChange,
  picture = 'soft',
  src,
  presence,
  avatar,
  description = getPresenceText(presence),
  disabled,
  className,
}: PickRowProps) => {
  const id = useId();

  return (
    <ListRow
      title={name}
      description={description}
      labelFor={id}
      disabled={disabled}
      avatar={
        avatar ?? (
          <Avatar
            decorative
            name={name}
            picture={picture}
            src={src}
            presence={presence}
            size={40}
          />
        )
      }
      end={
        <span className={styles.pick}>
          <input
            id={id}
            type="checkbox"
            checked={checked}
            disabled={disabled}
            onChange={event => onCheckedChange(event.target.checked)}
          />
          <SelectMark selected={checked} />
        </span>
      }
      className={joinClasses(styles.row, styles.member, className)}
    />
  );
};
