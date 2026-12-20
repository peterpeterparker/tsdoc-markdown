import {readFileSync} from 'node:fs';
import {documentationToMarkdown} from '../lib';
import {buildDocumentation} from '../lib/docs';

describe('markdown', () => {
  it('should generate markdown for mock', () => {
    const doc = buildDocumentation({
      inputFiles: ['./src/test/mock.ts'],
      options: {
        repo: {
          url: 'https://github.com/peterpeterparker/tsdoc-markdown'
        },
        types: true
      }
    });
    const markdown: string = documentationToMarkdown({
      entries: doc
    });
    const expectedDoc = readFileSync('./src/test/mock.md', 'utf8').replace(/\r\n/g, '\n');

    expect(markdown).toEqual(expectedDoc);
  });

  it.each([35, 119, 147])('should generate a markdown link to line %s', (line) => {
    const doc = buildDocumentation({
      inputFiles: ['./src/test/mock.ts'],
      options: {
        repo: {
          url: 'https://github.com/peterpeterparker/tsdoc-markdown/'
        }
      }
    });

    const markdown: string = documentationToMarkdown({
      entries: doc
    });

    expect(markdown).toContain(
      `[:link: Source](https://github.com/peterpeterparker/tsdoc-markdown/tree/main/src/test/mock.ts#L${line})`
    );
  });

  it('should include the repository directory in markdown source links', () => {
    const doc = buildDocumentation({
      inputFiles: ['./src/test/mock.ts'],
      options: {
        repo: {
          url: 'https://github.com/example/monorepo/',
          branch: 'release/v2',
          directory: 'packages/widget/'
        }
      }
    });

    const markdown = documentationToMarkdown({entries: doc});

    expect(markdown).toContain(
      '[:link: Source](https://github.com/example/monorepo/tree/release/v2/packages/widget/src/test/mock.ts#L35)'
    );
  });
});
