export const slugOf = (file: string) => file.split('/').pop()!.replace(/\.mdx?$/, '');

export const formatDate = (value: Date | string) =>
  new Intl.DateTimeFormat('en', { dateStyle: 'medium' }).format(new Date(value));

const linkLabels: Record<string, string> = {
  paper: 'Paper',
  pdf: 'PDF',
  arxiv: 'arXiv',
  openreview: 'OpenReview',
  project: 'Project page',
  code: 'Code',
  github: 'Code',
  demo: 'Demo',
  video: 'Video',
  slides: 'Slides',
  bibtex: 'BibTeX',
};

// Turns a frontmatter/JSON `links` object into labelled links, dropping empty ones.
export const presentLinks = (links?: Record<string, string>) =>
  Object.entries(links ?? {})
    .filter(([, href]) => href)
    .map(([key, href]) => ({ label: linkLabels[key] ?? key, href }));
