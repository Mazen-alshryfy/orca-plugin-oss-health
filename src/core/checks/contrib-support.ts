import { fileRule } from './define.ts'
import { communityFile } from './evidence.ts'

export const support = fileRule(
  {
    id: 'contrib.support',
    title: 'Support guide',
    category: 'contributors',
    impact: 'low',
    effort: 'low',
    description: 'A SUPPORT file tells users where to ask for help, so issues are not the only channel.',
    action: 'Add a support guide',
    steps: [
      'Create SUPPORT.md in the repository root, .github/, or docs/.',
      'List where users can ask questions and get help.',
    ],
    link: {
      title: 'Adding support resources to your project',
      url: 'https://docs.github.com/en/communities/setting-up-your-project-for-healthy-contributions/adding-support-resources-to-your-project',
    },
  },
  ['SUPPORT.md'],
  'Create {paths} for {repo} explaining where users can ask questions and get help.',
  (ctx) => communityFile(ctx, 'SUPPORT', 'Support guide', 'SUPPORT.md'),
)
