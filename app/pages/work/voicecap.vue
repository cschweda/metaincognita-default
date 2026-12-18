<template>
  <CaseStudy slug="voicecap">
    <p>A blind visitor doesn’t see a website. They hear it. Their screen reader says each heading, link and image out loud, and for them that is the site.</p>

    <p>The usual accessibility checkers read a page’s code and test it against WCAG 2.1, the standard the accessibility rules point to. They can tell that an image has a description, but not that the description is “logo2.png.” To know what a page sounds like, you have to listen to it.</p>

    <p>I look after more than 15 websites. Listening to one page by hand is easy. Listening to all of them, writing down what was said, and doing it again after every fix is not. I couldn’t find a tool that did that, so I built one.</p>

    <h2>Let the screen reader do the reading</h2>

    <p>voicecap starts NVDA, a free screen reader that many blind people use, and takes it through every page of a site. It presses the same keys a person would: line by line, then heading by heading, then link by link. It saves every word.</p>

    <p>On one 32-page site, NVDA spoke 2,219 lines in under an hour. voicecap kept all of them, and turned them into a report that starts with the answer.</p>

    <StudyPicture slug="voicecap" />

    <p>The one problem was the logo. NVDA called it “unlabeled graphic.” It said so 65 times. The logo is at the top of all 32 pages, voicecap reads each page’s top twice, and one page shows the logo again further down.</p>

    <StudyPicture slug="voicecap" extra="0" />

    <h2>Real words, never simulated</h2>

    <p>It would have been simpler to read the code and guess what a screen reader would say. But then the report would be my opinion of a screen reader. Every line in a voicecap transcript was spoken by NVDA itself.</p>

    <StudyPicture slug="voicecap" extra="1" />

    <p>That choice made the work harder. Pop-up windows steal the keyboard. A notification can interrupt a page halfway through. So voicecap checks before and after every key press, and if something got in the way, it throws that step out and tries the page again.</p>

    <h2>A record someone else can check</h2>

    <p>Reviews like this end up in front of managers and auditors, so each finished run is sealed, and every file in it has a digital fingerprint. One command shows whether anything has changed since.</p>

    <h2>What it doesn’t decide</h2>

    <p>voicecap presses the keys and keeps the record. A person still reads the transcripts and decides what’s wrong. The software can say that a link reads “click here.” It takes a person to say whether the page makes sense.</p>

    <p>It also reads with one screen reader, in one browser, with one set of settings. Real visitors have their own.</p>

    <template #under-the-hood>
      <p>Screen readers are hard to test against. They need a real Windows PC, with nobody touching the keyboard.</p>

      <p>That’s why only one part of voicecap knows that NVDA exists. Everything else talks to a small interface that says “press this, tell me what you heard.” Behind it can be NVDA, or a recording of an earlier NVDA session that plays back the same words.</p>

      <p>That’s how about 8,300 tests run on Windows, Mac and Linux after every change, with no screen reader installed. It’s also how the Mac’s own screen reader can be added later without rewriting the rest.</p>

      <p>The seal on each record is ordinary and checkable: a SHA-256 fingerprint for every file.</p>
    </template>
  </CaseStudy>
</template>
