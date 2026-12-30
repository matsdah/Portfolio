import { PixelIcon } from '~/components/pixel-icon';
import { StoryContainer } from '../../../.storybook/story-container';
import { bitmaps } from './bitmaps';

export default {
  title: 'PixelIcon',
};

export const Icons = () => (
  <StoryContainer>
    {Object.keys(bitmaps).map(icon => (
      <PixelIcon key={icon} icon={icon} />
    ))}
  </StoryContainer>
);
