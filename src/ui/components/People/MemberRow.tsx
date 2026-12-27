import { ListRow } from '../GroupedList';
import { Avatar, type Presence } from '../PicturePicker';
import type { PersonRowProps } from './PersonRow.types';
import { getPresenceText, joinClasses } from './peopleText';
import styles from './People.module.css';

export interface MemberRowProps extends PersonRowProps {
  presence?: Presence;
  host?: boolean;
  you?: boolean;
}

export const MemberRow = ({
  name,
  picture = 'soft',
  src,
  presence,
  host = false,
  you = false,
  avatar,
  description = host ? 'Host' : getPresenceText(presence),
  className,
  ...row
}: MemberRowProps) => (
  <ListRow
    {...row}
    title={you ? 'You' : name}
    description={description}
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
    className={joinClasses(styles.row, styles.member, className)}
  />
);
