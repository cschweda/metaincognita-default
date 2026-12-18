<template>
  <CaseStudy slug="document-search">
    <p>Government websites keep much of what they know in documents: annual reports, meeting minutes, grant rules. The search box on the site usually can’t see any of it. It finds the page that links to a report, but not a word of what the report says.</p>

    <p>Large organizations fix this with a search server, such as Apache Solr, or with a paid search service. That’s a whole extra system to pay for, update and protect. For a site with a few hundred documents, it’s like buying a truck to move a chair.</p>

    <p>I wanted the same result for nothing: search inside every document, on a site that already exists, with no new system to run.</p>

    <StudyPicture slug="document-search" />

    <h2>Do the work once</h2>

    <p>A small site doesn’t need to read its documents every time somebody searches. It can read them once, when the site is published.</p>

    <p>I tried the idea on one site first, the one for Illinois’s R3 grant program. Each time the site was built, about 200 lines of code opened its PDFs, pulled out the text and added it to the search. It worked, so I turned it into a package that other sites could use.</p>

    <p>It reads PDF, Word, PowerPoint and Excel files, and writes the text to a file that the visitor’s browser can search. A search for a word finds it inside the report, and shows the sentence around it.</p>

    <h2>Bolt it onto the site you have</h2>

    <p>The package doesn’t care how a site was made. If the site’s build can run one script and the site can serve one file, it works. Nothing else has to change.</p>

    <p>It needs no search server and no Java, and it’s free. It’s also fast. A search server answers each search over the network. Here the search runs in the visitor’s own browser, so there’s no trip to make.</p>

    <p>It suits sites with 50 to about 2,500 documents. The rebuilt ICJIA site it’s aimed at has about 2,000.</p>

    <h2>Assume the file is hostile</h2>

    <p>Opening files from the internet is a good way to get hurt. A document can be built to fill up a computer’s memory, or to write where it shouldn’t.</p>

    <p>I reviewed the package as an attacker would, seven times in its first few days. The reviews turned up 21 problems. Fifteen are fixed, and the documentation explains how the other six are kept in check.</p>

    <h2>Say who it isn’t for</h2>

    <p>The instructions open with a 30-second summary for managers, ahead of the developer details. They give the size of site it suits, and name other tools to use when a site outgrows it.</p>

    <p>It can’t read scans. A scanned page is a photograph, and there’s no text in it to find. The demo includes a few, marked as needing work first, because real collections always have some.</p>

    <template #under-the-hood>
      <p>Word, PowerPoint and Excel files are ZIP archives underneath. That makes an old attack possible: a file of a few kilobytes that unpacks into gigabytes and takes the server down with it.</p>

      <p>A ZIP file lists its contents at the end, with the full size of each item. So before anything is unpacked, the package reads that list byte by byte, adds up the sizes, and refuses the file if the total is too large. Other limits cover files that lie about their sizes.</p>

      <p>The search engine isn’t built in. The package writes plain JSON, with adapters for three engines, so a site can start with a forgiving fuzzy search and change to a faster one as it grows.</p>
    </template>
  </CaseStudy>
</template>
