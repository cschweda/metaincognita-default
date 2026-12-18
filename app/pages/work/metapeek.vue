<template>
  <CaseStudy slug="metapeek">
    <p>Paste a link into Facebook, Slack or a text message, and a small card appears: a title, a sentence and a picture. A few hidden tags on the page decide what’s in it. Most people never see their own card until it’s public, and wrong.</p>

    <p>Each platform has its own checker. Most want you to log in, each shows only its own card, and they don’t give you the code to fix it. With more than 15 websites to check, I built one tool that does all three jobs.</p>

    <StudyPicture slug="metapeek" />

    <h2>Seven previews at once</h2>

    <p>Give MetaPeek an address, and it shows the card as it would appear on Facebook, LinkedIn, X, WhatsApp, Slack, iMessage and Google. Each one is cropped and cut short the way that platform does it. A separate check says whether the picture is the right size for each.</p>

    <p>You can paste in a page’s HTML instead. That works before the page is published, which is when you’d like to know.</p>

    <h2>Then the fix</h2>

    <p>Many of the people who run a website aren’t developers, and the report doesn’t stop at what’s wrong. It gives the missing tags as HTML, ready to copy and hand to whoever can add them.</p>

    <p>Every page also gets a score out of 100 and a letter grade, with the points shown category by category.</p>

    <StudyPicture slug="metapeek" extra="0" />

    <p>There’s no account, no ads and no limit that makes you pay.</p>

    <h2>What a search engine sees</h2>

    <p>The same tags decide how a page looks in search results, so MetaPeek checks that too. It gives one answer to the question that matters most: can this page be indexed at all? If not, it says which of five things is stopping it.</p>

    <p>Google cuts a long title by its width, not by its number of letters. MetaPeek measures titles the same way, in pixels, and shows the title as it would be cut.</p>

    <p>A newer check asks whether AI tools can read the page. It has its own verdict, and it never changes the grade MetaPeek gives the page.</p>

    <h2>What went wrong</h2>

    <p>Three things, and all are in the public audit log.</p>

    <p>In July 2026, I found that the limit on how often one visitor could use the tool had never been working on the live site. I’d set it in a place the server never reads. It’s enforced in the app’s own code now.</p>

    <p>That August, after three months when I wasn’t watching, the software MetaPeek depends on had 67 known security problems. They were all fixed or written up, and I added a weekly check that runs by itself.</p>

    <p>Then GitHub switched that check off without my noticing, and the problems piled up again until an audit in December caught it. The check is back on.</p>

    <h2>What it doesn’t do</h2>

    <p>The previews are careful copies, not the platforms themselves. When a platform changes its design, MetaPeek is wrong until I catch up.</p>

    <template #under-the-hood>
      <p>MetaPeek fetches whatever address a visitor types. That’s exactly what an attacker wants a server to do, because the server can reach places the attacker can’t. So every address is checked before the fetch, private and internal addresses are refused, and each redirect along the way is checked again. The address that passed the check is the one that gets used, so it can’t be swapped afterward.</p>

      <p>Some pages only add their tags after JavaScript runs. For those, MetaPeek starts a headless Chromium browser. That browser has no network of its own. Every connection goes through a small proxy inside the same function, which checks each host the page asks for.</p>

      <p>The analysis is a set of plain functions that run in the browser and on the server. The website and a public API share them. A command-line tool does the same scoring in its own code, and a test holds the two to the same answers.</p>

      <p>Three full security audits have attacked it. The two in December 2026 found 21 problems and then 13, none critical, and all 34 were fixed. There are 459 tests.</p>
    </template>
  </CaseStudy>
</template>
