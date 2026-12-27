import { ListRow } from '../GroupedList';
import { GroupAvatar } from './GroupAvatar';
import type { PersonRowProps } from './PersonRow.types';
import { joinClasses } from './peopleText';
import styles from './People.module.css';

export interface GroupRowProps extends Omit<PersonRowProps, 'picture'> {
  count: number;
}

export const GroupRow = ({
  name,
  count,
  src,
  avatar,
  description = `${count} ${count === 1 ? 'person' : 'people'}`,
  className,
  ...row
}: GroupRowProps) => (
  <ListRow
    {...row}
    showChevron={false}
    title={<span className={styles.strong}>{name}</span>}
    description={description}
    avatar={avatar ?? <GroupAvatar decorative name={name} src={src} />}
    className={joinClasses(styles.row, styles.tall, className)}
  />
);
