<template>
  <CaseStudy slug="graphql-playground">
    <p>Many websites get their words and numbers from an API, a service that answers requests from other software. GraphQL is a language for those requests. You name the fields you want, and you get those and nothing else.</p>

    <p>Developers write these requests on a page called a playground, with the question on the left and the answer on the right. The classic one was retired in 2020. Its successor is usually built into one API, and speaks only to that one. ICJIA runs several, so I built a playground that works with all of them, and with any other public GraphQL API.</p>

    <StudyPicture slug="graphql-playground" />

    <h2>Every API keeps its place</h2>

    <p>Type in an address and the playground connects. Each API gets its own tabs, with its own requests, answers and access token. Go to another and come back, or close the browser until tomorrow, and it’s all where you left it.</p>

    <p>There’s no account. Your work is saved in your own browser.</p>

    <h2>The API explains itself</h2>

    <p>Most GraphQL APIs can describe themselves: every question they take, and every field they return. The playground reads that description when it connects. It uses it to suggest field names as you write, and you can search the whole thing in a side panel.</p>

    <StudyPicture slug="graphql-playground" extra="0" />

    <p>The description can be downloaded, for another developer or an AI tool. So can the answers, as JSON, CSV, Markdown, YAML or TypeScript.</p>

    <h2>Getting past the browser</h2>

    <p>A browser won’t let a page on one website read an API on another, unless that API allows it. Many don’t. It’s a sensible rule, and it would have made this tool useless.</p>

    <p>So the playground has a small go-between on its own server. Your browser asks the go-between, the go-between asks the API, and the answer comes back the same way.</p>

    <p>That needs care. A server that will fetch any address a stranger types is useful to an attacker, because it can reach places the attacker can’t. This one refuses private and internal addresses, and it doesn’t follow redirects.</p>

    <h2>What went wrong</h2>

    <p>On December 23, 2026, the playground had a full security review, in which one side attacks and the other repairs. It found no way into a private network. It did find two protections that only looked as if they were working.</p>

    <p>Most of the page’s security headers, which tell a browser what to refuse, had never reached it. I’d set them in a file that the web host applies to pictures and scripts, but not to this page.</p>

    <p>And some of the security tests were checking a copy of the code. They would have passed whatever the real code did.</p>

    <p>Both are fixed in version 1.3.0. The <a href="https://github.com/ICJIA/graphql-playground#red-team--blue-team-review-december-23-2026">full list</a> is public, including what’s still open.</p>

    <h2>What it doesn’t do</h2>

    <p>It can send one kind of credential, a bearer token. An API that wants its key some other way won’t work yet.</p>

    <p>It can’t reach an API on your own computer or a private network, because the go-between refuses. It doesn’t handle subscriptions, where an API keeps sending new answers. And it’s made for a wide screen. On a phone, parts of it overlap.</p>

    <template #under-the-hood>
      <p>The playground is a single-page app with one serverless function behind it, the go-between. The editor is CodeMirror 6, with the API’s own schema feeding its suggestions.</p>

      <p>The function looks up an address once, checks every answer it gets, and connects to one it checked. A name can’t pass the check and then point somewhere else. One 30-second limit covers the whole exchange. Before the review, an API that sent its answer a few bytes at a time could hold the function open well past that.</p>

      <p>The page’s Content Security Policy lists a fingerprint of each script the page is meant to contain. A script that gets in some other way doesn’t run.</p>

      <p>Two risks are still open, and written down. There’s no login, so a script can use the function by claiming to come from the right page. And the limit on how often one visitor can ask is approximate, because each running copy of the function keeps its own count.</p>

      <p>There are 374 tests.</p>
    </template>
  </CaseStudy>
</template>
