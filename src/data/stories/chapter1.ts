import type { StoryChapter } from '../../types';

export const chapter1: StoryChapter = {
  id: 'chapter-1',
  title: 'Chapter 1: The New Settlement',
  startNodeId: 'start',
  nodes: [
    {
      id: 'start',
      text: 'You arrive at a vast, untamed wilderness. The land stretches before you — rolling hills, dense forests, and a winding river. Your small band of settlers looks to you for guidance. Where will you establish your new home?',
      image: 'story-bg',
      choices: [
        { text: 'Settle near the river for fresh water and trade routes', nextNodeId: 'river' },
        { text: 'Build at the forest edge for lumber and shelter', nextNodeId: 'forest' },
        { text: 'Claim the hilltop for a defensible position', nextNodeId: 'hilltop' },
      ],
    },
    {
      id: 'river',
      text: 'The riverside proves bountiful. Fish leap from the waters and the fertile banks promise good harvests. But as night falls, you notice the ground is soft — perhaps too soft. A seasoned settler warns of flooding in spring.',
      choices: [
        { text: 'Build elevated platforms to protect against floods', nextNodeId: 'river-safe' },
        { text: 'Ignore the warnings and build directly on the banks', nextNodeId: 'river-risk' },
      ],
      rewards: [{ resourceId: 'food', amount: 20 }],
    },
    {
      id: 'forest',
      text: 'The forest canopy shelters your camp from wind and rain. Wood is plentiful, and your builders quickly raise the first structures. In the shadows between the trees, however, strange tracks mark the soil.',
      choices: [
        { text: 'Investigate the tracks cautiously', nextNodeId: 'forest-explore' },
        { text: 'Fortify the camp perimeter first', nextNodeId: 'forest-fortify' },
      ],
      rewards: [{ resourceId: 'wood', amount: 25 }],
    },
    {
      id: 'hilltop',
      text: 'From the hilltop, you can see for miles. It is a commanding position, but water must be carried uphill and the exposed rock makes building harder. Your people grumble, but they see the strategic value.',
      choices: [
        { text: 'Dig a well to solve the water problem', nextNodeId: 'hilltop-well' },
        { text: 'Build a path to the river below', nextNodeId: 'hilltop-path' },
      ],
      rewards: [{ resourceId: 'stone', amount: 15 }],
    },
    {
      id: 'river-safe',
      text: 'Your foresight pays off. When spring arrives, the river swells — but your elevated settlement remains dry. The flooding deposits rich silt on the surrounding plains, making the soil even more fertile. Your settlement thrives as a hub of agriculture and trade.',
      rewards: [{ resourceId: 'food', amount: 30 }, { resourceId: 'gold', amount: 10 }],
      choices: [],
      isEnding: true,
    },
    {
      id: 'river-risk',
      text: 'The spring floods come faster than anyone expected. You lose some supplies, but your people rally together to rebuild. The experience teaches a hard lesson, but your settlement emerges more resilient. The rich soil left behind promises a bright future.',
      rewards: [{ resourceId: 'food', amount: 10 }],
      choices: [],
      isEnding: true,
    },
    {
      id: 'forest-explore',
      text: 'The tracks lead to a hidden grove where an old hermit lives. He knows the forest intimately and shares his knowledge of medicinal herbs and safe paths. With his guidance, your settlement learns to live in harmony with the woodland, gaining access to rare resources.',
      rewards: [{ resourceId: 'wood', amount: 20 }, { resourceId: 'gold', amount: 5 }],
      choices: [],
      isEnding: true,
    },
    {
      id: 'forest-fortify',
      text: 'Your wooden palisade stands strong. Whatever lurks in the forest keeps its distance, and your people feel safe. The cleared perimeter even provides extra farmland. A solid start for a woodland community.',
      rewards: [{ resourceId: 'wood', amount: 15 }, { resourceId: 'food', amount: 10 }],
      choices: [],
      isEnding: true,
    },
    {
      id: 'hilltop-well',
      text: 'After days of digging through rock, your miners strike water — clear and cold from deep underground. The well becomes the heart of your hilltop fortress. With water secured, your settlement grows into an impregnable stronghold overlooking the entire valley.',
      rewards: [{ resourceId: 'stone', amount: 20 }, { resourceId: 'gold', amount: 8 }],
      choices: [],
      isEnding: true,
    },
    {
      id: 'hilltop-path',
      text: 'The winding path down to the river takes weeks to build, but it connects your hilltop fortress to the lifeblood of the valley below. Trade wagons soon travel the route, and your settlement becomes a waypoint between the highlands and the river settlements.',
      rewards: [{ resourceId: 'gold', amount: 15 }],
      choices: [],
      isEnding: true,
    },
  ],
};
