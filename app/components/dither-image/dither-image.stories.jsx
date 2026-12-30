import profileImg from '~/assets/profile.jpg';
import sleepLabImg from '~/assets/sleep-lab.jpg';
import { DitherImage } from '~/components/dither-image';
import { StoryContainer } from '../../../.storybook/story-container';

export default {
  title: 'DitherImage',
};

export const Portrait = () => (
  <StoryContainer>
    <div style={{ width: 240 }}>
      <DitherImage src={profileImg} width={480} height={720} alt="Portrait" />
    </div>
  </StoryContainer>
);

export const Smooth = () => (
  <StoryContainer>
    <div style={{ width: 640 }}>
      <DitherImage smooth src={sleepLabImg} width={1280} height={800} alt="Screenshot" />
    </div>
  </StoryContainer>
);
