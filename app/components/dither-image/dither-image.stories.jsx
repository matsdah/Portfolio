import profileImg from '~/assets/profile.jpg';
import { DitherImage } from '~/components/dither-image';
import { StoryContainer } from '../../../.storybook/story-container';

export default {
  title: 'DitherImage',
};

export const Portrait = () => (
  <StoryContainer>
    <div style={{ width: 240 }}>
      <DitherImage photo src={profileImg} width={480} height={720} alt="Portrait" />
    </div>
  </StoryContainer>
);
