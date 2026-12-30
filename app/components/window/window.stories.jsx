import { Text } from '~/components/text';
import { Window } from '~/components/window';
import { StoryContainer } from '../../../.storybook/story-container';

export default {
  title: 'Window',
};

export const Default = () => (
  <StoryContainer>
    <Window title="About me" style={{ width: 420 }}>
      <Text as="p" style={{ padding: 24 }}>
        Click the box in the title bar to roll this window up.
      </Text>
    </Window>
  </StoryContainer>
);
