import profileImg from '~/assets/profile.jpg';
import { DitherImage } from '~/components/dither-image';
import { StoryContainer } from '../../../.storybook/story-container';

export default {
  title: 'DitherImage',
};

export const Portrait = () => (
  <StoryContainer>
    <div style={{ width: 320 }}>
      <DitherImage photo src={profileImg} width={480} height={640} alt="Portrait" />
    </div>
  </StoryContainer>
);
