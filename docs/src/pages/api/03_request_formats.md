---
title: "Request formats & aborts"
---

Some API endpoints support alternative response formats, see [Media types](https://docs.github.com/en/rest/overview/media-types).

For example, to request a [pull request as diff format](https://docs.github.com/en/rest/overview/media-types#commits-commit-comparison-and-pull-requests), set the `mediaType.format` option

```js
const { data: prDiff } = await octokit.rest.pulls.get({
  owner: "octokit",
  repo: "rest.js",
  pull_number: 1278,
  mediaType: {
    format: "diff",
  },
});
```

To cancel a request, pass the [AbortController](https://developer.mozilla.org/en-US/docs/Web/API/AbortController)'s signal as `request.signal` and call `controller.abort()` when you want to cancel it. This example aborts a request that is still waiting for response headers after five seconds.

```js
const controller = new AbortController();
const timeout = setTimeout(() => controller.abort(), 5_000);

try {
  await octokit.rest.pulls.get({
    owner: "octokit",
    repo: "rest.js",
    pull_number: 1278,
    request: {
      signal: controller.signal,
    },
  });
} finally {
  clearTimeout(timeout);
}
```

With the default Fetch implementation, calling `controller.abort()` while waiting for response headers causes the request promise to reject with an `AbortError`.
