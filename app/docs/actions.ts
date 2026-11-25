'use server';

const SAFE_PATH = /^[a-zA-Z0-9/_.-]{1,200}$/;

export async function submitPageFeedback(pagePath: string, helpful: boolean) {
  if (typeof pagePath !== 'string' || !SAFE_PATH.test(pagePath) || typeof helpful !== 'boolean') {
    throw new Error('Invalid feedback payload.');
  }
  console.info('[docs-feedback]', { pagePath, helpful });
}
