import { DotGradient } from '~/components/dot-gradient';
import { StoryContainer } from '../../../.storybook/story-container';

export default {
  title: 'Dot gradient',
};

export const Vertical = () => (
  <StoryContainer>
    <DotGradient style={{ height: 600 }} />
  </StoryContainer>
);

export const Horizontal = () => (
  <StoryContainer>
    <DotGradient direction="horizontal" style={{ width: 600 }} />
  </StoryContainer>
);
