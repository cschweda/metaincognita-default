<template>
  <CaseStudy slug="squish">
    <p>Photos from a phone are far bigger than a web page needs. Plenty of free sites will shrink them, but you have to send them your picture first. You don’t know who keeps it.</p>

    <p>Squish does the same job without the sending. You drop in a picture, move a slider, and download a smaller one. The work happens in your own browser.</p>

    <StudyPicture slug="squish" />

    <h2>Privacy you can test</h2>

    <p>Any site can promise that it doesn’t keep your files. I wanted a promise people could check.</p>

    <p>Squish has no server to upload to. Its security settings stop the page from contacting any other website. And after your first visit, it works with no internet connection at all. Turn on airplane mode and try it.</p>

    <h2>Show, don’t tell</h2>

    <p>Most compression tools ask you to pick a quality from 1 to 100. That means nothing until you see it.</p>

    <p>So the picture does the explaining. A divider splits it down the middle, the original on one side and the smaller one on the other. Drag it back and forth, zoom in, and stop when you can see a difference. The arrow keys work too, for anyone who doesn’t use a mouse.</p>

    <h2>Explain it to anyone</h2>

    <p>There’s also a <a href="https://squish.icjia.app/technical-details">page on how it works</a>, written for people who don’t write code. You can squeeze a live picture and watch what gets lost, or work out how long a big photo keeps a reader waiting.</p>

    <p>I like making that kind of page as much as the tool. If I can’t explain something simply, I probably don’t understand it yet.</p>

    <h2>What it can’t do</h2>

    <p>iPhone photos in their original format open only in Safari, and it doesn’t handle GIFs. It also drops the hidden details in a photo, such as where it was taken. That’s usually what you want, but you can’t turn it off.</p>

    <template #under-the-hood>
      <p>There’s no compression library in Squish. The browser already knows how to write a JPEG, so I let it.</p>

      <p>The work runs in a Web Worker, off to the side, so the page never freezes. Opening a photo is the slow part, so the worker keeps recent ones open in memory. Moving the slider only does the saving again, not the opening. The memory has a limit, counted in pixels, and the picture you haven’t touched for longest goes first.</p>

      <p>“Download all” needed a ZIP file, so I wrote a small ZIP writer. The pictures are already compressed, and squeezing them twice gains almost nothing. The writer stores them as they are, which keeps the code short.</p>
    </template>
  </CaseStudy>
</template>
