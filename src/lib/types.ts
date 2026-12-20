import type {CompilerOptions, JSDocTagInfo} from 'typescript';

export type DocEntryType =
  'property' | 'function' | 'method' | 'class' | 'const' | 'interface' | 'type' | 'enum';

export type DocEntryConstructor = Pick<DocEntry, 'parameters' | 'returnType' | 'documentation'> & {
  visibility: 'private' | 'public';
};

export interface DocEntry {
  name: string;
  fileName?: string;
  url?: string;
  documentation?: string;
  type?: string;
  isStatic?: boolean;
  constructors?: DocEntryConstructor[];
  parameters?: DocEntry[];
  methods?: DocEntry[];
  properties?: DocEntry[];
  returnType?: string;
  jsDocs?: JSDocTagInfo[];
  doc_type?: DocEntryType;
}

/**
 * Emoji to use to parse titles. Shortcode without `:` - e.g. `gear` for `:gear:`.
 * e.g. cheatsheet https://github.com/ikatyang/emoji-cheat-sheet/blob/master/README.md
 */
export interface MarkdownEmoji {
  classes: string;
  functions: string;
  constants: string;
  enum: string;
  // A function, method or constant title - i.e. an entry of one above titles
  entry: string;
  link: string;
  interfaces: string;
  types: string;
}

export type MarkdownHeadingLevel = '#' | '##' | '###';

/**
 * The options to parse the Markdown content.
 */
export interface MarkdownOptions {
  // Emoji configuration. `undefined` for default configuration, `null` for explicitly no emoji.
  emoji?: MarkdownEmoji | null;
  // The base heading level at which the documentation should start. Default ##
  headingLevel?: MarkdownHeadingLevel;
}

export interface RepoOptions {
  url: string;
  // Default: "main" branch
  branch?: string;
  // Path from the repository root to the directory where the generator runs
  directory?: string;
}

/**
 * The options to generate the JSON representation of the documentation.
 */
export interface BuildOptions {
  // The compiler options use to create the TypeScript program
  compilerOptions?: CompilerOptions;
  // `false` per default to limit the scope of the documentation to the input files only. If turns to `true`, all files of the program will be analyzed to generate the documentation.
  explore?: boolean;
  // If provided, the Markdown parser will generate links to the documented source code
  repo?: RepoOptions;
  // Documentation for Interfaces and Types is not generated per default. Set to true to include those.
  types?: boolean;
  // If `true`, any documentation entry with an `@internal` JSDoc tag will be excluded.
  skipInternal?: boolean;
}
