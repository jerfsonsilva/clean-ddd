import { describe, it, expect, test } from 'vitest'
import { Slug } from './slug';

test('slug', async () => {
    const slug = Slug.createFromText('This is a Test Title!');
    expect(slug.value).toBe('this-is-a-test-title');
});