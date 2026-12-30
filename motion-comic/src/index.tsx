import { Board } from './Board'
import { Composition, registerRoot } from 'remotion'
import { Score } from './Score'
import { Film } from './Film'

registerRoot(() => (
  <>
    <Composition id="Board" component={Board} durationInFrames={1} width={2100} height={2580} fps={30} />
    <Composition id="Score" component={Score} durationInFrames={960} width={1080} height={1920} fps={30} />
    <Composition
      id="LastWindow"
      component={Film}
      durationInFrames={960}
      width={1080}
      height={1920}
      fps={30}
      defaultProps={{ lettering: true }}
    />
  </>
))
