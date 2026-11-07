'use server';

export async function submitPageFeedback(pagePath: string, helpful: boolean) {
  console.info('[docs-feedback]', { pagePath, helpful });
}
