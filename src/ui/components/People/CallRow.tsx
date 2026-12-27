import { ListRow } from '../GroupedList';
import { Avatar } from '../PicturePicker';
import type { PersonRowProps } from './PersonRow.types';
import { formatDuration, joinClasses } from './peopleText';
import styles from './People.module.css';

export interface CallRowProps extends Omit<PersonRowProps, 'end'> {
  type: 'audio' | 'video';
  time: string;
  duration?: number;
  missed?: boolean;
}

const describeCall = ({
  type,
  duration,
  missed,
}: Pick<CallRowProps, 'type' | 'duration' | 'missed'>) => {
  if (missed) return `Missed ${type} call`;
  const label = type === 'audio' ? 'Audio call' : 'Video call';
  return duration === undefined
    ? label
    : `${label}, ${formatDuration(duration)}`;
};

export const CallRow = ({
  name,
  type,
  time,
  duration,
  missed = false,
  picture = 'soft',
  src,
  avatar,
  description = describeCall({ type, duration, missed }),
  className,
  ...row
}: CallRowProps) => (
  <ListRow
    {...row}
    showChevron={false}
    title={
      <span className={joinClasses(styles.strong, missed && styles.missed)}>
        {name}
      </span>
    }
    description={description}
    avatar={
      avatar ?? (
        <Avatar decorative name={name} picture={picture} src={src} size={44} />
      )
    }
    end={<span className={styles.time}>{time}</span>}
    className={joinClasses(styles.row, styles.tall, className)}
  />
);
