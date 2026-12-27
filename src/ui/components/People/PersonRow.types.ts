import type { AvatarProps } from '../PicturePicker';
import type { ListRowProps } from '../GroupedList';

export interface PersonRowProps
  extends
    Pick<AvatarProps, 'picture' | 'src'>,
    Pick<
      ListRowProps,
      | 'avatar'
      | 'description'
      | 'end'
      | 'href'
      | 'onClick'
      | 'selected'
      | 'disabled'
      | 'className'
    > {
  name: string;
}
