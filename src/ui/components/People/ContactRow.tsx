import { ListRow } from '../GroupedList';
import { Avatar, type Presence } from '../PicturePicker';
import type { PersonRowProps } from './PersonRow.types';
import { getPresenceText, joinClasses } from './peopleText';
import styles from './People.module.css';

export interface ContactRowProps extends PersonRowProps {
  presence?: Presence;
}

export const ContactRow = ({
  name,
  picture = 'soft',
  src,
  presence,
  avatar,
  description = getPresenceText(presence),
  className,
  ...row
}: ContactRowProps) => (
  <ListRow
    {...row}
    showChevron={false}
    title={name}
    description={description}
    avatar={
      avatar ?? (
        <Avatar
          decorative
          name={name}
          picture={picture}
          src={src}
          presence={presence}
          size={44}
        />
      )
    }
    className={joinClasses(styles.row, className)}
  />
);
